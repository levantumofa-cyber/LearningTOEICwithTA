import { GoogleGenAI, type Interactions } from '@google/genai';
import { balanceQuestion } from './answerBalance';
import type {
  AiChatMessage,
  AiConfig,
  AppState,
  AudioLine,
  Question,
  QuestionGroup,
  ReadingDocument,
  SpeakerRole,
  TrapType,
  VocabCard,
} from '../types/toeic';
import type { WeaknessProfile } from './weakness';
import type { SwPrompt, SwTaskMeta } from '../data/swTasks';
import { parseSwFeedbackJson, scoreSwLocally, type SwFeedback } from './swScoring';
import {
  analyzeLearnerProfile,
  answerLocalTutor,
  buildLocalVocabDeepDive,
  generateLocalAdaptiveSet,
  type AiGeneratorPart,
} from './aiCoach';

const VALID_TRAPS: TrapType[] = [
  'Similar Sound',
  'Indirect Answer',
  'Distractor Detail',
  'Inference',
  'Paraphrase',
  'Word Form',
  'Grammar & Tense',
  'Connector / Preposition',
  'Collocation',
  'Sentence Insertion',
  'Cross-Reference',
  'NOT / Detail',
];

const VALID_SPEAKERS: SpeakerRole[] = ['Narrator', 'Man', 'Woman', 'Man 2', 'Woman 2'];

export function hasActiveCloudAi(ai: AiConfig): boolean {
  if (ai.provider === 'gemini') return ai.geminiApiKey.trim().length > 0;
  if (ai.provider === 'openai-compatible') {
    return ai.customBaseUrl.trim().length > 0 && ai.customModel.trim().length > 0;
  }
  return false;
}

export function getActiveProviderLabel(ai: AiConfig): string {
  if (ai.provider === 'gemini' && ai.geminiApiKey.trim()) {
    return `Gemini (${ai.geminiModel})`;
  }
  if (ai.provider === 'openai-compatible' && ai.customBaseUrl.trim()) {
    return `BYOK (${ai.customModel || 'Custom LLM'})`;
  }
  return 'AI Cục Bộ (0-API-Key)';
}

const FREE_TIER_GEMINI_MODEL: AiConfig['geminiModel'] = 'gemini-helium';

type GeminiRequest = Omit<Interactions.InteractionCreateParamsNonStreaming, 'model'>;

/** Lỗi do khóa không được dùng mô hình đã chọn (gói miễn phí, hết hạn mức, mô hình ngừng hoạt động). */
function isModelAccessError(err: unknown): boolean {
  const status = (err as { status?: number })?.status;
  return status === 403 || status === 404 || status === 429;
}

/**
 * Gọi Gemini bằng mô hình đã chọn; nếu khóa không dùng được mô hình đó thì thử lại một lần
 * bằng mô hình có gói miễn phí, để khóa miễn phí vẫn chạy được mọi tính năng AI.
 */
async function callGemini(
  ai: AiConfig,
  request: GeminiRequest
): Promise<{ text: string; id: string; model: string }> {
  const client = new GoogleGenAI({ apiKey: ai.geminiApiKey.trim() });
  const run = async (model: string) => {
    const interaction = await client.interactions.create({ ...request, model });
    return { text: interaction.output_text?.trim() ?? '', id: interaction.id, model };
  };
  try {
    return await run(ai.geminiModel);
  } catch (err) {
    if (ai.geminiModel === FREE_TIER_GEMINI_MODEL || !isModelAccessError(err)) throw err;
    return run(FREE_TIER_GEMINI_MODEL);
  }
}

async function callOpenAiCompatible(
  ai: AiConfig,
  messages: { role: 'system' | 'user' | 'assistant'; content: string }[],
  expectJson = false
): Promise<string> {
  const endpoint = `${ai.customBaseUrl.trim().replace(/\/+$/, '')}/chat/completions`;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (ai.customApiKey.trim()) {
    headers.Authorization = `Bearer ${ai.customApiKey.trim()}`;
  }

  const body: Record<string, unknown> = {
    model: ai.customModel.trim() || 'gpt-4o-mini',
    messages,
    temperature: 0.4,
  };
  if (expectJson) {
    body.response_format = { type: 'json_object' };
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => res.statusText);
    throw new Error(`HTTP ${res.status}: ${errText.slice(0, 180)}`);
  }
  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const content = data.choices?.[0]?.message?.content?.trim();
  if (!content) throw new Error('Mô hình không trả về nội dung.');
  return content;
}

export interface AiAudioClip {
  base64: string;
  mimeType: string;
}

/**
 * Gọi AI đám mây đang bật và trả về nguyên văn câu trả lời (thường là JSON). Ném lỗi nếu gọi không được.
 * Bản ghi âm chỉ gửi được qua Gemini; nhà cung cấp khác chỉ nhận phần chữ.
 */
