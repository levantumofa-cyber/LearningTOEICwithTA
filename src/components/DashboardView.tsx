import React from 'react';
import { ArrowRight, BookOpen, Bot, Mic, PlayCircle, RotateCcw } from 'lucide-react';
import { getLesson } from '../data/lessons';
import { ROADMAP_DAYS } from '../data/roadmap';
import { VOCAB_CARDS } from '../data/vocabulary';
import { buildMistakeVocabDeck } from '../utils/mistakeVocab';
import { WeaknessDrillCard } from './WeaknessDrillCard';
import type { AppState, MockTestId, Question, QuestionGroup, RoadmapAction, RunnerMode, SessionDraft, TestAttempt, ToeicPart } from '../types/toeic';
import { getActiveProviderLabel } from '../utils/aiClient';
import { analyzeLearnerProfile } from '../utils/aiCoach';
import { computePartStats, formatDuration } from '../utils/scoring';
import { buildFinalSprint, isFinalSprint, isTaskDone } from '../utils/finalSprint';
import { buildStudyPace } from '../utils/studyPace';
import { getDueVocabIds, isNewCard } from '../utils/srs';
import type { AiHubSubTab } from './AiHubView';
import { FinalSprintPanel } from './FinalSprint';

interface DashboardViewProps {
  appState: AppState;
  questionMap: Map<string, Question>;
  daysLeft: number;
  savedDraft?: SessionDraft | null;
  onResumeDraft?: () => void;
  onDiscardDraft?: () => void;
  onStartMock: (testId: MockTestId, mode: RunnerMode) => void;
  onStartPart: (part: ToeicPart) => void;
  onOpenMistakes: () => void;
  onOpenRoadmap: () => void;
  onToggleTask: (taskId: string) => void;
  onOpenAiHub: (tab: AiHubSubTab) => void;
  onExecuteRoadmapAction: (action: RoadmapAction) => void;
  onViewAttempt: (attempt: TestAttempt) => void;
  groupMap?: Map<string, QuestionGroup>;
  onLaunchQuestions?: (label: string, questionIds: string[]) => void;
  onSaveCustomContent?: (questions: Question[], groups: QuestionGroup[]) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  appState,
  questionMap,
  daysLeft,
  savedDraft,
  onResumeDraft,
  onDiscardDraft,
  onStartMock,
  onStartPart,
  onOpenMistakes,
  onOpenRoadmap,
  onToggleTask,
  onOpenAiHub,
  onExecuteRoadmapAction,
  onViewAttempt,
  groupMap,
  onLaunchQuestions,
  onSaveCustomContent,
}) => {
  const mockAttempts = appState.attempts.filter(
    (a) => a.sourceType === 'mock' && a.listeningTotal > 0 && a.readingTotal > 0
  );
  const latestMock = mockAttempts[0] ?? null;
  const previousMock = mockAttempts[1] ?? null;
  const bestScore = mockAttempts.reduce((max, a) => Math.max(max, a.totalScore), 0);
  const target = appState.settings.targetScore;

  const completed = new Set(appState.completedTaskIds);
  const totalRoadmapTasks = ROADMAP_DAYS.reduce((sum, d) => sum + d.tasks.length, 0);
  const completedCount = ROADMAP_DAYS.reduce((sum, d) => sum + d.tasks.filter((t) => completed.has(t.id)).length, 0);
  const nextDay =
    ROADMAP_DAYS.find((d) => d.tasks.some((t) => !completed.has(t.id))) ??
    ROADMAP_DAYS[ROADMAP_DAYS.length - 1];
  const nextLesson = getLesson(nextDay.lessonId);

  // Còn 4 ngày trở xuống: thay lộ trình 28 ngày bằng kế hoạch về đích theo ngày thi.
  const finalSprint = isFinalSprint(daysLeft) ? buildFinalSprint(appState, questionMap) : [];
  const studyPace = buildStudyPace(appState.settings.examDate, daysLeft, appState.completedTaskIds);
  const sprintToday = finalSprint.find((d) => d.daysLeft === daysLeft);
  const sprintTask = sprintToday?.tasks.find((t) => t.action && !isTaskDone(t, appState.completedTaskIds));

  const unmasteredMistakes = Object.values(appState.mistakes).filter((m) => !m.mastered).length;
  const partStats = computePartStats(appState.attempts, questionMap);
  const aiProfile = analyzeLearnerProfile(appState, questionMap);
  const mistakeVocab = buildMistakeVocabDeck(appState.mistakes, questionMap);
  const dueVocabCount = getDueVocabIds([...VOCAB_CARDS, ...mistakeVocab.extraCards], appState.vocabSrs).length;
  const newVocabCount = VOCAB_CARDS.filter((c) => isNewCard(c, appState.vocabSrs)).length;
  const aiProviderLabel = getActiveProviderLabel(appState.settings.ai);
  const chartAttempts = [...mockAttempts].slice(0, 8).reverse();

  const scoreGap = latestMock ? target - latestMock.totalScore : null;
  const delta = latestMock && previousMock ? latestMock.totalScore - previousMock.totalScore : null;
  // ~850 tổng điểm cần khoảng 75% đúng mỗi Part (ước lượng theo bảng quy đổi của trang).
  const partGoal = Math.round(Math.min(95, Math.max(50, (target / 990) * 88)));
  const answeredParts = partStats.filter((p) => p.accuracy !== null);
  const weakestPart = answeredParts.length
    ? answeredParts.reduce((min, p) => ((p.accuracy ?? 101) < (min.accuracy ?? 101) ? p : min))
    : null;

  const examDateLabel = new Date(`${appState.settings.examDate}T00:00:00`).toLocaleDateString('vi-VN', {
    day: 'numeric',
    month: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="dash">
      <header className="dash-header">
        <div>
          <h1 className="dash-title">
            {daysLeft > 0 ? `Còn ${daysLeft} ngày đến kỳ thi` : daysLeft === 0 ? 'Hôm nay là ngày thi' : 'Kỳ thi đã qua'}
          </h1>
          <p className="dash-sub">
            Thi ngày {examDateLabel} • Mục tiêu <strong className="mono-num">{target}</strong> điểm
          </p>
        </div>
        {sprintToday ? (
          sprintTask?.action && (
            <button type="button" className="btn btn-primary" onClick={() => onExecuteRoadmapAction(sprintTask.action!)}>
              <PlayCircle size={17} />
              Hôm nay: {sprintTask.actionLabel}
            </button>
          )
        ) : (
          <button type="button" className="btn btn-primary" onClick={() => onExecuteRoadmapAction(nextDay.action)}>
            <PlayCircle size={17} />
            Ngày {nextDay.day}: {nextDay.actionLabel}
          </button>
        )}
      </header>

      {savedDraft && onResumeDraft && (
        <section className="resume-banner" aria-label="Tiếp tục bài làm dở">
          <div>
            <div style={{ fontWeight: 700 }}>Bạn đang làm dở {savedDraft.session.label}</div>
            <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              Đã làm{' '}
              <span className="mono-num">
                {Object.keys(savedDraft.answers).length}/{savedDraft.session.questionIds.length}
              </span>{' '}
              câu
              {savedDraft.session.mode === 'exam' ? `, còn ${formatDuration(savedDraft.remainingSeconds)}` : ''}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={onResumeDraft}>
              Làm tiếp
            </button>
            {onDiscardDraft && (
              <button type="button" className="btn btn-ghost btn-sm" onClick={onDiscardDraft}>
                Bỏ bài này
              </button>
            )}
          </div>
        </section>
      )}

      <div className="dash-hero">
        {/* Điểm hiện tại trên thước 10–990 */}
        <section className="panel score-panel" aria-label="Điểm thi thử so với mục tiêu">
          <div className="panel-head">
            <h2 className="panel-title">Điểm thi thử gần nhất</h2>
            {latestMock && (
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => onViewAttempt(latestMock)}>
                Xem bài làm
              </button>
            )}
          </div>

          {latestMock ? (
            <>
              <div className="score-line">
                <span className="score-big mono-num">{latestMock.totalScore}</span>
                <span className="score-of mono-num">/990</span>
                {delta !== null && delta !== 0 && (
                  <span className={`score-delta mono-num ${delta > 0 ? 'up' : 'down'}`}>
                    {delta > 0 ? '+' : ''}
                    {delta} so với lần trước
                  </span>
                )}
              </div>
              <p className="score-gap">
                {scoreGap !== null && scoreGap > 0 ? (
                  <>
                    Cần thêm <strong className="mono-num">{scoreGap}</strong> điểm để đạt {target}.
                    {bestScore > latestMock.totalScore && (
                      <>
                        {' '}Cao nhất từng đạt <span className="mono-num">{bestScore}</span>.
                      </>
                    )}
                  </>
                ) : (
                  <>Đã đạt mục tiêu {target}. Giữ phong độ bằng đề nâng cao.</>
                )}
              </p>

              <ScoreRuler score={latestMock.totalScore} best={bestScore} target={target} />

              <div className="section-bars">
                <SectionBar label="Listening" value={latestMock.listeningScore} goal={Math.round(target / 2)} tone="listening" />
                <SectionBar label="Reading" value={latestMock.readingScore} goal={Math.round(target / 2)} tone="reading" />
              </div>
            </>
          ) : (
            <div className="empty-block">
              <p>Làm một đề thi thử để biết điểm xuất phát. Mọi biểu đồ ở trang này sẽ dựa trên kết quả đó.</p>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => onStartMock('mock-1', 'exam')}>
                Làm Đề thi thử #1
              </button>
            </div>
          )}
        </section>

        {sprintToday ? (
          <FinalSprintPanel
            days={finalSprint}
            today={sprintToday}
            completedTaskIds={appState.completedTaskIds}
            onToggleTask={onToggleTask}
            onExecuteAction={onExecuteRoadmapAction}
            onOpenRoadmap={onOpenRoadmap}
          />
        ) : (
          <section className="panel sprint-panel" aria-label="Lộ trình 28 ngày">
            <div className="panel-head">
              <h2 className="panel-title">Lộ trình 28 ngày</h2>
              <span className="panel-meta mono-num">
                {completedCount}/{totalRoadmapTasks} nhiệm vụ
              </span>
            </div>

            <ol className="sprint-strip" aria-label="Tiến độ từng ngày">
              {ROADMAP_DAYS.map((d) => {
                const done = d.tasks.filter((t) => completed.has(t.id)).length;
                const state = done === d.tasks.length ? 'done' : d.day === nextDay.day ? 'today' : done > 0 ? 'partial' : 'todo';
                return (
                  <li
                    key={d.day}
                    className={`sprint-cell ${state}`}
                    title={`Ngày ${d.day}: ${d.title} (${done}/${d.tasks.length})`}
                  >
                    <span className="mono-num">{d.day}</span>
                  </li>
                );
              })}
            </ol>
            {studyPace && <p className="today-meta">{studyPace.textVi}</p>}

            <div className="today-block">
              <p className="today-kicker">
                Ngày {nextDay.day}, {nextDay.phaseLabel.toLowerCase()}
              </p>
              <h3 className="today-title">{nextDay.title}</h3>
              <p className="today-meta">
                {nextDay.focusParts}, khoảng {nextDay.estimatedMinutes} phút
              </p>
              <p className="today-tip">{nextDay.tipVi}</p>
              <div className="today-actions">
                <button type="button" className="btn btn-primary btn-sm" onClick={() => onExecuteRoadmapAction(nextDay.action)}>
                  {nextDay.actionLabel}
                  <ArrowRight size={15} />
                </button>
                {nextLesson && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onExecuteRoadmapAction({ type: 'lesson', lessonId: nextLesson.id })}
                  >
                    Đọc Bài {nextLesson.no} trước
                  </button>
                )}
                {nextDay.vocab && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() =>
                      onExecuteRoadmapAction({
                        type: 'vocab',
                        category: nextDay.vocab!.category,
                        newCardGoal: nextDay.vocab!.count,
                      })
                    }
                  >
                    Học {nextDay.vocab.count} thẻ mới
                  </button>
                )}
                <button type="button" className="btn btn-ghost btn-sm" onClick={onOpenRoadmap}>
                  Xem cả lộ trình
                </button>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Việc ôn hôm nay: các hành động song song, mỗi ô một con số */}
      <section aria-label="Việc ôn hôm nay">
        <h2 className="group-title">Ôn hôm nay</h2>
        <div className="queue">
          <div className="queue-tile">
            <div className="queue-count mono-num" data-tone={unmasteredMistakes > 0 ? 'warn' : 'ok'}>
              {unmasteredMistakes}
            </div>
            <div className="queue-body">
              <h3>Câu làm sai cần ôn</h3>
              <p>{unmasteredMistakes > 0 ? 'Làm lại cho tới khi đúng để gỡ khỏi sổ tay.' : 'Sổ tay đang trống.'}</p>
              <button type="button" className="btn btn-secondary btn-sm" onClick={onOpenMistakes} disabled={unmasteredMistakes === 0}>
                <RotateCcw size={14} /> Mở sổ tay lỗi sai
              </button>
            </div>
          </div>
          <div className="queue-tile">
            <div className="queue-count mono-num" data-tone={dueVocabCount > 0 ? 'warn' : 'ok'}>
              {dueVocabCount}
            </div>
            <div className="queue-body">
              <h3>Thẻ từ vựng đến hạn</h3>
              <p>
                {dueVocabCount === 0
                  ? 'Chưa có thẻ nào tới lịch ôn.'
                  : mistakeVocab.extraCards.length > 0
                    ? 'Gồm cả từ lấy từ câu bạn làm sai.'
                    : 'Ôn theo lịch lặp lại ngắt quãng.'}
                {newVocabCount > 0 && ` Còn ${newVocabCount} thẻ mới chưa học.`}
              </p>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => onExecuteRoadmapAction({ type: 'vocab' })}>
                <BookOpen size={14} /> {dueVocabCount === 0 && newVocabCount > 0 ? 'Học thẻ mới' : 'Ôn thẻ từ'}
              </button>
            </div>
          </div>
          {groupMap && onLaunchQuestions && onSaveCustomContent && (
            <WeaknessDrillCard
              appState={appState}
              questionMap={questionMap}
              groupMap={groupMap}
              onLaunchQuestions={onLaunchQuestions}
              onSaveCustomContent={onSaveCustomContent}
              compact
            />
          )}
        </div>
      </section>

      <div className="dash-analysis">
        <section className="panel" aria-label="Xu hướng điểm thi thử">
          <div className="panel-head">
            <h2 className="panel-title">Điểm qua các lần thi thử</h2>
            {chartAttempts.length > 0 && (
              <span className="legend">
                <span className="legend-swatch" style={{ background: 'var(--text-primary)' }} /> Tổng
                <span className="legend-swatch dashed" /> Mục tiêu
              </span>
            )}
          </div>
          {chartAttempts.length === 0 ? (
            <div
              className="empty-block"
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
                paddingBlock: '2rem',
              }}
            >
              <p>Biểu đồ xuất hiện sau bài thi thử đầu tiên.</p>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => onStartMock('mock-1', 'exam')}>
                Bắt đầu Đề Thi Thử #1
              </button>
            </div>
          ) : (
            <>
              <TrendChart attempts={chartAttempts} target={target} />
              <table className="attempt-table">
                <thead>
                  <tr>
                    <th scope="col">Bài thi</th>
                    <th scope="col">Listening</th>
                    <th scope="col">Reading</th>
                    <th scope="col">Tổng</th>
                  </tr>
                </thead>
                <tbody>
                  {mockAttempts.slice(0, 4).map((a) => (
                    <tr key={a.id}>
                      <td>
                        <button type="button" className="btn-link" onClick={() => onViewAttempt(a)}>
                          {a.label.split('—')[0].trim()}
                        </button>
                        <span className="attempt-date">
                          {new Date(a.completedAt).toLocaleDateString('vi-VN', { day: 'numeric', month: 'numeric' })}
                        </span>
                      </td>
                      <td className="mono-num">{a.listeningScore}</td>
                      <td className="mono-num">{a.readingScore}</td>
                      <td className="mono-num">
                        <strong>{a.totalScore}</strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </section>

        <section className="panel" aria-label="Độ chính xác theo Part">
          <div className="panel-head">
            <h2 className="panel-title">Độ chính xác theo Part</h2>
            <span className="legend">
              <span className="legend-tick" /> Mức cần cho {target}: khoảng {partGoal}%
            </span>
          </div>
          <div className="part-list">
            {partStats.map((stat, idx) => {
              const pct = stat.accuracy;
              const tone = pct === null ? 'none' : pct >= partGoal ? 'ok' : pct >= partGoal - 15 ? 'warn' : 'bad';
              const isWeakest = weakestPart?.part === stat.part && pct !== null && pct < partGoal;
              return (
                <React.Fragment key={stat.part}>
                  {idx === 0 && <div className="part-group">Listening</div>}
                  {stat.part === 5 && <div className="part-group">Reading</div>}
                  <button
                    type="button"
                    className="part-row"
                    onClick={() => onStartPart(stat.part)}
                    title={`Luyện ${stat.label}`}
                  >
                    <span className="part-name">
                      {stat.label}
                      {isWeakest && <span className="badge badge-danger">Yếu nhất</span>}
                    </span>
                    <span className="part-value mono-num">
                      {pct !== null ? `${pct}%` : 'Chưa làm'}
                      {pct !== null && <span className="part-count"> {stat.correct}/{stat.answered}</span>}
                    </span>
                    <span className="part-bar" aria-hidden="true">
                      <span className={`part-fill ${tone}`} style={{ inlineSize: `${pct ?? 0}%` }} />
                      <span className="part-goal" style={{ insetInlineStart: `${partGoal}%` }} />
                    </span>
                  </button>
                </React.Fragment>
              );
            })}
          </div>
          <p className="panel-foot">Bấm vào một Part để luyện một lượt khoảng 20 câu.</p>
        </section>
      </div>

      <section className="coach-strip" aria-label="Gợi ý của AI Coach">
        <Bot size={18} aria-hidden="true" />
        <p>
          <strong>Gợi ý hôm nay:</strong> {aiProfile.dailyRecommendationVi}
          <span className="coach-provider"> ({aiProviderLabel})</span>
        </p>
        <div className="coach-actions">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onOpenAiHub('tutor')}>
            Hỏi gia sư AI
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onOpenAiHub('speaking')}>
            <Mic size={14} /> Luyện nói, viết
          </button>
        </div>
      </section>
    </div>
  );
};

