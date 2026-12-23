import type {
  AudioLine,
  GraphicTable,
  ImportedExam,
  Question,
  QuestionGroup,
  ReadingDocument,
  ToeicPart,
  TrapType,
} from '../types/toeic';

export type AnswerSheetPreset =
  | 'ets-full-200'
  | 'ets-listening-100'
  | 'ets-reading-100'
  | 'custom-auto';

const LETTER_TO_INDEX: Record<string, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const VALID_TRAPS = new Set<TrapType>([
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
]);

/**
 * Parses flexible ETS answer key text such as:
 * - "1A 2B 3C 4D"
 * - "1. A\n2. B\n3. C"
 * - "1-A, 2:B, 3)C"
 * - "101. (A) 102. (B)" (đáp án phần Đọc đánh số từ 101: truyền startNumber = 101)
 * - "ABCDA BCD..."
 */
export function parseAnswerKeyText(
  raw: string,
  startNumber = 1
): { answers: number[]; errors: string[] } {
  const cleaned = raw.trim().toUpperCase();
  if (!cleaned) {
    return { answers: [], errors: ['Vui lòng nhập hoặc dán chuỗi đáp án chuẩn (A/B/C/D).'] };
  }

  // First try numbered pairs like "1A", "1. A", "1: B", "1) C", "1-D", "1. (A)"
  const numberedMatches = [...cleaned.matchAll(/(\d{1,3})\s*[.):\-–]?\s*\(?([ABCD])(?![A-Z])/g)];
  if (numberedMatches.length >= 3) {
    const byNum = new Map<number, number>();
    let maxNum = 0;
    for (const match of numberedMatches) {
      const num = Number(match[1]);
      const letter = match[2];
      if (num >= 1 && num <= 200 && letter in LETTER_TO_INDEX) {
        byNum.set(num, LETTER_TO_INDEX[letter]);
        if (num > maxNum) maxNum = num;
      }
    }
    const answers: number[] = [];
    const missing: number[] = [];
    // Đề chỉ có phần Đọc: đáp án có thể đánh số 101–200 (như sách) hoặc 1–100.
    const first = byNum.size > 0 && Math.min(...byNum.keys()) >= startNumber ? startNumber : 1;
    for (let i = first; i <= maxNum; i++) {
      const val = byNum.get(i);
      if (val === undefined) {
        missing.push(i);
        answers.push(0);
      } else {
        answers.push(val);
      }
    }
    const errors: string[] = [];
    if (missing.length > 0) {
      errors.push(
        `Thiếu đáp án ở ${missing.length} câu (${missing.slice(0, 8).join(', ')}${missing.length > 8 ? '...' : ''}). Hệ thống tạm đặt A — bạn nên bổ sung trước khi lưu.`
      );
    }
    return { answers, errors };
  }

  // Fallback: extract raw A/B/C/D tokens ignoring separators/numbers
  const lettersOnly = cleaned.replace(/[^ABCD]/g, '');
  if (lettersOnly.length === 0) {
    return {
      answers: [],
      errors: ['Không nhận diện được ký tự đáp án A, B, C, D nào. Hãy kiểm tra lại định dạng.'],
    };
  }
  const capped = lettersOnly.slice(0, 200);
  return {
    answers: [...capped].map((ch) => LETTER_TO_INDEX[ch]),
    errors: [],
  };
}

/**
 * Standard ETS 200-question TOEIC L&R part mapping:
 * Part 1: 1–6 | Part 2: 7–31 | Part 3: 32–70 | Part 4: 71–100
 * Part 5: 101–130 | Part 6: 131–146 | Part 7: 147–200
 */
export function inferToeicPartForNumber(
  questionNumber: number,
  preset: AnswerSheetPreset,
  totalCount: number
): ToeicPart {
  if (preset === 'ets-reading-100') {
    const offset = questionNumber <= 100 ? questionNumber + 100 : questionNumber;
    if (offset <= 130) return 5;
    if (offset <= 146) return 6;
    return 7;
  }

  if (preset === 'ets-listening-100' || preset === 'ets-full-200' || totalCount >= 100) {
    if (questionNumber <= 6) return 1;
    if (questionNumber <= 31) return 2;
    if (questionNumber <= 70) return 3;
    if (questionNumber <= 100) return 4;
    if (questionNumber <= 130) return 5;
    if (questionNumber <= 146) return 6;
    return 7;
  }

  // Custom mini set (< 100 questions): proportionally map Listening (first half) & Reading (second half)
  const ratio = questionNumber / Math.max(1, totalCount);
  if (ratio <= 0.12) return 1;
  if (ratio <= 0.3) return 2;
  if (ratio <= 0.44) return 3;
  if (ratio <= 0.52) return 4;
  if (ratio <= 0.7) return 5;
  if (ratio <= 0.8) return 6;
  return 7;
}