export async function requestCloudText(
  ai: AiConfig,
  request: { system: string; input: string; audio?: AiAudioClip[] }
): Promise<{ text: string; providerLabel: string }> {
  if (ai.provider === 'gemini') {
    const { text, model } = await callGemini(ai, {
      system_instruction: request.system,
      input: request.audio?.length
        ? [
            { type: 'text', text: request.input },
            ...request.audio.map((clip) => ({
              type: 'audio' as const,
              data: clip.base64,
              mime_type: clip.mimeType,
            })),
          ]
        : request.input,
      store: false,
    });
    if (!text) throw new Error('Mô hình không trả về nội dung.');
    return { text, providerLabel: `Gemini (${model})` };
  }
  const text = await callOpenAiCompatible(
    ai,
    [
      { role: 'system', content: request.system },
      { role: 'user', content: request.input },
    ],
    true
  );
  return { text, providerLabel: `BYOK (${ai.customModel})` };
}

export async function testAiConnection(
  ai: AiConfig
): Promise<{ ok: boolean; message: string }> {
  if (ai.provider === 'local') {
    return {
      ok: true,
      message: 'Đang dùng AI Cục Bộ (hoạt động 100% offline, không cần API key).',
    };
  }

  try {
    if (ai.provider === 'gemini') {
      if (!ai.geminiApiKey.trim()) {
        return { ok: false, message: 'Vui lòng nhập Gemini API Key trước khi kiểm tra.' };
      }
      const { text, model } = await callGemini(ai, { input: 'Reply with OK only.', store: false });
      if (!text) return { ok: false, message: 'Đã gọi API nhưng chưa nhận được phản hồi văn bản.' };
      return {
        ok: true,
        message:
          model === ai.geminiModel
            ? `Kết nối thành công tới ${model}!`
            : `Khóa hoạt động, nhưng không dùng được ${ai.geminiModel} (mô hình này cần khóa trả phí, hoặc khóa đã hết lượt). App sẽ tự dùng ${model}.`,
      };
    }

    const txt = await callOpenAiCompatible(ai, [
      { role: 'user', content: 'Reply with OK only.' },
    ]);
    return {
      ok: Boolean(txt),
      message: `Kết nối thành công tới ${ai.customModel} (${ai.customBaseUrl})!`,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return { ok: false, message: `Lỗi kết nối: ${msg}` };
  }
}

export async function askAiTutor(params: {
  prompt: string;
  ai: AiConfig;
  appState: AppState;
  questionMap: Map<string, Question>;
  contextQuestion?: Question;
  /** Đoạn văn / hội thoại chứa câu đang hỏi. */
  contextGroup?: QuestionGroup;
  /** Phương án học viên đã chọn sai ở câu này (nếu có). */
  chosenIndex?: number;
  previousGeminiInteractionId?: string;
  recentHistory?: AiChatMessage[];
}): Promise<{
  reply: string;
  providerLabel: string;
  geminiInteractionId?: string;
  fallbackUsed?: boolean;
}> {
  const {
    prompt,
    ai,
    appState,
    questionMap,
    contextQuestion,
    contextGroup,
    chosenIndex,
    previousGeminiInteractionId,
    recentHistory = [],
  } = params;

  if (!hasActiveCloudAi(ai)) {
    return {
      reply: answerLocalTutor(prompt, appState, questionMap, contextQuestion),
      providerLabel: 'AI Cục Bộ',
    };
  }

  const profile = analyzeLearnerProfile(appState, questionMap);
  const systemInstruction = [
    'Bạn là Gia sư luyện thi TOEIC Listening & Reading chuyên sâu (mục tiêu 800–950+), trả lời bằng tiếng Việt rõ ràng, súc tích, thực chiến.',
    `Hồ sơ học viên: Điểm gần nhất ${profile.latestScore ?? 'chưa thi'}, mục tiêu ${appState.settings.targetScore}, phần ưu tiên Part ${profile.recommendedFocusPart}, top bẫy hay sai: ${profile.topTraps.map((t) => `${t.trapType}(${t.count})`).join(', ') || 'chưa có'}.`,
    'Luôn giải thích bản chất ngữ pháp/bẫy TOEIC, chỉ rõ vì sao phương án đúng thắng và phương án nhiễu sai, dùng gạch đầu dòng dễ đọc.',
  ].join('\n');

  const questionContextBlock = contextQuestion
    ? `\n\n${[
        `[Câu hỏi đang hỏi • Part ${contextQuestion.part} • Dạng bẫy: ${contextQuestion.trapType}]`,
        buildQuestionContext(contextQuestion, contextGroup),
        `[Câu hỏi] ${contextQuestion.prompt}`,
        `[Phương án]\n${contextQuestion.options.map((o, i) => `${OPTION_LETTERS[i]}. ${o}`).join('\n')}`,
        `[Đáp án đúng] ${OPTION_LETTERS[contextQuestion.correctIndex]}`,
        chosenIndex !== undefined ? `[Học viên chọn] ${OPTION_LETTERS[chosenIndex]}` : '',
        `[Ghi chú của đề] ${contextQuestion.explanationVi}`,
      ]
        .filter(Boolean)
        .join('\n\n')}`
    : '';

  const fullUserInput = `${prompt.trim()}${questionContextBlock}`;

  try {
    if (ai.provider === 'gemini') {
      const { text, id, model } = await callGemini(ai, {
        system_instruction: systemInstruction,
        input: fullUserInput,
        ...(previousGeminiInteractionId
          ? { previous_interaction_id: previousGeminiInteractionId }
          : {}),
      });
      if (!text) throw new Error('Mô hình không trả về nội dung.');
      return {
        reply: text,
        providerLabel: `Gemini (${model})`,
        geminiInteractionId: id,
      };
    }

    const messages: { role: 'system' | 'user' | 'assistant'; content: string }[] = [
      { role: 'system', content: systemInstruction },
      ...recentHistory.slice(-6).map((m) => ({ role: m.role, content: m.content })),
      { role: 'user', content: fullUserInput },
    ];
    const text = await callOpenAiCompatible(ai, messages);
    return {
      reply: text,
      providerLabel: `BYOK (${ai.customModel})`,
    };
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : String(err);
    const localReply = answerLocalTutor(prompt, appState, questionMap, contextQuestion);
    return {
      reply: `${localReply}\n\n---\n*(Không kết nối được Cloud AI: ${errMsg}. Đã tự động dùng Gia sư Cục Bộ để bạn không bị gián đoạn.)*`,
      providerLabel: 'AI Cục Bộ (Fallback)',
      fallbackUsed: true,
    };
  }
}

interface RawGeneratedQuestion {
  prompt?: string;
  spokenLine?: string;
  options?: string[];
  correctIndex?: number;
  trapType?: string;
  trapNoteVi?: string;
  explanationVi?: string;
  keyVocab?: { term?: string; meaningVi?: string }[];
}

interface RawGeneratedPayload {
  groupTitle?: string;
  contextVi?: string;
  audioLines?: { speaker?: string; accent?: string; text?: string }[];
  documents?: { docType?: string; title?: string; meta?: string[]; paragraphs?: string[] }[];
  questions?: RawGeneratedQuestion[];
}

function normalizeTrapType(raw: string | undefined): TrapType {
  if (raw && (VALID_TRAPS as string[]).includes(raw)) {
    return raw as TrapType;
  }
  return 'Grammar & Tense';
}

function normalizeSpeaker(raw: string | undefined): SpeakerRole {
  if (raw && (VALID_SPEAKERS as string[]).includes(raw)) {
    return raw as SpeakerRole;
  }
  return 'Man';
}

function normalizeDocType(raw: string | undefined): ReadingDocument['docType'] {
  const valid: ReadingDocument['docType'][] = [
    'Email',
    'Memo',
    'Notice',
    'Article',
    'Text Chain',
    'Invoice',
    'Schedule',
    'Webpage',
    'Advertisement',
  ];
  if (raw && (valid as string[]).includes(raw)) {
    return raw as ReadingDocument['docType'];
  }
  return 'Email';
}

export async function generateAiQuestions(params: {
  part: AiGeneratorPart;
  difficulty: '750-850' | '850-950';
  topic: string;
  count: 3 | 5;
  ai: AiConfig;
  appState: AppState;
  questionMap: Map<string, Question>;
  groupMap: Map<string, QuestionGroup>;
  /** Hồ sơ điểm yếu: nếu có, AI tạo câu MỚI cùng dạng với các câu học viên hay sai. */
  weakness?: WeaknessProfile;
}): Promise<{
  questions: Question[];
  groups: QuestionGroup[];
  providerLabel: string;
  noteVi: string;
}> {
  const { part, difficulty, topic, count, ai, appState, questionMap, groupMap, weakness } = params;
  const profile = analyzeLearnerProfile(appState, questionMap);

  if (!hasActiveCloudAi(ai)) {
    const local = generateLocalAdaptiveSet(part, count, profile, appState, questionMap, groupMap);
    return {
      ...local,
      providerLabel: 'AI Cục Bộ',
    };
  }

  const autoPart = weakness?.focusPart ?? profile.recommendedFocusPart;
  const effectivePart: Exclude<AiGeneratorPart, 'auto'> =
    part === 'auto' ? (autoPart === 1 ? 2 : autoPart) : part;

  const isGrouped =
    effectivePart === 3 ||
    effectivePart === 4 ||
    effectivePart === 6 ||
    effectivePart === 7 ||
    effectivePart === '7-double' ||
    effectivePart === '7-triple';

  const expectedCount =
    effectivePart === 3 || effectivePart === 4 || effectivePart === 7
      ? 3
      : effectivePart === 6 || effectivePart === '7-double'
        ? 4
        : effectivePart === '7-triple'
          ? 5
          : count;

  const numericPart: 2 | 3 | 4 | 5 | 6 | 7 =
    effectivePart === '7-double' || effectivePart === '7-triple' ? 7 : effectivePart;

  const partGuideMap: Record<Exclude<AiGeneratorPart, 'auto'>, string> = {
    2: `Part 2 (Question-Response): Tạo ${expectedCount} câu độc lập, mỗi câu ĐÚNG 3 options (A, B, C), ưu tiên bẫy câu trả lời gián tiếp & đồng âm. 3 options dài ngắn tương đương (chênh không quá 5 từ); đáp án đúng chỉ là option dài nhất trong khoảng 1/3 số câu.`,
    3: `Part 3 (Short Conversation): Tạo 1 đoạn hội thoại (audioLines gồm 5–6 lượt nói giữa Man và Woman) và ĐÚNG 3 câu hỏi 4 đáp án liên kết (questions). 4 options dài ngắn tương đương; đáp án đúng là option dài nhất ở nhiều nhất 1 trong 3 câu.`,
    4: `Part 4 (Short Talk): Tạo 1 bài độc thoại ngắn (audioLines gồm 2 lượt: Narrator + Man/Woman thông báo/voicemail) và ĐÚNG 3 câu hỏi 4 đáp án liên kết. 4 options dài ngắn tương đương; đáp án đúng là option dài nhất ở nhiều nhất 1 trong 3 câu.`,
    5: `Part 5 (Incomplete Sentences): Tạo ${expectedCount} câu độc lập có chỗ trống _______ và ĐÚNG 4 options (A–D) chuẩn ngữ pháp/collocation 850+.`,
    6: `Part 6 (Text Completion): Tạo 1 văn bản (documents gồm 1 Email/Memo có đúng 4 chỗ trống [1] ________ đến [4] ________) và ĐÚNG 4 câu hỏi 4 đáp án (gồm ít nhất 1 câu Sentence Insertion).`,
    7: `Part 7 Single Passage: Tạo 1 văn bản công sở (documents gồm 1 Article/Memo/Email dài ~140 từ) và ĐÚNG 3 câu hỏi 4 đáp án. 4 options dài ngắn tương đương; đáp án đúng là option dài nhất ở nhiều nhất 1 trong 3 câu.`,
    '7-double': `Part 7 Double Passage: Tạo 2 văn bản liên kết chặt chẽ (documents gồm 2 văn bản, vd: Email + Invoice/Webpage) và ĐÚNG 4 câu hỏi 4 đáp án có đối chiếu chéo. 4 options dài ngắn tương đương; đáp án đúng là option dài nhất ở nhiều nhất 1 trong 4 câu.`,
    '7-triple': `Part 7 Triple Passage chuẩn ETS: Tạo 3 văn bản liên kết chặt chẽ (documents gồm ĐÚNG 3 văn bản, vd: Webpage + Email + Invoice/Schedule) và ĐÚNG 5 câu hỏi 4 đáp án đòi hỏi tổng hợp chéo cả 3 văn bản + 1 câu NOT. 4 options dài ngắn tương đương; đáp án đúng là option dài nhất ở nhiều nhất 1 trong 5 câu.`,
  };

  const generationPrompt = [
    `Biên soạn nội dung luyện thi TOEIC trình độ ${difficulty}, chủ đề "${topic || 'Kinh doanh & Công sở'}".`,
    partGuideMap[effectivePart],
    weakness && weakness.weakTraps.length > 0
      ? `Học viên hay sai các dạng bẫy (tỷ lệ sai): ${weakness.weakTraps.map((t) => `${t.trapType} ${t.errorRate}%`).join(', ')}. MỌI câu phải gài đúng các dạng bẫy này, trapType ghi đúng tên dạng bẫy.`
      : `Ưu tiên bẫy học viên hay sai: ${profile.topTraps.map((t) => t.trapType).join(', ') || 'Cross-Reference, Indirect Answer, Paraphrase'}.`,
    ...(weakness && weakness.recentWrong.length > 0
      ? [
          'Các câu học viên vừa làm sai (KHÔNG chép lại; hãy viết câu MỚI cùng kiểu bẫy, cùng điểm ngữ pháp/kỹ năng nhưng khác ngữ cảnh và từ vựng):',
          ...weakness.recentWrong.map(
            (q, i) =>
              `${i + 1}. [Part ${q.part}, ${q.trapType}] ${q.prompt} | Đáp án: ${q.options[q.correctIndex]} | Bẫy: ${q.trapNoteVi}`
          ),
        ]
      : []),
    'Trả về JSON hợp lệ. Mọi giải thích explanationVi và trapNoteVi viết bằng tiếng Việt súc tích.',
  ].join('\n');

  const jsonSchema = {
    type: 'object',
    properties: {
      groupTitle: { type: 'string' },
      contextVi: { type: 'string' },
      audioLines: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            speaker: { type: 'string' },
            accent: { type: 'string' },
            text: { type: 'string' },
          },
          required: ['speaker', 'text'],
        },
      },
      documents: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            docType: { type: 'string' },
            title: { type: 'string' },
            meta: { type: 'array', items: { type: 'string' } },
            paragraphs: { type: 'array', items: { type: 'string' } },
          },
          required: ['docType', 'title', 'paragraphs'],
        },
      },
      questions: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            prompt: { type: 'string' },
            options: { type: 'array', items: { type: 'string' } },
            correctIndex: { type: 'integer' },
            trapType: { type: 'string' },
            trapNoteVi: { type: 'string' },
            explanationVi: { type: 'string' },
          },
          required: [
            'prompt',
            'options',
            'correctIndex',
            'trapType',
            'trapNoteVi',
            'explanationVi',
          ],
        },
      },
    },
    required: ['questions'],
  };

  try {
    let rawJsonText = '';
    let providerLabel = getActiveProviderLabel(ai);
    if (ai.provider === 'gemini') {
      const res = await callGemini(ai, {
        system_instruction: 'Bạn là chuyên gia biên soạn đề thi TOEIC ETS chuẩn mực quốc tế.',
        input: generationPrompt,
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: jsonSchema,
        },
      });
      rawJsonText = res.text;
      providerLabel = `Gemini (${res.model})`;
    } else {
      rawJsonText = await callOpenAiCompatible(
        ai,
        [
          {
            role: 'system',
            content:
              'Bạn là chuyên gia biên soạn đề thi TOEIC ETS. Chỉ trả về JSON object hợp lệ theo yêu cầu.',
          },
          {
            role: 'user',
            content: `${generationPrompt}\n\nJSON phải đúng schema sau (giữ nguyên tên khóa, correctIndex đếm từ 0):\n${JSON.stringify(jsonSchema)}`,
          },
        ],
        true
      );
    }

    const cleaned = rawJsonText
      .replace(/^```json\s*/i, '')
      .replace(/```$/i, '')
      .trim();
    const parsed = JSON.parse(cleaned) as RawGeneratedPayload;
    const stamp = Date.now();
    const expectedOptLen = numericPart === 2 ? 3 : 4;
    const groupId = isGrouped ? `ai-grp-${stamp}` : undefined;
    const startNumber = 220 + appState.customQuestions.length + 1;

    const validQuestions: Question[] = [];
    (parsed.questions ?? []).forEach((item, idx) => {
      if (!item.prompt || !Array.isArray(item.options) || item.options.length !== expectedOptLen) {
        return;
      }
      const cleanOptions = item.options.map((o) => String(o).trim()).filter(Boolean);
      if (cleanOptions.length !== expectedOptLen) return;
      // Đáp án không hợp lệ thì bỏ câu, không đoán bừa là A.
      if (
        typeof item.correctIndex !== 'number' ||
        !Number.isInteger(item.correctIndex) ||
        item.correctIndex < 0 ||
        item.correctIndex >= expectedOptLen
      ) {
        return;
      }
      const correctIndex = item.correctIndex;

      // Mô hình AI cũng hay để đáp án ở A/B -> xáo phương án cố định theo id.
      validQuestions.push(balanceQuestion({
        id: `ai-gen-${stamp}-${idx}`,
        testId: 'ai-generated',
        part: numericPart,
        number: startNumber + validQuestions.length,
        ...(groupId ? { groupId } : {}),
        prompt: item.prompt.trim(),
        options: cleanOptions,
        correctIndex,
        trapType: normalizeTrapType(item.trapType),
        trapNoteVi: (item.trapNoteVi ?? 'Đối chiếu ngữ cảnh và loại trừ bẫy gây nhiễu.').trim(),
        explanationVi: (item.explanationVi ?? 'Xem lại từ khóa và cấu trúc ngữ pháp.').trim(),
        ...(numericPart === 2
          ? {
              audioLines: [
                { speaker: 'Woman', accent: 'US', text: (item.spokenLine || item.prompt).trim() },
                { speaker: 'Man', accent: 'US', text: `A: ${cleanOptions[0]}` },
                { speaker: 'Man', accent: 'US', text: `B: ${cleanOptions[1]}` },
                { speaker: 'Man', accent: 'US', text: `C: ${cleanOptions[2]}` },
              ],
            }
          : {}),
      }));
    });

    if (validQuestions.length === 0) {
      throw new Error('JSON trả về không chứa câu hỏi hợp lệ.');
    }

    const groups: QuestionGroup[] = [];
    if (groupId && (numericPart === 3 || numericPart === 4 || numericPart === 6 || numericPart === 7)) {
      const audioLines: AudioLine[] | undefined =
        numericPart === 3 || numericPart === 4
          ? (parsed.audioLines ?? [])
              .filter((l) => l?.text)
              .map((l) => ({
                speaker: normalizeSpeaker(l.speaker),
                accent: l.accent === 'UK' || l.accent === 'AU' ? l.accent : 'US',
                text: String(l.text).trim(),
              }))
          : undefined;

      const documents: ReadingDocument[] | undefined =
        numericPart === 6 || numericPart === 7
          ? (parsed.documents ?? [])
              .filter((d) => d?.title && Array.isArray(d.paragraphs) && d.paragraphs.length > 0)
              .map((d, dIdx) => ({
                id: `${groupId}-doc-${dIdx}`,
                docType: normalizeDocType(d.docType),
                title: String(d.title).trim(),
                meta: Array.isArray(d.meta) ? d.meta.map(String) : undefined,
                paragraphs: d.paragraphs!.map(String),
              }))
          : undefined;

      if ((numericPart === 3 || numericPart === 4) && (!audioLines || audioLines.length === 0)) {
        throw new Error('Thiếu lời thoại audioLines cho bài nghe Part 3/4.');
      }
      if ((numericPart === 6 || numericPart === 7) && (!documents || documents.length === 0)) {
        throw new Error('Thiếu văn bản documents cho bài đọc Part 6/7.');
      }

      groups.push({
        id: groupId,
        testId: 'ai-generated',
        part: numericPart,
        title: parsed.groupTitle?.trim() || `Cụm câu hỏi AI Part ${numericPart}`,
        contextVi: parsed.contextVi?.trim(),
        audioLines,
        documents,
        questionIds: validQuestions.map((q) => q.id),
      });
    }

    return {
      questions: validQuestions,
      groups,
      providerLabel,
      noteVi: `Đã sinh mới ${validQuestions.length} câu (${effectivePart === '7-triple' ? 'Đoạn ba Part 7' : effectivePart === '7-double' ? 'Đoạn kép Part 7' : `Part ${numericPart}`}) bằng ${providerLabel} và lưu vào kho luyện tập.`,
    };
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : String(err);
    const local = generateLocalAdaptiveSet(part, count, profile, appState, questionMap, groupMap);
    return {
      ...local,
      providerLabel: 'AI Cục Bộ (Fallback)',
      noteVi: `Không sinh được từ Cloud AI (${errMsg}). Đã tự động dùng bộ thích ứng cục bộ ${local.questions.length} câu.`,
    };
  }
}

