import React, { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Clock, GraduationCap } from 'lucide-react';
import { getLesson } from '../data/lessons';
import { ROADMAP_DAYS } from '../data/roadmap';
import type { AppState, Question, RoadmapAction } from '../types/toeic';
import { buildFinalSprint, isFinalSprint } from '../utils/finalSprint';
import { buildStudyPace } from '../utils/studyPace';
import { FinalSprintPlan } from './FinalSprint';

interface RoadmapViewProps {
  appState: AppState;
  questionMap: Map<string, Question>;
  daysLeft: number;
  onToggleTask: (taskId: string) => void;
  onExecuteAction: (action: RoadmapAction) => void;
}

const PHASE_FILTERS = [
  { id: 'all', label: 'Tất cả' },
  { id: '1', label: '1. Nền tảng (1–2)' },
  { id: '2', label: '2. Nghe (3–6)' },
  { id: '3', label: '3. Đọc (7–10)' },
  { id: '4', label: '4. Thi thử (11–14)' },
  { id: '5', label: '5. Đề 200 câu (15–21)' },
  { id: '6', label: '6. Vá phần yếu (22–28)' },
] as const;

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  appState,
  questionMap,
  daysLeft,
  onToggleTask,
  onExecuteAction,
}) => {
  const [phaseFilter, setPhaseFilter] = useState<string>('all');
  const { completedTaskIds } = appState;
  const finalSprint = isFinalSprint(daysLeft) ? buildFinalSprint(appState, questionMap) : [];

  const studyPace = buildStudyPace(appState.settings.examDate, daysLeft, completedTaskIds);

  const filteredDays = ROADMAP_DAYS.filter((d) =>
    phaseFilter === 'all' ? true : String(d.phase) === phaseFilter
  );

  const totalTasks = ROADMAP_DAYS.reduce((acc, d) => acc + d.tasks.length, 0);
  const doneTasks = ROADMAP_DAYS.reduce(
    (acc, d) => acc + d.tasks.filter((t) => completedTaskIds.includes(t.id)).length,
    0
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {finalSprint.length > 0 && (
        <FinalSprintPlan
          days={finalSprint}
          daysLeft={daysLeft}
          completedTaskIds={completedTaskIds}
          onToggleTask={onToggleTask}
          onExecuteAction={onExecuteAction}
        />
      )}

      <div className="page-header">
        <div>
          <h1 className="page-title">Lộ trình 28 ngày</h1>
          <p className="page-subtitle">
            14 ngày nền tảng rồi 14 ngày luyện đề. {studyPace?.textVi}
            {studyPace && studyPace.dateLabels.size > 0 &&
              ' Ngày ghi trên thẻ là dự kiến, tự xếp lại theo số ngày còn tới kỳ thi.'}
          </p>
        </div>
        <span className="badge badge-success mono-num" style={{ fontSize: '0.85rem', padding: '0.4rem 0.8rem' }}>
          <CheckCircle2 size={15} />
          Đã xong {doneTasks}/{totalTasks} nhiệm vụ
        </span>
      </div>

      {/* Accessible Tablist */}
      <div className="tablist" role="tablist" aria-label="Lọc theo giai đoạn">
        {PHASE_FILTERS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            className="tab-btn"
            aria-selected={phaseFilter === tab.id}
            onClick={() => setPhaseFilter(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="card-grid">
        {filteredDays.map((day) => {
          const dayDoneCount = day.tasks.filter((t) => completedTaskIds.includes(t.id)).length;
          const allDone = dayDoneCount === day.tasks.length;
          const pct = Math.round((dayDoneCount / day.tasks.length) * 100);
          const lesson = getLesson(day.lessonId);

          return (
            <article key={day.day} className={`surface-card roadmap-card ${allDone ? 'done' : ''}`}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                <span className={`badge ${allDone ? 'badge-success' : 'badge-brand'}`}>
                  NGÀY {day.day}
                  {studyPace?.dateLabels.has(day.day) && ` • ${studyPace.dateLabels.get(day.day)}`}
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Clock size={14} />
                  {day.estimatedMinutes} phút
                </span>
              </div>

              <div>
                <h2 style={{ fontSize: '1.02rem', fontWeight: 700, lineHeight: 1.35 }}>{day.title}</h2>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBlockStart: '0.2rem' }}>
                  {day.focusParts}
                </p>
              </div>

              <div className="meter-track" aria-hidden="true">
                <div className={`meter-fill ${allDone ? 'success' : ''}`} style={{ inlineSize: `${pct}%` }} />
              </div>

              <div className="task-list">
                {day.tasks.map((task) => {
                  const checked = completedTaskIds.includes(task.id);
                  return (
                    <label key={task.id} className={`task-item ${checked ? 'checked' : ''}`}>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleTask(task.id)}
                      />
                      <span style={{ fontSize: '0.86rem' }}>{task.text}</span>
                    </label>
                  );
                })}
              </div>

              <div className="tip-box">
                <strong>Mẹo:</strong> {day.tipVi}
              </div>

              <div className="today-actions" style={{ marginBlockStart: 'auto' }}>
                {lesson && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onExecuteAction({ type: 'lesson', lessonId: lesson.id })}
                  >
                    <GraduationCap size={15} />
                    Đọc Bài {lesson.no}
                  </button>
                )}
                {day.vocab && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() =>
                      onExecuteAction({ type: 'vocab', category: day.vocab!.category, newCardGoal: day.vocab!.count })
                    }
                  >
                    <BookOpen size={15} />
                    Học {day.vocab.count} thẻ mới
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  style={{ flex: 1 }}
                  onClick={() => onExecuteAction(day.action)}
                >
                  {day.actionLabel}
                  <ArrowRight size={15} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
