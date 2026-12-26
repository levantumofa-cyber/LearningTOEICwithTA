import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronRight, PlayCircle } from 'lucide-react';
import type { AptisLesson, AptisObjectiveSkill, AptisSkill } from '../../types/aptis';
import type { TestAttempt } from '../../types/toeic';
import { SKILL_LABEL } from '../../data/aptis/exam';
import { APTIS_LESSONS, getAptisLesson } from '../../data/aptis/lessons';
import { APTIS_DAYS } from '../../data/aptis/roadmap';
import { sumParts } from '../../utils/aptis';
import { APTIS_RATE, modelLines } from '../../utils/audioClips';
import { toeicSpeech } from '../../utils/speech';
import { LessonBlockView } from '../LessonsView';
import { newDraft, Runner, TestResult, type Draft } from './AptisTests';
import { ListenButton } from './shared';

interface Props {
  attempts: TestAttempt[];
  completedTaskIds: string[];
  /** Bài mở từ lộ trình. */
  lessonId?: string;
  /** Mở lại lượt làm câu luyện từ "Kết quả gần đây". */
  reviewAttempt?: TestAttempt | null;
  onCloseReview: () => void;
  onSaveAttempt: (attempt: TestAttempt) => void;
  onToggleTask: (taskId: string) => void;
}

const SKILL_ORDER: AptisSkill[] = ['reading', 'listening', 'core', 'writing', 'speaking'];

const DRILL_TEXT = {
  write: { title: 'Tự viết rồi so với câu mẫu', hint: 'Viết xong cả câu rồi mới mở câu mẫu. Khác mẫu không có nghĩa là sai.', unit: 'câu tập viết' },
  speak: { title: 'Tự nói rồi nghe câu mẫu', hint: 'Nói to ít nhất một lần trước khi mở câu mẫu, rồi nói lại lần hai.', unit: 'câu tập nói' },
  repeat: { title: 'Nghe và đọc theo', hint: 'Mỗi câu nghe ba lần: lần đầu chỉ nghe, lần hai đọc cùng, lần ba tắt loa đọc một mình.', unit: 'câu đọc theo' },
} as const;

/** Câu luyện của một bài học chỉ thuộc đúng kỹ năng của bài đó. */
const practicePages = (lesson: AptisLesson) => lesson.practice?.[lesson.skill as AptisObjectiveSkill] ?? [];
const practiceCount = (lesson: AptisLesson) => practicePages(lesson).reduce((n, p) => n + p.items.length, 0);

function lastResult(attempts: TestAttempt[], lesson: AptisLesson) {
  const record = attempts.find((a) => a.aptis?.setId === lesson.id)?.aptis;
  return record ? sumParts(record.parts) : null;
}

const dayOf = (lesson: AptisLesson) => APTIS_DAYS.find((d) => d.tasks.some((t) => t.id === lesson.id))?.day;

