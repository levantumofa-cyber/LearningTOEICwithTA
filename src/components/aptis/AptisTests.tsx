import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ExternalLink, Headphones, Pause, Play, Timer, X } from 'lucide-react';
import type { AptisObjectiveSkill, AptisRecord, ObjectiveItem, ObjectivePage, ObjectiveSet } from '../../types/aptis';
import type { TestAttempt } from '../../types/toeic';
import { CUT_SCORES, OFFICIAL_TESTS, SECTION_MINUTES, SKILL_LABEL, SKILL_PARTS } from '../../data/aptis/exam';
import { isLessonSet } from '../../data/aptis/lessons';
import { APTIS_SETS, findSet, getPages } from '../../data/aptis/sets';
import { createAptisAttempt, formatClock, sumParts } from '../../utils/aptis';
import { APTIS_RATE } from '../../utils/audioClips';
import { toeicSpeech } from '../../utils/speech';

const SKILLS: AptisObjectiveSkill[] = ['core', 'reading', 'listening'];
const DRAFT_KEY = 'aptis_test_draft_v1';

type Answers = Record<string, number>;

export interface Session {
  setId: string;
  skill: AptisObjectiveSkill;
  /** Có thì chỉ luyện một phần, không có thì làm trọn bài. */
  part?: number;
  mode: 'exam' | 'practice';
}

export interface Draft extends Session {
  answers: Answers;
  checked: string[];
  plays: Record<string, number>;
  page: number;
  remaining: number;
  elapsed: number;
  startedAt: string;
}

export interface TestsPreset {
  skill?: AptisObjectiveSkill;
  setId?: string;
}

interface Props {
  attempts: TestAttempt[];
  preset?: TestsPreset;
  /** Mở lại một bài đã nộp để xem đáp án. */
  reviewAttempt?: TestAttempt | null;
  onCloseReview: () => void;
  onSaveAttempt: (attempt: TestAttempt) => void;
}

function loadDraft(): Draft | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    const draft = raw ? (JSON.parse(raw) as Draft) : null;
    return draft && APTIS_SETS.some((s) => s.id === draft.setId) && SKILLS.includes(draft.skill) ? draft : null;
  } catch {
    return null;
  }
}

function storeDraft(draft: Draft | null): void {
  try {
    if (draft) localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    else localStorage.removeItem(DRAFT_KEY);
  } catch {
    // Hết bộ nhớ: bài vẫn làm được, chỉ không mở lại được sau khi tắt trang.
  }
}

const getSet = (id: string): ObjectiveSet => findSet(id) ?? APTIS_SETS[0];

export const newDraft = (s: Session): Draft => ({
  ...s,
  answers: {},
  checked: [],
  plays: {},
  page: 0,
  remaining: SECTION_MINUTES[s.skill] * 60,
  elapsed: 0,
  startedAt: new Date().toISOString(),
});

function sessionLabel(s: Session): string {
  if (isLessonSet(s.setId)) return getSet(s.setId).title;
  const base = `${SKILL_LABEL[s.skill]} ${getSet(s.setId).title}`;
  if (!s.part) return base;
  return `${base}, phần ${s.part}: ${SKILL_PARTS[s.skill][s.part - 1].titleVi.toLowerCase()}`;
}

function gradeParts(pages: ObjectivePage[], answers: Answers): AptisRecord['parts'] {
  const parts: AptisRecord['parts'] = {};
  for (const page of pages) {
    const cell = (parts[`p${page.part}`] ??= { got: 0, max: 0 });
    for (const item of page.items) {
      cell.max += 1;
      if (answers[item.id] === item.answer) cell.got += 1;
    }
  }
  return parts;
}

