import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Bot,
  CalendarDays,
  Mic,
  PlayCircle,
  Sparkles,
  Target,
  TrendingUp,
  Wand2,
} from 'lucide-react';
import { ROADMAP_14_DAYS } from '../data/roadmap14Days';
import { VOCAB_CARDS } from '../data/vocabulary';
import { buildMistakeVocabDeck } from '../utils/mistakeVocab';
import { WeaknessDrillCard } from './WeaknessDrillCard';
import type { AppState, MockTestId, Question, QuestionGroup, RoadmapAction, RunnerMode, SessionDraft, TestAttempt, ToeicPart } from '../types/toeic';
import { getActiveProviderLabel } from '../utils/aiClient';
import { analyzeLearnerProfile } from '../utils/aiCoach';
import { computePartStats, formatDuration, getScoreBandInfo } from '../utils/scoring';
import { getDueVocabIds } from '../utils/srs';
import type { AiHubSubTab } from './AiHubView';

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
  const bestScore = mockAttempts.reduce((max, a) => Math.max(max, a.totalScore), 0);

  const totalRoadmapTasks = ROADMAP_14_DAYS.reduce((sum, d) => sum + d.tasks.length, 0);
  const completedCount = appState.completedTaskIds.length;
  const roadmapPct = Math.round((completedCount / totalRoadmapTasks) * 100);

  const nextDay =
    ROADMAP_14_DAYS.find((d) =>
      d.tasks.some((t) => !appState.completedTaskIds.includes(t.id))
    ) ?? ROADMAP_14_DAYS[ROADMAP_14_DAYS.length - 1];

  const unmasteredMistakes = Object.values(appState.mistakes).filter((m) => !m.mastered).length;
  const partStats = computePartStats(appState.attempts, questionMap);
  const aiProfile = analyzeLearnerProfile(appState, questionMap);
  const mistakeVocab = buildMistakeVocabDeck(appState.mistakes, questionMap);
  const dueVocabCount = getDueVocabIds([...VOCAB_CARDS, ...mistakeVocab.extraCards], appState.vocabSrs).length;
  const aiProviderLabel = getActiveProviderLabel(appState.settings.ai);
  const chartAttempts = [...mockAttempts].slice(0, 8).reverse();

  const scoreGap = latestMock ? appState.settings.targetScore - latestMock.totalScore : null;
  const bandInfo = latestMock ? getScoreBandInfo(latestMock.totalScore) : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Chiến dịch TOEIC 14 Ngày</h1>
          <p className="page-subtitle">
            Làm đề thi thử, nhận diện bẫy điểm cao và quét sạch lỗi sai trước ngày thi.
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onExecuteRoadmapAction(nextDay.action)}
          >
            <PlayCircle size={17} />
            Ngày {nextDay.day}: {nextDay.actionLabel}
          </button>
          <button type="button" className="btn btn-primary" onClick={() => onStartMock('mock-1', 'exam')}>
            Thi thử Đề #1 ngay
            <ArrowRight size={17} />
          </button>
        </div>
      </div>

      {savedDraft && onResumeDraft && (
        <section className="resume-banner" aria-label="Tiếp tục bài làm dở">
          <div>
            <div style={{ fontWeight: 800, fontSize: '0.96rem', color: 'var(--brand)' }}>
              Đang có bài thi làm dở được tự động lưu nháp
            </div>
            <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBlockStart: '0.2rem' }}>
              <strong>{savedDraft.session.label}</strong> • Đã làm{' '}
              <span className="mono-num">
                {Object.keys(savedDraft.answers).length}/{savedDraft.session.questionIds.length}
              </span>{' '}
              câu • Đang ở câu <span className="mono-num">#{savedDraft.currentIndex + 1}</span>
              {savedDraft.session.mode === 'exam'
                ? ` • Còn lại ${formatDuration(savedDraft.remainingSeconds)}`
                : ''}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={onResumeDraft}>
              <PlayCircle size={15} />
              Làm tiếp ngay
            </button>
            {onDiscardDraft && (
              <button type="button" className="btn btn-secondary btn-sm" onClick={onDiscardDraft}>
                Xóa nháp
              </button>
            )}
          </div>
        </section>
      )}

      {/* KPI Strip */}
      <section className="kpi-grid" aria-label="Tổng quan chỉ số học tập">
        <div className="surface-card kpi-card">
          <div className="kpi-label">
            <span>Đếm ngược kỳ thi</span>
            <CalendarDays size={16} />
          </div>
          <div className="kpi-value mono-num">{daysLeft} ngày</div>
          <p className="kpi-note">Ngày thi dự kiến: {appState.settings.examDate}</p>
        </div>

        <div className="surface-card kpi-card">
          <div className="kpi-label">
            <span>Điểm ước lượng gần nhất</span>
            <Target size={16} />
          </div>
          <div className="kpi-value mono-num" style={{ color: 'var(--brand)' }}>
            {latestMock ? `${latestMock.totalScore}` : 'Chưa thi'}
            {latestMock && (
              <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                {' '}
                / {appState.settings.targetScore}
              </span>
            )}
          </div>
          <p className="kpi-note">
            {latestMock
              ? scoreGap !== null && scoreGap > 0
                ? `Còn cách mục tiêu ${scoreGap} điểm (Cao nhất: ${bestScore})`
                : `Đã vượt mục tiêu ${appState.settings.targetScore} điểm! (${bandInfo?.cefr})`
              : 'Làm Đề Thi Thử #1 để đo mức điểm xuất phát (10–990)'}
          </p>
        </div>

        <div className="surface-card kpi-card">
          <div className="kpi-label">
            <span>Tiến độ Lộ trình 14 ngày</span>
            <Award size={16} />
          </div>
          <div className="kpi-value mono-num">{roadmapPct}%</div>
          <div className="meter-track" aria-hidden="true">
            <div className="meter-fill success" style={{ inlineSize: `${roadmapPct}%` }} />
          </div>
          <p className="kpi-note">
            Hoàn thành {completedCount}/{totalRoadmapTasks} nhiệm vụ • Đang ở Ngày {nextDay.day}
          </p>
        </div>

        <div className="surface-card kpi-card">
          <div className="kpi-label">
            <span>Sổ tay lỗi sai</span>
            <AlertTriangle size={16} />
          </div>
          <div className="kpi-value mono-num" style={{ color: unmasteredMistakes > 0 ? 'var(--amber)' : 'var(--success)' }}>
            {unmasteredMistakes} câu
          </div>
          <p className="kpi-note">
            {unmasteredMistakes > 0
              ? 'Cần ôn lại để triệt tiêu điểm yếu trước giờ G'
              : 'Tuyệt vời! Bạn chưa có câu lỗi tồn đọng.'}
          </p>
        </div>
      </section>

      {/* Quick Spotlight Card for Today's Roadmap Day */}
      <section className="surface-card section-card" aria-label="Nhiệm vụ trọng tâm hôm nay">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
          <div>
            <span className="badge badge-brand">NGÀY {nextDay.day} / 14 • {nextDay.phaseLabel}</span>
            <h2 style={{ fontSize: '1.12rem', fontWeight: 800, marginBlockStart: '0.45rem' }}>
              {nextDay.title}
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBlockStart: '0.2rem' }}>
              Trọng tâm: {nextDay.focusParts} • Thời lượng đề xuất ~{nextDay.estimatedMinutes} phút
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={onOpenRoadmap}>
              Xem toàn bộ 14 ngày
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onExecuteRoadmapAction(nextDay.action)}
            >
              {nextDay.actionLabel}
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
        <div className="tip-box">
          <strong>Mẹo cao thủ:</strong> {nextDay.tipVi}
        </div>
      </section>

      {/* AI Coach Card */}
      <section className="ai-hero-banner" aria-label="AI Coach phân tích và gợi ý học tập">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <Bot size={19} style={{ color: 'var(--brand)' }} />
            <h2 style={{ fontSize: '1.05rem', fontWeight: 800 }}>AI Coach — Khuyến nghị thông minh hôm nay</h2>
          </div>
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            <span className="badge badge-brand">{aiProviderLabel}</span>
            {aiProfile.projectedScore !== null && (
              <span className="badge badge-success mono-num">Dự phóng 14 ngày: ~{aiProfile.projectedScore}/990</span>
            )}
          </div>
        </div>

        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          {aiProfile.dailyRecommendationVi}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpenAiHub('tutor')}>
            <Sparkles size={15} />
            Hỏi Gia sư AI
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => onOpenAiHub('generator')}>
            <Wand2 size={15} />
            AI Sinh đề luyện Part {aiProfile.recommendedFocusPart}
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => onOpenAiHub('shadowing')}>
            <Mic size={15} />
            Luyện Shadowing
          </button>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginInlineStart: 'auto' }}>
            Từ vựng SRS đến hạn: <strong className="mono-num">{dueVocabCount}</strong> thẻ
          </span>
        </div>
      </section>

      {/* Score Trend + 7-Part Accuracy Matrix */}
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

      <div className="dashboard-split">
        <section className="surface-card section-card" aria-label="Biểu đồ xu hướng điểm thi thử">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
            <h2 className="section-title">
              <TrendingUp size={18} />
              Xu hướng điểm Thi thử (10–990)
            </h2>
            {latestMock && (
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => onViewAttempt(latestMock)}>
                Xem bài gần nhất
              </button>
            )}
          </div>

          {chartAttempts.length === 0 ? (
            <div style={{ padding: '1.5rem 1rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'center' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '30ch' }}>
                Hoàn thành bài Thi thử đầu tiên để mở khóa biểu đồ điểm Listening / Reading và lộ trình sửa lỗi tự động.
              </p>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => onStartMock('mock-1', 'exam')}>
                Bắt đầu Đề Thi Thử #1
              </button>
            </div>
          ) : (
            <div>
              <svg viewBox="0 0 460 200" role="img" aria-label="Biểu đồ tiến bộ điểm TOEIC" style={{ inlineSize: '100%', blockSize: 'auto' }}>
                {/* Target Score Line */}
                {(() => {
                  const targetY = 175 - ((appState.settings.targetScore - 10) / 980) * 145;
                  return (
                    <>
                      <line x1="36" y1={targetY} x2="442" y2={targetY} stroke="var(--amber)" strokeDasharray="5 4" strokeWidth="1.5" />
                      <text x="440" y={targetY - 5} textAnchor="end" fontSize="10" fill="var(--amber)" fontWeight="700">
                        Mục tiêu {appState.settings.targetScore}
                      </text>
                    </>
                  );
                })()}
                {/* Grid baselines */}
                {[250, 500, 750, 990].map((val) => {
                  const y = 175 - ((val - 10) / 980) * 145;
                  return (
                    <g key={val}>
                      <line x1="36" y1={y} x2="442" y2={y} stroke="var(--border)" strokeWidth="1" />
                      <text x="30" y={y + 3} textAnchor="end" fontSize="10" fill="var(--text-muted)">
                        {val}
                      </text>
                    </g>
                  );
                })}
                {/* Polyline & Points */}
                {(() => {
                  const pts = chartAttempts.map((a, idx) => {
                    const x =
                      chartAttempts.length === 1
                        ? 238
                        : 56 + (idx / (chartAttempts.length - 1)) * 368;
                    const y = 175 - ((a.totalScore - 10) / 980) * 145;
                    return { x, y, a };
                  });
                  const poly = pts.map((p) => `${p.x},${p.y}`).join(' ');
                  return (
                    <>
                      {pts.length > 1 && (
                        <polyline
                          points={poly}
                          fill="none"
                          stroke="var(--brand)"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      )}
                      {pts.map((p, idx) => (
                        <g key={p.a.id}>
                          <circle cx={p.x} cy={p.y} r="5.5" fill="var(--brand)" stroke="var(--bg-surface)" strokeWidth="2" />
                          <text x={p.x} y={p.y - 10} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)">
                            {p.a.totalScore}
                          </text>
                          <text x={p.x} y="193" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                            Lần {idx + 1}
                          </text>
                        </g>
                      ))}
                    </>
                  );
                })()}
              </svg>
              {latestMock && (
                <div style={{ display: 'flex', justifyContent: 'space-around', paddingTop: '0.65rem', borderTop: '1px solid var(--border)', fontSize: '0.85rem' }}>
                  <span>
                    Listening: <strong className="mono-num">{latestMock.listeningScore}/495</strong>
                  </span>
                  <span>
                    Reading: <strong className="mono-num">{latestMock.readingScore}/495</strong>
                  </span>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={onOpenMistakes}>
                    Ôn lỗi sai ({unmasteredMistakes})
                  </button>
                </div>
              )}
            </div>
          )}
        </section>

        <section className="surface-card section-card" aria-label="Độ chính xác từng Part 1 đến 7">
          <h2 className="section-title">Độ chính xác theo 7 Parts TOEIC</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
            {partStats.map((stat) => {
              const pct = stat.accuracy;
              const fillClass =
                pct === null ? '' : pct >= 80 ? 'success' : pct >= 60 ? 'amber' : 'danger';
              return (
                <div key={stat.part} style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', fontSize: '0.86rem' }}>
                    <span style={{ fontWeight: 600 }}>{stat.label}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <span className="mono-num" style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>
                        {pct !== null ? `${pct}% (${stat.correct}/${stat.answered})` : 'Chưa làm'}
                      </span>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        style={{ padding: '0.2rem 0.55rem', fontSize: '0.76rem' }}
                        onClick={() => onStartPart(stat.part)}
                      >
                        Luyện
                      </button>
                    </div>
                  </div>
                  <div className="meter-track" aria-hidden="true">
                    <div className={`meter-fill ${fillClass}`} style={{ inlineSize: `${pct ?? 0}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
