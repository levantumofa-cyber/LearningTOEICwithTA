import React, { useState } from 'react';
import { BookOpen, Clock, ExternalLink, Eye, FileAudio, FileText, Headphones, Play, Sparkles, Timer, Trash2, TrendingUp, Upload } from 'lucide-react';
import { ALL_QUESTIONS, MOCK_TESTS, getQuestionsByPart } from '../data/mockTests';
import { OFFICIAL_SOURCES, TREND_2026_POINTS } from '../data/officialSources';
import type { ImportedExam, MockTestId, Question, QuestionGroup, RunnerMode, SessionDraft, TestAttempt, ToeicPart } from '../types/toeic';
import { PART_METADATA, computePartStats, formatDuration } from '../utils/scoring';
import { getPartProgress } from '../utils/partBatch';
import { EtsImportDialog } from './EtsImportDialog';

interface ExamLobbyViewProps {
  attempts: TestAttempt[];
  questionMap: Map<string, Question>;
  importedExams: ImportedExam[];
  savedDraft?: SessionDraft | null;
  onResumeDraft?: () => void;
  onDiscardDraft?: () => void;
  onStartMock: (testId: MockTestId, mode: RunnerMode) => void;
  onStartImportedExam: (exam: ImportedExam, mode: RunnerMode) => void;
  onSaveImportedExam: (payload: {
    exam: ImportedExam;
    questions: Question[];
    groups: QuestionGroup[];
  }) => void;
  onDeleteImportedExam: (examId: string) => void;
  onStartPart: (part: ToeicPart) => void;
  onViewAttempt: (attempt: TestAttempt) => void;
}

