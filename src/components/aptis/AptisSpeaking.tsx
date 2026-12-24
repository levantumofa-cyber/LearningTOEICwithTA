import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Ear, Loader2, Mic, RotateCcw, Send, SkipForward, Square, Timer } from 'lucide-react';
import type { AptisFeedback, AptisRecord, SpeakingPart, SpeakingPrompt } from '../../types/aptis';
import type { AiConfig, TestAttempt } from '../../types/toeic';
import { SECTION_MINUTES } from '../../data/aptis/exam';
import { getSpeakingFullSet, SPEAKING_FULL_SETS, SPEAKING_PROMPTS } from '../../data/aptis/speaking';
import { hasActiveCloudAi } from '../../utils/aiClient';
import { createAptisAttempt, formatClock } from '../../utils/aptis';
import { canHearAudio, gradeSpeaking, type SpokenAnswer } from '../../utils/aptisScoring';
import { addWork, loadWork } from '../../utils/aptisWork';
import { closeMicrophone, isRecordingSupported, openMicrophone, playBeep, startRecording, type ActiveRecording } from '../../utils/recorder';
import { isSpeechRecognitionSupported, startShadowingRecognition } from '../../utils/shadowing';
import { toeicSpeech } from '../../utils/speech';
import { Part1Scene } from '../Part1Scene';
import { FeedbackPanel, GuidePanel, ModelAnswers, PartTabs, WorkHistory } from './shared';

export interface SpeakingPreset {
  part?: SpeakingPart;
  full?: boolean;
  setNo?: number;
}

interface Props {
  ai: AiConfig;
  attempts: TestAttempt[];
  preset?: SpeakingPreset;
  onSaveAttempt: (attempt: TestAttempt) => void;
  onOpenSettings: () => void;
}

type Tab = SpeakingPart | 'full';

const TABS: { id: Tab; label: string }[] = [
  { id: 1, label: 'Phần 1: So sánh hai ảnh' },
  { id: 2, label: 'Phần 2: Chủ đề trừu tượng' },
  { id: 3, label: 'Phần 3 và 4: Trình bày hai phía' },
  { id: 'full', label: `Trọn bài ${SECTION_MINUTES.speaking} phút` },
];

export const AptisSpeaking: React.FC<Props> = ({ ai, attempts, preset, onSaveAttempt, onOpenSettings }) => {
  const [tab, setTab] = useState<Tab>(preset?.full ? 'full' : preset?.part ?? 2);
  const [work, setWork] = useState(() => loadWork('speaking'));
  const doneIds = new Set(work.map((w) => w.promptId));
  const firstNew = (part: SpeakingPart) => {
    const list = SPEAKING_PROMPTS.filter((p) => p.part === part);
    return (list.find((p) => !doneIds.has(p.id)) ?? list[0]).id;
  };
  const [promptId, setPromptId] = useState(() => firstNew(tab === 'full' ? 2 : tab));
  const [setNo, setSetNo] = useState(preset?.setNo ?? 1);

  const prompts = useMemo(
    () => (tab === 'full' ? getSpeakingFullSet(setNo) : SPEAKING_PROMPTS.filter((p) => p.id === promptId)),
    [tab, setNo, promptId]
  );
  const list = tab === 'full' ? [] : SPEAKING_PROMPTS.filter((p) => p.part === tab);
  const sessionId = tab === 'full' ? `full-${setNo}` : promptId;
  const next = list[(list.findIndex((p) => p.id === promptId) + 1) % Math.max(1, list.length)];

  return (
    <div className="ap-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Luyện Nói</h1>
          <p className="page-subtitle">
            Bốn phần trong khoảng {SECTION_MINUTES.speaking} phút, nói vào micro của máy tính. C1 cần khoảng 5/6 ở phần 2 và phần 3, 4.
          </p>
        </div>
      </div>

      <PartTabs
        tabs={TABS}
        value={tab}
        label="Phần thi Nói"
        onChange={(t) => {
          setTab(t);
          if (t !== 'full') setPromptId(firstNew(t));
        }}
      />

      <div className="ap-picker" role="group" aria-label="Chọn đề">
        {tab === 'full'
          ? Array.from({ length: SPEAKING_FULL_SETS }, (_, i) => i + 1).map((no) => (
              <button key={no} type="button" className="speed-btn" aria-pressed={setNo === no} onClick={() => setSetNo(no)}>
                Đề {no}
                {attempts.some((a) => a.aptis?.skill === 'speaking' && a.aptis.setId === `full-${no}`) && ' ✓'}
              </button>
            ))
          : list.map((p) => (
              <button key={p.id} type="button" className="speed-btn" aria-pressed={p.id === promptId} onClick={() => setPromptId(p.id)}>
                {p.title}
                {doneIds.has(p.id) && ' ✓'}
              </button>
            ))}
      </div>

      {tab !== 'full' && <GuidePanel guideId={`speaking-${tab}`} />}

      <SpeakingSession
        key={sessionId}
        prompts={prompts}
        sessionId={sessionId}
        label={tab === 'full' ? `Nói trọn bài Đề ${setNo}` : `Nói phần ${tab === 3 ? '3 và 4' : tab}: ${prompts[0].title}`}
        full={tab === 'full'}
        ai={ai}
        onOpenSettings={onOpenSettings}
        onSaveAttempt={(a) => {
          onSaveAttempt(a);
          setWork(loadWork('speaking'));
        }}
        onNext={tab === 'full' || list.length < 2 ? undefined : () => setPromptId(next.id)}
      />

      <WorkHistory entries={work} />
    </div>
  );
};

