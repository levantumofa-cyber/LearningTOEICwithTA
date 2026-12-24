import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Flag,
  LayoutGrid,
  Save,
  Send,
  Sparkles,
  Strikethrough,
  XCircle,
} from 'lucide-react';
import { preloadPart1Photo } from '../data/part1Photos';
import type {
  AudioLine,
  Question,
  QuestionGroup,
  RunnerMode,
  SessionDraft,
  TestAttempt,
  ToeicPart,
  UserSettings,
} from '../types/toeic';
import { loadMediaFile, saveMediaFile } from '../utils/mediaStore';
import { calculateAttemptScores, formatDuration } from '../utils/scoring';
import { preloadClips } from '../utils/recordedAudio';
import { toeicSpeech } from '../utils/speech';
import { clearSessionDraft, saveSessionDraft } from '../utils/storage';
import { ANSWER_ORDER_VERSION } from '../utils/answerBalance';
import { AiMistakeExplainer } from './AiMistakeExplainer';
import { AudioPlayer } from './AudioPlayer';
import { GraphicCard, ReadingDocumentCard } from './GraphicCard';
import { Mp3AudioPlayer } from './Mp3AudioPlayer';
import { Part1Scene } from './Part1Scene';

const PART_PACING_TARGET_SEC: Record<ToeicPart, { sec: number; label: string }> = {
  1: { sec: 20, label: '≤20s/câu' },
  2: { sec: 18, label: '≤18s/câu' },
  3: { sec: 25, label: '≤25s/câu' },
  4: { sec: 25, label: '≤25s/câu' },
  5: { sec: 25, label: '≤25s/câu (≤10p)' },
  6: { sec: 35, label: '≤35s/câu (≤8p)' },
  7: { sec: 55, label: '≤55s/câu (≤54p)' },
};

export interface ActiveSessionConfig {
  label: string;
  sourceType: 'mock' | 'part' | 'mistakes';
  sourceId: string;
  mode: RunnerMode;
  durationMinutes: number;
  questionIds: string[];
  importedExamId?: string;
  audioMediaId?: string;
  audioFileName?: string;
  pdfMediaId?: string;
  pdfFileName?: string;
}

interface TestRunnerViewProps {
  session: ActiveSessionConfig;
  initialDraft?: SessionDraft | null;
  settings: UserSettings;
  questionMap: Map<string, Question>;
  groupMap: Map<string, QuestionGroup>;
  onExit: (discardDraft: boolean) => void;
  onComplete: (attempt: TestAttempt) => void;
  onRecordPracticeMistake?: (questionId: string, isWrong: boolean, flagged: boolean, choice?: number) => void;
  onAskAi?: (questionId: string) => void;
  onUpdateImportedAudio?: (examId: string, audioMediaId: string, audioFileName: string) => void;
}

const LETTERS = ['A', 'B', 'C', 'D'];

