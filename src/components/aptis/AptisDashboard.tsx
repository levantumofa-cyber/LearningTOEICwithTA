import React from 'react';
import { ArrowRight, BookOpen, CalendarClock, ExternalLink, Mic, PenLine, PlayCircle } from 'lucide-react';
import type { AptisAction, AptisSkill, AptisStudyDay } from '../../types/aptis';
import type { AppState, TestAttempt } from '../../types/toeic';
import { CUT_SCORES, EXAM } from '../../data/aptis/exam';
import { APTIS_DAYS, REGISTER_TASK_ID } from '../../data/aptis/roadmap';
import { C1_VOCAB_CARDS } from '../../data/aptis/vocabC1';
import { hasActiveCloudAi } from '../../utils/aiClient';
import {
  buildAptisPace,
  dateBefore,
  daysToRegister,
  getSkillStatus,
  isAptisAttempt,
  isDayDone,
  sumParts,
  type SkillStatus,
} from '../../utils/aptis';
import { getDueVocabIds, isNewCard } from '../../utils/srs';

interface Props {
  appState: AppState;
  daysLeft: number;
  onAction: (action: AptisAction) => void;
  onToggleTask: (taskId: string) => void;
  onOpenRoadmap: () => void;
  onOpenSettings: () => void;
  onViewAttempt: (attempt: TestAttempt) => void;
}

const SKILL_ORDER: AptisSkill[] = ['listening', 'reading', 'writing', 'speaking', 'core'];

export const ActionButton: React.FC<{ action: AptisAction; label: string; className: string; onAction: (a: AptisAction) => void }> = ({
  action,
  label,
  className,
  onAction,
}) =>
  action.type === 'link' ? (
    <a className={className} href={action.url} target="_blank" rel="noopener noreferrer">
      {label} <ExternalLink size={14} />
    </a>
  ) : (
    <button type="button" className={className} onClick={() => onAction(action)}>
      {label} <ArrowRight size={15} />
    </button>
  );

export const DayTasks: React.FC<{
  day: AptisStudyDay;
  completedTaskIds: string[];
  onToggleTask: (id: string) => void;
  onAction: (a: AptisAction) => void;
}> = ({ day, completedTaskIds, onToggleTask, onAction }) => (
  <div className="task-list">
    {day.tasks.map((task) => {
      const checked = completedTaskIds.includes(task.id);
      return (
        <div key={task.id} className="ap-task">
          <label className={`task-item ${checked ? 'checked' : ''}`}>
            <input type="checkbox" checked={checked} onChange={() => onToggleTask(task.id)} />
            <span>{task.text}</span>
          </label>
          {task.action && !checked && (
            <ActionButton action={task.action} label={task.actionLabel ?? 'Mở'} className="btn btn-secondary btn-sm" onAction={onAction} />
          )}
        </div>
      );
    })}
  </div>
);