export const AptisLessons: React.FC<Props> = ({
  attempts,
  completedTaskIds,
  lessonId,
  reviewAttempt,
  onCloseReview,
  onSaveAttempt,
  onToggleTask,
}) => {
  const [openId, setOpenId] = useState(lessonId ?? reviewAttempt?.aptis?.setId);
  const [active, setActive] = useState<Draft | null>(null);
  const [justDone, setJustDone] = useState<TestAttempt | null>(null);
  const shown = justDone ?? reviewAttempt ?? null;
  const lesson = getAptisLesson(openId);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const skipFocus = useRef(true);

  // Đổi màn thì về đầu trang, đưa tiêu điểm tới tiêu đề cho người dùng bàn phím.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    if (!skipFocus.current) titleRef.current?.focus({ preventScroll: true });
    skipFocus.current = false;
    return () => toeicSpeech.stop();
  }, [openId, active, shown]);

  if (active) {
    return (
      <Runner
        initial={active}
        onExit={() => setActive(null)}
        onSubmit={(attempt) => {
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
        backLabel="Về bài học"
        onBack={() => {
          setJustDone(null);
          onCloseReview();
        }}
      />
    );
  }

  if (!lesson) {
    const doneCount = APTIS_LESSONS.filter((l) => completedTaskIds.includes(l.id)).length;
    return (
      <div className="ap-page">
        <div className="page-header">
          <div>
            <h1 className="page-title" ref={titleRef} tabIndex={-1}>
              Bài học
            </h1>
            <p className="page-subtitle">
              Mỗi bài một dạng câu của Aptis Advanced: đọc cách làm khoảng 5 phút, rồi làm vài câu mới cùng dạng.
            </p>
          </div>
          <span className="badge badge-success mono-num">
            <CheckCircle2 size={15} /> Đã xong {doneCount}/{APTIS_LESSONS.length} bài
          </span>
        </div>

        {SKILL_ORDER.map((skill) => (
          <section key={skill} aria-label={SKILL_LABEL[skill]}>
            <h2 className="group-title">{SKILL_LABEL[skill]}</h2>
            <ul className="lesson-list">
              {APTIS_LESSONS.filter((l) => l.skill === skill).map((l) => {
                const result = lastResult(attempts, l);
                const day = dayOf(l);
                return (
                  <li key={l.id}>
                    <button type="button" className="lesson-row" onClick={() => setOpenId(l.id)}>
                      <span className="lesson-no mono-num" aria-hidden="true">
                        {l.no}
                      </span>
                      <span className="lesson-row-main">
                        <span className="lesson-row-title">{l.title}</span>
                        <span className="lesson-row-meta">
                          {l.partLabel}
                          {day && ` • Buổi ${day}`} •{' '}
                          {l.drills ? `${l.drills.items.length} ${DRILL_TEXT[l.drills.kind].unit}` : `${practiceCount(l)} câu luyện`}
                        </span>
                      </span>
                      {result ? (
                        <span className="badge badge-success mono-num">
                          Đúng {result.got}/{result.max}
                        </span>
                      ) : (
                        completedTaskIds.includes(l.id) && <span className="badge badge-success">Đã xong</span>
                      )}
                      <ChevronRight size={18} aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    );
  }

  const done = completedTaskIds.includes(lesson.id);
  const result = lastResult(attempts, lesson);
  const next = APTIS_LESSONS.find((l) => l.no === lesson.no + 1);

  return (
    <article className="lesson-page">
      <header>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpenId(undefined)}>
          <ArrowLeft size={16} /> Tất cả bài học
        </button>
        <p className="lesson-kicker">
          Bài {lesson.no} • {lesson.partLabel}
        </p>
        <h1 className="page-title" ref={titleRef} tabIndex={-1}>
          {lesson.title}
        </h1>
        <p className="page-subtitle">{lesson.goalVi}</p>
      </header>

      {lesson.blocks.map((block) => (
        <LessonBlockView key={block.heading} block={block} onSpeak={(text) => toeicSpeech.playLines(modelLines(text), { rate: APTIS_RATE })} />
      ))}

      <section className="lesson-block">
        <h2>{lesson.drills?.kind === 'repeat' ? 'Cách tập' : 'Cách làm trong phòng thi'}</h2>
        <ol className="lesson-steps">
          {lesson.stepsVi.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      {lesson.drills && <Drills key={lesson.id} drills={lesson.drills} />}

      <footer className="lesson-footer">
        {result && (
          <p className="today-meta">
            Lần làm gần nhất: đúng {result.got}/{result.max} câu.
          </p>
        )}
        <div className="today-actions">
          {lesson.practice ? (
            <button
              type="button"
              className={`btn ${result ? 'btn-secondary' : 'btn-primary'}`}
              onClick={() => setActive(newDraft({ setId: lesson.id, skill: lesson.skill as AptisObjectiveSkill, mode: 'practice' }))}
            >
              <PlayCircle size={17} /> {result ? 'Làm lại' : 'Làm'} {practiceCount(lesson)} câu của bài này
            </button>
          ) : (
            <button
              type="button"
              className={`btn ${done ? 'btn-secondary' : 'btn-primary'}`}
              aria-pressed={done}
              onClick={() => onToggleTask(lesson.id)}
            >
              <Check size={17} /> {done ? 'Đã xong bài này' : 'Đánh dấu xong bài này'}
            </button>
          )}
          {next && (
            <button type="button" className={`btn ${done ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setOpenId(next.id)}>
              Bài {next.no} <ArrowRight size={16} />
            </button>
          )}
        </div>
      </footer>
    </article>
  );
};

/* ---------- Câu tập viết, tập nói ---------- */

const Drills: React.FC<{ drills: NonNullable<AptisLesson['drills']> }> = ({ drills: { kind, items } }) => {
  const text = DRILL_TEXT[kind];
  return (
    <section className="lesson-block">
      <h2>{text.title}</h2>
      <p>{text.hint}</p>
      <ol className="ap-drills">
        {items.map((d, i) => (
          <li key={d.given} className="ap-drill">
            <p className="ap-drill-task">
              <span className="mono-num">{i + 1}.</span> {d.taskVi}
            </p>
            <p className="ap-question" lang="en">
              {d.given}
            </p>
            {kind === 'repeat' ? (
              <>
                <p className="ap-drill-why">{d.whyVi}</p>
                <div>
                  <ListenButton text={d.model} label="Nghe câu này" rate={0.8} />
                </div>
              </>
            ) : (
              <>
                {kind === 'write' && (
                  <textarea
                    className="text-input ap-textarea"
                    data-size="line"
                    lang="en"
                    spellCheck={false}
                    autoCorrect="off"
                    autoCapitalize="sentences"
                    aria-label={`Câu của bạn cho câu ${i + 1}`}
                    placeholder="Viết câu của bạn"
                  />
                )}
                <details className="ap-details ap-details-inline">
                  <summary>
                    <span>Câu mẫu</span>
                    <ChevronRight className="ap-chevron" size={17} aria-hidden="true" />
                  </summary>
                  <div className="ap-details-body">
                    <p className="ap-drill-model" lang="en">
                      {d.model}
                    </p>
                    <p className="ap-drill-why">{d.whyVi}</p>
                    {kind === 'speak' && (
                      <div>
                        <ListenButton text={d.model} label="Nghe câu mẫu" />
                      </div>
                    )}
                  </div>
                </details>
              </>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
};
