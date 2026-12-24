import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Loader2, PenLine, RotateCcw, Send, Timer } from 'lucide-react';
import type { AptisFeedback, AptisRecord, WritingPart, WritingPrompt } from '../../types/aptis';
import type { AiConfig, TestAttempt } from '../../types/toeic';
import { SECTION_MINUTES, SKILL_PARTS } from '../../data/aptis/exam';
import { getWritingFullSet, WRITING_FULL_SETS, WRITING_PROMPTS } from '../../data/aptis/writing';
import { hasActiveCloudAi } from '../../utils/aiClient';
import { countWords, createAptisAttempt, formatClock } from '../../utils/aptis';
import { gradeWriting, WRITING_MINUTES, WRITING_RANGE } from '../../utils/aptisScoring';
import { addWork, loadDraft, loadWork, saveDraft } from '../../utils/aptisWork';
import { FeedbackPanel, GuidePanel, ModelAnswers, PartTabs, WorkHistory } from './shared';

export interface WritingPreset {
  part?: WritingPart;
  full?: boolean;
  setNo?: number;
}

interface Props {
  ai: AiConfig;
  attempts: TestAttempt[];
  preset?: WritingPreset;
  onSaveAttempt: (attempt: TestAttempt) => void;
  onOpenSettings: () => void;
}

type Tab = WritingPart | 'full';

const TABS: { id: Tab; label: string }[] = [
  ...SKILL_PARTS.writing.map((p, i) => ({ id: (i + 1) as WritingPart, label: `Phần ${i + 1}: ${p.titleVi}` })),
  { id: 'full', label: `Trọn bài ${SECTION_MINUTES.writing} phút` },
];

export const AptisWriting: React.FC<Props> = ({ ai, attempts, preset, onSaveAttempt, onOpenSettings }) => {
  const [tab, setTab] = useState<Tab>(preset?.full ? 'full' : preset?.part ?? 2);
  const [work, setWork] = useState(() => loadWork('writing'));
  const doneIds = new Set(work.map((w) => w.promptId));
  const firstNew = (part: WritingPart) => {
    const list = WRITING_PROMPTS.filter((p) => p.part === part);
    return (list.find((p) => !doneIds.has(p.id)) ?? list[0]).id;
  };
  const [promptId, setPromptId] = useState(() => firstNew(tab === 'full' ? 2 : tab));
  const [setNo, setSetNo] = useState(preset?.setNo ?? 1);

  const prompts = tab === 'full' ? getWritingFullSet(setNo) : WRITING_PROMPTS.filter((p) => p.id === promptId);
  const list = tab === 'full' ? [] : WRITING_PROMPTS.filter((p) => p.part === tab);
  const sessionId = tab === 'full' ? `full-${setNo}` : promptId;
  const next = list[(list.findIndex((p) => p.id === promptId) + 1) % Math.max(1, list.length)];

  return (
    <div className="ap-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Luyện Viết</h1>
          <p className="page-subtitle">Ba phần trong {SECTION_MINUTES.writing} phút, gõ trên máy tính. C1 cần khoảng 5/6 ở phần 2 và phần 3.</p>
        </div>
      </div>

      <PartTabs
        tabs={TABS}
        value={tab}
        label="Phần thi Viết"
        onChange={(t) => {
          setTab(t);
          if (t !== 'full') setPromptId(firstNew(t));
        }}
      />

      <div className="ap-picker" role="group" aria-label="Chọn đề">
        {tab === 'full'
          ? Array.from({ length: WRITING_FULL_SETS }, (_, i) => i + 1).map((no) => (
              <button key={no} type="button" className="speed-btn" aria-pressed={setNo === no} onClick={() => setSetNo(no)}>
                Đề {no}
                {attempts.some((a) => a.aptis?.skill === 'writing' && a.aptis.setId === `full-${no}`) && ' ✓'}
              </button>
            ))
          : list.map((p) => (
              <button key={p.id} type="button" className="speed-btn" aria-pressed={p.id === promptId} onClick={() => setPromptId(p.id)}>
                {p.title}
                {doneIds.has(p.id) && ' ✓'}
              </button>
            ))}
      </div>

      {tab !== 'full' && <GuidePanel guideId={`writing-${tab}`} />}

      <WritingSession
        key={sessionId}
        prompts={prompts}
        sessionId={sessionId}
        label={tab === 'full' ? `Viết trọn bài Đề ${setNo}` : `Viết phần ${tab}: ${prompts[0].title}`}
        minutes={tab === 'full' ? SECTION_MINUTES.writing : WRITING_MINUTES[tab]}
        full={tab === 'full'}
        ai={ai}
        onOpenSettings={onOpenSettings}
        onSaveAttempt={(a) => {
          onSaveAttempt(a);
          setWork(loadWork('writing'));
        }}
        onNext={tab === 'full' || list.length < 2 ? undefined : () => setPromptId(next.id)}
      />

      <WorkHistory entries={work} />
    </div>
  );
};

