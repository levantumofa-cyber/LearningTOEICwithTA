import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { ROADMAP_14_DAYS } from '../data/roadmap14Days';
import type { AppState, Question, RoadmapAction } from '../types/toeic';
import { buildFinalSprint, isFinalSprint } from '../utils/finalSprint';
import { FinalSprintPlan } from './FinalSprint';

interface RoadmapViewProps {
  appState: AppState;
  questionMap: Map<string, Question>;
  daysLeft: number;
  onToggleTask: (taskId: string) => void;
  onExecuteAction: (action: RoadmapAction) => void;
}

const PHASE_FILTERS = [
  { id: 'all', label: 'Tất cả (14 ngày)' },
  { id: '1', label: 'GĐ 1: Nền tảng (1–2)' },
  { id: '2', label: 'GĐ 2: Nghe (3–6)' },
  { id: '3', label: 'GĐ 3: Đọc (7–10)' },
  { id: '4', label: 'GĐ 4: Về đích (11–14)' },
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

  const filteredDays = ROADMAP_14_DAYS.filter((d) =>
    phaseFilter === 'all' ? true : String(d.phase) === phaseFilter
  );

  const totalTasks = ROADMAP_14_DAYS.reduce((acc, d) => acc + d.tasks.length, 0);
  const doneTasks = ROADMAP_14_DAYS.reduce(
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
          <h1 className="page-title">Lộ trình Tăng Tốc 14 Ngày</h1>
          <p className="page-subtitle">
            Thiết kế riêng cho người đã có nền tảng khá muốn vá lỗ hổng bẫy và tối đa hóa điểm thi trong 2 tuần.
          </p>
        </div>
        <span className="badge badge-success mono-num" style={{ fontSize: '0.85rem', padding: '0.4rem 0.8rem' }}>
          <CheckCircle2 size={15} />
          Đã xong {doneTasks}/{totalTasks} nhiệm vụ
        </span>
      </div>

      {/* Accessible Tablist */}
      <div className="tablist" role="tablist" aria-label="Lọc theo giai đoạn 14 ngày">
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

          return (
            <article key={day.day} className={`surface-card roadmap-card ${allDone ? 'done' : ''}`}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                <span className={`badge ${allDone ? 'badge-success' : 'badge-brand'}`}>
                  NGÀY {day.day}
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

              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ marginBlockStart: 'auto' }}
                onClick={() => onExecuteAction(day.action)}
              >
                {day.actionLabel}
                <ArrowRight size={15} />
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
};
