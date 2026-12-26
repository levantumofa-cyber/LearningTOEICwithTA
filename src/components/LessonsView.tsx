import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, PlayCircle, Volume2 } from 'lucide-react';
import { LESSONS, getLesson } from '../data/lessons';
import { ROADMAP_DAYS } from '../data/roadmap';
import type { Lesson, LessonBlock, TestAttempt } from '../types/toeic';
import { toeicSpeech } from '../utils/speech';
import { RichInline, RichText } from './RichText';

interface LessonsViewProps {
  attempts: TestAttempt[];
  openLessonId: string | null;
  onOpenLesson: (lessonId: string | null) => void;
  onStartPractice: (lesson: Lesson) => void;
}

const SECTIONS = [
  { id: 'listening', label: 'Phần Nghe' },
  { id: 'reading', label: 'Phần Đọc' },
] as const;

/** Kết quả lần làm gần nhất phần luyện của bài học (attempts xếp mới nhất trước). */
function lastResult(attempts: TestAttempt[], lesson: Lesson): { correct: number; total: number } | null {
  const att = attempts.find((a) => a.sourceId === lesson.id);
  return att ? { correct: att.listeningCorrect + att.readingCorrect, total: att.questionIds.length } : null;
}

export const LessonBlockView: React.FC<{ block: LessonBlock; onSpeak?: (text: string) => void }> = ({
  block,
  onSpeak = (text) => toeicSpeech.speakWord(text),
}) => (
  <section className="lesson-block">
    <h2>{block.heading}</h2>
    {block.bodyVi && <RichText content={block.bodyVi} />}
    {block.table && (
      <div className="history-table-wrap" tabIndex={0} role="region" aria-label={block.heading}>
        <table className={`lesson-table ${block.table.headers.length > 3 ? 'stack' : ''}`}>
          <thead>
            <tr>
              {block.table.headers.map((h) => (
                <th key={h} scope="col">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.table.rows.map((row) => (
              <tr key={row.join('|')}>
                {row.map((cell, i) => (
                  <td key={i} data-label={block.table!.headers[i]}>
                    <RichInline text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
    {block.noteVi && <RichText content={block.noteVi} />}
    {block.examples && (
      <ul className="lesson-examples">
        {block.examples.map((ex) => (
          <li key={ex.en}>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onSpeak(ex.en)}
              aria-label={`Nghe câu: ${ex.en}`}
            >
              <Volume2 size={16} />
            </button>
            <div>
              <p lang="en" className="lesson-example-en">
                {ex.en}
              </p>
              <p className="lesson-example-vi">{ex.vi}</p>
            </div>
          </li>
        ))}
      </ul>
    )}
  </section>
);

export const LessonsView: React.FC<LessonsViewProps> = ({
  attempts,
  openLessonId,
  onOpenLesson,
  onStartPractice,
}) => {
  const lesson = getLesson(openLessonId ?? undefined);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const skipFocus = useRef(true);

  // Mở bài khác thì về đầu trang, đưa tiêu điểm tới tiêu đề cho người dùng bàn phím.
  useEffect(() => {
    window.scrollTo(0, 0);
    if (!skipFocus.current) titleRef.current?.focus({ preventScroll: true });
    skipFocus.current = false;
    return () => toeicSpeech.stop();
  }, [openLessonId]);

  if (!lesson) {
    const doneCount = LESSONS.filter((l) => lastResult(attempts, l)).length;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <div className="page-header">
          <div>
            <h1 className="page-title" ref={titleRef} tabIndex={-1}>
              Bài học ngắn
            </h1>
            <p className="page-subtitle">
              Mỗi bài một dạng câu hay mất điểm: đọc khoảng 5 phút rồi làm 5 đến 8 câu mới cùng dạng.
            </p>
          </div>
          <span className="badge badge-success mono-num" style={{ fontSize: '0.85rem', padding: '0.4rem 0.8rem' }}>
            <CheckCircle2 size={15} />
            Đã làm {doneCount}/{LESSONS.length} bài
          </span>
        </div>

        {SECTIONS.map((section) => (
          <section key={section.id} aria-label={section.label}>
            <h2 className="group-title">{section.label}</h2>
            <ul className="lesson-list">
              {LESSONS.filter((l) => l.section === section.id).map((l) => {
                const result = lastResult(attempts, l);
                const day = ROADMAP_DAYS.find((d) => d.lessonId === l.id)?.day;
                return (
                  <li key={l.id}>
                    <button type="button" className="lesson-row" data-section={l.section} onClick={() => onOpenLesson(l.id)}>
                      <span className="lesson-no mono-num" aria-hidden="true">
                        {l.no}
                      </span>
                      <span className="lesson-row-main">
                        <span className="lesson-row-title">{l.title}</span>
                        <span className="lesson-row-meta">
                          {l.partLabel}
                          {day && ` • Ngày ${day}`} • {l.questionIds.length} câu luyện
                        </span>
                      </span>
                      {result && (
                        <span className="badge badge-success mono-num">
                          Đúng {result.correct}/{result.total}
                        </span>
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

  const result = lastResult(attempts, lesson);
  const next = LESSONS.find((l) => l.no === lesson.no + 1);

  return (
    <article className="lesson-page" data-section={lesson.section}>
      <header>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => onOpenLesson(null)}>
          <ArrowLeft size={16} />
          Tất cả bài học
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
        <LessonBlockView key={block.heading} block={block} />
      ))}

      <section className="lesson-block">
        <h2>Cách làm trong phòng thi</h2>
        <ol className="lesson-steps">
          {lesson.stepsVi.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <footer className="lesson-footer">
        {result && (
          <p className="today-meta">
            Lần làm gần nhất: đúng {result.correct}/{result.total} câu.
          </p>
        )}
        <div className="today-actions">
          <button
            type="button"
            className={`btn ${result ? 'btn-secondary' : 'btn-primary'}`}
            onClick={() => onStartPractice(lesson)}
          >
            <PlayCircle size={17} />
            {result ? 'Làm lại' : 'Làm'} {lesson.questionIds.length} câu của bài này
          </button>
          {next && (
            <button
              type="button"
              className={`btn ${result ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => onOpenLesson(next.id)}
            >
              Bài {next.no}
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </footer>
    </article>
  );
};