/* ---------- Thước điểm 10–990 ---------- */
const ScoreRuler: React.FC<{ score: number; best: number; target: number }> = ({ score, best, target }) => {
  const pos = (v: number) => `${((Math.min(990, Math.max(10, v)) - 10) / 980) * 100}%`;
  return (
    <div className="ruler" role="img" aria-label={`Điểm ${score} trên thang 10 đến 990, mục tiêu ${target}, cao nhất ${best}`}>
      <div className="ruler-track">
        <div className="ruler-fill" style={{ inlineSize: pos(score) }} />
        {best > score && <div className="ruler-best" style={{ insetInlineStart: pos(best) }} title={`Cao nhất ${best}`} />}
        <div className="ruler-target" style={{ insetInlineStart: pos(target) }}>
          <span className="ruler-target-label mono-num">{target}</span>
        </div>
      </div>
      <div className="ruler-scale mono-num" aria-hidden="true">
        {[10, 250, 500, 750, 990].map((v) => (
          <span key={v} style={{ insetInlineStart: pos(v) }}>
            {v}
          </span>
        ))}
      </div>
    </div>
  );
};

const SectionBar: React.FC<{ label: string; value: number; goal: number; tone: 'listening' | 'reading' }> = ({
  label,
  value,
  goal,
  tone,
}) => (
  <div className="section-bar">
    <span className="section-bar-label">{label}</span>
    <span className="section-bar-track" aria-hidden="true">
      <span className={`section-bar-fill ${tone}`} style={{ inlineSize: `${(value / 495) * 100}%` }} />
      <span className="section-bar-goal" style={{ insetInlineStart: `${(goal / 495) * 100}%` }} />
    </span>
    <span className="section-bar-value mono-num">
      {value}
      <span className="muted">/495</span>
    </span>
  </div>
);