export const TestRunnerView: React.FC<TestRunnerViewProps> = ({
  session,
  initialDraft,
  settings,
  questionMap,
  groupMap,
  onExit,
  onComplete,
  onRecordPracticeMistake,
  onAskAi,
  onUpdateImportedAudio,
}) => {
  const totalSecondsBudget = session.durationMinutes * 60;
  const [currentIndex, setCurrentIndex] = useState(
    () => Math.min(initialDraft?.currentIndex ?? 0, Math.max(0, session.questionIds.length - 1))
  );
  const [answers, setAnswers] = useState<Record<string, number>>(() => initialDraft?.answers ?? {});
  const [flaggedIds, setFlaggedIds] = useState<string[]>(() => initialDraft?.flaggedIds ?? []);
  const [eliminated, setEliminated] = useState<Record<string, number[]>>(
    () => initialDraft?.eliminated ?? {}
  );
  const [showPalette, setShowPalette] = useState(true);
  const [activeDocFilter, setActiveDocFilter] = useState<'all' | number>('all');
  const [revealListeningText, setRevealListeningText] = useState(false);
  const [remainingSeconds, setRemainingSeconds] = useState(
    () => initialDraft?.remainingSeconds ?? totalSecondsBudget
  );
  const [elapsedSeconds, setElapsedSeconds] = useState(() => initialDraft?.elapsedSeconds ?? 0);
  const [questionElapsedSec, setQuestionElapsedSec] = useState(0);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [exitModalOpen, setExitModalOpen] = useState(false);
  const [mp3Url, setMp3Url] = useState<string | null>(null);
  const [mp3Name, setMp3Name] = useState<string | undefined>(session.audioFileName);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [showPdfPane, setShowPdfPane] = useState(true);

  const startedAtRef = useRef<string>(initialDraft?.startedAt ?? new Date().toISOString());
  const submittedRef = useRef(false);
  const submitDialogRef = useRef<HTMLDialogElement>(null);
  const exitDialogRef = useRef<HTMLDialogElement>(null);
  const topbarRef = useRef<HTMLElement>(null);
  const mainColRef = useRef<HTMLDivElement>(null);
  const questionCardRef = useRef<HTMLElement>(null);

  // Load local IndexedDB MP3 & PDF blobs for imported ETS exams
  useEffect(() => {
    let active = true;
    let createdAudioUrl: string | null = null;
    let createdPdfUrl: string | null = null;

    if (session.audioMediaId) {
      loadMediaFile(session.audioMediaId)
        .then((rec) => {
          if (!active || !rec) return;
          createdAudioUrl = URL.createObjectURL(rec.blob);
          setMp3Url(createdAudioUrl);
          setMp3Name(rec.fileName);
        })
        .catch(() => {
          // ignore media load errors
        });
    } else {
      setMp3Url(null);
      setMp3Name(session.audioFileName);
    }

    if (session.pdfMediaId) {
      loadMediaFile(session.pdfMediaId)
        .then((rec) => {
          if (!active || !rec) return;
          createdPdfUrl = URL.createObjectURL(rec.blob);
          setPdfUrl(createdPdfUrl);
        })
        .catch(() => {
          // ignore pdf load errors
        });
    } else {
      setPdfUrl(null);
    }

    return () => {
      active = false;
      if (createdAudioUrl) URL.revokeObjectURL(createdAudioUrl);
      if (createdPdfUrl) URL.revokeObjectURL(createdPdfUrl);
    };
  }, [session.audioFileName, session.audioMediaId, session.pdfMediaId]);

  // Tải trước ảnh Part 1 của ba câu kế tiếp
  useEffect(() => {
    for (const id of session.questionIds.slice(currentIndex + 1, currentIndex + 4)) {
      const sceneId = questionMap.get(id)?.sceneId;
      if (sceneId) preloadPart1Photo(sceneId);
    }
  }, [currentIndex, questionMap, session.questionIds]);

  const handleAttachAudioOnTheFly = async (file: File) => {
    const newId = `audio-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    try {
      await saveMediaFile(newId, file);
    } catch {
      // Fallback to in-memory object URL even if IndexedDB fails
    }
    const nextUrl = URL.createObjectURL(file);
    setMp3Url((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return nextUrl;
    });
    setMp3Name(file.name);
    if (session.importedExamId && onUpdateImportedAudio) {
      onUpdateImportedAudio(session.importedExamId, newId, file.name);
    }
  };

  const questions: Question[] = useMemo(
    () =>
      session.questionIds
        .map((id) => questionMap.get(id))
        .filter((q): q is Question => Boolean(q)),
    [questionMap, session.questionIds]
  );

  const currentQ = questions[currentIndex];
  const currentGroup = currentQ?.groupId ? groupMap.get(currentQ.groupId) : undefined;

  useEffect(() => {
    setActiveDocFilter('all');
  }, [currentGroup?.id]);

  // Reset per-question pacing timer whenever moving to another question
  useEffect(() => {
    setQuestionElapsedSec(0);
  }, [currentIndex]);

  // Sang câu khác thì đưa câu đó vào tầm nhìn (trên điện thoại nút "Câu tiếp theo" nằm dưới cùng).
  // Còn trong cùng một đoạn văn/hội thoại thì chỉ cuộn tới câu hỏi, khỏi phải lướt qua đoạn văn lần nữa.
  const shownRef = useRef({ index: currentIndex, groupId: currentQ?.groupId });
  useEffect(() => {
    const prev = shownRef.current;
    if (prev.index === currentIndex) return;
    const sameGroup = Boolean(currentQ?.groupId) && prev.groupId === currentQ?.groupId;
    shownRef.current = { index: currentIndex, groupId: currentQ?.groupId };
    const target = sameGroup ? questionCardRef.current : mainColRef.current;
    if (!target) return;
    const headerHeight = topbarRef.current?.offsetHeight ?? 0;
    const top = target.getBoundingClientRect().top;
    if (top >= headerHeight && top < window.innerHeight * 0.5) return;
    window.scrollTo({ top: Math.max(0, window.scrollY + top - headerHeight - 12) });
  }, [currentIndex, currentQ?.groupId]);

  // Auto-save in-progress draft to localStorage so accidental refresh/close never loses a 200-question test
  useEffect(() => {
    if (submittedRef.current) return;
    saveSessionDraft({
      session,
      currentIndex,
      answers,
      flaggedIds,
      eliminated,
      remainingSeconds,
      elapsedSeconds,
      startedAt: startedAtRef.current,
      savedAt: new Date().toISOString(),
      answerOrderVersion: ANSWER_ORDER_VERSION,
    });
  }, [answers, currentIndex, elapsedSeconds, eliminated, flaggedIds, remainingSeconds, session]);

  const finalizeSubmission = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    toeicSpeech.stop();
    clearSessionDraft();

    const scores = calculateAttemptScores(session.questionIds, answers, questionMap);
    const attempt: TestAttempt = {
      id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      label: session.label,
      sourceType: session.sourceType,
      sourceId: session.sourceId,
      mode: session.mode,
      startedAt: startedAtRef.current,
      completedAt: new Date().toISOString(),
      durationSeconds: elapsedSeconds,
      questionIds: session.questionIds,
      answers,
      flaggedIds,
      ...scores,
      answerOrderVersion: ANSWER_ORDER_VERSION,
    };
    onComplete(attempt);
  }, [answers, elapsedSeconds, flaggedIds, onComplete, session]);

  // Nạp trước bài nghe hiện tại và hai bài kế tiếp để bấm là phát ngay.
  useEffect(() => {
    const upcoming = new Set<AudioLine[]>();
    for (const q of questions.slice(currentIndex)) {
      const lines = q.audioLines ?? (q.groupId ? groupMap.get(q.groupId)?.audioLines : undefined);
      if (lines) upcoming.add(lines);
      if (!lines || upcoming.size === 3) break;
    }
    preloadClips([...upcoming]);
  }, [currentIndex, groupMap, questions]);

  // Timer effect — tính theo đồng hồ thật thay vì đếm số lần setInterval chạy,
  // vì trình duyệt làm chậm timer khi tab bị ẩn hoặc điện thoại khóa màn hình.
  const remainingAtMountRef = useRef(remainingSeconds);
  const elapsedAtMountRef = useRef(elapsedSeconds);
  useEffect(() => {
    const mountedAt = Date.now();
    const tick = () => {
      const passed = Math.floor((Date.now() - mountedAt) / 1000);
      setElapsedSeconds(elapsedAtMountRef.current + passed);
      if (session.mode === 'exam') {
        const left = Math.max(0, remainingAtMountRef.current - passed);
        setRemainingSeconds(left);
        if (left === 0) window.clearInterval(timer);
      }
    };
    const timer = window.setInterval(() => {
      tick();
      setQuestionElapsedSec((prev) => prev + 1);
    }, 1000);
    // Cập nhật ngay khi quay lại tab để đồng hồ không "đứng" vài giây.
    const onVisible = () => {
      if (document.visibilityState === 'visible') tick();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisible);
      toeicSpeech.stop();
    };
  }, [session.mode]);

  // Auto-submit on timer expiration in Exam Mode
  useEffect(() => {
    if (session.mode === 'exam' && remainingSeconds === 0 && !submittedRef.current) {
      finalizeSubmission();
    }
  }, [remainingSeconds, session.mode, finalizeSubmission]);

  // Dialog sync
  useEffect(() => {
    const dlg = submitDialogRef.current;
    if (!dlg) return;
    if (submitModalOpen && !dlg.open) dlg.showModal();
    else if (!submitModalOpen && dlg.open) dlg.close();
  }, [submitModalOpen]);

  useEffect(() => {
    const dlg = exitDialogRef.current;
    if (!dlg) return;
    if (exitModalOpen && !dlg.open) dlg.showModal();
    else if (!exitModalOpen && dlg.open) dlg.close();
  }, [exitModalOpen]);

  const handleSelectOption = useCallback(
    (optionIndex: number) => {
      if (!currentQ) return;
      // In practice mode, lock first choice for instant feedback or allow exploring?
      // Allowing re-check is helpful, or locking once picked preserves honest accuracy!
      // Let's lock once picked in practice mode so metrics stay accurate, while in exam mode user can freely change answers.
      if (session.mode === 'practice' && answers[currentQ.id] !== undefined) {
        return;
      }
      setAnswers((prev) => ({ ...prev, [currentQ.id]: optionIndex }));
      if (session.mode === 'practice' && onRecordPracticeMistake) {
        const isWrong = optionIndex !== currentQ.correctIndex;
        const isFlagged = flaggedIds.includes(currentQ.id);
        onRecordPracticeMistake(currentQ.id, isWrong, isFlagged, optionIndex);
      }
    },
    [answers, currentQ, flaggedIds, onRecordPracticeMistake, session.mode]
  );

  const toggleEliminateOption = useCallback(
    (optionIndex: number) => {
      if (!currentQ) return;
      setEliminated((prev) => {
        const list = prev[currentQ.id] ?? [];
        const exists = list.includes(optionIndex);
        return {
          ...prev,
          [currentQ.id]: exists
            ? list.filter((i) => i !== optionIndex)
            : [...list, optionIndex],
        };
      });
    },
    [currentQ]
  );

  const toggleFlag = useCallback(() => {
    if (!currentQ) return;
    setFlaggedIds((prev) => {
      const exists = prev.includes(currentQ.id);
      const next = exists ? prev.filter((id) => id !== currentQ.id) : [...prev, currentQ.id];
      if (session.mode === 'practice' && onRecordPracticeMistake && !exists) {
        const chosen = answers[currentQ.id];
        onRecordPracticeMistake(
          currentQ.id,
          chosen !== undefined && chosen !== currentQ.correctIndex,
          true,
          chosen
        );
      }
      return next;
    });
  }, [answers, currentQ, onRecordPracticeMistake, session.mode]);

  // Keyboard shortcuts: A-D / 1-4, Left/Right, F
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (submitModalOpen || exitModalOpen || !currentQ) return;
      // Ctrl/Cmd + C, A, F… là phím tắt của trình duyệt, không phải chọn đáp án.
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }

      const key = e.key.toLowerCase();
      if (key === 'arrowleft') {
        e.preventDefault();
        setCurrentIndex((i) => Math.max(0, i - 1));
      } else if (key === 'arrowright') {
        e.preventDefault();
        setCurrentIndex((i) => Math.min(questions.length - 1, i + 1));
      } else if (key === 'f') {
        e.preventDefault();
        toggleFlag();
      } else {
        const map: Record<string, number> = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
        if (key in map && map[key] < currentQ.options.length) {
          e.preventDefault();
          handleSelectOption(map[key]);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentQ, exitModalOpen, handleSelectOption, questions.length, submitModalOpen, toggleFlag]);

  if (!currentQ) {
    return (
      <div className="main-content">
        <p>Không tìm thấy câu hỏi cho bài thi này.</p>
        <button type="button" className="btn btn-primary" onClick={() => onExit(true)}>
          Quay lại
        </button>
      </div>
    );
  }

  const answeredCount = Object.keys(answers).length;
  const unansweredCount = questions.length - answeredCount;
  const chosenIndex = answers[currentQ.id];
  const isAnswered = chosenIndex !== undefined;
  const isPracticeEvaluated = session.mode === 'practice' && isAnswered;
  const isFlagged = flaggedIds.includes(currentQ.id);

  const isListeningPart = currentQ.part <= 4;
  const audioLines = currentQ.audioLines ?? currentGroup?.audioLines;
  const strictLock = session.mode === 'exam' && settings.strictAudioInExam;
  const isImportedEts = Boolean(session.importedExamId || currentQ.testId === 'imported-ets');
  const cueSeconds = currentQ.audioStartSec ?? currentGroup?.audioStartSec;

  // For Part 1 & 2, hide spoken choices by default unless revealed or evaluated in practice mode (and never hide for ETS answer sheets)
  const shouldHidePart12Text =
    !isImportedEts &&
    (currentQ.part === 1 || currentQ.part === 2) &&
    (strictLock || (!isPracticeEvaluated && !revealListeningText));

  const timerClass =
    session.mode === 'exam'
      ? remainingSeconds <= 60
        ? 'critical'
        : remainingSeconds <= 300
          ? 'warning'
          : ''
      : '';

  const isReadingSplit = currentQ.part === 6 || currentQ.part === 7;
  const groupQuestions = currentGroup
    ? currentGroup.questionIds
        .map((id) => questions.findIndex((q) => q.id === id))
        .filter((idx) => idx >= 0)
    : [];

  const pacingSpec = PART_PACING_TARGET_SEC[currentQ.part];
  const isOverPacing = questionElapsedSec > pacingSpec.sec;

  const renderQuestionCard = () => (
    <section ref={questionCardRef} className="surface-card question-card" aria-label={`Câu hỏi ${currentIndex + 1}`}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
          <span className="badge badge-brand">Part {currentQ.part}</span>
          <span className="badge badge-neutral mono-num">
            Câu {currentIndex + 1} / {questions.length}
          </span>
          <span
            className={`badge mono-num ${isOverPacing ? 'badge-amber' : 'badge-neutral'}`}
            title={`Mục tiêu tốc độ Part ${currentQ.part}: ${pacingSpec.label}`}
          >
            Nhịp: {questionElapsedSec}s / {pacingSpec.label}
          </span>
          {currentGroup && groupQuestions.length > 1 && (
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              ({currentGroup.title})
            </span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          {(currentQ.part === 1 || currentQ.part === 2) && !strictLock && !isPracticeEvaluated && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setRevealListeningText((v) => !v)}
            >
              {revealListeningText ? <EyeOff size={14} /> : <Eye size={14} />}
              {revealListeningText ? 'Ẩn chữ A/B/C' : 'Hiện chữ'}
            </button>
          )}
          <button
            type="button"
            className={`btn btn-sm ${isFlagged ? 'btn-primary' : 'btn-secondary'}`}
            style={isFlagged ? { backgroundColor: 'var(--amber)', borderColor: 'var(--amber)' } : undefined}
            onClick={toggleFlag}
            aria-pressed={isFlagged}
          >
            <Flag size={14} />
            {isFlagged ? 'Đã gắn cờ' : 'Gắn cờ (F)'}
          </button>
        </div>
      </div>

      {/* Group mini-navigator for Part 3/4/6/7 */}
      {groupQuestions.length > 1 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            Các câu trong cùng đoạn:
          </span>
          {groupQuestions.map((qIdx) => {
            const qItem = questions[qIdx];
            const answeredHere = answers[qItem.id] !== undefined;
            return (
              <button
                key={qItem.id}
                type="button"
                className={`btn btn-sm ${qIdx === currentIndex ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '0.22rem 0.55rem', fontSize: '0.78rem' }}
                onClick={() => setCurrentIndex(qIdx)}
              >
                Câu {qIdx + 1} {answeredHere ? '✓' : ''}
              </button>
            );
          })}
        </div>
      )}

      {/* Question Prompt */}
      <p className="question-stem">
        {currentQ.part === 2 && shouldHidePart12Text
          ? 'Nghe câu hỏi / câu nói từ băng audio và chọn câu phản hồi tự nhiên nhất (A, B hoặc C).'
          : currentQ.prompt}
      </p>

      {/* Options */}
      <div className="options-stack" role="radiogroup" aria-label="Các phương án trả lời">
        {currentQ.options.map((optText, idx) => {
          const isSelected = chosenIndex === idx;
          const isCorrectOption = idx === currentQ.correctIndex;
          const isEliminated = (eliminated[currentQ.id] ?? []).includes(idx);
          let stateClass = '';
          if (isPracticeEvaluated) {
            if (isCorrectOption) stateClass = 'correct';
            else if (isSelected) stateClass = 'wrong';
          } else if (isSelected) {
            stateClass = 'selected';
          }
          if (isEliminated && !isPracticeEvaluated) {
            stateClass += ' eliminated';
          }

          const displayLabel = shouldHidePart12Text
            ? `Phương án ${LETTERS[idx]} — Nghe audio để chọn`
            : optText;

          return (
            <div key={idx} className="option-row-wrap">
              <button
                type="button"
                role="radio"
                aria-checked={isSelected}
                className={`option-btn ${stateClass}`}
                disabled={isPracticeEvaluated}
                onClick={() => handleSelectOption(idx)}
                onContextMenu={(e) => {
                  if (isPracticeEvaluated) return;
                  e.preventDefault();
                  toggleEliminateOption(idx);
                }}
              >
                <span className="option-letter">{LETTERS[idx]}</span>
                <span style={{ flex: 1 }}>{displayLabel}</span>
                {isPracticeEvaluated && isCorrectOption && (
                  <CheckCircle2 size={18} style={{ color: 'var(--success)', flexShrink: 0 }} />
                )}
                {isPracticeEvaluated && isSelected && !isCorrectOption && (
                  <XCircle size={18} style={{ color: 'var(--danger)', flexShrink: 0 }} />
                )}
              </button>
              {!isPracticeEvaluated && (
                <button
                  type="button"
                  className="eliminate-btn"
                  aria-pressed={isEliminated}
                  aria-label={`${isEliminated ? 'Bỏ loại trừ' : 'Gạch loại trừ'} phương án ${LETTERS[idx]}`}
                  title="Gạch loại trừ phương án sai (hoặc chuột phải)"
                  onClick={() => toggleEliminateOption(idx)}
                >
                  <Strikethrough size={15} />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Practice Mode Instant Feedback */}
      {isPracticeEvaluated && (
        <div className="explanation-box" role="status">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
            <strong style={{ color: chosenIndex === currentQ.correctIndex ? 'var(--success)' : 'var(--danger)' }}>
              {chosenIndex === currentQ.correctIndex
                ? `Chính xác! Đáp án ${LETTERS[currentQ.correctIndex]}`
                : `Chưa đúng — Đáp án đúng là ${LETTERS[currentQ.correctIndex]}`}
            </strong>
            <span className="badge badge-amber">Bẫy TOEIC: {currentQ.trapType}</span>
          </div>
          <p>{currentQ.explanationVi}</p>
          <p style={{ fontSize: '0.88rem', color: 'var(--amber)' }}>
            <strong>Phân tích bẫy:</strong> {currentQ.trapNoteVi}
          </p>
          {currentQ.keyVocab && currentQ.keyVocab.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Từ vựng:</span>
              {currentQ.keyVocab.map((kv) => (
                <span key={kv.term} className="badge badge-neutral">
                  <strong>{kv.term}</strong>: {kv.meaningVi}
                </span>
              ))}
            </div>
          )}
          {chosenIndex !== currentQ.correctIndex && (
            <AiMistakeExplainer
              key={currentQ.id}
              question={currentQ}
              group={currentGroup}
              chosenIndex={chosenIndex}
              ai={settings.ai}
            />
          )}
          {onAskAi && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ alignSelf: 'flex-start' }}
              onClick={() => onAskAi(currentQ.id)}
            >
              <Sparkles size={14} />
              Hỏi Gia sư AI về câu này
            </button>
          )}
        </div>
      )}

      {/* Prev / Next Navigation */}
      <div className="runner-footer-nav">
        <button
          type="button"
          className="btn btn-secondary"
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
        >
          <ArrowLeft size={16} />
          Câu trước
        </button>

        <span className="shortcut-hint" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          Phím tắt: A–D chọn • Chuột phải gạch loại trừ • ←/→ chuyển câu • F gắn cờ
        </span>

        {currentIndex < questions.length - 1 ? (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
          >
            Câu tiếp theo
            <ArrowRight size={16} />
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setSubmitModalOpen(true)}
          >
            <Send size={16} />
            Nộp bài & Chấm điểm
          </button>
        )}
      </div>
    </section>
  );

  return (
    <div className="runner-shell">
      {/* Sticky Top Header */}
      <header ref={topbarRef} className="runner-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setExitModalOpen(true)}>
            <ArrowLeft size={16} />
            Thoát
          </button>
          <div>
            <div style={{ fontWeight: 800, fontSize: '0.96rem' }}>{session.label}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              {session.mode === 'exam' ? 'Chế độ Thi thật' : 'Chế độ Luyện tập'} • Đã làm {answeredCount}/{questions.length}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          <div className={`timer-pill mono-num ${timerClass}`} aria-live="off">
            <Clock size={15} />
            {session.mode === 'exam' ? formatDuration(remainingSeconds) : formatDuration(elapsedSeconds)}
          </div>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setShowPalette((v) => !v)}
            aria-pressed={showPalette}
          >
            <LayoutGrid size={15} />
            Bảng câu
          </button>

          <button type="button" className="btn btn-primary btn-sm" onClick={() => setSubmitModalOpen(true)}>
            <Send size={15} />
            Nộp bài
          </button>
        </div>
      </header>

      {/* Main Runner Workspace */}
      <main className={`runner-layout ${showPalette ? '' : 'palette-hidden'}`}>
        <div ref={mainColRef} className="runner-main-col">
          {/* Persistent ETS MP3 Player (never resets when switching questions!) */}
          {(isImportedEts || mp3Url) && (
            <Mp3AudioPlayer
              audioUrl={mp3Url}
              fileName={mp3Name}
              defaultSpeed={settings.defaultSpeed}
              strictExamMode={strictLock}
              cueSeconds={cueSeconds}
              onAttachAudioFile={handleAttachAudioOnTheFly}
            />
          )}

          {isListeningPart && audioLines && !mp3Url && (
            <AudioPlayer
              lines={audioLines}
              defaultSpeed={settings.defaultSpeed}
              lockTranscript={strictLock && !isPracticeEvaluated}
            />
          )}

          {currentQ.part === 1 && currentQ.sceneId && (
            <div className="scene-frame">
              <Part1Scene sceneId={currentQ.sceneId} />
            </div>
          )}

          {(currentQ.part === 3 || currentQ.part === 4) && currentGroup?.graphic && (
            <GraphicCard graphic={currentGroup.graphic} />
          )}

          {pdfUrl ? (
            <div className={showPdfPane ? 'split-reading-grid' : undefined}>
              {showPdfPane && (
                <div className="passage-pane" style={{ gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <strong style={{ fontSize: '0.86rem' }}>
                      Đề thi PDF: {session.pdfFileName ?? 'ETS Booklet'}
                    </strong>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <a
                        href={pdfUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-secondary btn-sm"
                      >
                        Mở tab mới
                      </a>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => setShowPdfPane(false)}
                      >
                        Ẩn PDF
                      </button>
                    </div>
                  </div>
                  <iframe
                    src={pdfUrl}
                    title="Đề thi PDF ETS"
                    style={{
                      width: '100%',
                      minHeight: '72vh',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--bg-surface)',
                    }}
                  />
                </div>
              )}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {!showPdfPane && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    style={{ alignSelf: 'flex-start' }}
                    onClick={() => setShowPdfPane(true)}
                  >
                    Hiện lại khung PDF đề thi
                  </button>
                )}
                {renderQuestionCard()}
              </div>
            </div>
          ) : isReadingSplit && currentGroup?.documents ? (
            <div className="split-reading-grid">
              <div className="passage-pane">
                {currentGroup.documents.length >= 2 && (
                  <div
                    role="group"
                    aria-label="Chọn văn bản hiển thị"
                    style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}
                  >
                    <button
                      type="button"
                      className={`btn btn-sm ${activeDocFilter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => setActiveDocFilter('all')}
                    >
                      Tất cả ({currentGroup.documents.length})
                    </button>
                    {currentGroup.documents.map((doc, dIdx) => (
                      <button
                        key={doc.id}
                        type="button"
                        className={`btn btn-sm ${activeDocFilter === dIdx ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setActiveDocFilter(dIdx)}
                      >
                        Văn bản {dIdx + 1}: {doc.docType}
                      </button>
                    ))}
                  </div>
                )}
                {currentGroup.documents
                  .filter((_, dIdx) => activeDocFilter === 'all' || activeDocFilter === dIdx)
                  .map((doc) => (
                    <ReadingDocumentCard key={doc.id} doc={doc} />
                  ))}
              </div>
              <div>{renderQuestionCard()}</div>
            </div>
          ) : (
            renderQuestionCard()
          )}
        </div>

        {/* Question Palette Sidebar */}
        {showPalette && (
          <aside className="surface-card palette-card" aria-label="Bảng điều hướng câu hỏi">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: '0.9rem' }}>Danh sách câu ({answeredCount}/{questions.length})</strong>
              {flaggedIds.length > 0 && (
                <span className="badge badge-amber mono-num">{flaggedIds.length} cờ</span>
              )}
            </div>

            <div className="palette-grid">
              {questions.map((q, idx) => {
                const chosen = answers[q.id];
                const flagged = flaggedIds.includes(q.id);
                let tileClass = 'palette-tile';
                if (idx === currentIndex) tileClass += ' current';
                if (chosen !== undefined) {
                  if (session.mode === 'practice') {
                    tileClass += chosen === q.correctIndex ? ' correct' : ' wrong';
                  } else {
                    tileClass += ' answered';
                  }
                }
                if (flagged) tileClass += ' flagged';

                return (
                  <button
                    key={q.id}
                    type="button"
                    className={tileClass}
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Câu ${idx + 1} (Part ${q.part})${flagged ? ', đã gắn cờ' : ''}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <span>• Chấm vàng ở góc: Đã gắn cờ xem lại</span>
              <span>• Xanh ngọc: Đã chọn đáp án</span>
            </div>
          </aside>
        )}
      </main>

      {/* Native Submit Confirmation Dialog */}
      <dialog ref={submitDialogRef} aria-labelledby="submit-dialog-title" onClose={() => setSubmitModalOpen(false)}>
        <div className="dialog-header">
          <h2 id="submit-dialog-title" style={{ fontSize: '1.1rem', fontWeight: 800 }}>
            Xác nhận nộp bài?
          </h2>
        </div>
        <div className="dialog-body">
          <p>
            Bạn đã trả lời <strong className="mono-num">{answeredCount}/{questions.length}</strong> câu hỏi.
          </p>
          {unansweredCount > 0 && (
            <div className="tip-box" role="alert">
              Còn <strong className="mono-num">{unansweredCount}</strong> câu chưa chọn đáp án! Trong phòng thi TOEIC thật không bị trừ điểm câu sai — bạn có muốn rà lại trước khi nộp?
            </div>
          )}
          {flaggedIds.length > 0 && (
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Số câu đang gắn cờ: <strong className="mono-num">{flaggedIds.length}</strong> câu.
            </p>
          )}
        </div>
        <div className="dialog-footer">
          <button
            type="button"
            className="btn btn-secondary"
            autoFocus
            onClick={() => setSubmitModalOpen(false)}
          >
            Tiếp tục làm bài
          </button>
          <button type="button" className="btn btn-primary" onClick={finalizeSubmission}>
            Nộp bài & Chấm điểm
          </button>
        </div>
      </dialog>

      {/* Native Exit Confirmation Dialog */}
      <dialog ref={exitDialogRef} aria-labelledby="exit-dialog-title" onClose={() => setExitModalOpen(false)}>
        <div className="dialog-header">
          <h2 id="exit-dialog-title" style={{ fontSize: '1.1rem', fontWeight: 800 }}>
            Thoát khỏi bài làm?
          </h2>
        </div>
        <div className="dialog-body">
          <p style={{ color: 'var(--text-secondary)' }}>
            Bài làm đang được <strong>tự động lưu nháp</strong> ({answeredCount}/{questions.length} câu). Bạn có thể lưu nháp để quay lại làm tiếp đúng vị trí và thời gian còn lại, hoặc hủy bỏ hẳn bài đang làm.
          </p>
        </div>
        <div className="dialog-footer">
          <button
            type="button"
            className="btn btn-secondary"
            autoFocus
            onClick={() => setExitModalOpen(false)}
          >
            Ở lại làm tiếp
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              toeicSpeech.stop();
              onExit(false);
            }}
          >
            <Save size={15} />
            Lưu nháp & Thoát
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => {
              toeicSpeech.stop();
              clearSessionDraft();
              onExit(true);
            }}
          >
            Hủy bỏ bài làm
          </button>
        </div>
      </dialog>
    </div>
  );
};
