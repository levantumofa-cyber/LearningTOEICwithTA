import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bot,
  Mic,
  MicOff,
  Play,
  Send,
  Settings,
  Sparkles,
  Trash2,
  Volume2,
  Wand2,
} from 'lucide-react';
import type { AiChatMessage, AppState, Question, QuestionGroup, SessionDraft } from '../types/toeic';
import { askAiTutor, generateAiQuestions, getActiveProviderLabel } from '../utils/aiClient';
import { analyzeLearnerProfile, type AiGeneratorPart } from '../utils/aiCoach';
import { WeaknessDrillCard } from './WeaknessDrillCard';
import {
  SHADOWING_SENTENCES,
  alignShadowingText,
  isSpeechRecognitionSupported,
  startShadowingRecognition,
  type ShadowingResult,
} from '../utils/shadowing';
import { toeicSpeech } from '../utils/speech';
import { RichText } from './RichText';
import { SpeakingWritingLab } from './SpeakingWritingLab';

export type AiHubSubTab = 'tutor' | 'generator' | 'shadowing' | 'speaking';

interface AiHubViewProps {
  appState: AppState;
  questionMap: Map<string, Question>;
  groupMap: Map<string, QuestionGroup>;
  initialSubTab: AiHubSubTab;
  contextQuestionId: string | null;
  onClearContextQuestion: () => void;
  onUpdateChatHistory: (messages: AiChatMessage[]) => void;
  onSaveCustomContent: (questions: Question[], groups: QuestionGroup[]) => void;
  onClearCustomQuestions: () => void;
  savedDraft?: SessionDraft | null;
  onResumeDraft?: () => void;
  onLaunchQuestions: (label: string, questionIds: string[]) => void;
  onOpenSettings: () => void;
}

const QUICK_PROMPTS = [
  'Phân tích điểm yếu hiện tại và bẫy tôi hay sai nhất',
  'Mẹo phân biệt Despite / Notwithstanding vs Although trong Part 5',
  'Cách tránh bẫy đồng âm & câu trả lời gián tiếp ở Part 2',
  'Chiến lược chia thời gian Part 5–6–7 để đạt 850+',
];

const TOPIC_PRESETS = [
  'Kinh doanh & Hợp đồng',
  'Tài chính & Hóa đơn',
  'Logistics & Vận hành',
  'Nhân sự & Họp hành',
];

