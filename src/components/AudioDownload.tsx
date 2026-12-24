import React, { useEffect, useRef, useState } from 'react';
import { CircleCheck, Download, Trash2, X } from 'lucide-react';
import {
  CLIP_TOTAL,
  CLIP_TOTAL_MB,
  countSavedClips,
  downloadAllClips,
  removeSavedClips,
} from '../utils/recordedAudio';

/** Tải trọn bộ giọng đọc phần Nghe về máy để học khi mất mạng. */
export const AudioDownload: React.FC<{ open: boolean }> = ({ open }) => {
  const [saved, setSaved] = useState<number | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (open && !abortRef.current) void countSavedClips().then(setSaved);
  }, [open]);

  const handleDownload = async () => {
    const controller = new AbortController();
    abortRef.current = controller;
    setMessage(null);
    setDownloading(true);
    try {
      await downloadAllClips(setSaved, controller.signal);
      setMessage('Đã tải đủ, giờ mất mạng vẫn nghe được giọng tự nhiên.');
    } catch {
      const stopped = controller.signal.aborted;
      controller.abort();
      setMessage(
        stopped
          ? 'Đã dừng. Lần sau app tải tiếp phần còn thiếu.'
          : 'Chưa tải xong, có thể do mất mạng hoặc máy hết chỗ. Bấm tải lại để tải tiếp phần còn thiếu.'
      );
      setSaved(await countSavedClips());
    } finally {
      abortRef.current = null;
      setDownloading(false);
    }
  };

  const handleRemove = async () => {
    await removeSavedClips();
    setSaved(0);
    setMessage('Đã xóa giọng đọc khỏi máy này. Khi có mạng, app vẫn phát bình thường.');
  };

  const complete = saved !== null && saved >= CLIP_TOTAL;

  return (
    <div className="field-group">
      <span className="field-label" id="audio-download-label">
        Giọng đọc phần Nghe khi mất mạng
      </span>
      <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
        Bài nào đã nghe thì tự lưu trên máy.{' '}
        {saved !== null && (
          <>
            Đang có <strong className="mono-num">{saved}/{CLIP_TOTAL}</strong> bài.
          </>
        )}
      </p>
      {downloading && (
        <progress aria-labelledby="audio-download-label" max={CLIP_TOTAL} value={saved ?? 0} style={{ inlineSize: '100%' }} />
      )}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.6rem' }}>
        {downloading ? (
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => abortRef.current?.abort()}>
            <X size={15} />
            Dừng tải
          </button>
        ) : complete ? (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.86rem', color: 'var(--success)', fontWeight: 600 }}>
            <CircleCheck size={16} />
            Đã lưu đủ
          </span>
        ) : (
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleDownload} disabled={saved === null}>
            <Download size={15} />
            Tải trọn bộ (khoảng {CLIP_TOTAL_MB} MB)
          </button>
        )}
        {!downloading && saved !== null && saved > 0 && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={handleRemove}>
            <Trash2 size={15} />
            Xóa khỏi máy
          </button>
        )}
      </div>
      {message && (
        <p role="status" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
          {message}
        </p>
      )}
    </div>
  );
};
