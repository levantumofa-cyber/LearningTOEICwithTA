import React, { useEffect, useRef } from 'react';
import type { SessionDraft } from '../types/toeic';
import { formatDuration } from '../utils/scoring';

interface DraftConflictDialogProps {
  /** Bài đang làm dở; null = đóng hộp thoại. */
  draft: SessionDraft | null;
  nextLabel: string;
  onResume: () => void;
  onReplace: () => void;
  onCancel: () => void;
}

/** Hỏi trước khi một bài mới ghi đè bài đang làm dở (app chỉ lưu được một bài nháp). */
export const DraftConflictDialog: React.FC<DraftConflictDialogProps> = ({
  draft,
  nextLabel,
  onResume,
  onReplace,
  onCancel,
}) => {
  const ref = useRef<HTMLDialogElement>(null);
  const open = draft !== null;

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (open && !dlg.open) dlg.showModal();
    else if (!open && dlg.open) dlg.close();
  }, [open]);

  return (
    <dialog ref={ref} aria-labelledby="draft-conflict-title" onClose={onCancel}>
      <div className="dialog-header">
        <h2 id="draft-conflict-title" style={{ fontSize: '1.1rem', fontWeight: 800 }}>
          Bạn còn một bài đang làm dở
        </h2>
      </div>
      {draft && (
        <div className="dialog-body">
          <p>
            <strong>{draft.session.label}</strong>: đã làm{' '}
            <span className="mono-num">
              {Object.keys(draft.answers).length}/{draft.session.questionIds.length}
            </span>{' '}
            câu
            {draft.session.mode === 'exam' ? `, còn ${formatDuration(draft.remainingSeconds)}` : ''}.
          </p>
          <p style={{ color: 'var(--text-secondary)' }}>
            App chỉ lưu được một bài làm dở. Nếu bắt đầu <strong>{nextLabel}</strong>, bài cũ sẽ bị xóa.
          </p>
        </div>
      )}
      <div className="dialog-footer">
        <button type="button" className="btn btn-ghost" onClick={onCancel}>
          Để sau
        </button>
        <button type="button" className="btn btn-danger" onClick={onReplace}>
          Bỏ bài cũ, làm bài mới
        </button>
        <button type="button" className="btn btn-primary" autoFocus onClick={onResume}>
          Làm tiếp bài cũ
        </button>
      </div>
    </dialog>
  );
};