export const AiHubView: React.FC<AiHubViewProps> = ({
  appState,
  questionMap,
  groupMap,
  initialSubTab,
  contextQuestionId,
  onClearContextQuestion,
  onUpdateChatHistory,
  onSaveCustomContent,
  onClearCustomQuestions,
  savedDraft,
  onResumeDraft,
  onLaunchQuestions,
  onOpenSettings,
}) => {
  const [subTab, setSubTab] = useState<AiHubSubTab>(initialSubTab);

  // Tutor Chat state
  const [chatInput, setChatInput] = useState('');
  const [chatBusy, setChatBusy] = useState(false);
  const [geminiInteractionId, setGeminiInteractionId] = useState<string | undefined>(undefined);

  // Generator state
  const [genPart, setGenPart] = useState<AiGeneratorPart>('auto');
  const [genDifficulty, setGenDifficulty] = useState<'750-850' | '850-950'>('850-950');
  const [genTopic, setGenTopic] = useState('Kinh doanh & Hợp đồng');
  const [genCount, setGenCount] = useState<3 | 5>(3);
  const [genBusy, setGenBusy] = useState(false);
  const [generatedBatch, setGeneratedBatch] = useState<Question[]>([]);
  const [generatedGroupTitle, setGeneratedGroupTitle] = useState<string | null>(null);
  const [genStatusNote, setGenStatusNote] = useState<string | null>(null);

  // Shadowing state
  const [selectedSentenceId, setSelectedSentenceId] = useState(SHADOWING_SENTENCES[0].id);
  const [shadowSpeed, setShadowSpeed] = useState<0.85 | 1 | 1.15>(appState.settings.defaultSpeed);
  const [spokenText, setSpokenText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [micMessage, setMicMessage] = useState<string | null>(null);
  const [shadowResult, setShadowResult] = useState<ShadowingResult | null>(null);
  const stopRecRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  useEffect(() => {
    return () => {
      stopRecRef.current?.();
      toeicSpeech.stop();
    };
  }, []);

  const profile = useMemo(
    () => analyzeLearnerProfile(appState, questionMap),
    [appState, questionMap]
  );

  // Đề ETS tự nạp cũng nằm trong customQuestions, nên chỉ lấy câu do AI tạo.
  const aiQuestions = appState.customQuestions.filter((q) => q.testId === 'ai-generated');
  const contextQuestion = contextQuestionId ? questionMap.get(contextQuestionId) : undefined;
  const providerLabel = getActiveProviderLabel(appState.settings.ai);
  const activeSentence =
    SHADOWING_SENTENCES.find((s) => s.id === selectedSentenceId) ?? SHADOWING_SENTENCES[0];

  const handleSendChat = async (overrideText?: string) => {
    const prompt = (overrideText ?? chatInput).trim();
    if (!prompt || chatBusy) return;

    const userMsg: AiChatMessage = {
      id: `msg-u-${Date.now()}`,
      role: 'user',
      content: prompt,
      createdAt: new Date().toISOString(),
      contextQuestionId: contextQuestion?.id,
    };

    const nextWithUser = [...appState.aiChatHistory, userMsg];
    onUpdateChatHistory(nextWithUser);
    if (!overrideText) setChatInput('');
    setChatBusy(true);

    try {
      const res = await askAiTutor({
        prompt,
        ai: appState.settings.ai,
        appState,
        questionMap,
        contextQuestion,
        contextGroup: contextQuestion?.groupId ? groupMap.get(contextQuestion.groupId) : undefined,
        chosenIndex: contextQuestion ? appState.mistakes[contextQuestion.id]?.lastChoice : undefined,
        previousGeminiInteractionId: geminiInteractionId,
        recentHistory: appState.aiChatHistory,
      });

      if (res.geminiInteractionId) {
        setGeminiInteractionId(res.geminiInteractionId);
      }

      const botMsg: AiChatMessage = {
        id: `msg-a-${Date.now()}`,
        role: 'assistant',
        content: res.reply,
        createdAt: new Date().toISOString(),
        providerLabel: res.providerLabel,
      };
      onUpdateChatHistory([...nextWithUser, botMsg]);
    } finally {
      setChatBusy(false);
    }
  };

  const handleGenerateQuestions = async () => {
    if (genBusy) return;
    setGenBusy(true);
    setGenStatusNote(null);
    try {
      const res = await generateAiQuestions({
        part: genPart,
        difficulty: genDifficulty,
        topic: genTopic,
        count: genCount,
        ai: appState.settings.ai,
        appState,
        questionMap,
        groupMap,
      });
      setGeneratedBatch(res.questions);
      setGeneratedGroupTitle(res.groups[0]?.title ?? null);
      setGenStatusNote(res.noteVi);
      onSaveCustomContent(res.questions, res.groups);
    } finally {
      setGenBusy(false);
    }
  };

  const handleToggleRecording = () => {
    if (isRecording) {
      stopRecRef.current?.();
      stopRecRef.current = null;
      setIsRecording(false);
      return;
    }

    setMicMessage(null);
    setShadowResult(null);
    const stopFn = startShadowingRecognition({
      accent: activeSentence.accent,
      onTranscript: (text, isFinal) => {
        setSpokenText(text);
        if (isFinal) {
          setShadowResult(alignShadowingText(activeSentence.text, text));
        }
      },
      onError: (msg) => {
        setMicMessage(msg);
        setIsRecording(false);
      },
      onEnd: () => {
        setIsRecording(false);
      },
    });

    if (stopFn) {
      stopRecRef.current = stopFn;
      setIsRecording(true);
    }
  };

  const handleScoreShadowing = () => {
    const res = alignShadowingText(activeSentence.text, spokenText);
    setShadowResult(res);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Trợ Lý AI TOEIC Toàn Diện</h1>
          <p className="page-subtitle">
            AI Cục Bộ chạy ngay không cần API key — có thể gắn thêm Gemini hoặc API tương thích OpenAI trong Cài đặt.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
          <span className="badge badge-brand">
            <Sparkles size={13} />
            {providerLabel}
          </span>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onOpenSettings}>
            <Settings size={15} />
            Cấu hình AI (BYOK)
          </button>
        </div>
      </div>

      {/* Accessible Tablist */}
      <div className="tablist" role="tablist" aria-label="Các công cụ AI TOEIC">
        <button
          type="button"
          role="tab"
          className="tab-btn"
          aria-selected={subTab === 'tutor'}
          onClick={() => setSubTab('tutor')}
        >
          Gia sư AI & Phân tích bẫy
        </button>
        <button
          type="button"
          role="tab"
          className="tab-btn"
          aria-selected={subTab === 'generator'}
          onClick={() => setSubTab('generator')}
        >
          AI Sinh Đề Theo Điểm Yếu
        </button>
        <button
          type="button"
          role="tab"
          className="tab-btn"
          aria-selected={subTab === 'shadowing'}
          onClick={() => setSubTab('shadowing')}
        >
          Luyện Nghe & Shadowing AI
        </button>
        <button
          type="button"
          role="tab"
          className="tab-btn"
          aria-selected={subTab === 'speaking'}
          onClick={() => setSubTab('speaking')}
        >
          Speaking & Writing AI chấm
        </button>
      </div>

      {subTab === 'speaking' && (
        <SpeakingWritingLab ai={appState.settings.ai} onOpenSettings={onOpenSettings} />
      )}

      {/* TAB 1: AI TUTOR & TRAP ANALYSIS */}
      {subTab === 'tutor' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <section className="ai-hero-banner" aria-label="Phân tích bẫy cá nhân hóa">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem' }}>
              <h2 style={{ fontSize: '1.04rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Bot size={18} />
                Chẩn đoán điểm yếu
              </h2>
              <span className="badge badge-success mono-num">
                {profile.latestScore !== null ? `Điểm gần nhất: ${profile.latestScore}/990` : 'Chưa có điểm thi thử'} • Ưu tiên Part {profile.recommendedFocusPart}
              </span>
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              {profile.dailyRecommendationVi}
            </p>

            {profile.topTraps.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {profile.topTraps.map((t) => (
                  <span key={t.trapType} className="badge badge-amber">
                    Bẫy {t.trapType}: {t.count} lỗi
                  </span>
                ))}
              </div>
            )}
          </section>

          <section className="surface-card section-card chat-container" aria-label="Hội thoại với Gia sư AI">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <h2 className="section-title">Hỏi đáp Gia sư AI TOEIC</h2>
              {appState.aiChatHistory.length > 0 && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    onUpdateChatHistory([]);
                    setGeminiInteractionId(undefined);
                  }}
                >
                  <Trash2 size={14} />
                  Xóa đoạn chat
                </button>
              )}
            </div>

            {savedDraft && onResumeDraft && (
              <button type="button" className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }} onClick={onResumeDraft}>
                <ArrowLeft size={14} />
                Quay lại bài đang làm dở
              </button>
            )}

            {contextQuestion && (
              <div className="tip-box" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem' }}>
                <div>
                  <strong>Đang gắn ngữ cảnh Câu {contextQuestion.number} (Part {contextQuestion.part}):</strong>{' '}
                  <span>{contextQuestion.prompt}</span>
                </div>
                <button type="button" className="btn btn-secondary btn-sm" onClick={onClearContextQuestion}>
                  Bỏ gắn
                </button>
              </div>
            )}

            <div className="quick-chips">
              {contextQuestion && (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  disabled={chatBusy}
                  onClick={() =>
                    handleSendChat('Giải thích kỹ đáp án đúng, bẫy câu này và vì sao các lựa chọn khác sai?')
                  }
                >
                  <Sparkles size={14} />
                  Giải thích câu đang gắn
                </button>
              )}
              {QUICK_PROMPTS.map((qp) => (
                <button
                  key={qp}
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={chatBusy}
                  onClick={() => handleSendChat(qp)}
                >
                  {qp}
                </button>
              ))}
            </div>

            <div className="chat-thread" aria-live="polite">
              {appState.aiChatHistory.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: 'auto', textAlign: 'center' }}>
                  Chọn một gợi ý phía trên hoặc nhập câu hỏi ngữ pháp / từ vựng TOEIC bất kỳ bên dưới để bắt đầu.
                </p>
              ) : (
                appState.aiChatHistory.map((msg) => (
                  <div key={msg.id} className={`chat-msg ${msg.role}`}>
                    <div style={{ fontSize: '0.74rem', fontWeight: 700, opacity: 0.8 }}>
                      {msg.role === 'user' ? 'Bạn' : `Gia sư TOEIC • ${msg.providerLabel ?? 'AI'}`}
                    </div>
                    {msg.role === 'assistant' ? <RichText content={msg.content} /> : <div>{msg.content}</div>}
                  </div>
                ))
              )}
              {chatBusy && (
                <div className="chat-msg assistant">
                  <span style={{ color: 'var(--text-muted)' }}>Đang phân tích câu trả lời...</span>
                </div>
              )}
            </div>

            <form
              className="chat-composer"
              onSubmit={(e) => {
                e.preventDefault();
                void handleSendChat();
              }}
            >
              <label htmlFor="ai-tutor-input" className="visually-hidden">
                Nhập câu hỏi cho Gia sư AI TOEIC
              </label>
              <input
                id="ai-tutor-input"
                type="text"
                className="text-input"
                placeholder="Hỏi về bẫy ngữ pháp, từ vựng dễ nhầm, hoặc chiến lược phòng thi..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                disabled={chatBusy}
              />
              <button type="submit" className="btn btn-primary" disabled={chatBusy || !chatInput.trim()}>
                <Send size={16} />
                Gửi câu hỏi
              </button>
            </form>
          </section>
        </div>
      )}

      {/* TAB 2: AI ADAPTIVE QUESTION GENERATOR */}
      {subTab === 'generator' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <WeaknessDrillCard
            appState={appState}
            questionMap={questionMap}
            groupMap={groupMap}
            onLaunchQuestions={onLaunchQuestions}
            onSaveCustomContent={onSaveCustomContent}
          />
          <section className="surface-card section-card" aria-label="Cấu hình sinh đề thích ứng">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h2 className="section-title">
                <Wand2 size={18} />
                Tạo bộ câu hỏi luyện bẫy cá nhân hóa
              </h2>
              <span className="badge badge-neutral">
                Đang dùng: {providerLabel}
              </span>
            </div>

            <div className="kpi-grid">
              <div className="field-group">
                <label htmlFor="gen-part-select" className="field-label">
                  Phần muốn luyện
                </label>
                <select
                  id="gen-part-select"
                  className="text-input"
                  value={String(genPart)}
                  onChange={(e) => {
                    const v = e.target.value;
                    if (v === 'auto' || v === '7-double' || v === '7-triple') {
                      setGenPart(v);
                    } else {
                      setGenPart(Number(v) as 2 | 3 | 4 | 5 | 6 | 7);
                    }
                  }}
                >
                  <option value="auto">Tự động theo điểm yếu (Part {profile.recommendedFocusPart})</option>
                  <option value="2">Part 2: Hỏi - Đáp ngắn (3 đáp án + Audio)</option>
                  <option value="3">Part 3: Hội thoại ngắn (Cụm 3 câu + Audio)</option>
                  <option value="4">Part 4: Bài nói chuyện ngắn (Cụm 3 câu + Audio)</option>
                  <option value="5">Part 5: Điền câu ngữ pháp &amp; từ vựng</option>
                  <option value="6">Part 6: Điền đoạn văn (Cụm 4 câu + Điền câu)</option>
                  <option value="7">Part 7: Đọc hiểu đoạn đơn (Cụm 3 câu)</option>
                  <option value="7-double">Part 7: Đọc hiểu đoạn kép (2 văn bản • 4 câu)</option>
                  <option value="7-triple">Part 7: Đọc hiểu đoạn ba chuẩn ETS (3 văn bản • 5 câu)</option>
                </select>
              </div>

              <div className="field-group">
                <label htmlFor="gen-diff-select" className="field-label">
                  Mục tiêu độ khó
                </label>
                <select
                  id="gen-diff-select"
                  className="text-input"
                  value={genDifficulty}
                  onChange={(e) => setGenDifficulty(e.target.value as '750-850' | '850-950')}
                >
                  <option value="750-850">Band 750–850 (Chuẩn thực chiến)</option>
                  <option value="850-950">Band 850–950 (Bẫy nâng cao)</option>
                </select>
              </div>

              <div className="field-group">
                <label htmlFor="gen-count-select" className="field-label">
                  Số lượng câu hỏi
                </label>
                {genPart === 'auto' || genPart === 2 || genPart === 5 ? (
                  <select
                    id="gen-count-select"
                    className="text-input"
                    value={String(genCount)}
                    onChange={(e) => setGenCount(Number(e.target.value) as 3 | 5)}
                  >
                    <option value="3">3 câu nhanh (~3 phút)</option>
                    <option value="5">5 câu chuyên sâu (~5 phút)</option>
                  </select>
                ) : (
                  <div className="text-input" style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                    {genPart === '7-triple'
                      ? 'Chuẩn ETS: 5 câu / cụm đoạn ba'
                      : genPart === 6 || genPart === '7-double'
                        ? 'Chuẩn ETS: 4 câu / cụm'
                        : 'Chuẩn ETS: 3 câu / cụm'}
                  </div>
                )}
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="gen-topic-input" className="field-label">
                Chủ đề ngữ cảnh TOEIC
              </label>
              <input
                id="gen-topic-input"
                type="text"
                className="text-input"
                value={genTopic}
                onChange={(e) => setGenTopic(e.target.value)}
                placeholder="Ví dụ: Hợp đồng, Logistics, Nhân sự..."
              />
              <div className="quick-chips" style={{ marginBlockStart: '0.25rem' }}>
                {TOPIC_PRESETS.map((tp) => (
                  <button
                    key={tp}
                    type="button"
                    className={`btn btn-sm ${genTopic === tp ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setGenTopic(tp)}
                  >
                    {tp}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', alignItems: 'center' }}>
              <button
                type="button"
                className="btn btn-primary"
                disabled={genBusy}
                onClick={handleGenerateQuestions}
              >
                <Sparkles size={16} />
                {genBusy ? 'Đang tạo bộ câu hỏi...' : 'Tạo bộ câu hỏi AI'}
              </button>

              {aiQuestions.length > 0 && (
                <>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() =>
                      onLaunchQuestions(
                        `Kho câu hỏi AI đã lưu (${aiQuestions.length} câu)`,
                        aiQuestions.map((q) => q.id)
                      )
                    }
                  >
                    <Play size={15} />
                    Luyện toàn bộ kho AI ({aiQuestions.length} câu)
                  </button>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={onClearCustomQuestions}>
                    <Trash2 size={14} />
                    Xóa kho AI
                  </button>
                </>
              )}
            </div>

            {genStatusNote && (
              <div className="tip-box" role="status">
                {genStatusNote}
              </div>
            )}
          </section>

          {generatedBatch.length > 0 && (
            <section className="surface-card section-card" aria-label="Bộ câu hỏi AI vừa tạo">
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem' }}>
                <div>
                  <h2 className="section-title">Xem trước bộ {generatedBatch.length} câu vừa tạo</h2>
                  {generatedGroupTitle && (
                    <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBlockStart: '0.2rem' }}>
                      Cụm bài: {generatedGroupTitle}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() =>
                    onLaunchQuestions(
                      `Bài luyện AI thích ứng (${generatedBatch.length} câu)`,
                      generatedBatch.map((q) => q.id)
                    )
                  }
                >
                  <Play size={16} />
                  Làm ngay bộ câu hỏi này
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {generatedBatch.map((q, idx) => (
                  <div key={q.id} style={{ padding: '0.85rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginBlockEnd: '0.35rem' }}>
                      <span className="badge badge-brand">Câu {idx + 1} • Part {q.part}</span>
                      <span className="badge badge-amber">Bẫy: {q.trapType}</span>
                    </div>
                    <p style={{ fontWeight: 600, fontSize: '0.92rem' }}>{q.prompt}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* TAB 3: SHADOWING & LISTENING AI LAB */}
      {subTab === 'shadowing' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <section className="surface-card section-card" aria-label="Phòng luyện Shadowing và Nghe chép">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem' }}>
              <h2 className="section-title">
                <Volume2 size={18} />
                Phòng luyện Shadowing & Bắt từ khóa TOEIC
              </h2>
              <div className="speed-group" role="group" aria-label="Tốc độ phát câu mẫu">
                {([0.85, 1, 1.15] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    className="speed-btn"
                    aria-pressed={shadowSpeed === r}
                    onClick={() => setShadowSpeed(r)}
                  >
                    {r}x
                  </button>
                ))}
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="shadow-sentence-select" className="field-label">
                Chọn câu luyện (Parts 1–4 chuẩn giọng Mỹ / Anh / Úc)
              </label>
              <select
                id="shadow-sentence-select"
                className="text-input"
                value={selectedSentenceId}
                onChange={(e) => {
                  setSelectedSentenceId(e.target.value);
                  setSpokenText('');
                  setShadowResult(null);
                  setMicMessage(null);
                }}
              >
                {SHADOWING_SENTENCES.map((s) => (
                  <option key={s.id} value={s.id}>
                    [Part {s.part} • {s.accent}] {s.text}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ padding: '1rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                <span className="badge badge-brand">Part {activeSentence.part} • Giọng {activeSentence.accent}</span>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() =>
                    toeicSpeech.speakWord(
                      activeSentence.text,
                      activeSentence.accent === 'UK' ? 'UK' : 'US',
                      shadowSpeed
                    )
                  }
                >
                  <Volume2 size={15} />
                  Phát câu mẫu ({shadowSpeed}x)
                </button>
              </div>
              <p style={{ fontSize: '1.06rem', fontWeight: 700 }}>{activeSentence.text}</p>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{activeSentence.meaningVi}</p>
              <p style={{ fontSize: '0.82rem', color: 'var(--amber)' }}>
                <strong>Trọng tâm nối âm:</strong> {activeSentence.focusNoteVi}
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
              <button
                type="button"
                className={`btn ${isRecording ? 'btn-danger mic-pulse' : 'btn-secondary'}`}
                onClick={handleToggleRecording}
                disabled={!isSpeechRecognitionSupported() && !isRecording}
              >
                {isRecording ? <MicOff size={16} /> : <Mic size={16} />}
                {isRecording ? 'Dừng ghi âm' : 'Nói đuổi theo (Micro)'}
              </button>
              {!isSpeechRecognitionSupported() && (
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Trình duyệt chưa hỗ trợ SpeechRecognition — hãy gõ lại câu nghe được bên dưới để chấm khớp.
                </span>
              )}
            </div>

            {micMessage && (
              <div className="tip-box" role="status">
                {micMessage}
              </div>
            )}

            <div className="field-group">
              <label htmlFor="shadow-spoken-input" className="field-label">
                Nội dung bạn đọc / gõ lại được
              </label>
              <textarea
                id="shadow-spoken-input"
                rows={2}
                className="text-input"
                value={spokenText}
                onChange={(e) => setSpokenText(e.target.value)}
                placeholder="Nhấn Micro để nói hoặc gõ lại câu tiếng Anh bạn nghe được..."
              />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleScoreShadowing}
                disabled={!spokenText.trim()}
              >
                <Sparkles size={16} />
                Chấm khớp câu
              </button>
              {shadowResult && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setSubTab('tutor');
                    void handleSendChat(
                      `Khi nghe/đọc câu TOEIC "${activeSentence.text}", tôi đọc/nghe thành "${spokenText}" (đạt ${shadowResult.accuracy}%). Hãy nhận xét ngắn lỗi nối âm/bắt từ khóa và cách khắc phục.`
                    );
                  }}
                >
                  Nhờ Gia sư AI nhận xét thêm
                </button>
              )}
            </div>

            {shadowResult && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', paddingTop: '0.4rem' }} role="status">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <strong>Kết quả đối chiếu từng từ</strong>
                  <span
                    className={`badge mono-num ${
                      shadowResult.accuracy >= 85
                        ? 'badge-success'
                        : shadowResult.accuracy >= 60
                          ? 'badge-amber'
                          : 'badge-danger'
                    }`}
                  >
                    Khớp {shadowResult.accuracy}% ({shadowResult.matchedCount}/{shadowResult.totalExpected} từ)
                  </span>
                </div>

                <div className="shadowing-tokens">
                  {shadowResult.tokens.map((tok, i) => (
                    <span key={`${i}-${tok.word}`} className={`shadowing-token ${tok.status}`}>
                      {tok.word}
                    </span>
                  ))}
                </div>

                <div className="tip-box">{shadowResult.feedbackVi}</div>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
