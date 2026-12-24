import React, { useEffect, useRef, useState } from 'react';
import { Bot, Cloud, Download, Eye, EyeOff, LogOut, Monitor, Moon, RefreshCw, RotateCcw, Sparkles, Sun, Upload, X } from 'lucide-react';
import { EXAM } from '../data/aptis/exam';
import { dateBefore } from '../utils/aptis';
import type { AiConfig, AiProviderMode, AppState, ThemePreference, UserSettings } from '../types/toeic';
import { testAiConnection } from '../utils/aiClient';
import type { CloudSyncStatus, CloudUserInfo } from '../utils/cloudSync';
import { exportProgressJson, parseImportedProgress } from '../utils/storage';
import { AudioDownload } from './AudioDownload';

interface SettingsDialogProps {
  open: boolean;
  onClose: () => void;
  appState: AppState;
  onUpdateSettings: (next: Partial<UserSettings>) => void;
  onImportState: (nextState: AppState) => void;
  onResetAll: () => void;
  cloudUser: CloudUserInfo | null;
  cloudSyncStatus: CloudSyncStatus;
  cloudError: string | null;
  lastSyncedAt: string | null;
  onSignInGoogle: () => void;
  onSignOutCloud: () => void;
  onManualSync: () => void;
}

export const SettingsDialog: React.FC<SettingsDialogProps> = ({
  open,
  onClose,
  appState,
  onUpdateSettings,
  onImportState,
  onResetAll,
  cloudUser,
  cloudSyncStatus,
  cloudError,
  lastSyncedAt,
  onSignInGoogle,
  onSignOutCloud,
  onManualSync,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [showKey, setShowKey] = useState(false);
  const [aiTestResult, setAiTestResult] = useState<{ ok: boolean; message: string } | null>(null);
  const [aiTesting, setAiTesting] = useState(false);
  const { settings } = appState;

  const updateAi = (patch: Partial<AiConfig>) => {
    setAiTestResult(null);
    onUpdateSettings({
      ai: {
        ...settings.ai,
        ...patch,
      },
    });
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      setConfirmReset(false);
      setStatusMessage(null);
      setAiTestResult(null);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Modern Web Guidance fallback for light-dismiss (`closedby="any"`) where unsupported
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) {
        dialog.close();
      }
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog) dialog.returnValue = '';
    onClose();
  };

  const handleExport = () => {
    const json = exportProgressJson(appState);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `toeic-sprint-14-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setStatusMessage('Đã xuất tệp sao lưu tiến độ thành công.');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const parsed = parseImportedProgress(text);
    if (!parsed) {
      setStatusMessage('Tệp JSON không hợp lệ hoặc không phải bản sao lưu của app này.');
    } else {
      onImportState(parsed);
      setStatusMessage('Đã khôi phục toàn bộ tiến độ học tập!');
    }
    e.target.value = '';
  };

  const themeOptions: { value: ThemePreference; label: string; icon: React.ReactNode }[] = [
    { value: 'system', label: 'Hệ thống', icon: <Monitor size={15} /> },
    { value: 'light', label: 'Sáng', icon: <Sun size={15} /> },
    { value: 'dark', label: 'Tối', icon: <Moon size={15} /> },
  ];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="settings-dialog-title"
      closedby="any"
      onClose={handleClose}
    >
      <div className="dialog-header">
        <h2 id="settings-dialog-title" style={{ fontSize: '1.15rem', fontWeight: 800 }}>
          Cài đặt học tập & Giao diện
        </h2>
        <button type="button" className="btn btn-ghost btn-sm" onClick={handleClose} aria-label="Đóng cài đặt">
          <X size={18} />
        </button>
      </div>

      <div className="dialog-body">
        <div className="field-group">
          <span className="field-label">Đang học theo</span>
          <div className="segmented-group" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
            {([
              { value: 'aptis', label: `${EXAM.name} ${EXAM.goal}` },
              { value: 'toeic', label: 'TOEIC Nghe và Đọc' },
            ] as const).map((opt) => (
              <label key={opt.value} className="radio-tile">
                <input
                  type="radio"
                  name="study-track"
                  checked={settings.track === opt.value}
                  onChange={() => onUpdateSettings({ track: opt.value })}
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="field-group">
          <label htmlFor="setting-exam-date" className="field-label">
            {settings.track === 'aptis' ? `Ngày thi ${EXAM.name}` : 'Ngày dự thi TOEIC mục tiêu'}
          </label>
          <input
            id="setting-exam-date"
            type="date"
            className="text-input"
            value={settings.track === 'aptis' ? settings.aptisExamDate : settings.examDate}
            onChange={(e) => {
              // Xóa trắng ô ngày thì giữ ngày cũ, để đếm ngược và lịch học không bị hỏng.
              if (settings.track === 'aptis') {
                if (e.target.value) onUpdateSettings({ aptisExamDate: e.target.value });
              } else onUpdateSettings({ examDate: e.target.value });
            }}
            autoFocus
          />
          {settings.track === 'aptis' && (
            <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
              Hạn đăng ký cho ngày này là {dateBefore(settings.aptisExamDate, EXAM.registrationLeadDays)}. Lộ trình tự xếp lại theo ngày
              thi.
            </span>
          )}
        </div>

        {settings.track === 'toeic' && (<>
        <div className="field-group">
          <label htmlFor="setting-target-score" className="field-label">
            Mục tiêu điểm số: <strong className="mono-num" style={{ color: 'var(--brand)' }}>{settings.targetScore} / 990</strong>
          </label>
          <input
            id="setting-target-score"
            type="range"
            min={600}
            max={990}
            step={5}
            value={settings.targetScore}
            onChange={(e) => onUpdateSettings({ targetScore: Number(e.target.value) })}
          />
        </div>

        <div className="field-group">
          <span className="field-label">Tốc độ Audio mặc định (Parts 1–4)</span>
          <div className="segmented-group">
            {([0.85, 1, 1.15] as const).map((rate) => (
              <label key={rate} className="radio-tile">
                <input
                  type="radio"
                  name="default-speed"
                  checked={settings.defaultSpeed === rate}
                  onChange={() => onUpdateSettings({ defaultSpeed: rate })}
                />
                <span>{rate}x {rate === 1 ? '(Chuẩn)' : rate === 1.15 ? '(Nhanh)' : '(Chậm)'}</span>
              </label>
            ))}
          </div>
        </div>

        <AudioDownload open={open} />

        <div className="field-group">
          <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={settings.strictAudioInExam}
              onChange={(e) => onUpdateSettings({ strictAudioInExam: e.target.checked })}
              style={{ marginBlockStart: '0.25rem' }}
            />
            <span style={{ fontSize: '0.88rem' }}>
              <strong>Khóa Transcript & ẩn chữ Part 1–2 trong Chế độ Thi thật</strong>
              <br />
              <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                Mô phỏng 100% phòng thi thật (chỉ xem lại lời thoại sau khi nộp bài).
              </span>
            </span>
          </label>
        </div>
        </>)}

        <div className="field-group">
          <span className="field-label">Chế độ màu sắc (Color Scheme)</span>
          <div className="segmented-group">
            {themeOptions.map((opt) => (
              <label key={opt.value} className="radio-tile">
                <input
                  type="radio"
                  name="color-scheme"
                  checked={settings.theme === opt.value}
                  onChange={() => onUpdateSettings({ theme: opt.value })}
                />
                {opt.icon}
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="field-group" style={{ paddingBlockStart: '0.5rem', borderBlockStart: '1px solid var(--border)' }}>
          <span className="field-label" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <Bot size={15} />
            Cấu hình Trí tuệ nhân tạo (AI — Tùy chọn BYOK)
          </span>
          <div className="segmented-group">
            {(
              [
                { value: 'local', label: 'AI Cục Bộ' },
                { value: 'gemini', label: 'Gemini API' },
                { value: 'openai-compatible', label: 'OpenAI' },
              ] as { value: AiProviderMode; label: string }[]
            ).map((opt) => (
              <label key={opt.value} className="radio-tile">
                <input
                  type="radio"
                  name="ai-provider"
                  checked={settings.ai.provider === opt.value}
                  onChange={() => updateAi({ provider: opt.value })}
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>

          {settings.ai.provider === 'local' && (
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              Đang bật chế độ 0-API-key: tự động phân tích bẫy, sinh bài luyện thích ứng, ôn từ vựng SM-2 và chấm Shadowing hoàn toàn trên trình duyệt.
            </p>
          )}

          {settings.ai.provider === 'gemini' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', padding: '0.75rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
              <div className="field-group">
                <label htmlFor="ai-gemini-key" className="field-label">
                  Gemini API Key (Lưu riêng trên máy bạn)
                </label>
                <div style={{ display: 'flex', gap: '0.45rem' }}>
                  <input
                    id="ai-gemini-key"
                    type={showKey ? 'text' : 'password'}
                    className="text-input"
                    style={{ flex: 1 }}
                    placeholder="Nhập khóa API Gemini..."
                    value={settings.ai.geminiApiKey}
                    onChange={(e) => updateAi({ geminiApiKey: e.target.value })}
                  />
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setShowKey((v) => !v)}
                    aria-label={showKey ? 'Ẩn API key' : 'Hiện API key'}
                  >
                    {showKey ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="ai-gemini-model" className="field-label">
                  Mô hình Gemini (Interactions SDK)
                </label>
                <select
                  id="ai-gemini-model"
                  className="text-input"
                  value={settings.ai.geminiModel}
                  onChange={(e) =>
                    updateAi({
                      geminiModel: e.target.value as AiConfig['geminiModel'],
                    })
                  }
                >
                  <option value="gemini-helium">gemini-helium (Nên dùng: nhanh, có gói miễn phí)</option>
                  <option value="gemini-4-neon">gemini-4-neon (Mạnh hơn, chỉ chạy với khóa trả phí)</option>
                  <option value="gemini-4-hydrogen">gemini-4-hydrogen (Bản trước của helium)</option>
                  <option value="gemini-3.5-flash-lite">gemini-3.5-flash-lite (Nhanh nhất, đơn giản hơn)</option>
                </select>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Lấy khóa miễn phí tại{' '}
                  <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer" style={{ color: 'var(--brand)' }}>
                    aistudio.google.com/apikey
                  </a>
                  . Nếu khóa không dùng được mô hình đã chọn, app tự chuyển sang gemini-helium.
                </p>
              </div>
            </div>
          )}

          {settings.ai.provider === 'openai-compatible' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', padding: '0.75rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
              <div className="field-group">
                <label htmlFor="ai-custom-url" className="field-label">
                  Base URL (OpenAI / OpenRouter / Ollama)
                </label>
                <input
                  id="ai-custom-url"
                  type="url"
                  className="text-input"
                  value={settings.ai.customBaseUrl}
                  onChange={(e) => updateAi({ customBaseUrl: e.target.value })}
                  placeholder="https://api.openai.com/v1"
                />
              </div>
              <div className="field-group">
                <label htmlFor="ai-custom-model" className="field-label">
                  Tên Model
                </label>
                <input
                  id="ai-custom-model"
                  type="text"
                  className="text-input"
                  value={settings.ai.customModel}
                  onChange={(e) => updateAi({ customModel: e.target.value })}
                  placeholder="gpt-4o-mini"
                />
              </div>
              <div className="field-group">
                <label htmlFor="ai-custom-key" className="field-label">
                  API Key (để trống nếu dùng Ollama cục bộ)
                </label>
                <input
                  id="ai-custom-key"
                  type={showKey ? 'text' : 'password'}
                  className="text-input"
                  value={settings.ai.customApiKey}
                  onChange={(e) => updateAi({ customApiKey: e.target.value })}
                  placeholder="sk-..."
                />
              </div>
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={aiTesting}
              onClick={async () => {
                setAiTesting(true);
                try {
                  const res = await testAiConnection(settings.ai);
                  setAiTestResult(res);
                } finally {
                  setAiTesting(false);
                }
              }}
            >
              <Sparkles size={14} />
              {aiTesting ? 'Đang kiểm tra...' : 'Kiểm tra kết nối AI'}
            </button>
            <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
              API key chỉ lưu trong trình duyệt, không nằm trong file sao lưu JSON.
            </span>
          </div>

          {aiTestResult && (
            <p
              role="status"
              style={{
                fontSize: '0.82rem',
                fontWeight: 600,
                color: aiTestResult.ok ? 'var(--success)' : 'var(--danger)',
              }}
            >
              {aiTestResult.message}
            </p>
          )}
        </div>

        <div className="field-group" style={{ paddingBlockStart: '0.5rem', borderBlockStart: '1px solid var(--border)' }}>
          <span className="field-label" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <Cloud size={15} />
            Đồng bộ dữ liệu đám mây (Firebase Cloud Sync)
          </span>
          {cloudUser ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', padding: '0.75rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '0.86rem' }}>
                Đang đăng nhập: <strong>{cloudUser.displayName || cloudUser.email}</strong>
                {cloudUser.displayName && cloudUser.email ? ` (${cloudUser.email})` : ''}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Trạng thái:{' '}
                <strong style={{ color: cloudSyncStatus === 'error' ? 'var(--danger)' : 'var(--success)' }}>
                  {cloudSyncStatus === 'syncing'
                    ? 'Đang đồng bộ...'
                    : cloudSyncStatus === 'error'
                      ? 'Lỗi đồng bộ'
                      : 'Tự động đồng bộ real-time'}
                </strong>
                {lastSyncedAt && ` • Lần cuối: ${new Date(lastSyncedAt).toLocaleTimeString('vi-VN')}`}
              </div>
              {cloudError && (
                <p role="alert" style={{ fontSize: '0.8rem', color: 'var(--danger)' }}>
                  {cloudError}
                </p>
              )}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={onManualSync}
                  disabled={cloudSyncStatus === 'syncing'}
                >
                  <RefreshCw size={14} />
                  Đồng bộ ngay
                </button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={onSignOutCloud}>
                  <LogOut size={14} />
                  Đăng xuất
                </button>
              </div>
              <p style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                Điểm thi, lộ trình 28 ngày, sổ lỗi sai, từ vựng SRS và bài làm dở tự động đồng bộ giữa mọi thiết bị. API key AI và file MP3/PDF vẫn giữ cục bộ trên từng máy.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                Đăng nhập Google để tự động lưu và đồng bộ tiến độ học giữa máy tính và điện thoại.
              </p>
              <div>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={onSignInGoogle}
                  disabled={cloudSyncStatus === 'syncing'}
                >
                  <Cloud size={15} />
                  {cloudSyncStatus === 'syncing' ? 'Đang kết nối...' : 'Đăng nhập bằng Google'}
                </button>
              </div>
              {cloudError && (
                <p role="alert" style={{ fontSize: '0.8rem', color: 'var(--danger)' }}>
                  {cloudError}
                </p>
              )}
            </div>
          )}
        </div>

        <div className="field-group" style={{ paddingBlockStart: '0.5rem', borderBlockStart: '1px solid var(--border)' }}>
          <span className="field-label">Sao lưu & Khôi phục dữ liệu cục bộ</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleExport}>
              <Download size={15} />
              Xuất file JSON
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={15} />
              Nhập file JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              className="visually-hidden"
              onChange={handleImportFile}
            />
          </div>
          {statusMessage && (
            <p role="status" style={{ fontSize: '0.82rem', color: 'var(--brand)', fontWeight: 600 }}>
              {statusMessage}
            </p>
          )}
        </div>

        <div className="field-group" style={{ paddingBlockStart: '0.5rem', borderBlockStart: '1px solid var(--border)' }}>
          {!confirmReset ? (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ color: 'var(--danger)', alignSelf: 'flex-start' }}
              onClick={() => setConfirmReset(true)}
            >
              <RotateCcw size={15} />
              Đặt lại toàn bộ tiến độ
            </button>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.6rem' }}>
              <span style={{ fontSize: '0.84rem', color: 'var(--danger)', fontWeight: 600 }}>
                Xác nhận xóa lịch sử thi & lỗi sai?
              </span>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                  setStatusMessage('Đã đặt lại toàn bộ dữ liệu học tập.');
                }}
              >
                Xóa ngay
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setConfirmReset(false)}>
                Hủy
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="dialog-footer">
        <button type="button" className="btn btn-primary" onClick={handleClose}>
          Hoàn tất
        </button>
      </div>
    </dialog>
  );
};
