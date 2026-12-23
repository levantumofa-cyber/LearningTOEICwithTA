import React from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import type { RoadmapAction } from '../types/toeic';
import { isTaskDone, type FinalSprintDay } from '../utils/finalSprint';

interface SharedProps {
  days: FinalSprintDay[];
  completedTaskIds: string[];
  onToggleTask: (taskId: string) => void;
  onExecuteAction: (action: RoadmapAction) => void;
}

function whenLabel(day: FinalSprintDay, daysLeft: number): string {
  if (day.daysLeft === daysLeft) return 'Hôm nay';
  if (day.daysLeft === daysLeft - 1) return 'Ngày mai';
  if (day.daysLeft > daysLeft) return 'Đã qua';
  return `Còn ${daysLeft - day.daysLeft} ngày nữa`;
}

const SprintTasks: React.FC<Omit<SharedProps, 'days'> & { day: FinalSprintDay; muted?: boolean }> = ({
  day,
  completedTaskIds,
  onToggleTask,
  onExecuteAction,
  muted,
}) => (
  <div className="task-list">
    {day.tasks.map((task) => {
      const done = isTaskDone(task, completedTaskIds);
      const { action } = task;
      return (
        <div key={task.id} className="sprint-task">
          <label className={`task-item ${done ? 'checked' : ''}`}>
            <input
              type="checkbox"
              checked={done}
              disabled={task.autoDone}
              onChange={() => onToggleTask(task.id)}
            />
            <span style={{ fontSize: '0.88rem' }}>{task.text}</span>
          </label>
          {action && !done && !muted && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => onExecuteAction(action)}>
              {task.actionLabel}
              <ArrowRight size={14} />
            </button>
          )}
        </div>
      );
    })}
  </div>
);

/** Ô trên trang chính: chỉ việc của hôm nay. */
export const FinalSprintPanel: React.FC<
  SharedProps & { today: FinalSprintDay; onOpenRoadmap: () => void }
> = ({ days, today, completedTaskIds, onToggleTask, onExecuteAction, onOpenRoadmap }) => {
  return (
    <section className="panel sprint-panel" aria-label="Kế hoạch về đích">
      <div className="panel-head">
        <h2 className="panel-title">Kế hoạch về đích</h2>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onOpenRoadmap}>
          Xem cả kế hoạch
        </button>
      </div>

      <ol className="sprint-strip final" aria-label="Các ngày cuối">
        {days.map((d) => {
          const done = d.tasks.filter((t) => isTaskDone(t, completedTaskIds)).length;
          const state =
            d.date === today.date ? 'today' : done === d.tasks.length ? 'done' : done > 0 ? 'partial' : 'todo';
          return (
            <li key={d.date} className={`sprint-cell ${state}`} title={`${d.title} (${done}/${d.tasks.length})`}>
              <span className="mono-num">{d.daysLeft === 0 ? `Thi ${d.dateLabel}` : d.dateLabel}</span>
            </li>
          );
        })}
      </ol>

      <div className="today-block">
        <p className="today-kicker">Hôm nay, khoảng {today.minutes} phút</p>
        <h3 className="today-title">{today.title}</h3>
        <SprintTasks
          day={today}
          completedTaskIds={completedTaskIds}
          onToggleTask={onToggleTask}
          onExecuteAction={onExecuteAction}
        />
        <p className="today-tip">{today.tipVi}</p>
      </div>
    </section>
  );
};

/** Trang Lộ trình: cả năm ngày. */
export const FinalSprintPlan: React.FC<SharedProps & { daysLeft: number }> = ({
  days,
  daysLeft,
  completedTaskIds,
  onToggleTask,
  onExecuteAction,
}) => (
  <section aria-label="Kế hoạch về đích" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
    <div>
      <h1 className="page-title">Kế hoạch về đích</h1>
      <p className="page-subtitle">
        Hai lần thi thử trọn đề, một ngày vá phần yếu, một ngày ôn nhẹ, rồi đi thi.
      </p>
    </div>
    <div className="card-grid">
      {days.map((day) => {
        const isToday = day.daysLeft === daysLeft;
        return (
          <article
            key={day.date}
            className="surface-card roadmap-card"
            style={isToday ? { outline: '2px solid var(--brand)', outlineOffset: '-2px' } : undefined}
            aria-current={isToday ? 'date' : undefined}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
              <span className={`badge ${isToday ? 'badge-brand' : 'badge-neutral'}`}>
                {day.dateLabel} • {whenLabel(day, daysLeft)}
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                <Clock size={14} />
                {day.minutes} phút
              </span>
            </div>
            <h2 style={{ fontSize: '1.02rem', fontWeight: 700, lineHeight: 1.35 }}>{day.title}</h2>
            <SprintTasks
              day={day}
              completedTaskIds={completedTaskIds}
              onToggleTask={onToggleTask}
              onExecuteAction={onExecuteAction}
              muted={!isToday}
            />
            <div className="tip-box" style={{ marginBlockStart: 'auto' }}>
              <strong>Mẹo:</strong> {day.tipVi}
            </div>
          </article>
        );
      })}
    </div>
  </section>
);