export async function generateVocabAiDeepDive(
  card: VocabCard,
  ai: AiConfig
): Promise<{ text: string; providerLabel: string }> {
  if (!hasActiveCloudAi(ai)) {
    return {
      text: buildLocalVocabDeepDive(card),
      providerLabel: 'AI Cục Bộ',
    };
  }

  const isC1 = card.category.startsWith('C1');
  const prompt = `Với ${isC1 ? 'từ vựng mức C1' : 'từ vựng TOEIC'} "${card.term}" (${card.pos}, nghĩa: ${card.meaningVi}), hãy cung cấp ngắn gọn bằng tiếng Việt:
1) 2 collocations ${isC1 ? 'dùng được khi viết và nói học thuật hoặc trang trọng' : 'hay gặp trong đề TOEIC Part 5/7'}
2) 1 bẫy dễ nhầm (từ gần nghĩa hoặc sai giới từ)
3) 1 câu ví dụ mới kèm dịch ngắn.`;

  try {
    if (ai.provider === 'gemini') {
      const { text, model } = await callGemini(ai, { input: prompt, store: false });
      if (!text) throw new Error('Mô hình không trả về nội dung.');
      return { text, providerLabel: `Gemini (${model})` };
    }
    const txt = await callOpenAiCompatible(ai, [{ role: 'user', content: prompt }]);
    return { text: txt, providerLabel: `BYOK (${ai.customModel})` };
  } catch {
    return {
      text: buildLocalVocabDeepDive(card),
      providerLabel: 'AI Cục Bộ (Fallback)',
    };
  }
}