/* ---------- Một lượt nói ---------- */

interface Step {
  promptId: string;
  title: string;
  /** Câu hỏi được đọc to và hiện trên màn hình. */
  questions: string[];
  prepSec: number;
  speakSec: number;
}

function buildSteps(prompts: SpeakingPrompt[]): Step[] {
  return prompts.flatMap((p): Step[] => {
    if (p.part === 1) {
      return p.questions.map((q, i) => ({
        promptId: p.id,
        title: `Phần 1, câu ${i + 1}/${p.questions.length}`,
        questions: [q],
        prepSec: 0,
        speakSec: 45,
      }));
    }
    if (p.part === 2) return [{ promptId: p.id, title: 'Phần 2', questions: p.questions, prepSec: 60, speakSec: 120 }];
    return [
      { promptId: p.id, title: 'Phần 3, bài trình bày', questions: p.questions, prepSec: 60, speakSec: 90 },
      { promptId: p.id, title: 'Phần 4, câu hỏi thêm', questions: [p.followUp ?? ''], prepSec: 0, speakSec: 45 },
    ];
  });
}

type Phase = 'idle' | 'listen' | 'prep' | 'speak' | 'done' | 'grading' | 'result';

interface Take {
  audio?: Blob;
  url?: string;
  transcript: string;
}

const PHASE_TEXT: Record<'listen' | 'prep' | 'speak', string> = {
  listen: 'Nghe câu hỏi',
  prep: 'Chuẩn bị',
  speak: 'Đang ghi âm, hãy nói',
};

/** Máy tính ghi âm và nhận diện giọng nói cùng lúc được; điện thoại chỉ làm được một việc với micro. */
const isPhone = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

interface SessionProps {
  prompts: SpeakingPrompt[];
  sessionId: string;
  label: string;
  full: boolean;
  ai: AiConfig;
  onOpenSettings: () => void;
  onSaveAttempt: (attempt: TestAttempt) => void;
  onNext?: () => void;
}

