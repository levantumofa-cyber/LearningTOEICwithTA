import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Loader2, Mic, MicOff, PenLine, Play, RefreshCw, Shuffle, Sparkles, Square, Volume2 } from 'lucide-react';
import type { AiConfig, AudioLine } from '../types/toeic';
import { SW_PROMPTS, SW_TASKS, SW_TASK_MAP, type SwSkill, type SwTaskType } from '../data/swTasks';
import { hasActiveCloudAi, scoreSpeakingWritingWithAi } from '../utils/aiClient';
import { isSpeechRecognitionSupported, startShadowingRecognition } from '../utils/shadowing';
import type { SwFeedback } from '../utils/swScoring';
import { toeicSpeech } from '../utils/speech';

const HISTORY_KEY = 'toeic_sw_history_v1';
const HISTORY_MAX = 60;

interface SwHistoryEntry {
  id: string;
  at: string;
  promptId: string;
  type: SwTaskType;
  score: number;
  maxScore: number;
  fromCloud: boolean;
}

function loadHistory(): SwHistoryEntry[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    const parsed = raw ? (JSON.parse(raw) as SwHistoryEntry[]) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveHistory(list: SwHistoryEntry[]) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, HISTORY_MAX)));
  } catch {
    /* bộ nhớ đầy: bỏ qua */
  }
}