export const ExamLobbyView: React.FC<ExamLobbyViewProps> = ({
  attempts,
  questionMap,
  importedExams,
  savedDraft,
  onResumeDraft,
  onDiscardDraft,
  onStartMock,
  onStartImportedExam,
  onSaveImportedExam,
  onDeleteImportedExam,
  onStartPart,
  onViewAttempt,
}) => {
  const [tab, setTab] = useState<'mocks' | 'parts' | 'imported' | 'sources'>('mocks');
  const [importOpen, setImportOpen] = useState(false);
  const partStats = computePartStats(attempts, questionMap);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.3rem' }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Phòng Thi Thử & Luyện Từng Part</h1>
          <p className="page-subtitle">
            {ALL_QUESTIONS.length} câu hỏi chuẩn TOEIC L&amp;R chạy 100% cục bộ — kèm 6 đề Full 200 câu (có 4 Đề Xu Hướng 2026 đúng cấu trúc đề thật) và tính năng nạp Audio MP3 + Đề ETS gốc.
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setImportOpen(true)}>
          <Upload size={16} />
          Nạp Audio MP3 + Đề ETS
        </button>
      </div>

      {savedDraft && onResumeDraft && (
        <section className="resume-banner" aria-label="Tiếp tục bài làm dở">
          <div>
            <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--brand)' }}>
              Tiếp tục bài làm đang lưu nháp
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBlockStart: '0.2rem' }}>
              <strong>{savedDraft.session.label}</strong> • Đã làm{' '}
              <span className="mono-num">
                {Object.keys(savedDraft.answers).length}/{savedDraft.session.questionIds.length}
              </span>{' '}
              câu • Câu hiện tại: <span className="mono-num">#{savedDraft.currentIndex + 1}</span>
              {savedDraft.session.mode === 'exam'
                ? ` • Còn ${formatDuration(savedDraft.remainingSeconds)}`
                : ''}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={onResumeDraft}>
              <Play size={15} />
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

      <div className="tablist" role="tablist" aria-label="Chọn hình thức kiểm tra">
        <button
          type="button"
          role="tab"
          className="tab-btn"
          aria-selected={tab === 'mocks'}
          onClick={() => setTab('mocks')}
        >
          Đề thi thử có sẵn ({MOCK_TESTS.length} bộ)
        </button>
        <button
          type="button"
          role="tab"
          className="tab-btn"
          aria-selected={tab === 'imported'}
          onClick={() => setTab('imported')}
        >
          Đề ETS &amp; MP3 của tôi ({importedExams.length})
        </button>
        <button
          type="button"
          role="tab"
          className="tab-btn"
          aria-selected={tab === 'parts'}
          onClick={() => setTab('parts')}
        >
          Luyện sâu từng Part 1–7
        </button>
        <button
          type="button"
          role="tab"
          className="tab-btn"
          aria-selected={tab === 'sources'}
          onClick={() => setTab('sources')}
        >
          Nguồn đề chính thức
        </button>
      </div>

      {tab === 'mocks' ? (
        <div className="card-grid">
          {MOCK_TESTS.map((test) => {
            const past = attempts.filter((a) => a.sourceId === test.id);
            const best = past.reduce((m, a) => Math.max(m, a.totalScore), 0);

            return (
              <article key={test.id} className="surface-card section-card">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span className="badge badge-brand" style={{ whiteSpace: 'nowrap' }}>{test.difficultyLabel}</span>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem', whiteSpace: 'nowrap' }}>
                    <Timer size={14} />
                    {test.durationMinutes} phút • {test.questionIds.length} câu
                  </span>
                </div>

                <div>
                  <h2 style={{ fontSize: '1.08rem', fontWeight: 800 }}>{test.title}</h2>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBlockStart: '0.3rem' }}>
                    {test.subtitle}
                  </p>
                </div>

                {past.length > 0 && (
                  <div style={{ fontSize: '0.83rem', color: 'var(--success)', fontWeight: 600 }}>
                    Đã làm {past.length} lần • Điểm cao nhất: <span className="mono-num">{best}/990</span>
                  </div>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem', marginBlockStart: 'auto' }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onStartMock(test.id, 'exam')}
                  >
                    <Clock size={15} />
                    Thi thật
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onStartMock(test.id, 'practice')}
                  >
                    <Sparkles size={15} />
                    Luyện tập
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : tab === 'sources' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <section className="surface-card section-card" style={{ alignItems: 'flex-start' }}>
            <h2 className="section-title">Làm đề chính thức ở đâu?</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Đề ETS và đề của các trang luyện thi có bản quyền, nên app không chép lại vào ngân hàng câu hỏi. Anh làm
              trên trang gốc qua các liên kết dưới đây. Sách ETS anh đã mua thì nạp MP3 + PDF + đáp án vào app để làm
              trên giao diện thi thật (file chỉ lưu trên máy anh).
            </p>
          </section>

          <div className="card-grid">
            <article className="surface-card section-card">
              <div>
                <span className="badge badge-amber">
                  <BookOpen size={12} />
                  Sách ETS bản quyền của anh
                </span>
              </div>
              <div>
                <h2 style={{ fontSize: '1.04rem', fontWeight: 800 }}>Sách ETS 2026 (10 đề) và các cuốn ETS khác</h2>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBlockStart: '0.3rem' }}>
                  Nạp file MP3 gốc, PDF đề và phiếu đáp án (dán chuỗi "1A 2B…") cho từng đề. App tự chia Part 1–7, bấm giờ
                  120 phút, khóa tua như phòng thi và quy đổi điểm 990.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ marginBlockStart: 'auto', alignSelf: 'flex-start' }}
                onClick={() => setImportOpen(true)}
              >
                <Upload size={15} />
                Nạp đề ETS của tôi
              </button>
            </article>

            {OFFICIAL_SOURCES.map((src) => (
              <article key={src.id} className="surface-card section-card">
                <div>
                  <span className={`badge badge-${src.badgeTone}`}>{src.badge}</span>
                </div>
                <div>
                  <h2 style={{ fontSize: '1.04rem', fontWeight: 800 }}>{src.name}</h2>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBlockStart: '0.3rem' }}>
                    {src.descriptionVi}
                  </p>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBlockStart: '0.35rem' }}>
                    Cách dùng: {src.howToVi}
                  </p>
                </div>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                  style={{ marginBlockStart: 'auto', alignSelf: 'flex-start' }}
                >
                  <ExternalLink size={15} />
                  Mở trang gốc
                </a>
              </article>
            ))}
          </div>

          <section className="surface-card section-card" style={{ alignItems: 'flex-start' }}>
            <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <TrendingUp size={18} />
              Xu hướng đề gần đây đã đưa vào Đề Xu Hướng 2026 #1 đến #4
            </h2>
            <ul style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', paddingInlineStart: '1.1rem', display: 'grid', gap: '0.3rem' }}>
              {TREND_2026_POINTS.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Tổng hợp từ các bài review đề thi công khai (không phải thông tin chính thức của ETS). Nội dung đề trong app
              là đề mới, tự soạn.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {(['trend-1-full', 'trend-2-full', 'trend-3-full', 'trend-4-full'] as const).map((id, i) => (
                <button key={id} type="button" className="btn btn-primary btn-sm" onClick={() => onStartMock(id, 'exam')}>
                  <Clock size={15} />
                  Thi thật Đề Xu Hướng 2026 #{i + 1} (200 câu)
                </button>
              ))}
            </div>
          </section>
        </div>
      ) : tab === 'imported' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {importedExams.length === 0 ? (
            <section className="surface-card section-card" style={{ alignItems: 'flex-start' }}>
              <h2 className="section-title">Chưa có bộ đề ETS &amp; Audio MP3 nào được nạp</h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Bạn có thể nạp trực tiếp file <strong>Audio MP3 gốc</strong> + <strong>file PDF đề thi ETS</strong> + <strong>bảng đáp án chuẩn</strong> (hoặc file JSON) để làm bài trên giao diện chia đôi màn hình, bấm giờ 120 phút, khóa tua như phòng thi thật và tự động quy đổi điểm TOEIC 990.
              </p>
              <button type="button" className="btn btn-primary" onClick={() => setImportOpen(true)}>
                <Upload size={16} />
                Nạp bộ đề ETS đầu tiên ngay
              </button>
            </section>
          ) : (
            <div className="card-grid">
              {importedExams.map((exam) => {
                const past = attempts.filter((a) => a.sourceId === exam.id);
                const best = past.reduce((m, a) => Math.max(m, a.totalScore), 0);

                return (
                  <article key={exam.id} className="surface-card section-card">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <span className="badge badge-amber">
                        {exam.kind === 'json-full' ? 'ETS JSON + MP3' : 'ETS Phiếu Đáp Án'}
                      </span>
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Timer size={14} />
                        {exam.durationMinutes} phút • {exam.questionIds.length} câu
                      </span>
                    </div>

                    <div>
                      <h2 style={{ fontSize: '1.08rem', fontWeight: 800 }}>{exam.title}</h2>
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBlockStart: '0.3rem' }}>
                        {exam.subtitle}
                      </p>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {exam.audioFileName && (
                        <span className="badge badge-brand">
                          <FileAudio size={12} />
                          {exam.audioFileName}
                        </span>
                      )}
                      {exam.pdfFileName && (
                        <span className="badge badge-neutral">
                          <FileText size={12} />
                          {exam.pdfFileName}
                        </span>
                      )}
                    </div>

                    {past.length > 0 && (
                      <div style={{ fontSize: '0.83rem', color: 'var(--success)', fontWeight: 600 }}>
                        Đã làm {past.length} lần • Điểm cao nhất: <span className="mono-num">{best}/990</span>
                      </div>
                    )}

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBlockStart: 'auto', alignItems: 'center' }}>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => onStartImportedExam(exam, 'exam')}
                      >
                        <Clock size={15} />
                        Thi thật
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => onStartImportedExam(exam, 'practice')}
                      >
                        <Sparkles size={15} />
                        Luyện tập
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ marginInlineStart: 'auto', color: 'var(--danger)' }}
                        aria-label={`Xóa bộ đề ${exam.title}`}
                        onClick={() => onDeleteImportedExam(exam.id)}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <>
          <p className="page-subtitle">
            Câu mới của Đề #1–#4 và bốn Đề Xu Hướng được để dành cho thi thử, nên lượt luyện lấy từ Đề #5–#8 và các câu bạn đã gặp.
          </p>
          <div className="card-grid">
            {PART_METADATA.map((meta) => {
              const pool = getQuestionsByPart(meta.part);
              const stat = partStats.find((s) => s.part === meta.part);
              const progress = getPartProgress(attempts, pool);

              return (
                <article key={meta.part} className="surface-card section-card">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <span className={`badge ${meta.section === 'Listening' ? 'badge-brand' : 'badge-amber'}`}>
                      {meta.section === 'Listening' ? <Headphones size={13} /> : null}
                      {meta.section}
                    </span>
                    <span className="mono-num" style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      Đã làm {progress.answered}/{pool.length} câu
                    </span>
                  </div>

                  <div>
                    <h2 style={{ fontSize: '1.04rem', fontWeight: 800 }}>{meta.title}</h2>
                    <p style={{ fontSize: '0.82rem', color: 'var(--brand)', fontWeight: 600, marginBlockStart: '0.18rem' }}>
                      Mục tiêu tốc độ: {meta.targetPaceLabel}
                    </p>
                    <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBlockStart: '0.35rem' }}>
                      {meta.strategyVi}
                    </p>
                  </div>

                  {stat && stat.accuracy !== null && (
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Tỷ lệ đúng hiện tại: <strong className="mono-num">{stat.accuracy}%</strong> ({stat.correct}/{stat.answered})
                    </div>
                  )}

                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    style={{ marginBlockStart: 'auto', alignSelf: 'flex-start' }}
                    onClick={() => onStartPart(meta.part)}
                  >
                    <Play size={15} />
                    Luyện {meta.title.split(':')[0]} (khoảng 20 câu)
                  </button>
                </article>
              );
            })}
          </div>
        </>
      )}

      {/* Attempt History */}
      <section className="surface-card section-card" aria-label="Lịch sử làm bài gần đây">
        <h2 className="section-title">Lịch sử bài thi & luyện tập</h2>
        {attempts.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Chưa có bài làm nào được lưu. Hãy chọn một đề thi thử ở trên để bắt đầu!
          </p>
        ) : (
          <div className="history-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Bài thi</th>
                  <th>Chế độ</th>
                  <th>Ngày làm</th>
                  <th>Số câu đúng</th>
                  <th>Điểm quy đổi</th>
                  <th>Thời gian</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {attempts.slice(0, 12).map((a) => {
                  const totalCorrect = a.listeningCorrect + a.readingCorrect;
                  const totalQ = a.questionIds.length;
                  return (
                    <tr key={a.id}>
                      <td style={{ fontWeight: 600 }}>{a.label}</td>
                      <td>
                        <span className={`badge ${a.mode === 'exam' ? 'badge-brand' : 'badge-neutral'}`}>
                          {a.mode === 'exam' ? 'Thi thật' : 'Luyện tập'}
                        </span>
                      </td>
                      <td>{new Date(a.completedAt).toLocaleDateString('vi-VN')}</td>
                      <td className="mono-num">
                        {totalCorrect}/{totalQ} ({Math.round((totalCorrect / Math.max(1, totalQ)) * 100)}%)
                      </td>
                      <td className="mono-num" style={{ fontWeight: 700, color: 'var(--brand)' }}>
                        {a.listeningTotal > 0 && a.readingTotal > 0 ? `${a.totalScore}/990` : 'Theo Part'}
                      </td>
                      <td className="mono-num">{formatDuration(a.durationSeconds)}</td>
                      <td>
                        <button type="button" className="btn btn-secondary btn-sm" onClick={() => onViewAttempt(a)}>
                          <Eye size={14} />
                          Chi tiết
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <EtsImportDialog
        open={importOpen}
        onClose={() => setImportOpen(false)}
        onSaveImportedExam={(payload) => {
          onSaveImportedExam(payload);
          setTab('imported');
        }}
      />
    </div>
  );
};