// ---------------------------------------------------------------------------
// AI giải thích câu làm sai
// ---------------------------------------------------------------------------

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

function buildQuestionContext(question: Question, group?: QuestionGroup): string {
  const parts: string[] = [];
  const audio = question.audioLines ?? group?.audioLines;
  if (audio && audio.length > 0) {
    parts.push(`[Transcript audio]\n${audio.map((l) => `${l.speaker}: ${l.text}`).join('\n')}`);
  }
  if (group?.graphic) {
    const g = group.graphic;
    const table = [...(g.headers ? [g.headers.join(' | ')] : []), ...(g.rows ?? []).map((r) => r.join(' | ')), ...(g.notes ?? [])];
    parts.push(`[${g.kind}: ${g.title}${g.subtitle ? ` — ${g.subtitle}` : ''}]\n${table.join('\n')}`);
  }
  if (group?.documents && group.documents.length > 0) {
    parts.push(
      group.documents
        .map((d) => `[${d.docType}: ${d.title}]\n${[...(d.meta ?? []), ...d.paragraphs].join('\n')}`)
        .join('\n\n')
    );
  }
  return parts.join('\n\n');
}

/** Lời giải thích dựng từ dữ liệu có sẵn khi chưa bật Gemini/BYOK hoặc gọi AI lỗi. */
export function buildLocalMistakeExplanation(question: Question, chosenIndex: number | undefined): string {
  const correctLetter = OPTION_LETTERS[question.correctIndex];
  const lines: string[] = [];
  if (chosenIndex === undefined) {
    lines.push('### Câu này bạn bỏ trống (hoặc chưa ghi nhận lựa chọn)');
    lines.push(`- Dạng bẫy: **${question.trapType}** — ${question.trapNoteVi}`);
  } else {
    lines.push(`### Vì sao (${OPTION_LETTERS[chosenIndex]}) chưa đúng`);
    lines.push(`- Bạn chọn: *${question.options[chosenIndex]}*`);
    lines.push(`- Dạng bẫy: **${question.trapType}** — ${question.trapNoteVi}`);
  }
  lines.push(`### Vì sao (${correctLetter}) đúng`);
  lines.push(`- *${question.options[question.correctIndex]}*`);
  lines.push(`- ${question.explanationVi}`);
  if (question.keyVocab && question.keyVocab.length > 0) {
    lines.push('### Từ vựng cần nhớ');
    for (const v of question.keyVocab) lines.push(`- **${v.term}**: ${v.meaningVi}`);
  }
  lines.push(
    '\n*(Đây là giải thích có sẵn trong đề. Nhập khóa Gemini trong Cài đặt để AI phân tích riêng lựa chọn của bạn.)*'
  );
  return lines.join('\n');
}

