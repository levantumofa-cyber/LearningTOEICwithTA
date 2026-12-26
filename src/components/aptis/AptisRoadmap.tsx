import React from 'react';
import { CheckCircle2, Clock } from 'lucide-react';
import type { AptisAction } from '../../types/aptis';
import type { AppState } from '../../types/toeic';
import { EXAM } from '../../data/aptis/exam';
import { APTIS_DAYS } from '../../data/aptis/roadmap';
import { buildAptisPace, isDayDone } from '../../utils/aptis';
import { DayTasks } from './AptisDashboard';

interface Props {
  appState: AppState;
  daysLeft: number;
  onAction: (action: AptisAction) => void;
  onToggleTask: (taskId: string) => void;
}

export const AptisRoadmap: React.FC<Props> = ({ appState, daysLeft, onAction, onToggleTask }) => {
  const { completedTaskIds, settings } = appState;
  const pace = buildAptisPace(settings.aptisExamDate, daysLeft, completedTaskIds);
  const total = APTIS_DAYS.reduce((n, d) => n + d.tasks.length, 0);
  const done = APTIS_DAYS.reduce((n, d) => n + d.tasks.filter((t) => completedTaskIds.includes(t.id)).length, 0);

  return (
    <div className="ap-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Lộ trình {APTIS_DAYS.length} buổi tới {EXAM.name}</h1>
          <p className="page-subtitle">
            Ba buổi đo trình độ, sáu buổi học cách làm từng dạng câu, rồi đề mới, đề mẫu chính thức và ôn cuối. {pace.textVi}
            {pace.dateLabels.size > 0 && ' Ngày trên thẻ tự xếp lại theo số buổi còn lại.'}
          </p>
        </div>
        <span className="badge badge-success mono-num">
          <CheckCircle2 size={15} /> Đã xong {done}/{total} việc
        </span>
      </div>

      <div className="card-grid">
        {APTIS_DAYS.map((day) => {
          const finished = isDayDone(day, completedTaskIds);
          return (
            <article key={day.day} className={`surface-card roadmap-card ${finished ? 'done' : ''}`}>
              <div className="ap-model-head">
                <span className={`badge ${finished ? 'badge-success' : 'badge-brand'}`}>
                  Buổi {day.day}
                  {pace.dateLabels.has(day.day) && ` • ${pace.dateLabels.get(day.day)}`}
                </span>
                <span className="muted ap-minutes">
                  <Clock size={14} aria-hidden="true" /> {day.minutes} phút
                </span>
              </div>
              <h2 className="section-title">{day.title}</h2>
              <DayTasks day={day} completedTaskIds={completedTaskIds} onToggleTask={onToggleTask} onAction={onAction} />
              <p className="tip-box">{day.tipVi}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
};