export function buildAnswerSheetExam(params: {
  title: string;
  subtitle?: string;
  preset: AnswerSheetPreset;
  durationMinutes: number;
  answers: number[];
  audioMediaId?: string;
  audioFileName?: string;
  pdfMediaId?: string;
  pdfFileName?: string;
}): { exam: ImportedExam; questions: Question[]; groups: QuestionGroup[] } {
  const examId = `ets-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const startNumber = params.preset === 'ets-reading-100' ? 101 : 1;

  const questions: Question[] = params.answers.map((correctIdx, idx) => {
    const displayNum = startNumber + idx;
    const part = inferToeicPartForNumber(idx + 1, params.preset, params.answers.length);
    const isPart2 = part === 2;
    const options = isPart2
      ? ['(A) Phương án A', '(B) Phương án B', '(C) Phương án C']
      : ['(A) Phương án A', '(B) Phương án B', '(C) Phương án C', '(D) Phương án D'];
    const safeCorrect = Math.min(Math.max(0, correctIdx), options.length - 1);

    return {
      id: `${examId}-q-${displayNum}`,
      testId: 'imported-ets',
      part,
      number: displayNum,
      prompt: `Câu ${displayNum} — Part ${part} (Xem đề ETS trên khung PDF bên trái hoặc sách giấy, nghe Audio MP3 ở thanh trên cùng và chọn đáp án)`,
      options,
      correctIndex: safeCorrect,
      explanationVi: `Đáp án chuẩn ETS cho câu ${displayNum} (Part ${part}) là (${['A', 'B', 'C', 'D'][safeCorrect]}). Hãy mở lại đúng đoạn audio hoặc đề gốc để phân tích bẫy nếu bạn làm sai câu này.`,
      trapType: part <= 2 ? 'Similar Sound' : part <= 4 ? 'Paraphrase' : part === 5 ? 'Grammar & Tense' : 'Cross-Reference',
      trapNoteVi: 'Đối chiếu trực tiếp với đáp án gốc ETS và ghi chú từ vựng mới vào sổ ôn tập.',
    };
  });

  const exam: ImportedExam = {
    id: examId,
    title: params.title.trim() || 'Đề ETS Tự Nạp',
    subtitle:
      params.subtitle?.trim() ||
      `Phiếu làm bài chuẩn ETS (${questions.length} câu)${params.audioFileName ? ` • Audio: ${params.audioFileName}` : ''}${params.pdfFileName ? ` • PDF: ${params.pdfFileName}` : ''}`,
    createdAt: new Date().toISOString(),
    durationMinutes: Math.max(5, Math.min(240, params.durationMinutes)),
    questionIds: questions.map((q) => q.id),
    audioMediaId: params.audioMediaId,
    audioFileName: params.audioFileName,
    pdfMediaId: params.pdfMediaId,
    pdfFileName: params.pdfFileName,
    kind: 'answer-sheet',
  };

  return { exam, questions, groups: [] };
}

interface RawImportedJson {
  title?: string;
  subtitle?: string;
  durationMinutes?: number;
  groups?: Array<{
    id?: string;
    part?: number;
    title?: string;
    contextVi?: string;
    audioStartSec?: number;
    audioEndSec?: number;
    audioLines?: AudioLine[];
    graphic?: GraphicTable;
    documents?: ReadingDocument[];
    questionIds?: string[];
  }>;
  questions?: Array<{
    id?: string;
    part?: number;
    number?: number;
    groupId?: string;
    audioStartSec?: number;
    audioEndSec?: number;
    audioLines?: AudioLine[];
    prompt?: string;
    options?: string[];
    correctIndex?: number;
    correctLetter?: string;
    explanationVi?: string;
    trapType?: string;
    trapNoteVi?: string;
  }>;
}

export function parseFullJsonExam(
  rawJson: string,
  metaOverrides: {
    title?: string;
    durationMinutes?: number;
    audioMediaId?: string;
    audioFileName?: string;
    pdfMediaId?: string;
    pdfFileName?: string;
  }
): { exam: ImportedExam; questions: Question[]; groups: QuestionGroup[] } {
  let parsed: RawImportedJson;
  try {
    parsed = JSON.parse(rawJson) as RawImportedJson;
  } catch {
    throw new Error('File JSON không đúng cú pháp. Hãy kiểm tra dấu ngoặc hoặc tải file JSON mẫu để đối chiếu.');
  }

  if (!parsed || !Array.isArray(parsed.questions) || parsed.questions.length === 0) {
    throw new Error('JSON phải có mảng "questions" chứa ít nhất 1 câu hỏi.');
  }

  const examId = `ets-json-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const groupIdMap = new Map<string, string>();
  const groups: QuestionGroup[] = [];

  if (Array.isArray(parsed.groups)) {
    for (let i = 0; i < parsed.groups.length; i++) {
      const rg = parsed.groups[i];
      const rawId = rg.id || `g-${i + 1}`;
      const newGroupId = `${examId}-${rawId}`;
      groupIdMap.set(rawId, newGroupId);
      const partVal = rg.part === 3 || rg.part === 4 || rg.part === 6 || rg.part === 7 ? rg.part : 7;
      groups.push({
        id: newGroupId,
        testId: 'imported-ets',
        part: partVal,
        title: rg.title || `Nhóm câu hỏi ${i + 1}`,
        contextVi: rg.contextVi,
        audioStartSec: typeof rg.audioStartSec === 'number' ? rg.audioStartSec : undefined,
        audioEndSec: typeof rg.audioEndSec === 'number' ? rg.audioEndSec : undefined,
        audioLines: Array.isArray(rg.audioLines) ? rg.audioLines : undefined,
        graphic: rg.graphic,
        documents: Array.isArray(rg.documents) ? rg.documents : undefined,
        questionIds: [],
      });
    }
  }

  const groupLookup = new Map(groups.map((g) => [g.id, g]));
  const questions: Question[] = [];

  for (let i = 0; i < parsed.questions.length; i++) {
    const rq = parsed.questions[i];
    const partNum = Number(rq.part);
    const safePart: ToeicPart =
      partNum >= 1 && partNum <= 7 ? (partNum as ToeicPart) : 5;
    const options =
      Array.isArray(rq.options) && rq.options.length >= 3
        ? rq.options.slice(0, 4).map(String)
        : safePart === 2
          ? ['(A)', '(B)', '(C)']
          : ['(A)', '(B)', '(C)', '(D)'];

    let correctIdx = 0;
    if (typeof rq.correctIndex === 'number' && rq.correctIndex >= 0 && rq.correctIndex < options.length) {
      correctIdx = rq.correctIndex;
    } else if (typeof rq.correctLetter === 'string') {
      const mapped = LETTER_TO_INDEX[rq.correctLetter.trim().toUpperCase()];
      if (mapped !== undefined && mapped < options.length) correctIdx = mapped;
    }

    const mappedGroupId = rq.groupId ? groupIdMap.get(rq.groupId) : undefined;
    const qId = `${examId}-q-${i + 1}`;
    const trapType: TrapType =
      rq.trapType && VALID_TRAPS.has(rq.trapType as TrapType)
        ? (rq.trapType as TrapType)
        : 'Paraphrase';

    const question: Question = {
      id: qId,
      testId: 'imported-ets',
      part: safePart,
      number: typeof rq.number === 'number' ? rq.number : i + 1,
      groupId: mappedGroupId,
      audioStartSec: typeof rq.audioStartSec === 'number' ? rq.audioStartSec : undefined,
      audioEndSec: typeof rq.audioEndSec === 'number' ? rq.audioEndSec : undefined,
      audioLines: Array.isArray(rq.audioLines) ? rq.audioLines : undefined,
      prompt: rq.prompt?.trim() || `Câu ${i + 1} (Part ${safePart})`,
      options,
      correctIndex: correctIdx,
      explanationVi:
        rq.explanationVi?.trim() ||
        `Đáp án đúng là (${['A', 'B', 'C', 'D'][correctIdx]}).`,
      trapType,
      trapNoteVi:
        rq.trapNoteVi?.trim() || 'Đối chiếu với audio/văn bản gốc để nắm chắc bẫy.',
    };

    questions.push(question);
    if (mappedGroupId) {
      groupLookup.get(mappedGroupId)?.questionIds.push(qId);
    }
  }

  const exam: ImportedExam = {
    id: examId,
    title: metaOverrides.title?.trim() || parsed.title?.trim() || 'Đề ETS JSON Tự Nạp',
    subtitle:
      parsed.subtitle?.trim() ||
      `Bộ đề JSON tùy chỉnh (${questions.length} câu)${metaOverrides.audioFileName ? ` • Audio: ${metaOverrides.audioFileName}` : ''}`,
    createdAt: new Date().toISOString(),
    durationMinutes:
      metaOverrides.durationMinutes ||
      (typeof parsed.durationMinutes === 'number' ? parsed.durationMinutes : Math.max(15, Math.ceil(questions.length * 0.6))),
    questionIds: questions.map((q) => q.id),
    audioMediaId: metaOverrides.audioMediaId,
    audioFileName: metaOverrides.audioFileName,
    pdfMediaId: metaOverrides.pdfMediaId,
    pdfFileName: metaOverrides.pdfFileName,
    kind: 'json-full',
  };

  return { exam, questions, groups };
}