export async function explainMistakeWithAi(params: {
  ai: AiConfig;
  question: Question;
  group?: QuestionGroup;
  chosenIndex: number | undefined;
}): Promise<{ text: string; providerLabel: string; fromCloud: boolean }> {
  const { ai, question, group, chosenIndex } = params;
  if (!hasActiveCloudAi(ai)) {
    return { text: buildLocalMistakeExplanation(question, chosenIndex), providerLabel: 'AI Cục Bộ', fromCloud: false };
  }

  const chosenText =
    chosenIndex === undefined
      ? 'Không rõ học viên chọn gì (có thể bỏ trống): hãy phân tích các phương án nhiễu dễ bị chọn nhất.'
      : `Học viên chọn: ${OPTION_LETTERS[chosenIndex]}. ${question.options[chosenIndex]}`;
  const context = buildQuestionContext(question, group);
  const systemInstruction = [
    'Bạn là giáo viên luyện thi TOEIC Listening & Reading, giải thích bằng tiếng Việt, ngắn gọn, đúng trọng tâm.',
    'Dữ liệu câu hỏi và đáp án đúng đã được kiểm duyệt: KHÔNG được đổi đáp án đúng.',
    'Trả lời bằng Markdown đơn giản (### tiêu đề, gạch đầu dòng, **đậm**), tối đa khoảng 220 từ, theo đúng 5 mục:',
    '### Vì sao bạn chọn sai — đoán lý do học viên bị lừa (bẫy gì, nghe/đọc nhầm chỗ nào) và chỉ ra điểm sai cụ thể của phương án đã chọn.',
    '### Vì sao đáp án đúng — trích câu/cụm từ làm bằng chứng trong transcript/văn bản (nếu có) và giải thích.',
    '### Điểm ngữ pháp / kỹ năng — quy tắc cần nhớ, kèm 1 ví dụ ngắn.',
    '### Từ vựng — 2–4 từ/cụm quan trọng: từ (loại từ): nghĩa tiếng Việt.',
    '### Mẹo lần sau — 1 câu hành động cụ thể khi gặp dạng câu này.',
  ].join('\n');
  const input = [
    `[Part ${question.part} • Dạng bẫy: ${question.trapType}]`,
    context,
    `[Câu hỏi] ${question.prompt}`,
    `[Phương án]\n${question.options.map((o, i) => `${OPTION_LETTERS[i]}. ${o}`).join('\n')}`,
    `[Đáp án đúng] ${OPTION_LETTERS[question.correctIndex]}`,
    `[${chosenText}]`,
    `[Ghi chú của đề] ${question.explanationVi} | Bẫy: ${question.trapNoteVi}`,
  ]
    .filter(Boolean)
    .join('\n\n');

  try {
    if (ai.provider === 'gemini') {
      const { text, model } = await callGemini(ai, {
        system_instruction: systemInstruction,
        input,
        store: false,
      });
      if (!text) throw new Error('Mô hình không trả về nội dung.');
      return { text, providerLabel: `Gemini (${model})`, fromCloud: true };
    }
    const text = await callOpenAiCompatible(ai, [
      { role: 'system', content: systemInstruction },
      { role: 'user', content: input },
    ]);
    return { text, providerLabel: `BYOK (${ai.customModel})`, fromCloud: true };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return {
      text: `${buildLocalMistakeExplanation(question, chosenIndex)}\n\n*(Không gọi được AI: ${msg})*`,
      providerLabel: 'AI Cục Bộ (dự phòng)',
      fromCloud: false,
    };
  }
}