/* ---------- Biểu đồ xu hướng: trục Y co theo dữ liệu để thấy rõ tiến bộ ---------- */
const TrendChart: React.FC<{ attempts: TestAttempt[]; target: number }> = ({ attempts, target }) => {
  const W = 480;
  const H = 210;
  const padL = 42;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const values = attempts.map((a) => a.totalScore);
  const lo = Math.max(10, Math.floor((Math.min(...values, target) - 60) / 50) * 50);
  const hi = Math.min(990, Math.ceil((Math.max(...values, target) + 40) / 50) * 50);
  const y = (v: number) => padT + (1 - (v - lo) / (hi - lo)) * (H - padT - padB);
  const x = (i: number) => (attempts.length === 1 ? (padL + W - padR) / 2 : padL + (i / (attempts.length - 1)) * (W - padL - padR));
  const step = hi - lo > 300 ? 100 : 50;
  const grid: number[] = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) grid.push(v);
  const pts = attempts.map((a, i) => ({ x: x(i), y: y(a.totalScore), a }));
  const last = pts[pts.length - 1];

  return (
    <svg
      className="trend-chart"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Điểm các lần thi thử: ${values.join(', ')}. Mục tiêu ${target}.`}
    >
      {grid.map((v) => (
        <g key={v}>
          <line x1={padL} x2={W - padR} y1={y(v)} y2={y(v)} stroke="var(--border)" />
          <text x={padL - 6} y={y(v) + 3.5} textAnchor="end" fontSize="12" fill="var(--text-muted)">
            {v}
          </text>
        </g>
      ))}
      <line x1={padL} x2={W - padR} y1={y(target)} y2={y(target)} stroke="var(--target)" strokeWidth="2" strokeDasharray="6 5" />
      <text x={W - padR} y={y(target) - 6} textAnchor="end" fontSize="12" fontWeight="700" fill="var(--amber)">
        {target}
      </text>
      {pts.length > 1 && (
        <polyline
          points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
          fill="none"
          stroke="var(--text-primary)"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      )}
      {pts.map((p, i) => (
        <g key={p.a.id}>
          <circle cx={p.x} cy={p.y} r={p === last ? 5.5 : 4} fill={p === last ? 'var(--brand)' : 'var(--bg-surface)'} stroke={p === last ? 'var(--bg-surface)' : 'var(--text-primary)'} strokeWidth="2" />
          <text x={p.x} y={p.y - 10} textAnchor="middle" fontSize={p === last ? 14 : 12} fontWeight={p === last ? 700 : 500} fill={p === last ? 'var(--text-primary)' : 'var(--text-secondary)'}>
            {p.a.totalScore}
          </text>
          <text x={p.x} y={H - 8} textAnchor="middle" fontSize="12" fill="var(--text-muted)">
            {new Date(p.a.completedAt).toLocaleDateString('vi-VN', { day: 'numeric', month: 'numeric' }) || `Lần ${i + 1}`}
          </text>
        </g>
      ))}
    </svg>
  );
};