const SpeakingSession: React.FC<SessionProps> = ({ prompts, sessionId, label, full, ai, onOpenSettings, onSaveAttempt, onNext }) => {
  const steps = useMemo(() => buildSteps(prompts), [prompts]);
  const [phase, setPhase] = useState<Phase>('idle');
  const [stepIndex, setStepIndex] = useState(0);
  const [left, setLeft] = useState(0);
  const [takes, setTakes] = useState<Take[]>([]);
  const [liveText, setLiveText] = useState('');
  const [micNote, setMicNote] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Record<string, AptisFeedback> | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  /** Mỗi lượt nói có một số; dừng hoặc rời trang thì số đổi và lượt cũ tự ngừng. */
  const runRef = useRef(0);
  const skipRef = useRef<(() => void) | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recordingRef = useRef<ActiveRecording | null>(null);
  const stopRecognitionRef = useRef<(() => void) | null>(null);
  const wakeLockRef = useRef<{ release: () => Promise<void> } | null>(null);
  const urlsRef = useRef<string[]>([]);
  const startedAtRef = useRef(0);

  const cloud = hasActiveCloudAi(ai);
  const hears = canHearAudio(ai);
  const canRecord = isRecordingSupported();
  const canTranscribe = !hears && isSpeechRecognitionSupported();
  const wantRecording = canRecord && (!canTranscribe || !isPhone());

  const releaseDevices = () => {
    toeicSpeech.stop();
    stopRecognitionRef.current?.();
    stopRecognitionRef.current = null;
    void recordingRef.current?.stop();
    recordingRef.current = null;
    closeMicrophone(streamRef.current);
    streamRef.current = null;
    void wakeLockRef.current?.release().catch(() => undefined);
    wakeLockRef.current = null;
  };

  const dropUrls = () => {
    urlsRef.current.forEach((u) => URL.revokeObjectURL(u));
    urlsRef.current = [];
  };

  useEffect(
    () => () => {
      runRef.current += 1;
      skipRef.current?.();
      releaseDevices();
      dropUrls();
    },
    []
  );

  /** Chờ hết giờ hoặc tới khi người học bấm bỏ qua. */
  const countdown = (seconds: number) =>
    new Promise<void>((resolve) => {
      const end = Date.now() + seconds * 1000;
      setLeft(seconds);
      const finish = () => {
        window.clearInterval(timer);
        skipRef.current = null;
        resolve();
      };
      const timer = window.setInterval(() => {
        const rest = (end - Date.now()) / 1000;
        setLeft(rest);
        if (rest <= 0) finish();
      }, 200);
      skipRef.current = finish;
    });

  const readAloud = (texts: string[]) =>
    new Promise<void>((resolve) => {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(guard);
        skipRef.current = null;
        toeicSpeech.stop();
        resolve();
      };
      // Máy không có giọng đọc hoặc bị kẹt thì vẫn đi tiếp, câu hỏi luôn hiện trên màn hình.
      const guard = window.setTimeout(finish, 6000 + texts.join(' ').length * 110);
      skipRef.current = finish;
      toeicSpeech.playLines(
        texts.map((text) => ({ speaker: 'Woman' as const, accent: 'UK' as const, text })),
        { rate: 1, onEnd: finish, onError: finish }
      );
    });

  const startTranscribing = (isCurrent: () => boolean, onText: (text: string) => void) => {
    let base = '';
    let latest = '';
    let wanted = true;
    const listen = () => {
      const stop = startShadowingRecognition({
        accent: 'UK',
        continuous: true,
        onTranscript: (text) => {
          latest = base ? `${base} ${text}` : text;
          onText(latest);
        },
        onError: (message, code) => {
          if (code === 'no-speech' || code === 'aborted') return;
          wanted = false;
          setMicNote(message);
        },
        onEnd: () => {
          stopRecognitionRef.current = null;
          // Trình duyệt hay tự ngắt khi người nói dừng lại: còn giờ thì nghe tiếp.
          if (!wanted || !isCurrent()) return;
          base = latest;
          window.setTimeout(() => {
            if (wanted && isCurrent()) listen();
          }, 150);
        },
      });
      stopRecognitionRef.current = stop;
    };
    listen();
    return () => {
      wanted = false;
      stopRecognitionRef.current?.();
      stopRecognitionRef.current = null;
    };
  };

  const run = async () => {
    const id = runRef.current + 1;
    runRef.current = id;
    const current = () => runRef.current === id;
    dropUrls();
    setTakes([]);
    setFeedback(null);
    setMicNote(null);
    setLiveText('');
    setStepIndex(0);
    startedAtRef.current = Date.now();
    setPhase('listen');
    topRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });

    if (wantRecording) {
      try {
        const stream = await openMicrophone();
        if (!current()) {
          closeMicrophone(stream);
          return;
        }
        streamRef.current = stream;
      } catch {
        if (!current()) return;
        setMicNote('Chưa dùng được micro. Bạn vẫn luyện nói theo giờ được, rồi gõ lại ý chính để chấm. Muốn ghi âm thì cho phép micro ở biểu tượng ổ khóa cạnh địa chỉ trang.');
      }
    }
    try {
      // Điện thoại tự tắt màn hình trong phút chuẩn bị sẽ làm mất bản ghi.
      wakeLockRef.current = (await navigator.wakeLock?.request('screen')) ?? null;
    } catch {
      // Không giữ sáng màn hình được thì vẫn nói bình thường.
    }

    const collected: Take[] = [];
    for (let i = 0; i < steps.length; i += 1) {
      const step = steps[i];
      setStepIndex(i);
      setLiveText('');
      setPhase('listen');
      setLeft(0);
      await readAloud(step.questions);
      if (!current()) return;
      if (step.prepSec > 0) {
        setPhase('prep');
        await countdown(step.prepSec);
        if (!current()) return;
      }
      setPhase('speak');
      playBeep();
      let transcript = '';
      const speaking = () => current() && !stepOver;
      let stepOver = false;
      const recording = streamRef.current ? startRecording(streamRef.current) : null;
      recordingRef.current = recording;
      const stopTranscribing = canTranscribe
        ? startTranscribing(speaking, (text) => {
            transcript = text;
            if (current()) setLiveText(text);
          })
        : null;
      await countdown(step.speakSec);
      stepOver = true;
      stopTranscribing?.();
      const audio = await recording?.stop();
      recordingRef.current = null;
      if (!current()) return;
      // Trình duyệt trả nốt vài chữ cuối ngay sau khi dừng nghe.
      if (canTranscribe) await new Promise((r) => window.setTimeout(r, 500));
      if (!current()) return;
      const usable = audio && audio.size > 0 ? audio : undefined;
      const url = usable ? URL.createObjectURL(usable) : undefined;
      if (url) urlsRef.current.push(url);
      collected.push({ audio: usable, url, transcript });
      setTakes([...collected]);
    }
    releaseDevices();
    setPhase('done');
  };

  const abort = () => {
    runRef.current += 1;
    skipRef.current?.();
    releaseDevices();
    setPhase('idle');
  };

  const answersOf = (promptId: string): SpokenAnswer[] =>
    steps
      .map((s, i) => ({ s, take: takes[i] }))
      .filter(({ s }) => s.promptId === promptId)
      .map(({ s, take }) => ({
        question: s.questions.join(' '),
        seconds: s.speakSec,
        audio: take?.audio,
        transcript: take?.transcript ?? '',
      }));

  const grade = async (targets: SpeakingPrompt[]) => {
    const id = runRef.current;
    setPhase('grading');
    const results = await Promise.all(targets.map(async (p) => [p.id, await gradeSpeaking(ai, p, answersOf(p.id))] as const));
    const scored = results.filter(([, f]) => f.score !== undefined);
    if (scored.length > 0 || !cloud) {
      addWork(
        targets
          .filter((p) => !cloud || scored.some(([pid]) => pid === p.id))
          .map((p) => {
            const f = results.find(([pid]) => pid === p.id)![1];
            return {
              skill: 'speaking' as const,
              promptId: p.id,
              part: p.part,
              title: p.title,
              answers: f.transcripts ?? answersOf(p.id).map((a) => a.transcript),
              score: f.score,
              max: f.max,
              improved: f.improved || undefined,
            };
          })
      );
      const parts: AptisRecord['parts'] = {};
      for (const [pid, f] of scored) parts[`p${prompts.find((p) => p.id === pid)!.part}`] = { got: f.score!, max: f.max };
      onSaveAttempt(
        createAptisAttempt({
          label,
          record: { skill: 'speaking', setId: sessionId, parts, ai: scored.length > 0 },
          startedAt: new Date(startedAtRef.current).toISOString(),
          durationSeconds: (Date.now() - startedAtRef.current) / 1000,
          mode: full ? 'exam' : 'practice',
        })
      );
    }
    if (runRef.current !== id) return;
    setFeedback((prev) => ({ ...prev, ...Object.fromEntries(results) }));
    setPhase('result');
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' }));
  };

  const active = phase === 'listen' || phase === 'prep' || phase === 'speak';
  const step = steps[stepIndex];
  const prompt = prompts.find((p) => p.id === step.promptId) ?? prompts[0];
  const failed = feedback && cloud ? prompts.filter((p) => !feedback[p.id]?.fromCloud) : [];
  const nothingToGrade = !takes.some((t) => (hears && t.audio) || t.transcript.trim());
  const total = active && phase === 'prep' ? step.prepSec : step.speakSec;

  return (
    <div className="ap-session" ref={topRef}>
      {phase === 'idle' && (
        <section className="surface-card section-card" aria-label="Chuẩn bị nói">
          <h2 className="section-title">
            <Mic size={18} aria-hidden="true" />
            {full ? label : prompts[0].title}
          </h2>
          <ol className="ap-steps">
            {steps.map((s) => (
              <li key={s.title + s.promptId}>
                <strong>{s.title}</strong>: {s.prepSec > 0 ? `chuẩn bị ${s.prepSec} giây, ` : 'nói ngay, '}nói {s.speakSec} giây
              </li>
            ))}
          </ol>
          <p className="muted">
            {hears
              ? 'Bản ghi âm được gửi tới Gemini bằng khóa của bạn để chấm cả phát âm và độ trôi chảy.'
              : cloud
                ? 'Trình duyệt chép lại lời bạn nói rồi gửi cho AI chấm. Muốn chấm cả phát âm, chọn Gemini trong Cài đặt.'
                : canTranscribe
                  ? 'Chưa bật AI nên chưa có điểm: máy chép lời và đếm từ, bạn tự so với bài mẫu.'
                  : 'Chưa bật AI nên chưa có điểm: bạn nghe lại bản ghi và tự so với bài mẫu.'}
          </p>
          <div className="ap-actions">
            <button type="button" className="btn btn-primary" onClick={() => void run()}>
              <Mic size={17} /> Bắt đầu nói
            </button>
            {!cloud && (
              <button type="button" className="btn btn-secondary" onClick={onOpenSettings}>
                Bật AI chấm điểm
              </button>
            )}
          </div>
        </section>
      )}

      {active && (
        <section className="surface-card section-card ap-stage" data-phase={phase} aria-label={step.title}>
          <div className="ap-stage-head">
            <span className="ap-stage-step">
              {step.title} • {stepIndex + 1}/{steps.length}
            </span>
            <span className="ap-stage-phase" role="status">
              {phase === 'speak' ? <span className="mic-pulse"><Mic size={16} /></span> : phase === 'prep' ? <Timer size={16} /> : <Ear size={16} />}
              {PHASE_TEXT[phase]}
            </span>
          </div>
          {phase !== 'listen' && (
            <>
              <div className="ap-clock mono-num" role="timer">
                {formatClock(left)}
              </div>
              <div className="meter-track" aria-hidden="true">
                <div
                  className={`meter-fill ${phase === 'speak' ? 'danger' : 'amber'}`}
                  style={{ inlineSize: `${Math.max(0, Math.min(100, (left / total) * 100))}%` }}
                />
              </div>
            </>
          )}
          <SpeakingPromptText prompt={prompt} questions={step.questions} followUp={step.title.startsWith('Phần 4')} />
          {liveText && (
            <p className="ap-live" lang="en">
              {liveText}
            </p>
          )}
          {micNote && <p className="tip-box">{micNote}</p>}
          <div className="ap-actions">
            <button type="button" className="btn btn-primary" onClick={() => skipRef.current?.()}>
              {phase === 'speak' ? <Square size={16} /> : <SkipForward size={16} />}
              {phase === 'listen' ? 'Bỏ qua phần đọc' : phase === 'prep' ? 'Nói luôn' : 'Xong câu này'}
            </button>
            <button type="button" className="btn btn-ghost" onClick={abort}>
              Dừng lại
            </button>
          </div>
        </section>
      )}

      {(phase === 'done' || phase === 'grading' || phase === 'result') && (
        <>
          {prompts.map((p) => (
            <section key={p.id} className="surface-card section-card" aria-label={p.title}>
              <h2 className="section-title">
                <Mic size={18} aria-hidden="true" />
                {full ? `Phần ${p.part === 3 ? '3 và 4' : p.part}: ${p.title}` : p.title}
              </h2>
              {steps.map((s, i) =>
                s.promptId !== p.id ? null : (
                  <div key={i} className="ap-answer">
                    <div lang="en">
                      {s.questions.map((q) => (
                        <p key={q} className="ap-question">
                          {q}
                        </p>
                      ))}
                    </div>
                    {takes[i]?.url && <audio controls preload="metadata" src={takes[i].url} aria-label={`Bản ghi ${s.title}`} />}
                    {phase === 'result' ? (
                      <div className="ap-own" lang="en">
                        {(feedback?.[p.id]?.transcripts?.[steps.filter((x, k) => x.promptId === p.id && k < i).length] ?? takes[i]?.transcript) || (
                          <span lang="vi">(chưa có bản chép lời)</span>
                        )}
                      </div>
                    ) : (
                      !(hears && takes.every((t) => t.audio)) && (
                        <label className="field-group">
                          <span className="field-label">Bản chép lời, sửa lại nếu máy nghe nhầm</span>
                          <textarea
                            className="text-input ap-textarea"
                            data-size="short"
                            lang="en"
                            spellCheck={false}
                            value={takes[i]?.transcript ?? ''}
                            disabled={phase === 'grading'}
                            onChange={(e) =>
                              setTakes((prev) => prev.map((t, k) => (k === i ? { ...t, transcript: e.target.value } : t)))
                            }
                          />
                        </label>
                      )
                    )}
                  </div>
                )
              )}
              {phase === 'result' && feedback?.[p.id] && (
                <>
                  <FeedbackPanel feedback={feedback[p.id]} onOpenSettings={onOpenSettings} />
                  <ModelAnswers
                    models={p.models}
                    labels={
                      p.part === 1
                        ? p.questions.map((_, i) => `Câu ${i + 1}`)
                        : p.part === 2
                          ? ['Bài nói mẫu']
                          : ['Bài trình bày mẫu', 'Trả lời câu hỏi thêm']
                    }
                    notesVi={p.modelNotesVi}
                    spoken
                  />
                </>
              )}
            </section>
          ))}
          {micNote && <p className="tip-box">{micNote}</p>}
          <div className="ap-actions">
            {phase !== 'result' ? (
              <button
                type="button"
                className="btn btn-primary"
                disabled={phase === 'grading' || (cloud && nothingToGrade)}
                onClick={() => void grade(prompts)}
              >
                {phase === 'grading' ? <Loader2 className="spin" size={17} /> : <Send size={17} />}
                {phase === 'grading' ? 'Đang chấm, khoảng nửa phút…' : cloud ? 'Nộp bài để AI chấm' : 'Xem bài mẫu và nhận xét'}
              </button>
            ) : (
              failed.length > 0 && (
                <button type="button" className="btn btn-primary" onClick={() => void grade(failed)}>
                  <RotateCcw size={17} /> Chấm lại phần chưa có điểm
                </button>
              )
            )}
            <button type="button" className="btn btn-secondary" disabled={phase === 'grading'} onClick={() => void run()}>
              <RotateCcw size={16} /> Nói lại
            </button>
            {onNext && phase === 'result' && (
              <button type="button" className="btn btn-primary" onClick={onNext}>
                Đề tiếp theo <ArrowRight size={16} />
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
};

const SpeakingPromptText: React.FC<{ prompt: SpeakingPrompt; questions: string[]; followUp: boolean }> = ({ prompt, questions, followUp }) => (
  <div className="ap-prompt" lang="en">
    {questions.map((q) => (
      <p key={q} className="ap-question">
        {q}
      </p>
    ))}
    {prompt.photos && (
      <div className="ap-photos">
        {prompt.photos.map((id) => (
          <div key={id} className="scene-frame">
            <Part1Scene sceneId={id} />
          </div>
        ))}
      </div>
    )}
    {prompt.topic && !followUp && (
      <div className="ap-topic">
        <h3>{prompt.topic}</h3>
        <div>
          <h4>For</h4>
          <ul>
            {prompt.forPoints?.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Against</h4>
          <ul>
            {prompt.againstPoints?.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </div>
    )}
  </div>
);