export function buildSampleEtsJsonTemplate(): string {
  const sample = {
    title: 'ETS 2024 — Mini Sample (Có mốc thời gian MP3)',
    subtitle: 'File mẫu cấu trúc đề ETS JSON kèm mốc giây Audio MP3 và đoạn đọc Part 7',
    durationMinutes: 20,
    groups: [
      {
        id: 'p3-sample-1',
        part: 3,
        title: 'Hội thoại Part 3 (Câu 1–3)',
        audioStartSec: 12,
        audioEndSec: 58,
      },
      {
        id: 'p7-sample-1',
        part: 7,
        title: 'Đoạn đọc Part 7 (Câu 4–5)',
        documents: [
          {
            id: 'doc-1',
            docType: 'Email',
            title: 'Warehouse Relocation Schedule',
            meta: ['To: All Distribution Staff', 'From: Operations Director', 'Date: May 14'],
            paragraphs: [
              'Please be advised that our regional warehouse will move to the Harbor Industrial Park on June 2. All inventory audits must be completed by May 28 so that freight carriers can begin loading.',
              'Staff members needing shuttle passes from the downtown station should register with Human Resources no later than Friday at 4:00 P.M.',
            ],
          },
        ],
      },
    ],
    questions: [
      {
        part: 2,
        number: 1,
        audioStartSec: 0,
        prompt: 'Where will the quarterly sales review take place?',
        options: [
          'In Conference Room B on the third floor.',
          'Every Friday afternoon.',
          'Yes, the report was reviewed.',
        ],
        correctLetter: 'A',
        explanationVi: 'Câu hỏi Where → trả lời địa điểm (Conference Room B).',
        trapType: 'Similar Sound',
        trapNoteVi: 'Cẩn thận bẫy lặp từ "review / reviewed" ở phương án C.',
      },
      {
        part: 3,
        number: 2,
        groupId: 'p3-sample-1',
        prompt: 'What problem do the speakers mention?',
        options: [
          'A shipment was delayed at customs.',
          'A projector cable is missing.',
          'A hotel reservation was canceled.',
          'An invoice contains a billing error.',
        ],
        correctLetter: 'A',
        explanationVi: 'Người nói đề cập lô hàng bị giữ lại ở khâu hải quan.',
        trapType: 'Paraphrase',
        trapNoteVi: 'Nghe kỹ từ đồng nghĩa của delayed / held up.',
      },
      {
        part: 5,
        number: 3,
        prompt: 'Had the supplier notified us earlier, we ________ an alternative carrier.',
        options: ['arrange', 'would arrange', 'would have arranged', 'had arranged'],
        correctLetter: 'C',
        explanationVi: 'Đảo ngữ câu điều kiện loại 3 (Had + S + V3, S + would have + V3).',
        trapType: 'Grammar & Tense',
        trapNoteVi: 'Nhận diện "Had + S + V3" ở đầu câu là điều kiện loại 3.',
      },
      {
        part: 7,
        number: 4,
        groupId: 'p7-sample-1',
        prompt: 'What must be finished by May 28?',
        options: [
          'Shuttle pass distribution',
          'Inventory audits',
          'Freight carrier hiring',
          'Building inspections',
        ],
        correctLetter: 'B',
        explanationVi: 'Đoạn 1 nêu rõ: "All inventory audits must be completed by May 28".',
        trapType: 'Paraphrase',
        trapNoteVi: 'finished = completed.',
      },
      {
        part: 7,
        number: 5,
        groupId: 'p7-sample-1',
        prompt: 'Who should employees contact for commuter shuttle passes?',
        options: [
          'The Operations Director',
          'Freight carriers',
          'Human Resources',
          'Downtown station attendants',
        ],
        correctLetter: 'C',
        explanationVi: 'Đoạn 2: "register with Human Resources no later than Friday at 4:00 P.M."',
        trapType: 'Distractor Detail',
        trapNoteVi: 'Không nhầm người gửi email (Operations Director) với phòng phụ trách đăng ký (HR).',
      },
    ],
  };
  return JSON.stringify(sample, null, 2);
}