export const AptisDashboard: React.FC<Props> = ({
  appState,
  daysLeft,
  onAction,
  onToggleTask,
  onOpenRoadmap,
  onOpenSettings,
  onViewAttempt,
}) => {
  const { attempts, completedTaskIds, settings, vocabSrs } = appState;
  const examDate = settings.aptisExamDate;
  const pace = buildAptisPace(examDate, daysLeft, completedTaskIds);
  const today = APTIS_DAYS.find((d) => !isDayDone(d, completedTaskIds));
  const nextTask = today?.tasks.find((t) => t.action && t.action.type !== 'link' && !completedTaskIds.includes(t.id));

  const statuses = SKILL_ORDER.map((s) => getSkillStatus(attempts, s));
  const recent = attempts.filter(isAptisAttempt).slice(0, 6);
  const focus = pickFocus(statuses);

  const registered = completedTaskIds.includes(REGISTER_TASK_ID);
  const regDays = daysToRegister(daysLeft);
  const examShort = dateBefore(examDate, 0);

  const due = getDueVocabIds(C1_VOCAB_CARDS, vocabSrs).length;
  const fresh = C1_VOCAB_CARDS.filter((c) => isNewCard(c, vocabSrs)).length;

  return (
    <div className="dash">
      <header className="dash-header">
        <div>
          <h1 className="dash-title">
            {daysLeft > 0 ? `Còn ${daysLeft} ngày đến kỳ thi` : daysLeft === 0 ? 'Hôm nay là ngày thi' : 'Kỳ thi đã qua'}
          </h1>
          <p className="dash-sub">
            {EXAM.name}, {registered ? 'thi' : 'dự kiến thi'} ngày {new Date(`${examDate}T00:00:00`).toLocaleDateString('vi-VN')} • Mục tiêu{' '}
            <strong>{EXAM.goal}</strong> ở từng kỹ năng
          </p>
        </div>
        {nextTask?.action && (
          <button type="button" className="btn btn-primary" onClick={() => onAction(nextTask.action!)}>
            <PlayCircle size={17} />
            Buổi {today!.day}: {nextTask.actionLabel}
          </button>
        )}
      </header>

      {!registered && daysLeft >= 0 && (
        <section className="resume-banner" aria-label="Đăng ký thi">
          <div className="ap-reg">
            <CalendarClock size={20} aria-hidden="true" />
            <div>
              <strong>
                {regDays >= 0
                  ? `Hạn đăng ký thi ngày ${examShort} là ${dateBefore(examDate, EXAM.registrationLeadDays)}${regDays === 0 ? ', tức hôm nay' : `, còn ${regDays} ngày`}`
                  : `Đã quá hạn đăng ký thi ngày ${examShort}`}
              </strong>
              <p className="muted">
                {regDays >= 0
                  ? `Phải đăng ký trước ngày thi ít nhất ${EXAM.registrationLeadDays} ngày. Ngày thi đang đặt tạm, đổi được trong Cài đặt.`
                  : 'Nếu đã đăng ký rồi thì bấm “Đã đăng ký”, nếu chưa thì chọn ngày thi khác trong Cài đặt.'}
              </p>
            </div>
          </div>
          <div className="ap-actions">
            <a className="btn btn-primary btn-sm" href={EXAM.registerUrl} target="_blank" rel="noopener noreferrer">
              Mở trang đăng ký <ExternalLink size={14} />
            </a>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => onToggleTask(REGISTER_TASK_ID)}>
              Đã đăng ký
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onOpenSettings}>
              Đổi ngày thi
            </button>
          </div>
        </section>
      )}

      <div className="dash-hero">
        <section className="panel" aria-label="Bốn kỹ năng so với C1">
          <div className="panel-head">
            <h2 className="panel-title">Bốn kỹ năng so với vạch {EXAM.goal}</h2>
          </div>
          <div className="ap-skills">
            {statuses.map((s) => (
              <SkillRow key={s.skill} status={s} aiOn={hasActiveCloudAi(settings.ai)} />
            ))}
          </div>
          <p className="panel-foot">
            Điểm là ước lượng trên thang 50, từ lần luyện gần nhất của mỗi phần. Trình độ chung trên chứng chỉ là trung bình làm tròn của bốn
            kỹ năng, nên hỏi nơi nhận chứng chỉ xem họ tính theo trình độ chung hay từng kỹ năng.
          </p>
        </section>

        <section className="panel ap-plan" aria-label="Lộ trình">
          <div className="panel-head">
            <h2 className="panel-title">Lộ trình {APTIS_DAYS.length} buổi</h2>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onOpenRoadmap}>
              Xem cả lộ trình
            </button>
          </div>
          <ol className="sprint-strip ap-strip" aria-label="Tiến độ từng buổi">
            {APTIS_DAYS.map((d) => {
              const done = d.tasks.filter((t) => completedTaskIds.includes(t.id)).length;
              const state = done === d.tasks.length ? 'done' : d.day === today?.day ? 'today' : done > 0 ? 'partial' : 'todo';
              return (
                <li key={d.day} className={`sprint-cell ${state}`} title={`Buổi ${d.day}: ${d.title} (${done}/${d.tasks.length})`}>
                  <span className="mono-num">{d.day}</span>
                </li>
              );
            })}
          </ol>
          <p className="today-meta">{pace.textVi}</p>
          {today && (
            <div className="today-block">
              <p className="today-kicker">
                Buổi {today.day}
                {pace.dateLabels.has(today.day) && `, dự kiến ${pace.dateLabels.get(today.day)}`}
              </p>
              <h3 className="today-title">{today.title}</h3>
              <p className="today-meta">Khoảng {today.minutes} phút</p>
              <p className="today-tip">{today.tipVi}</p>
              <DayTasks day={today} completedTaskIds={completedTaskIds} onToggleTask={onToggleTask} onAction={onAction} />
            </div>
          )}
        </section>
      </div>

      <section aria-label="Luyện thêm">
        <h2 className="group-title">Luyện thêm hôm nay</h2>
        <div className="queue">
          <div className="queue-tile">
            <div className="queue-body">
              <h3>{focus.title}</h3>
              <p>{focus.text}</p>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => onAction(focus.action)}>
                {focus.action.type === 'speaking' ? <Mic size={14} /> : <PenLine size={14} />} {focus.label}
              </button>
            </div>
          </div>
          <div className="queue-tile">
            <div className="queue-count mono-num" data-tone={due > 0 ? 'warn' : 'ok'}>
              {due > 0 ? due : fresh}
            </div>
            <div className="queue-body">
              <h3>{due > 0 ? 'Thẻ từ C1 đến hạn ôn' : 'Thẻ từ C1 chưa học'}</h3>
              <p>{due > 0 && fresh > 0 ? `Còn ${fresh} thẻ mới chưa học.` : 'Dùng ngay trong bài viết và bài nói để nhớ lâu.'}</p>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => onAction({ type: 'vocab' })}>
                <BookOpen size={14} /> {due > 0 ? 'Ôn từ' : 'Học từ'}
              </button>
            </div>
          </div>
          <div className="queue-tile">
            <div className="queue-body">
              <h3>Đề mẫu của Hội đồng Anh</h3>
              <p>Miễn phí, đúng giao diện phòng thi, có đáp án và bài mẫu của giám khảo.</p>
              <a className="btn btn-secondary btn-sm" href={EXAM.officialPracticeUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={14} /> Mở trang đề mẫu
              </a>
            </div>
          </div>
        </div>
      </section>

      {recent.length > 0 && (
        <section className="panel" aria-label="Kết quả gần đây">
          <h2 className="panel-title">Kết quả gần đây</h2>
          <ul className="ap-recent">
            {recent.map((a) => {
              const { got, max } = sumParts(a.aptis.parts);
              const objective = a.aptis.skill !== 'writing' && a.aptis.skill !== 'speaking';
              return (
                <li key={a.id}>
                  <span className="attempt-date mono-num">
                    {new Date(a.completedAt).toLocaleDateString('vi-VN', { day: 'numeric', month: 'numeric' })}
                  </span>
                  <span className="ap-recent-label">{a.label}</span>
                  <span className="mono-num">{max > 0 ? `${got}/${max}` : 'chưa có điểm'}</span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() =>
                      objective ? onViewAttempt(a) : onAction({ type: a.aptis.skill === 'writing' ? 'writing' : 'speaking' })
                    }
                  >
                    {objective ? 'Xem lại' : 'Mở'}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
};

const SkillRow: React.FC<{ status: SkillStatus; aiOn: boolean }> = ({ status, aiOn }) => {
  const { skill, label, estimate, level, parts, donePartCount } = status;
  const c1 = skill === 'core' ? null : CUT_SCORES[skill].c1;
  const needsAi = (skill === 'writing' || skill === 'speaking') && !aiOn;
  const levelText = level?.startsWith('Dưới') ? level : `Khoảng ${level}`;
  const text =
    estimate !== undefined
      ? c1 === null
        ? 'Dùng để nâng bậc khi sát vạch'
        : estimate >= c1
          ? levelText
          : `${levelText}, còn thiếu ${c1 - estimate}`
      : donePartCount > 0
        ? `Đã có điểm ${donePartCount}/${parts.length} phần`
        : needsAi
          ? 'Cần bật AI để có điểm'
          : 'Chưa có điểm';
  return (
    <div className="ap-skill">
      <div className="ap-skill-head">
        <strong>{label}</strong>
        <span className="muted">{text}</span>
        <span className="mono-num ap-skill-score">{estimate ?? '–'}</span>
      </div>
      <div className="ap-skill-track">
        <div style={{ inlineSize: `${((estimate ?? 0) / 50) * 100}%` }} data-ok={c1 !== null && (estimate ?? 0) >= c1} />
        {c1 !== null && <i style={{ insetInlineStart: `${(c1 / 50) * 100}%` }} title={`${EXAM.goal} từ ${c1} điểm`} />}
      </div>
      {c1 !== null && (
        <span className="ap-skill-goal mono-num" style={{ insetInlineStart: `${(c1 / 50) * 100}%` }}>
          {EXAM.goal} {c1}
        </span>
      )}
    </div>
  );
};

/** Gợi ý một việc: kỹ năng cách vạch C1 xa nhất, còn chưa đủ điểm thì ưu tiên Viết và Nói. */
function pickFocus(statuses: SkillStatus[]): { title: string; text: string; label: string; action: AptisAction } {
  const get = (s: AptisSkill) => statuses.find((x) => x.skill === s)!;
  for (const skill of ['writing', 'speaking'] as const) {
    const status = get(skill);
    if (status.estimate === undefined) {
      const missing = status.parts.findIndex((p) => !p.max);
      const part = (skill === 'writing' && status.donePartCount === 0 ? 2 : missing + 1) as 1 | 2 | 3;
      return {
        title: `${status.label} phần ${part}`,
        text: `Phần này chưa có điểm. ${status.label} cần 44/50 để đạt ${EXAM.goal}, cao hơn Nghe và Đọc.`,
        label: `Luyện ${status.label.toLowerCase()}`,
        action: { type: skill, part },
      };
    }
  }
  const gaps = (['writing', 'speaking', 'listening', 'reading'] as const)
    .map((skill) => ({ skill, status: get(skill), gap: CUT_SCORES[skill].c1 - (get(skill).estimate ?? 0) }))
    .sort((a, b) => b.gap - a.gap);
  const { skill, status, gap } = gaps[0];
  const weakest = status.parts
    .map((p, i) => ({ part: i + 1, titleVi: p.titleVi, rate: p.max ? (p.got ?? 0) / p.max : 0 }))
    .sort((a, b) => a.rate - b.rate)[0];
  const text = `${gap > 0 ? `${status.label} đang cách vạch ${EXAM.goal} xa nhất, khoảng ${gap} điểm.` : 'Cả bốn kỹ năng đã qua vạch, giữ nhịp luyện.'} Phần thấp nhất: ${weakest.titleVi.toLowerCase()}.`;
  const label = `Luyện ${status.label.toLowerCase()}`;
  return skill === 'writing' || skill === 'speaking'
    ? { title: `${status.label} phần ${weakest.part}`, text, label, action: { type: skill, part: weakest.part as 1 | 2 | 3 } }
    : { title: `${status.label} phần ${weakest.part}`, text, label, action: { type: 'tests', skill } };
}