export const AptisTests: React.FC<Props> = ({ attempts, preset, reviewAttempt, onCloseReview, onSaveAttempt }) => {
  const [skill, setSkill] = useState<AptisObjectiveSkill>(preset?.skill ?? 'listening');
  const [active, setActive] = useState<Draft | null>(null);
  const [draft, setDraft] = useState<Draft | null>(loadDraft);
  const [justDone, setJustDone] = useState<TestAttempt | null>(null);
  const [replaceWith, setReplaceWith] = useState<Session | null>(null);

  const shown = justDone ?? reviewAttempt ?? null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [active, shown]);

  const launch = (s: Session) => {
    setReplaceWith(null);
    setActive(newDraft(s));
  };
  // Chỉ giữ được một bài dở nên hỏi trước khi thay.
  const start = (s: Session) => {
    if (draft && Object.keys(draft.answers).length > 0) setReplaceWith(s);
    else launch(s);
  };

  if (active) {
    return (
      <Runner
        initial={active}
        onExit={() => {
          setActive(null);
          setDraft(loadDraft());
        }}
        onSubmit={(attempt) => {
          storeDraft(null);
          setDraft(null);
          setActive(null);
          onSaveAttempt(attempt);
          setJustDone(attempt);
        }}
      />
    );
  }

  if (shown?.aptis) {
    return (
      <TestResult
        attempt={shown}
        onBack={() => {
          setJustDone(null);
          onCloseReview();
        }}
      />
    );
  }

  const official = OFFICIAL_TESTS[skill];
  return (
    <div className="ap-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Ngữ pháp, Đọc, Nghe</h1>
          <p className="page-subtitle">Làm trọn bài có bấm giờ để ước lượng điểm, hoặc luyện từng phần và xem lời giải ngay.</p>
        </div>
      </div>

      {draft && !replaceWith && (
        <section className="resume-banner" aria-label="Bài làm dở">
          <div>
            <strong>Bạn đang làm dở {sessionLabel(draft)}</strong>
            <p className="muted">
              Đã làm {Object.keys(draft.answers).length} câu
              {draft.mode === 'exam' && `, còn ${formatClock(draft.remaining)}`}
            </p>
          </div>
          <div className="ap-actions">
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setActive(draft)}>
              Làm tiếp
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                storeDraft(null);
                setDraft(null);
              }}
            >
              Bỏ bài này
            </button>
          </div>
        </section>
      )}
      {draft && replaceWith && (
        <section className="resume-banner" role="alertdialog" aria-label="Thay bài làm dở">
          <div>
            <strong>Bắt đầu bài mới sẽ xóa bài đang làm dở</strong>
            <p className="muted">
              {sessionLabel(draft)}, đã làm {Object.keys(draft.answers).length} câu.
            </p>
          </div>
          <div className="ap-actions">
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setActive(draft)}>
              Làm tiếp bài cũ
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => launch(replaceWith)}>
              Bỏ bài cũ, làm {sessionLabel(replaceWith)}
            </button>
          </div>
        </section>
      )}

      <div className="tablist" role="tablist" aria-label="Kỹ năng">
        {SKILLS.map((s) => (
          <button key={s} type="button" role="tab" className="tab-btn" aria-selected={skill === s} onClick={() => setSkill(s)}>
            {SKILL_LABEL[s]}
          </button>
        ))}
      </div>

      <div className="card-grid">
        {APTIS_SETS.map((set) => {
          const latest = attempts.find((a) => a.aptis?.skill === skill && a.aptis.setId === set.id && a.mode === 'exam');
          const total = latest?.aptis ? sumParts(latest.aptis.parts) : null;
          const count = set[skill].reduce((n, p) => n + p.items.length, 0);
          return (
            <article key={set.id} className="surface-card section-card">
              <div className="ap-model-head">
                <h2 className="section-title">
                  {SKILL_LABEL[skill]} {set.title}
                </h2>
                {total && (
                  <span className="badge badge-success mono-num">
                    {total.got}/{total.max} câu
                  </span>
                )}
              </div>
              <p className="muted">
                {count} câu, {SECTION_MINUTES[skill]} phút
                {skill === 'listening' && '. Phần 1 và 2 nghe hai lần, phần 3 và 4 nghe một lần'}
              </p>
              <button type="button" className="btn btn-primary" onClick={() => start({ setId: set.id, skill, mode: 'exam' })}>
                <Timer size={16} /> Làm trọn bài
              </button>
              <div>
                <h3 className="ap-small-head">Luyện từng phần</h3>
                <div className="ap-picker">
                  {SKILL_PARTS[skill].map((p, i) => (
                    <button
                      key={p.key}
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => start({ setId: set.id, skill, part: i + 1, mode: 'practice' })}
                    >
                      {i + 1}. {p.titleVi}
                    </button>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
        <article className="surface-card section-card">
          <h2 className="section-title">Đề mẫu chính thức</h2>
          <p className="muted">Của Hội đồng Anh, miễn phí, đúng giao diện phòng thi. Nên làm trên máy tính, sau khi xong Đề 2.</p>
          <a className="btn btn-secondary" href={official.testUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink size={16} /> Mở đề {SKILL_LABEL[skill].toLowerCase()}
          </a>
          <a className="btn btn-ghost btn-sm" href={official.keyUrl} target="_blank" rel="noopener noreferrer">
            Xem đáp án (PDF)
          </a>
        </article>
      </div>
    </div>
  );
};

/* ---------- Làm bài ---------- */

export const Runner: React.FC<{ initial: Draft; onExit: () => void; onSubmit: (attempt: TestAttempt) => void }> = ({
  initial,
  onExit,
  onSubmit,
}) => {
  // Câu luyện của bài học ngắn nên không lưu dở, để khỏi đè lên đề đang làm dở.
  const keepDraft = !isLessonSet(initial.setId);
  const set = getSet(initial.setId);
  const pages = useMemo(() => getPages(set, initial.skill, initial.part), [set, initial.skill, initial.part]);
  const exam = initial.mode === 'exam';
  const [answers, setAnswers] = useState<Answers>(initial.answers);
  const [checked, setChecked] = useState<string[]>(initial.checked);
  const [plays, setPlays] = useState(initial.plays);
  const [pageIndex, setPageIndex] = useState(Math.min(initial.page, pages.length - 1));
  const [confirming, setConfirming] = useState(false);
  const [elapsed, setElapsed] = useState(initial.elapsed);
  const mountedAt = useRef(Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setElapsed(initial.elapsed + (Date.now() - mountedAt.current) / 1000), 500);
    return () => window.clearInterval(timer);
  }, [initial.elapsed]);

  const remaining = SECTION_MINUTES[initial.skill] * 60 - elapsed;
  const elapsedRef = useRef(elapsed);
  elapsedRef.current = elapsed;

  const submit = () => {
    toeicSpeech.stop();
    onSubmit(
      createAptisAttempt({
        label: sessionLabel(initial),
        record: { skill: initial.skill, setId: initial.setId, parts: gradeParts(pages, answers) },
        startedAt: initial.startedAt,
        durationSeconds: exam ? Math.min(elapsed, SECTION_MINUTES[initial.skill] * 60) : elapsed,
        mode: initial.mode,
        answers,
      })
    );
  };
  const submitRef = useRef(submit);
  submitRef.current = submit;

  const timeUp = exam && remaining <= 0;
  useEffect(() => {
    if (timeUp) submitRef.current();
  }, [timeUp]);

  // Lưu sau mỗi lần chọn, và mỗi 10 giây để giữ đúng thời gian còn lại.
  const tick = Math.floor(elapsed / 10);
  useEffect(() => {
    if (!keepDraft || Object.keys(answers).length === 0) return;
    storeDraft({
      ...initial,
      answers,
      checked,
      plays,
      page: pageIndex,
      elapsed: elapsedRef.current,
      remaining: SECTION_MINUTES[initial.skill] * 60 - elapsedRef.current,
    });
  }, [keepDraft, initial, answers, checked, plays, pageIndex, tick]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    return () => toeicSpeech.stop();
  }, [pageIndex]);

  const page = pages[pageIndex];
  const total = pages.reduce((n, p) => n + p.items.length, 0);
  const done = pages.reduce((n, p) => n + p.items.filter((i) => answers[i.id] !== undefined).length, 0);
  const revealed = checked.includes(page.id);
  const last = pageIndex === pages.length - 1;

  return (
    <div className="ap-page ap-runner">
      <div className="ap-bar ap-bar-sticky">
        <button type="button" className="btn btn-ghost btn-sm" onClick={onExit}>
          <ArrowLeft size={16} /> {keepDraft ? 'Thoát, để dở' : 'Về bài học'}
        </button>
        <span className="ap-bar-title">{sessionLabel(initial)}</span>
        <span className="ap-bar-note mono-num">
          {done}/{total} câu
        </span>
        <span className={`timer-pill mono-num ${exam && remaining < 60 ? 'critical' : exam && remaining < 300 ? 'warning' : ''}`} role="timer">
          <Timer size={16} aria-hidden="true" />
          {formatClock(exam ? remaining : elapsed)}
        </span>
      </div>

      {pages.length > 1 && (
        <nav className="ap-pages" aria-label="Các trang của bài">
          {pages.map((p, i) => {
            const filled = p.items.filter((it) => answers[it.id] !== undefined).length;
            return (
              <button
                key={p.id}
                type="button"
                className="ap-page-dot mono-num"
                data-state={filled === p.items.length ? 'full' : filled > 0 ? 'some' : 'none'}
                aria-current={i === pageIndex ? 'page' : undefined}
                title={p.titleVi}
                aria-label={`Trang ${i + 1}: ${p.titleVi}, đã làm ${filled}/${p.items.length}`}
                onClick={() => setPageIndex(i)}
              >
                {i + 1}
              </button>
            );
          })}
        </nav>
      )}

      <PageView
        key={page.id}
        page={page}
        answers={answers}
        revealed={revealed}
        playLimit={exam ? page.audio?.plays : undefined}
        played={plays[page.id] ?? 0}
        onPlay={() => setPlays((prev) => ({ ...prev, [page.id]: (prev[page.id] ?? 0) + 1 }))}
        onAnswer={revealed ? undefined : (id, choice) => setAnswers((prev) => ({ ...prev, [id]: choice }))}
      />

      {confirming && (
        <div className="resume-banner" role="alertdialog" aria-label="Xác nhận nộp bài">
          <div>
            <strong>Còn {total - done} câu chưa chọn</strong>
            <p className="muted">Chọn sai không bị trừ điểm, nên đừng bỏ trống câu nào.</p>
          </div>
          <div className="ap-actions">
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setConfirming(false)}>
              Quay lại làm
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={submit}>
              Vẫn nộp
            </button>
          </div>
        </div>
      )}

      <div className="ap-actions ap-nav">
        <button type="button" className="btn btn-secondary" disabled={pageIndex === 0} onClick={() => setPageIndex((i) => i - 1)}>
          <ArrowLeft size={16} /> Trước
        </button>
        {!exam && !revealed && (
          <button
            type="button"
            className="btn btn-secondary"
            disabled={page.items.every((i) => answers[i.id] === undefined)}
            onClick={() => setChecked((prev) => [...prev, page.id])}
          >
            <Check size={16} /> Xem đáp án
          </button>
        )}
        {last ? (
          <button type="button" className="btn btn-primary" onClick={() => (done < total ? setConfirming(true) : submit())}>
            Nộp bài
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={() => setPageIndex((i) => i + 1)}>
            Tiếp <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
};

/* ---------- Một trang câu hỏi ---------- */

interface PageProps {
  page: ObjectivePage;
  answers: Answers;
  revealed: boolean;
  playLimit?: number;
  played?: number;
  onPlay?: () => void;
  onAnswer?: (id: string, choice: number) => void;
}

const LISTEN_WHO: Record<string, string> = { Man: 'Man (nam)', Woman: 'Woman (nữ)', Both: 'Both (cả hai)' };

const PageView: React.FC<PageProps> = ({ page, answers, revealed, playLimit, played = 0, onPlay, onAnswer }) => {
  const { kind, items } = page;
  const select = (item: ObjectiveItem) => (
    <ItemSelect item={item} value={answers[item.id]} revealed={revealed} onAnswer={onAnswer} label={item.prompt} />
  );

  return (
    <section className="surface-card section-card" aria-label={page.titleVi}>
      <div>
        <h2 className="section-title">{page.titleVi}</h2>
        <p className="page-subtitle">{page.instructionVi}</p>
      </div>

      {page.audio && (
        <ListenBox page={page} limit={playLimit} played={played} onPlay={onPlay} showTranscript={revealed} />
      )}

      {page.people && (
        <div className="ap-people" lang="en">
          {page.people.map((p) => (
            <article key={p.name} className="ap-model">
              <h3>{p.name}</h3>
              <Prose text={p.text} />
            </article>
          ))}
        </div>
      )}

      {kind === 'headings' && page.paragraphs ? (
        <ol className="ap-headings" lang="en">
          {page.paragraphs.map((text, i) => (
            <li key={items[i].id}>
              {select(items[i])}
              <p>{text}</p>
              {revealed && <Why item={items[i]} value={answers[items[i].id]} />}
            </li>
          ))}
        </ol>
      ) : kind === 'gaps' && page.passages ? (
        <>
          {page.passages.map((p) => (
            <article key={p.title} className="ap-passage" lang="en">
              <h3>{p.title}</h3>
              {p.text.split(/\n\s*\n/).map((para, i) => (
                <p key={i}>
                  {para.split(/(\[\[\d+\]\])/).map((chunk, j) => {
                    const no = /^\[\[(\d+)\]\]$/.exec(chunk);
                    const item = no ? items[Number(no[1]) - 1] : null;
                    return item ? <React.Fragment key={j}>{select(item)}</React.Fragment> : <React.Fragment key={j}>{chunk}</React.Fragment>;
                  })}
                </p>
              ))}
            </article>
          ))}
          {revealed && (
            <ol className="ap-whys">
              {items.map((item) => (
                <li key={item.id}>
                  <Why item={item} value={answers[item.id]} />
                </li>
              ))}
            </ol>
          )}
        </>
      ) : kind === 'choice' || kind === 'listen-choice' ? (
        items.map((item, i) => (
          <fieldset key={item.id} className="ap-choice">
            <legend lang="en">
              {items.length > 1 && <span className="mono-num">{i + 1}. </span>}
              {item.prompt}
            </legend>
            <div className="options-stack" lang="en">
              {item.options.map((option, k) => {
                const chosen = answers[item.id] === k;
                const state = revealed ? (k === item.answer ? 'correct' : chosen ? 'wrong' : '') : chosen ? 'selected' : '';
                return (
                  <button
                    key={option}
                    type="button"
                    className={`option-btn ${state}`}
                    aria-pressed={chosen}
                    disabled={!onAnswer}
                    onClick={() => onAnswer?.(item.id, k)}
                  >
                    <span className="option-letter">{'ABCD'[k]}</span>
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>
            {revealed && <Why item={item} value={answers[item.id]} />}
          </fieldset>
        ))
      ) : (
        <div className="ap-rows">
          {items.map((item) => (
            <div key={item.id} className="ap-row" data-kind={kind}>
              <span lang="en">{item.prompt}</span>
              {select(item)}
              {revealed && <Why item={item} value={answers[item.id]} />}
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

const Prose: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/\n\s*\n/).map((p, i) => (
      <p key={i}>{p}</p>
    ))}
  </>
);

const ItemSelect: React.FC<{
  item: ObjectiveItem;
  value: number | undefined;
  revealed: boolean;
  onAnswer?: (id: string, choice: number) => void;
  label: string;
}> = ({ item, value, revealed, onAnswer, label }) => (
  <select
    className="ap-select"
    lang="en"
    aria-label={label}
    data-state={revealed ? (value === item.answer ? 'correct' : 'wrong') : value === undefined ? 'empty' : 'filled'}
    value={value ?? ''}
    disabled={!onAnswer}
    onChange={(e) => onAnswer?.(item.id, Number(e.target.value))}
  >
    <option value="" disabled>
      Chọn…
    </option>
    {item.options.map((o, i) => (
      <option key={o} value={i}>
        {LISTEN_WHO[o] ?? o}
      </option>
    ))}
  </select>
);

const Why: React.FC<{ item: ObjectiveItem; value: number | undefined }> = ({ item, value }) => {
  const ok = value === item.answer;
  return (
    <div className="ap-why" data-ok={ok} lang="vi">
      {ok ? <Check size={15} aria-label="Đúng" /> : <X size={15} aria-label="Sai" />}
      <div>
        {!ok && (
          <p>
            Đáp án: <strong lang="en">{item.options[item.answer]}</strong>
            {value === undefined && ' (bạn bỏ trống)'}
          </p>
        )}
        <p>{item.whyVi}</p>
      </div>
    </div>
  );
};

const ListenBox: React.FC<{
  page: ObjectivePage;
  limit?: number;
  played: number;
  onPlay?: () => void;
  showTranscript: boolean;
}> = ({ page, limit, played, onPlay, showTranscript }) => {
  const [state, setState] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [error, setError] = useState<string | null>(null);
  const audio = page.audio!;
  const out = limit !== undefined && played >= limit;

  useEffect(
    () => () => {
      toeicSpeech.stop();
    },
    []
  );

  const play = () => {
    setError(null);
    onPlay?.();
    toeicSpeech.playLines(audio.lines, { rate: APTIS_RATE, onStateChange: setState, onError: setError });
  };

  return (
    <div className="audio-player">
      <div className="audio-controls">
        <span className="ap-context">
          <Headphones size={17} aria-hidden="true" /> {audio.contextVi}
        </span>
        {state === 'idle' ? (
          <button type="button" className="btn btn-primary btn-sm" disabled={out} onClick={play}>
            <Play size={15} />
            {out ? 'Hết lượt nghe' : played > 0 ? 'Nghe lại' : 'Nghe'}
            {limit !== undefined && !out && ` (còn ${limit - played} lượt)`}
          </button>
        ) : limit !== undefined ? (
          <span className="badge badge-brand">Đang phát…</span>
        ) : (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => (state === 'playing' ? toeicSpeech.pause() : toeicSpeech.resume())}
          >
            {state === 'playing' ? <Pause size={15} /> : <Play size={15} />}
            {state === 'playing' ? 'Tạm dừng' : 'Nghe tiếp'}
          </button>
        )}
      </div>
      {error && <p className="tip-box">{error}</p>}
      {(showTranscript || error) && (
        <div className="transcript-box" lang="en">
          {audio.lines.map((l, i) => (
            <p key={i}>
              {audio.lines.some((x) => x.speaker !== audio.lines[0].speaker) && <strong>{l.speaker}: </strong>}
              {l.text}
            </p>
          ))}
        </div>
      )}
    </div>
  );
};

/* ---------- Kết quả ---------- */

export const TestResult: React.FC<{ attempt: TestAttempt; onBack: () => void; backLabel?: string }> = ({
  attempt,
  onBack,
  backLabel = 'Về danh sách đề',
}) => {
  const record = attempt.aptis!;
  const skill = record.skill as AptisObjectiveSkill;
  const partKeys = Object.keys(record.parts);
  const full = partKeys.length === SKILL_PARTS[skill].length;
  const pages = getPages(getSet(record.setId), skill).filter((p) => partKeys.includes(`p${p.part}`));
  const total = sumParts(record.parts);
  const estimate = Math.round((total.got / total.max) * 50);
  const need = skill === 'core' ? null : Math.ceil((CUT_SCORES[skill].c1 / 50) * total.max);
  const [onlyWrong, setOnlyWrong] = useState(true);
  const visible = onlyWrong ? pages.filter((p) => p.items.some((i) => attempt.answers[i.id] !== i.answer)) : pages;

  return (
    <div className="ap-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">{attempt.label}</h1>
          <p className="page-subtitle">
            {new Date(attempt.completedAt).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' })}, làm trong{' '}
            {formatClock(attempt.durationSeconds)}
          </p>
        </div>
        <button type="button" className="btn btn-secondary btn-sm" onClick={onBack}>
          <ArrowLeft size={16} /> {backLabel}
        </button>
      </div>

      <section className="surface-card section-card" aria-label="Kết quả">
        <div className="ap-score-row">
          <span className="ap-score mono-num">
            {total.got}
            <small>/{total.max}</small>
          </span>
          <div>
            {full && need !== null ? (
              <>
                <strong>
                  Ước chừng {estimate}/50. {total.got >= need ? 'Đạt vạch C1.' : `Cần khoảng ${need} câu đúng để tới C1.`}
                </strong>
                <p className="muted">Đổi theo tỉ lệ vì Hội đồng Anh không công bố bảng quy đổi, nên chỉ dùng để theo dõi tiến bộ.</p>
              </>
            ) : full ? (
              <>
                <strong>Phần này không xếp mức riêng</strong>
                <p className="muted">Điểm Ngữ pháp và từ vựng được dùng để nâng bậc khi điểm một kỹ năng nằm sát vạch.</p>
              </>
            ) : (
              <p className="muted">
                {isLessonSet(record.setId)
                  ? 'Câu luyện của bài học, không tính vào điểm ước lượng ở trang chính.'
                  : 'Luyện một phần. Làm trọn bài có bấm giờ để ước lượng điểm.'}
              </p>
            )}
          </div>
        </div>
        <div className="ap-part-bars">
          {partKeys.map((key) => {
            const { got, max } = record.parts[key];
            const pct = Math.round((got / max) * 100);
            return (
              <div key={key}>
                <span>{SKILL_PARTS[skill].find((p) => p.key === key)?.titleVi}</span>
                <div className="meter-track" aria-hidden="true">
                  <div className={`meter-fill ${pct >= 80 ? 'success' : pct >= 60 ? 'amber' : 'danger'}`} style={{ inlineSize: `${pct}%` }} />
                </div>
                <span className="mono-num">
                  {got}/{max}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      <div className="ap-picker" role="group" aria-label="Lọc câu xem lại">
        <button type="button" className="speed-btn" aria-pressed={onlyWrong} onClick={() => setOnlyWrong(true)}>
          Trang có câu sai
        </button>
        <button type="button" className="speed-btn" aria-pressed={!onlyWrong} onClick={() => setOnlyWrong(false)}>
          Cả bài
        </button>
      </div>
      {visible.length === 0 && <p className="tip-box">Không sai câu nào.</p>}
      {visible.map((p) => (
        <PageView key={p.id} page={p} answers={attempt.answers} revealed />
      ))}
    </div>
  );
};
