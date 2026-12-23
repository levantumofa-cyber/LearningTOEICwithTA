import React, { useState } from 'react';
import { CheckCircle2, PlayCircle, RotateCcw, Sparkles } from 'lucide-react';
import { Part1SceneSvg } from '../data/part1Scenes';
import type { AiConfig, MistakeRecord, Question, QuestionGroup, ToeicPart } from '../types/toeic';
import { AiMistakeExplainer } from './AiMistakeExplainer';
import { AudioPlayer } from './AudioPlayer';
import { GraphicCard, ReadingDocumentCard } from './GraphicCard';

interface MistakeNotebookViewProps {
  mistakes: Record<string, MistakeRecord>;
  questionMap: Map<string, Question>;
  groupMap: Map<string, QuestionGroup>;
  defaultSpeed: 0.85 | 1 | 1.15;
  onToggleMastered: (questionId: string) => void;
  onStartMistakeDrill: (questionIds: string[]) => void;
  onAskAi: (questionId: string) => void;
  aiConfig: AiConfig;
}

const LETTERS = ['A', 'B', 'C', 'D'];

export const MistakeNotebookView: React.FC<MistakeNotebookViewProps> = ({
  mistakes,
  questionMap,
  groupMap,
  defaultSpeed,
  onToggleMastered,
  onStartMistakeDrill,
  onAskAi,
  aiConfig,
}) => {
  const [statusFilter, setStatusFilter] = useState<'pending' | 'mastered' | 'all'>('pending');
  const [partFilter, setPartFilter] = useState<'all' | ToeicPart>('all');

  const records = Object.values(mistakes)
    .map((rec) => ({ rec, question: questionMap.get(rec.questionId) }))
    .filter((item): item is { rec: MistakeRecord; question: NonNullable<typeof item.question> } => Boolean(item.question))
    .sort((a, b) => b.rec.lastWrongAt.localeCompare(a.rec.lastWrongAt));

  const pendingIds = records.filter((r) => !r.rec.mastered).map((r) => r.rec.questionId);

  const visible = records.filter(({ rec, question }) => {
    if (statusFilter === 'pending' && rec.mastered) return false;
    if (statusFilter === 'mastered' && !rec.mastered) return false;
    if (partFilter !== 'all' && question.part !== partFilter) return false;
    return true;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Sổ Tay Lỗi Sai & Bẫy Điểm Cao</h1>
          <p className="page-subtitle">
            Mọi câu làm sai hoặc gắn cờ sẽ tự động lưu tại đây để bạn cày lại cho đến khi làm chủ hoàn toàn.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          disabled={pendingIds.length === 0}
          onClick={() => onStartMistakeDrill(pendingIds)}
        >
          <PlayCircle size={17} />
          Làm bài ôn tập ({pendingIds.length} câu chưa vững)
        </button>
      </div>

      <div className="tablist" role="tablist" aria-label="Lọc trạng thái lỗi sai">
        <button
          type="button"
          role="tab"
          className="tab-btn"
          aria-selected={statusFilter === 'pending'}
          onClick={() => setStatusFilter('pending')}
        >
          Chưa nắm vững ({pendingIds.length})
        </button>
        <button
          type="button"
          role="tab"
          className="tab-btn"
          aria-selected={statusFilter === 'mastered'}
          onClick={() => setStatusFilter('mastered')}
        >
          Đã nắm vững ({records.length - pendingIds.length})
        </button>
        <button
          type="button"
          role="tab"
          className="tab-btn"
          aria-selected={statusFilter === 'all'}
          onClick={() => setStatusFilter('all')}
        >
          Tất cả ({records.length})
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Lọc theo Part:</span>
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

      {visible.length === 0 ? (
        <div className="surface-card section-card" style={{ textAlign: 'center', padding: '2.25rem 1.25rem' }}>
          <p style={{ fontSize: '0.96rem', color: 'var(--text-secondary)' }}>
            {records.length === 0
              ? 'Chưa có lỗi sai nào được ghi nhận. Khi làm đề thi thử hoặc luyện tập, các câu sai/gắn cờ sẽ tự động hiện tại đây.'
              : 'Không có câu nào khớp bộ lọc hiện tại.'}
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {visible.map(({ rec, question }) => {
            const group = question.groupId ? groupMap.get(question.groupId) : undefined;
            const audioLines = question.audioLines ?? group?.audioLines;

            return (
              <article key={question.id} className="surface-card section-card">
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    <span className="badge badge-brand">Part {question.part} • Câu {question.number}</span>
                    <span className="badge badge-amber">Bẫy: {question.trapType}</span>
                    {rec.wrongCount > 0 && (
                      <span className="badge badge-danger">Sai {rec.wrongCount} lần</span>
                    )}
                    {rec.flagged && <span className="badge badge-neutral">Đã gắn cờ</span>}
                  </div>

                  <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onAskAi(question.id)}
                    >
                      <Sparkles size={14} />
                      Hỏi AI
                    </button>
                    <button
                      type="button"
                      className={`btn btn-sm ${rec.mastered ? 'btn-secondary' : 'btn-primary'}`}
                      onClick={() => onToggleMastered(question.id)}
                    >
                      {rec.mastered ? <RotateCcw size={14} /> : <CheckCircle2 size={14} />}
                      {rec.mastered ? 'Đưa lại vào danh sách ôn' : 'Đánh dấu đã nắm vững'}
                    </button>
                  </div>
                </div>

                {question.part === 1 && question.sceneId && (
                  <div className="scene-frame" style={{ maxInlineSize: '24rem' }}>
                    <Part1SceneSvg sceneId={question.sceneId} />
                  </div>
                )}

                {audioLines && <AudioPlayer lines={audioLines} defaultSpeed={defaultSpeed} title="Nghe lại audio câu này" />}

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

                <p style={{ fontWeight: 600, fontSize: '0.98rem' }}>{question.prompt}</p>

                {rec.lastChoice !== undefined && rec.lastChoice !== question.correctIndex && question.options[rec.lastChoice] && (
                  <div style={{ padding: '0.75rem 0.9rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--danger-soft)' }}>
                    <strong style={{ color: 'var(--danger)' }}>Lần gần nhất bạn chọn ({LETTERS[rec.lastChoice]}): </strong>
                    <span>{question.options[rec.lastChoice]}</span>
                  </div>
                )}

                <div style={{ padding: '0.75rem 0.9rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--success-soft)' }}>
                  <strong style={{ color: 'var(--success)' }}>
                    Đáp án đúng ({LETTERS[question.correctIndex]}):{' '}
                  </strong>
                  <span>{question.options[question.correctIndex]}</span>
                </div>

                <div className="explanation-box">
                  <p>
                    <strong>Giải thích:</strong> {question.explanationVi}
                  </p>
                  <p style={{ color: 'var(--amber)' }}>
                    <strong>Lưu ý tránh bẫy ({question.trapType}):</strong> {question.trapNoteVi}
                  </p>
                </div>

                <AiMistakeExplainer
                  question={question}
                  group={group}
                  chosenIndex={rec.lastChoice}
                  ai={aiConfig}
                />
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