function fmt(sec: number): string {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function wordCount(text: string): number {
  return (text.trim().match(/\S+/g) ?? []).length;
}

type Phase = 'idle' | 'prep' | 'respond' | 'done';

interface Props {
  ai: AiConfig;
  onOpenSettings: () => void;
}

export const SpeakingWritingLab: React.FC<Props> = ({ ai, onOpenSettings }) => {
  const [skill, setSkill] = useState<SwSkill>('speaking');
  const [taskType, setTaskType] = useState<SwTaskType>('express-opinion');
  const promptsOfType = useMemo(() => SW_PROMPTS.filter((p) => p.type === taskType), [taskType]);
  const [promptId, setPromptId] = useState<string>(promptsOfType[0]?.id ?? '');
  const prompt = promptsOfType.find((p) => p.id === promptId) ?? promptsOfType[0];
  const task = SW_TASK_MAP.get(taskType)!;

  const [phase, setPhase] = useState<Phase>('idle');
  const [remaining, setRemaining] = useState(0);
  const [usedSec, setUsedSec] = useState<number | undefined>(undefined);
  const [response, setResponse] = useState('');
  const [listening, setListening] = useState(false);
  const [micNote, setMicNote] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<SwFeedback | null>(null);
  const [history, setHistory] = useState<SwHistoryEntry[]>(() => loadHistory());

  const timerRef = useRef<number | null>(null);
  const phaseEndRef = useRef(0);
  const respondStartRef = useRef(0);
  const phaseRef = useRef<Phase>('idle');
  const stopRecRef = useRef<(() => void) | null>(null);
  /** Người học còn muốn ghi âm hay không: chỉ tự bật lại micro khi còn muốn. */
  const micWantedRef = useRef(false);
  const baseTextRef = useRef('');
  const responseRef = useRef('');
  responseRef.current = response;
  phaseRef.current = phase;

  const cloud = hasActiveCloudAi(ai);
  const micSupported = isSpeechRecognitionSupported();

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const stopMic = () => {
    micWantedRef.current = false;
    stopRecRef.current?.();
    stopRecRef.current = null;
    setListening(false);
  };

  const startMic = () => {
    micWantedRef.current = true;
    setMicNote(null);
    baseTextRef.current = responseRef.current.trim();
    const stop = startShadowingRecognition({
      continuous: true,
      onTranscript: (text) => {
        setResponse(baseTextRef.current ? `${baseTextRef.current} ${text}` : text);
      },
      onError: (msg, code) => {
        setMicNote(msg);
        // Im lặng thì nghe tiếp; các lỗi khác (chưa cấp quyền, mất mạng…) có bật lại cũng lỗi.
        if (code !== 'no-speech' && code !== 'aborted') micWantedRef.current = false;
      },
      onEnd: () => {
        stopRecRef.current = null;
        // Trình duyệt hay tự ngắt khi im lặng: nếu vẫn trong giờ nói thì nghe tiếp.
        if (phaseRef.current === 'respond' && micWantedRef.current) {
          window.setTimeout(() => {
            if (phaseRef.current === 'respond' && micWantedRef.current && !stopRecRef.current) startMic();
          }, 150);
        } else {
          setListening(false);
        }
      },
    });
    if (stop) {
      stopRecRef.current = stop;
      setListening(true);
    }
  };

  const finish = () => {
    clearTimer();
    stopMic();
    if (respondStartRef.current) {
      setUsedSec(Math.round((Date.now() - respondStartRef.current) / 1000));
    }
    setPhase('done');
  };

  const runPhase = (next: Phase, seconds: number) => {
    clearTimer();
    setPhase(next);
    phaseRef.current = next;
    phaseEndRef.current = Date.now() + seconds * 1000;
    setRemaining(seconds);
    if (next === 'respond') {
      respondStartRef.current = Date.now();
      if (skill === 'speaking' && micSupported) startMic();
    }
    timerRef.current = window.setInterval(() => {
      const left = (phaseEndRef.current - Date.now()) / 1000;
      setRemaining(left);
      if (left <= 0) {
        if (phaseRef.current === 'prep') {
          runPhase('respond', task.responseSec);
        } else {
          finish();
        }
      }
    }, 250);
  };

  const start = () => {
    setFeedback(null);
    setUsedSec(undefined);
    respondStartRef.current = 0;
    if (skill === 'speaking') setResponse('');
    if (task.prepSec > 0) runPhase('prep', task.prepSec);
    else runPhase('respond', task.responseSec);
  };

  const reset = () => {
    clearTimer();
    stopMic();
    setPhase('idle');
    setResponse('');
    setFeedback(null);
    setUsedSec(undefined);
    respondStartRef.current = 0;
  };

  useEffect(() => () => {
    clearTimer();
    micWantedRef.current = false;
    stopRecRef.current?.();
    toeicSpeech.stop();
  }, []);

  // Đổi kỹ năng / dạng câu / đề thì làm lại từ đầu.
  useEffect(() => {
    const first = SW_TASKS.find((t) => t.skill === skill);
    if (first && SW_TASK_MAP.get(taskType)?.skill !== skill) setTaskType(first.type);
  }, [skill]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    setPromptId(promptsOfType[0]?.id ?? '');
  }, [promptsOfType]);

  useEffect(() => {
    reset();
  }, [promptId, taskType]); // eslint-disable-line react-hooks/exhaustive-deps

  const nextPrompt = () => {
    if (promptsOfType.length < 2) return;
    const others = promptsOfType.filter((p) => p.id !== prompt?.id);
    setPromptId(others[Math.floor(Math.random() * others.length)].id);
  };

  const speakQuestion = () => {
    if (!prompt) return;
    const lines: AudioLine[] = [{ speaker: 'Narrator', text: prompt.prompt }];
    toeicSpeech.playLines(lines, { rate: 1 });
  };

  const grade = async () => {
    if (!prompt || busy) return;
    if (phase === 'prep' || phase === 'respond') finish();
    setBusy(true);
    try {
      const fb = await scoreSpeakingWritingWithAi({ ai, task, prompt, response, usedSec });
      setFeedback(fb);
      const entry: SwHistoryEntry = {
        id: `sw-${Date.now()}`,
        at: new Date().toISOString(),
        promptId: prompt.id,
        type: task.type,
        score: fb.score,
        maxScore: fb.maxScore,
        fromCloud: fb.fromCloud,
      };
      const next = [entry, ...history].slice(0, HISTORY_MAX);
      setHistory(next);
      saveHistory(next);
    } finally {
      setBusy(false);
    }
  };

  if (!prompt) return null;

  const tasksOfSkill = SW_TASKS.filter((t) => t.skill === skill);
  const recent = history.filter((h) => SW_TASK_MAP.get(h.type)?.skill === skill).slice(0, 8);
  const avgPct = recent.length ? Math.round((recent.reduce((s, h) => s + h.score / h.maxScore, 0) / recent.length) * 100) : null;
  const wc = wordCount(response);
  const isWriting = skill === 'writing';
  const typingLocked = !isWriting && phase === 'prep';
  // Bài đọc to và chuẩn bị: ẩn ô trả lời khi chưa bắt đầu để luyện như thi thật.
  const showPromptText = task.type !== 'respond-questions' || phase !== 'idle';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
      <section className="surface-card section-card" aria-label="Chọn dạng câu Speaking và Writing">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem' }}>
          <h2 className="section-title">
            {isWriting ? <PenLine size={18} /> : <Mic size={18} />}
            Phòng luyện TOEIC {isWriting ? 'Writing' : 'Speaking'} có AI chấm
          </h2>
          <div className="speed-group" role="group" aria-label="Chọn kỹ năng">
            <button type="button" className="speed-btn" aria-pressed={skill === 'speaking'} onClick={() => setSkill('speaking')}>
              Speaking
            </button>
            <button type="button" className="speed-btn" aria-pressed={skill === 'writing'} onClick={() => setSkill('writing')}>
              Writing
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {tasksOfSkill.map((t) => (
            <button
              key={t.type}
              type="button"
              className={`btn ${t.type === taskType ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setTaskType(t.type)}
            >
              {t.titleVi} <span style={{ opacity: 0.75, fontSize: '0.78rem' }}>({t.examQuestionsVi})</span>
            </button>
          ))}
        </div>

        <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
          {task.instructionsVi} Thang điểm câu này: 0–{task.maxScore}.
          {avgPct !== null && ` • ${recent.length} lần gần nhất đạt trung bình ${avgPct}% điểm tối đa.`}
        </p>
        {!cloud && (
          <div className="tip-box">
            Đang dùng chấm sơ bộ trên máy (độ dài, từ nối, độ khớp). Để AI chấm theo rubric TOEIC và sửa từng lỗi, hãy{' '}
            <button type="button" className="btn-link" onClick={onOpenSettings}>
              nhập Gemini API key trong Cài đặt
            </button>
            .
          </div>
        )}
      </section>

      <section className="surface-card section-card" aria-label="Đề và bài làm">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem' }}>
          <strong>
            Đề {promptsOfType.findIndex((p) => p.id === prompt.id) + 1}/{promptsOfType.length}
          </strong>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            {phase !== 'idle' && phase !== 'done' && (
              <span className={`badge mono-num ${phase === 'prep' ? 'badge-amber' : 'badge-danger'}`} role="timer" aria-live="off">
                {phase === 'prep' ? 'Chuẩn bị' : isWriting ? 'Thời gian viết' : 'Đang nói'} {fmt(remaining)}
              </span>
            )}
            <button type="button" className="btn btn-secondary" onClick={nextPrompt} disabled={promptsOfType.length < 2}>
              <Shuffle size={15} /> Đề khác
            </button>
          </div>
        </div>

        {prompt.material && (
          <pre className="sw-material" style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit', fontSize: '0.9rem', padding: '0.7rem 0.85rem', borderRadius: '10px', background: 'var(--surface-2, rgba(127,127,127,0.08))' }}>
            {prompt.material}
          </pre>
        )}
        {showPromptText ? (
          <p style={{ fontSize: '1.02rem', fontWeight: 650, lineHeight: 1.6 }}>{prompt.prompt}</p>
        ) : (
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Câu hỏi sẽ hiện (và được đọc) khi bấm Bắt đầu, giống đề thật.</p>
        )}
        {prompt.keywords && (
          <div style={{ display: 'flex', gap: '0.4rem' }}>
            {prompt.keywords.map((k) => (
              <span key={k} className="badge badge-amber">
                {k}
              </span>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
          {phase === 'idle' || phase === 'done' ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                start();
                if (task.type === 'respond-questions' || task.type === 'respond-info') speakQuestion();
              }}
            >
              <Play size={16} /> {phase === 'done' ? 'Làm lại' : 'Bắt đầu tính giờ'}
            </button>
          ) : phase === 'prep' ? (
            <button type="button" className="btn btn-primary" onClick={() => runPhase('respond', task.responseSec)}>
              <Play size={16} /> {isWriting ? 'Viết luôn, bỏ qua chuẩn bị' : 'Nói luôn, bỏ qua chuẩn bị'}
            </button>
          ) : (
            <button type="button" className="btn btn-secondary" onClick={finish}>
              <Square size={15} /> {isWriting ? 'Viết xong' : 'Nói xong'}
            </button>
          )}
          {!isWriting && (task.type === 'respond-questions' || task.type === 'respond-info') && phase !== 'idle' && (
            <button type="button" className="btn btn-secondary" onClick={speakQuestion}>
              <Volume2 size={15} /> Nghe lại câu hỏi
            </button>
          )}
          {!isWriting && phase === 'respond' && micSupported && (
            <button type="button" className={`btn ${listening ? 'btn-danger mic-pulse' : 'btn-secondary'}`} onClick={() => (listening ? stopMic() : startMic())}>
              {listening ? <MicOff size={15} /> : <Mic size={15} />} {listening ? 'Đang ghi…' : 'Bật micro'}
            </button>
          )}
          {(phase !== 'idle' || response) && (
            <button type="button" className="btn btn-secondary" onClick={reset}>
              <RefreshCw size={15} /> Xóa bài
            </button>
          )}
        </div>

        {!isWriting && !micSupported && (
          <div className="tip-box">Trình duyệt này chưa hỗ trợ nhận diện giọng nói (hãy dùng Chrome hoặc Edge). Bạn vẫn có thể gõ lại câu trả lời để AI chấm nội dung.</div>
        )}
        {micNote && <div className="tip-box" role="status">{micNote}</div>}

        <div className="field-group">
          <label htmlFor="sw-response" className="field-label">
            {isWriting ? 'Bài viết của bạn' : 'Bản chép lời bài nói (tự điền khi nói, có thể sửa những chữ máy nghe nhầm)'}
            <span className="mono-num" style={{ marginLeft: '0.5rem', color: 'var(--text-muted)' }}>
              {wc} từ{task.type === 'opinion-essay' ? ' / 300' : ''}
            </span>
          </label>
          <textarea
            id="sw-response"
            className="text-input"
            rows={task.type === 'opinion-essay' ? 14 : task.type === 'respond-email' ? 9 : task.type === 'write-sentence' ? 2 : 5}
            value={response}
            disabled={typingLocked}
            onChange={(e) => setResponse(e.target.value)}
            spellCheck={false}
            placeholder={isWriting ? 'Viết bằng tiếng Anh. Trình duyệt đã tắt kiểm tra chính tả để giống đề thật.' : 'Bấm Bắt đầu: hết giờ chuẩn bị, micro tự bật và chép lời bạn nói vào đây.'}
          />
        </div>

        <div>
          <button type="button" className="btn btn-primary" onClick={() => void grade()} disabled={busy || !response.trim()}>
            {busy ? <Loader2 size={16} className="spin" /> : <Sparkles size={16} />}
            {busy ? 'AI đang chấm…' : 'AI chấm điểm và sửa lỗi'}
          </button>
        </div>
      </section>

      {feedback && (
        <section className="surface-card section-card" aria-label="Kết quả chấm" role="status">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem' }}>
            <h2 className="section-title">
              <Sparkles size={18} /> Kết quả: {feedback.score}/{feedback.maxScore}
            </h2>
            <span
              className={`badge mono-num ${
                feedback.score / feedback.maxScore >= 0.8 ? 'badge-success' : feedback.score / feedback.maxScore >= 0.5 ? 'badge-amber' : 'badge-danger'
              }`}
              title="Ước lượng tuyến tính, không phải bảng quy đổi chính thức của ETS"
            >
              ≈ {feedback.scaledEstimate}/200 nếu cả bài ở mức này
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Chấm bởi {feedback.providerLabel}.</p>
          {feedback.summaryVi && <p>{feedback.summaryVi}</p>}
          {feedback.readAloudAccuracy !== undefined && (
            <p style={{ fontSize: '0.88rem' }}>
              Máy nhận diện khớp <strong>{feedback.readAloudAccuracy}%</strong> số từ của đoạn văn. Từ bị nhận sai thường là chỗ cần luyện phát âm.
            </p>
          )}

          {feedback.criteria.length > 0 && (
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', paddingLeft: '1.1rem' }}>
              {feedback.criteria.map((c, i) => (
                <li key={i}>
                  <strong>{c.nameVi}:</strong> {c.commentVi}
                </li>
              ))}
            </ul>
          )}

          {feedback.corrections.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <strong>Sửa lỗi</strong>
              {feedback.corrections.map((c, i) => (
                <div key={i} className="sw-correction" style={{ padding: '0.55rem 0.75rem', borderRadius: '10px', border: '1px solid var(--border, rgba(127,127,127,0.25))' }}>
                  <div>
                    <s style={{ color: 'var(--danger, #d14343)' }}>{c.original}</s> → <strong style={{ color: 'var(--success, #1f9d55)' }}>{c.better}</strong>
                  </div>
                  {c.whyVi && <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{c.whyVi}</div>}
                </div>
              ))}
            </div>
          )}

          {feedback.improved && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <strong>Bài mẫu cải thiện</strong>
              <p style={{ whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>{feedback.improved}</p>
              {!isWriting && (
                <div>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => toeicSpeech.playLines([{ speaker: 'Narrator', text: feedback.improved }], { rate: 1 })}
                  >
                    <Volume2 size={15} /> Nghe bài mẫu để nói đuổi
                  </button>
                </div>
              )}
            </div>
          )}

          {feedback.tipsVi.length > 0 && (
            <div className="tip-box">
              {feedback.tipsVi.map((t, i) => (
                <div key={i}>• {t}</div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
