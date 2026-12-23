import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Flag, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { Part1SceneSvg } from '../data/part1Scenes';
import type { AiConfig, Question, QuestionGroup, TestAttempt, ToeicPart } from '../types/toeic';
import { AiMistakeExplainer } from './AiMistakeExplainer';
import { partFromSourceId } from '../utils/partBatch';
import { PART_METADATA, computePartStats, formatDuration, getScoreBandInfo } from '../utils/scoring';
import { AudioPlayer } from './AudioPlayer';
import { GraphicCard, ReadingDocumentCard } from './GraphicCard';

interface ResultsReviewViewProps {
  attempt: TestAttempt;
  questionMap: Map<string, Question>;
  groupMap: Map<string, QuestionGroup>;
  targetScore: number;
  defaultSpeed: 0.85 | 1 | 1.15;
  onBack: () => void;
  onRetryWrong: (wrongIds: string[]) => void;
  onNextPartBatch: (part: ToeicPart) => void;
  onAskAi: (questionId: string) => void;
  aiConfig: AiConfig;
}

const LETTERS = ['A', 'B', 'C', 'D'];

export const ResultsReviewView: React.FC<ResultsReviewViewProps> = ({
  attempt,
  questionMap,
  groupMap,
  targetScore,
  defaultSpeed,
  onBack,
  onRetryWrong,
  onNextPartBatch,
  onAskAi,
  aiConfig,
}) => {
  const [filterTab, setFilterTab] = useState<'all' | 'wrong' | 'flagged'>('all');
  const [partFilter, setPartFilter] = useState<'all' | ToeicPart>('all');

  const questions: Question[] = useMemo(
    () =>
      attempt.questionIds
        .map((id) => questionMap.get(id))
        .filter((q): q is Question => Boolean(q)),
    [attempt.questionIds, questionMap]
  );

  // Bài luyện tập nộp giữa chừng: câu chưa làm không tính là sai. Thi thật thì bỏ trống = sai.
  const scoredQuestions = useMemo(
    () =>
      attempt.mode === 'practice'
        ? questions.filter((q) => attempt.answers[q.id] !== undefined)
        : questions,
    [attempt.answers, attempt.mode, questions]
  );
  const skippedCount = questions.length - scoredQuestions.length;

  const wrongIds = useMemo(
    () =>
      scoredQuestions
        .filter((q) => attempt.answers[q.id] !== q.correctIndex)
        .map((q) => q.id),
    [attempt.answers, scoredQuestions]
  );
  const wrongIdSet = useMemo(() => new Set(wrongIds), [wrongIds]);

  const partBreakdown = useMemo(
    () => computePartStats([attempt], questionMap).filter((s) => s.answered > 0),
    [attempt, questionMap]
  );

  const weakestTwo = useMemo(
    () =>
      [...partBreakdown]
        .filter((p) => (p.accuracy ?? 100) < 100)
        .sort((a, b) => (a.accuracy ?? 0) - (b.accuracy ?? 0))
        .slice(0, 2),
    [partBreakdown]
  );

  const practicedPart = attempt.sourceType === 'part' ? partFromSourceId(attempt.sourceId) : null;
  const isFullSectionScore = attempt.listeningTotal > 0 && attempt.readingTotal > 0;
  const totalCorrect = attempt.listeningCorrect + attempt.readingCorrect;
  const accuracyPct = Math.round((totalCorrect / Math.max(1, scoredQuestions.length)) * 100);
  const bandInfo = getScoreBandInfo(attempt.totalScore);

  // Điểm /495 chỉ có nghĩa khi làm bài thi hoặc đủ cả hai phần; luyện lẻ một Part thì hiện số câu đúng.
  const showSectionScore = attempt.mode === 'exam' || isFullSectionScore;
  const sectionCard = (section: 'listening' | 'reading') => {
    const total = section === 'listening' ? attempt.listeningTotal : attempt.readingTotal;
    const correct = section === 'listening' ? attempt.listeningCorrect : attempt.readingCorrect;
    const score = section === 'listening' ? attempt.listeningScore : attempt.readingScore;
    const name = section === 'listening' ? 'Listening' : 'Reading';
    if (total === 0) return { value: '—', note: `Không có câu ${name} trong bài này` };
    if (showSectionScore) return { value: `${score}/495`, note: `Đúng ${correct}/${total} câu` };
    const done = scoredQuestions.filter((q) => (q.part <= 4) === (section === 'listening')).length;
    return { value: `${correct}/${done}`, note: 'Số câu đúng trên số câu đã làm' };
  };
  const listeningCard = sectionCard('listening');
  const readingCard = sectionCard('reading');

  const visibleQuestions = questions.filter((q) => {
    const isWrong = wrongIdSet.has(q.id);
    const isFlagged = attempt.flaggedIds.includes(q.id);
    if (filterTab === 'wrong' && !isWrong) return false;
    if (filterTab === 'flagged' && !isFlagged) return false;
    if (partFilter !== 'all' && q.part !== partFilter) return false;
    return true;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
      <div className="page-header">
        <div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onBack} style={{ marginBottom: '0.4rem' }}>
            <ArrowLeft size={16} />
            Quay lại
          </button>
          <h1 className="page-title">Kết quả & Phân tích chi tiết</h1>
          <p className="page-subtitle">
            {attempt.label} • Thời gian làm bài: <span className="mono-num">{formatDuration(attempt.durationSeconds)}</span>
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {wrongIds.length > 0 && (
            <button
              type="button"
              className={`btn ${practicedPart ? 'btn-secondary' : 'btn-primary'}`}
              onClick={() => onRetryWrong(wrongIds)}
            >
              <RotateCcw size={16} />
              Làm lại {wrongIds.length} câu sai ngay
            </button>
          )}
          {practicedPart && (
            <button type="button" className="btn btn-primary" onClick={() => onNextPartBatch(practicedPart)}>
              Làm lượt Part {practicedPart} tiếp theo
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Score Report Banner */}
      <section className="kpi-grid" aria-label="Bảng điểm quy đổi TOEIC">
        <div className="surface-card kpi-card">
          <span className="kpi-label">{isFullSectionScore ? 'Điểm TOEIC quy đổi' : 'Tỷ lệ đúng'}</span>
          <div className="kpi-value mono-num" style={{ color: 'var(--brand)', fontSize: '2.1rem' }}>
            {isFullSectionScore ? `${attempt.totalScore}` : `${accuracyPct}%`}
            {isFullSectionScore && (
              <span style={{ fontSize: '0.95rem', color: 'var(--text-muted)', fontWeight: 600 }}> / 990</span>
            )}
          </div>
          <p className="kpi-note">
            {isFullSectionScore
              ? `${bandInfo.label} (${bandInfo.cefr}) • Mục tiêu ${targetScore}`
              : 'Bài luyện theo Part / Sổ lỗi sai'}
          </p>
        </div>

        <div className="surface-card kpi-card">
          <span className="kpi-label">Listening (Phần Nghe)</span>
          <div className="kpi-value mono-num">
            {listeningCard.value}
          </div>
          <p className="kpi-note">{listeningCard.note}</p>
        </div>

        <div className="surface-card kpi-card">
          <span className="kpi-label">Reading (Phần Đọc)</span>
          <div className="kpi-value mono-num">
            {readingCard.value}
          </div>
          <p className="kpi-note">{readingCard.note}</p>
        </div>

        <div className="surface-card kpi-card">
          <span className="kpi-label">Tổng số câu chính xác</span>
          <div className="kpi-value mono-num" style={{ color: accuracyPct >= 80 ? 'var(--success)' : 'var(--amber)' }}>
            {totalCorrect}/{scoredQuestions.length}
          </div>
          <p className="kpi-note">
            Tỷ lệ chính xác tổng thể: {accuracyPct}%
            {skippedCount > 0 && ` • ${skippedCount} câu chưa làm, không tính`}
          </p>
        </div>
      </section>

      {/* Diagnostic Recommendation + Part Breakdown */}
      <div className="dashboard-split">
        <section className="surface-card section-card">
          <h2 className="section-title">
            <Sparkles size={18} />
            Chẩn đoán chiến lược từ kết quả
          </h2>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
            {isFullSectionScore ? bandInfo.commentVi : 'Hãy xem kỹ các câu sai bên dưới để nắm vững quy luật bẫy.'}
          </p>
          {weakestTwo.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <strong style={{ fontSize: '0.9rem' }}>2 phần cần ưu tiên vá ngay trong 48 giờ tới:</strong>
              {weakestTwo.map((w) => {
                const meta = PART_METADATA.find((m) => m.part === w.part);
                return (
                  <div key={w.part} className="tip-box">
                    <strong>
                      {w.label} ({w.accuracy}%):
                    </strong>{' '}
                    {meta?.strategyVi}
                  </div>
                );
              })}
            </div>
          ) : (
            <div style={{ padding: '0.85rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--success-soft)', color: 'var(--success)', fontWeight: 600 }}>
              Xuất sắc! Bạn đạt 100% độ chính xác trên tất cả các câu trong bài này.
            </div>
          )}
        </section>

        <section className="surface-card section-card">
          <h2 className="section-title">Chi tiết độ chính xác theo từng Part</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            {partBreakdown.map((stat) => {
              const pct = stat.accuracy ?? 0;
              const cls = pct >= 80 ? 'success' : pct >= 60 ? 'amber' : 'danger';
              return (
                <div key={stat.part} style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem' }}>
                    <span style={{ fontWeight: 600 }}>{stat.label}</span>
                    <span className="mono-num">
                      {pct}% ({stat.correct}/{stat.answered})
                    </span>
                  </div>
                  <div className="meter-track" aria-hidden="true">
                    <div className={`meter-fill ${cls}`} style={{ inlineSize: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Question-by-Question Review */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} aria-label="Đáp án và giải thích chi tiết">
        <div className="tablist" role="tablist" aria-label="Lọc câu hỏi khi xem lại">
          <button
            type="button"
            role="tab"
            className="tab-btn"
            aria-selected={filterTab === 'all'}
            onClick={() => setFilterTab('all')}
          >
            Tất cả ({questions.length})
          </button>
          <button
            type="button"
            role="tab"
            className="tab-btn"
            aria-selected={filterTab === 'wrong'}
            onClick={() => setFilterTab('wrong')}
          >
            {attempt.mode === 'practice' ? 'Câu sai' : 'Câu sai / bỏ trống'} ({wrongIds.length})
          </button>
          <button
            type="button"
            role="tab"
            className="tab-btn"
            aria-selected={filterTab === 'flagged'}
            onClick={() => setFilterTab('flagged')}
          >
            Đã gắn cờ ({attempt.flaggedIds.length})
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Lọc Part:</span>
          {(['all', 1, 2, 3, 4, 5, 6, 7] as const).map((p) => (
            <button
              key={String(p)}
              type="button"
              className={`btn btn-sm ${partFilter === p ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setPartFilter(p)}
            >
              {p === 'all' ? 'Tất cả' : `Part ${p}`}
            </button>
          ))}
        </div>

        {visibleQuestions.map((q) => {
          const idxInTest = questions.findIndex((item) => item.id === q.id);
          const userChoice = attempt.answers[q.id];
          const isCorrect = userChoice === q.correctIndex;
          const isFlagged = attempt.flaggedIds.includes(q.id);
          const group = q.groupId ? groupMap.get(q.groupId) : undefined;
          const audioLines = q.audioLines ?? group?.audioLines;

          return (
            <article key={q.id} className="surface-card section-card">
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
                  <span className="badge badge-brand">Câu {idxInTest + 1} • Part {q.part}</span>
                  <span className={`badge ${isCorrect ? 'badge-success' : 'badge-danger'}`}>
                    {isCorrect ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
                    {isCorrect
                      ? 'Đúng'
                      : userChoice === undefined
                        ? 'Bỏ trống'
                        : `Chọn sai (${LETTERS[userChoice]})`}
                  </span>
                  <span className="badge badge-amber">Bẫy: {q.trapType}</span>
                  {isFlagged && (
                    <span className="badge badge-neutral">
                      <Flag size={12} /> Gắn cờ
                    </span>
                  )}
                </div>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => onAskAi(q.id)}>
                  <Sparkles size={14} />
                  Hỏi Gia sư AI câu này
                </button>
              </div>

              {q.part === 1 && q.sceneId && (
                <div className="scene-frame" style={{ maxInlineSize: '24rem' }}>
                  <Part1SceneSvg sceneId={q.sceneId} />
                </div>
              )}

              {audioLines && <AudioPlayer lines={audioLines} defaultSpeed={defaultSpeed} title="Nghe lại & xem Transcript" />}

              {group?.graphic && <GraphicCard graphic={group.graphic} />}

              {group?.documents && (
                <details style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '0.75rem' }}>
                  <summary style={{ cursor: 'pointer', fontWeight: 700, fontSize: '0.9rem' }}>
                    Xem lại văn bản đọc ({group.title})
                  </summary>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBlockStart: '0.75rem' }}>
                    {group.documents.map((doc) => (
                      <ReadingDocumentCard key={doc.id} doc={doc} />
                    ))}
                  </div>
                </details>
              )}

              <p className="question-stem" style={{ fontSize: '0.98rem' }}>
                {q.prompt}
              </p>

              <div className="options-stack">
                {q.options.map((opt, idx) => {
                  const chosen = userChoice === idx;
                  const right = q.correctIndex === idx;
                  const cls = right ? 'correct' : chosen ? 'wrong' : '';
                  return (
                    <div key={idx} className={`option-btn ${cls}`} style={{ cursor: 'default' }}>
                      <span className="option-letter">{LETTERS[idx]}</span>
                      <span style={{ flex: 1 }}>{opt}</span>
                      {right && <strong style={{ color: 'var(--success)', fontSize: '0.8rem' }}>Đáp án đúng</strong>}
                      {chosen && !right && <strong style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>Bạn chọn</strong>}
                    </div>
                  );
                })}
              </div>

              <div className="explanation-box">
                <p>
                  <strong>Giải thích chi tiết:</strong> {q.explanationVi}
                </p>
                <p style={{ color: 'var(--amber)', fontSize: '0.88rem' }}>
                  <strong>Phân tích bẫy ({q.trapType}):</strong> {q.trapNoteVi}
                </p>
              </div>

              {!isCorrect && (
                <AiMistakeExplainer question={q} group={group} chosenIndex={userChoice} ai={aiConfig} />
              )}
            </article>
          );
        })}
      </section>
    </div>
  );
};