interface SessionProps {
  prompts: WritingPrompt[];
  sessionId: string;
  label: string;
  minutes: number;
  full: boolean;
  ai: AiConfig;
  onOpenSettings: () => void;
  onSaveAttempt: (attempt: TestAttempt) => void;
  onNext?: () => void;
}

const slots = (p: WritingPrompt) => p.chats?.length ?? 1;

const WritingSession: React.FC<SessionProps> = ({
  prompts,
  sessionId,
  label,
  minutes,
  full,
  ai,
  onOpenSettings,
  onSaveAttempt,
  onNext,
}) => {
  const [answers, setAnswers] = useState<Record<string, string[]>>(() =>
    Object.fromEntries(prompts.map((p) => [p.id, Array.from({ length: slots(p) }, (_, i) => loadDraft(p.id)[i] ?? '')]))
  );
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<Record<string, AptisFeedback> | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const aliveRef = useRef(true);

  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
    };
  }, []);

  const running = startedAt !== null && !feedback && !busy;
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(timer);
  }, [running]);

  const begin = () => {
    if (startedAt !== null) return;
    setStartedAt(Date.now());
    setNow(Date.now());
  };

  const left = startedAt === null ? minutes * 60 : minutes * 60 - (now - startedAt) / 1000;

  const update = (promptId: string, index: number, text: string) => {
    begin();
    setAnswers((prev) => {
      const next = prev[promptId].map((a, i) => (i === index ? text : a));
      saveDraft(promptId, next);
      return { ...prev, [promptId]: next };
    });
  };

  const empty = prompts.every((p) => answers[p.id].every((a) => !a.trim()));
  const cloud = hasActiveCloudAi(ai);
  const failed = feedback && cloud ? prompts.filter((p) => !feedback[p.id].fromCloud) : [];

  const grade = async (targets: WritingPrompt[]) => {
    setBusy(true);
    const seconds = startedAt === null ? 0 : (Date.now() - startedAt) / 1000;
    const results = await Promise.all(targets.map(async (p) => [p.id, await gradeWriting(ai, p, answers[p.id])] as const));
    // Đang chấm mà chuyển sang đề khác: vẫn lưu điểm, chỉ không hiện kết quả nữa.
    const scored = results.filter(([, f]) => f.score !== undefined);
    if (scored.length > 0 || !cloud) {
      addWork(
        targets
          .filter((p) => !cloud || scored.some(([id]) => id === p.id))
          .map((p) => {
            const f = results.find(([id]) => id === p.id)![1];
            return {
              skill: 'writing' as const,
              promptId: p.id,
              part: p.part,
              title: p.title,
              answers: answers[p.id],
              score: f.score,
              max: f.max,
              improved: f.improved || undefined,
            };
          })
      );
      const parts: AptisRecord['parts'] = {};
      for (const [id, f] of scored) parts[`p${prompts.find((p) => p.id === id)!.part}`] = { got: f.score!, max: f.max };
      onSaveAttempt(
        createAptisAttempt({
          label,
          record: { skill: 'writing', setId: sessionId, parts, ai: scored.length > 0 },
          startedAt: new Date(startedAt ?? Date.now()).toISOString(),
          durationSeconds: seconds,
          mode: full ? 'exam' : 'practice',
        })
      );
    }
    if (!aliveRef.current) return;
    setFeedback((prev) => ({ ...prev, ...Object.fromEntries(results) }));
    setBusy(false);
    requestAnimationFrame(() => resultRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' }));
  };

  const editAgain = () => {
    setFeedback(null);
    setStartedAt(null);
  };

  const clearAll = () => {
    for (const p of prompts) saveDraft(p.id, []);
    setAnswers(Object.fromEntries(prompts.map((p) => [p.id, Array.from({ length: slots(p) }, () => '')])));
    editAgain();
  };

  return (
    <div className="ap-session" ref={resultRef}>
      <div className="ap-bar">
        <span
          className={`timer-pill mono-num ${startedAt !== null && left <= 0 ? 'critical' : startedAt !== null && left < 180 ? 'warning' : ''}`}
          role="timer"
        >
          <Timer size={16} aria-hidden="true" />
          {left > 0 ? formatClock(left) : `Quá ${formatClock(-left)}`}
        </span>
        {!feedback && (
          <span className="ap-bar-note">
            {startedAt === null
              ? 'Đồng hồ chạy khi bạn bắt đầu gõ.'
              : left <= 0
                ? 'Hết giờ. Trong phòng thi bài sẽ tự nộp lúc này.'
                : full
                  ? 'Nên chia 10, 15 và 20 phút cho ba phần.'
                  : 'Bài được lưu tự động trên máy này.'}
          </span>
        )}
        {startedAt === null && !feedback && (
          <button type="button" className="btn btn-secondary btn-sm" onClick={begin}>
            Bấm giờ ngay
          </button>
        )}
      </div>

      {prompts.map((p) => (
        <section key={p.id} className="surface-card section-card" aria-label={`Phần ${p.part}: ${p.title}`}>
          <h2 className="section-title">
            <PenLine size={18} aria-hidden="true" />
            {full ? `Phần ${p.part}: ${p.title}` : p.title}
          </h2>
          <PromptText prompt={p} />

          {(p.chats ?? [null]).map((chat, i) => (
            <div key={i} className="ap-answer">
              {chat && (
                <div className="chat-bubble" lang="en">
                  <strong>{chat.name}</strong>
                  <p>{chat.text}</p>
                </div>
              )}
              {feedback ? (
                <div className="ap-own" lang="en">
                  {answers[p.id][i].trim() || <span lang="vi">(để trống)</span>}
                </div>
              ) : (
                <>
                  <textarea
                    className="text-input ap-textarea"
                    data-size={p.part === 1 ? 'short' : 'long'}
                    lang="en"
                    spellCheck={false}
                    autoCorrect="off"
                    autoCapitalize="sentences"
                    aria-label={chat ? `Trả lời ${chat.name}` : `Bài viết phần ${p.part}`}
                    placeholder={p.part === 3 ? 'Dòng đầu là tiêu đề…' : p.part === 2 ? 'Dear…' : 'Trả lời…'}
                    value={answers[p.id][i]}
                    disabled={busy}
                    onChange={(e) => update(p.id, i, e.target.value)}
                  />
                  <WordCount text={answers[p.id][i]} part={p.part} />
                </>
              )}
            </div>
          ))}

          {feedback && (
            <>
              <FeedbackPanel feedback={feedback[p.id]} onOpenSettings={onOpenSettings} />
              <ModelAnswers
                models={p.models}
                labels={p.chats ? p.chats.map((c) => `Trả lời ${c.name}`) : [p.part === 2 ? 'Email mẫu' : 'Bài báo mẫu']}
                notesVi={p.modelNotesVi}
              />
            </>
          )}
        </section>
      ))}

      <div className="ap-actions">
        {!feedback ? (
          <button type="button" className="btn btn-primary" disabled={busy || empty} onClick={() => void grade(prompts)}>
            {busy ? <Loader2 className="spin" size={17} /> : <Send size={17} />}
            {busy ? 'Đang chấm, khoảng nửa phút…' : cloud ? 'Nộp bài để AI chấm' : 'Nộp bài, xem bài mẫu'}
          </button>
        ) : (
          <>
            {failed.length > 0 && (
              <button type="button" className="btn btn-primary" disabled={busy} onClick={() => void grade(failed)}>
                {busy ? <Loader2 className="spin" size={17} /> : <RotateCcw size={17} />}
                Chấm lại phần chưa có điểm
              </button>
            )}
            <button type="button" className="btn btn-secondary" disabled={busy} onClick={editAgain}>
              <PenLine size={16} /> Sửa bài này
            </button>
            <button type="button" className="btn btn-secondary" disabled={busy} onClick={clearAll}>
              <RotateCcw size={16} /> Viết lại từ đầu
            </button>
            {onNext && (
              <button type="button" className="btn btn-primary" disabled={busy} onClick={onNext}>
                Đề tiếp theo <ArrowRight size={16} />
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};

const WordCount: React.FC<{ text: string; part: WritingPart }> = ({ text, part }) => {
  const [min, max] = WRITING_RANGE[part];
  const n = countWords(text);
  const state = n === 0 ? 'idle' : n < min ? 'low' : n > max ? 'high' : 'ok';
  return (
    <p className="ap-count" data-state={state}>
      <strong className="mono-num">{n}</strong> từ
      {state === 'low' && `, còn thiếu ${min - n}`}
      {state === 'high' && `, dư ${n - max}`}
      {state === 'ok' && ', đủ'} <span className="muted">(yêu cầu {min}–{max})</span>
    </p>
  );
};

const PromptText: React.FC<{ prompt: WritingPrompt }> = ({ prompt }) => (
  <div className="ap-prompt" lang="en">
    <p>{prompt.situation}</p>
    {prompt.email && (
      <div className="ap-email">
        <p className="ap-email-head">
          <strong>From:</strong> {prompt.email.from}
          <br />
          <strong>Subject:</strong> {prompt.email.subject}
        </p>
        {prompt.email.body.map((b) => (
          <p key={b}>{b}</p>
        ))}
      </div>
    )}
    {prompt.notes && (
      <div className="ap-notes">
        <h3>Your notes</h3>
        <ul>
          {prompt.notes.map((n) => (
            <li key={n.about}>
              <strong>{n.about}:</strong> {n.note}
            </li>
          ))}
        </ul>
      </div>
    )}
    {prompt.outline && (
      <div className="ap-notes ap-outline">
        {prompt.outline.map((o) => (
          <div key={o.heading}>
            <h3>{o.heading}</h3>
            <ul>
              {o.points.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    )}
  </div>
);