/**
 * Chấm bài Speaking/Writing theo rubric TOEIC (điểm từng câu) và gợi ý sửa.
 * Speaking được chấm qua bản chép lời (máy nhận diện giọng nói), nên phát âm chỉ đánh giá gián tiếp.
 */
export async function scoreSpeakingWritingWithAi(params: {
  ai: AiConfig;
  task: SwTaskMeta;
  prompt: SwPrompt;
  response: string;
  /** Số giây đã dùng để nói/viết. */
  usedSec?: number;
}): Promise<SwFeedback> {
  const { ai, task, prompt, response, usedSec } = params;
  const local = scoreSwLocally(task, prompt, response);
  if (!hasActiveCloudAi(ai) || !response.trim()) return local;

  const isSpeaking = task.skill === 'speaking';
  const systemInstruction = [
    `Bạn là giám khảo chấm TOEIC ${isSpeaking ? 'Speaking' : 'Writing'} được ETS đào tạo, phản hồi bằng tiếng Việt cho học viên người Việt mục tiêu 850 L&R.`,
    `Dạng câu: ${task.titleVi} (${task.examQuestionsVi}). Thang điểm câu này: 0–${task.maxScore}. Tiêu chí: ${task.rubricVi}`,
    isSpeaking
      ? 'Bài nói được đưa vào dưới dạng bản chép lời tự động: lỗi chính tả hoặc từ lạ có thể do máy nhận diện sai, đừng trừ điểm ngữ pháp vì lỗi đó; nếu nhiều từ bị nhận sai thì đó là dấu hiệu phát âm chưa rõ.'
      : 'Chấm đúng như giám khảo Writing: chú ý hoàn thành nhiệm vụ, ngữ pháp, từ vựng, bố cục.',
    'Chỉ trả về MỘT JSON object hợp lệ, không thêm chữ nào khác, theo đúng khóa:',
    '{"score": số nguyên, "summaryVi": "1–2 câu nhận xét chung", "criteria": [{"nameVi": "tên tiêu chí", "commentVi": "nhận xét cụ thể"}], "corrections": [{"original": "đoạn nguyên văn của học viên", "better": "cách viết/nói đúng hoặc tự nhiên hơn", "whyVi": "giải thích ngắn"}], "improved": "bài mẫu cải thiện bằng tiếng Anh, giữ ý của học viên, đúng độ dài đề yêu cầu", "tipsVi": ["mẹo hành động cụ thể"]}',
    'criteria: 3–5 mục. corrections: tối đa 8 lỗi quan trọng nhất (original phải trích đúng nguyên văn). tipsVi: 2–3 mục.',
  ].join('\n');
  const input = [
    prompt.material ? `[Tài liệu / bối cảnh]\n${prompt.material}` : '',
    `[Đề]\n${prompt.prompt}`,
    prompt.keywords ? `[Từ bắt buộc] ${prompt.keywords.join(' / ')}` : '',
    `[Thời gian cho phép] ${task.responseSec} giây${usedSec !== undefined ? ` • học viên dùng ${usedSec} giây` : ''}`,
    local.readAloudAccuracy !== undefined ? `[Máy đối chiếu từng từ với đoạn gốc] khớp ${local.readAloudAccuracy}%` : '',
    `[Bài làm của học viên]\n${response.trim()}`,
  ]
    .filter(Boolean)
    .join('\n\n');

  try {
    let raw: string;
    let providerLabel: string;
    if (ai.provider === 'gemini') {
      const res = await callGemini(ai, {
        system_instruction: systemInstruction,
        input,
        store: false,
      });
      raw = res.text;
      if (!raw) throw new Error('Mô hình không trả về nội dung.');
      providerLabel = `Gemini (${res.model})`;
    } else {
      raw = await callOpenAiCompatible(
        ai,
        [
          { role: 'system', content: systemInstruction },
          { role: 'user', content: input },
        ],
        true
      );
      providerLabel = `BYOK (${ai.customModel})`;
    }
    const parsed = parseSwFeedbackJson(raw, task);
    return { ...parsed, providerLabel, fromCloud: true, readAloudAccuracy: local.readAloudAccuracy };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return {
      ...local,
      providerLabel: 'AI Cục Bộ (dự phòng)',
      summaryVi: `${local.summaryVi} Không gọi được AI đám mây: ${msg}`,
    };
  }
}
