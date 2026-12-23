import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Download, FileAudio, FileJson, FileText, Upload, X } from 'lucide-react';
import type { ImportedExam, Question, QuestionGroup } from '../types/toeic';
import {
  type AnswerSheetPreset,
  buildAnswerSheetExam,
  buildSampleEtsJsonTemplate,
  parseAnswerKeyText,
  parseFullJsonExam,
} from '../utils/etsImporter';
import { formatFileSize, saveMediaFile } from '../utils/mediaStore';

interface EtsImportDialogProps {
  open: boolean;
  onClose: () => void;
  onSaveImportedExam: (payload: {
    exam: ImportedExam;
    questions: Question[];
    groups: QuestionGroup[];
  }) => void;
}

const PRESET_DEFAULTS: Record<AnswerSheetPreset, { label: string; duration: number }> = {
  'ets-full-200': { label: 'Full ETS 200 câu (Part 1–7)', duration: 120 },
  'ets-listening-100': { label: 'ETS Listening 100 câu (Part 1–4)', duration: 45 },
  'ets-reading-100': { label: 'ETS Reading 100 câu (Part 5–7)', duration: 75 },
  'custom-auto': { label: 'Đề rút gọn / Mini Test tự động chia Part', duration: 35 },
};

export const EtsImportDialog: React.FC<EtsImportDialogProps> = ({
  open,
  onClose,
  onSaveImportedExam,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<'answer-sheet' | 'json-full'>('answer-sheet');
  const [title, setTitle] = useState('ETS 2024 — Test 1 (Audio MP3 gốc)');
  const [preset, setPreset] = useState<AnswerSheetPreset>('ets-full-200');
  const [durationMinutes, setDurationMinutes] = useState<number>(120);
  const [answerKeyText, setAnswerKeyText] = useState('');
  const [jsonText, setJsonText] = useState('');
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      setErrorMsg(null);
      dlg.showModal();
    } else if (!open && dlg.open) {
      dlg.close();
    }
  }, [open]);

  const firstQuestionNumber = preset === 'ets-reading-100' ? 101 : 1;

  const parsedKeyPreview = useMemo(() => {
    if (!answerKeyText.trim()) return null;
    return parseAnswerKeyText(answerKeyText, firstQuestionNumber);
  }, [answerKeyText, firstQuestionNumber]);

  const handleDownloadSampleJson = () => {
    const blob = new Blob([buildSampleEtsJsonTemplate()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ets-sample-template.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleJsonFilePick = async (file: File) => {
    try {
      const text = await file.text();
      setJsonText(text);
      setErrorMsg(null);
    } catch {
      setErrorMsg('Không thể đọc file JSON vừa chọn.');
    }
  };

  const handleSave = async () => {
    setErrorMsg(null);
    setSaving(true);
    try {
      let audioMediaId: string | undefined;
      let pdfMediaId: string | undefined;

      if (audioFile) {
        audioMediaId = `audio-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        await saveMediaFile(audioMediaId, audioFile);
      }
      if (pdfFile) {
        pdfMediaId = `pdf-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        await saveMediaFile(pdfMediaId, pdfFile);
      }

      if (mode === 'answer-sheet') {
        const parsed = parseAnswerKeyText(answerKeyText, firstQuestionNumber);
        if (parsed.answers.length === 0) {
          setErrorMsg(parsed.errors[0] || 'Vui lòng nhập chuỗi đáp án chuẩn (A/B/C/D).');
          setSaving(false);
          return;
        }
        const built = buildAnswerSheetExam({
          title,
          preset,
          durationMinutes,
          answers: parsed.answers,
          audioMediaId,
          audioFileName: audioFile?.name,
          pdfMediaId,
          pdfFileName: pdfFile?.name,
        });
        onSaveImportedExam(built);
      } else {
        if (!jsonText.trim()) {
          setErrorMsg('Vui lòng nạp file JSON hoặc dán nội dung JSON đề thi.');
          setSaving(false);
          return;
        }
        const built = parseFullJsonExam(jsonText, {
          title: title.trim() || undefined,
          durationMinutes,
          audioMediaId,
          audioFileName: audioFile?.name,
          pdfMediaId,
          pdfFileName: pdfFile?.name,
        });
        onSaveImportedExam(built);
      }

      // Reset inputs & close
      setAnswerKeyText('');
      setJsonText('');
      setAudioFile(null);
      setPdfFile(null);
      onClose();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Có lỗi xảy ra khi lưu bộ đề ETS.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="ets-import-title"
      onClose={onClose}
      style={{ width: 'min(44rem, calc(100vw - 2rem))' }}
    >
      <div className="dialog-header">
        <h2 id="ets-import-title" style={{ fontSize: '1.12rem', fontWeight: 800 }}>
          Nạp Audio MP3 & Đề ETS Của Riêng Bạn
        </h2>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onClose} aria-label="Đóng">
          <X size={18} />
        </button>
      </div>

      <div className="dialog-body">
        <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
          File MP3 và PDF được lưu hoàn toàn cục bộ trên trình duyệt (IndexedDB) — không gửi lên bất kỳ máy chủ nào, dùng được cả khi tắt mạng.
        </p>

        {/* Mode Tabs */}
        <div
          className="tablist"
          role="tablist"
          aria-label="Chọn cách nạp đề ETS"
          style={{ flexShrink: 0, overflow: 'visible', flexWrap: 'wrap' }}
        >
          <button
            type="button"
            role="tab"
            className="tab-btn"
            aria-selected={mode === 'answer-sheet'}
            onClick={() => setMode('answer-sheet')}
          >
            <FileText size={14} />
            Phiếu đáp án + MP3 + PDF (Nhanh)
          </button>
          <button
            type="button"
            role="tab"
            className="tab-btn"
            aria-selected={mode === 'json-full'}
            onClick={() => setMode('json-full')}
          >
            <FileJson size={14} />
            Đề JSON đầy đủ + MP3
          </button>
        </div>

        {/* Title & Duration */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '0.75rem' }}>
          <div className="field-group">
            <label className="field-label" htmlFor="ets-exam-title">
              Tên bộ đề ETS
            </label>
            <input
              id="ets-exam-title"
              type="text"
              className="field-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="VD: ETS 2024 Test 1"
            />
          </div>
          <div className="field-group">
            <label className="field-label" htmlFor="ets-exam-duration">
              Thời gian (phút)
            </label>
            <input
              id="ets-exam-duration"
              type="number"
              min={5}
              max={240}
              className="field-input mono-num"
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(Number(e.target.value) || 120)}
            />
          </div>
        </div>

        {/* Local Audio MP3 & Optional PDF Pickers */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
          <div className="field-group">
            <label className="field-label" htmlFor="ets-audio-file">
              <FileAudio size={14} style={{ verticalAlign: 'middle', marginInlineEnd: '0.3rem' }} />
              File Audio MP3/WAV gốc (Khuyên dùng)
            </label>
            <input
              id="ets-audio-file"
              type="file"
              accept="audio/*"
              className="field-input"
              onChange={(e) => setAudioFile(e.target.files?.[0] ?? null)}
            />
            {audioFile && (
              <span style={{ fontSize: '0.78rem', color: 'var(--success)', fontWeight: 600 }}>
                Đã chọn: {audioFile.name} ({formatFileSize(audioFile.size)})
              </span>
            )}
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="ets-pdf-file">
              <Upload size={14} style={{ verticalAlign: 'middle', marginInlineEnd: '0.3rem' }} />
              File PDF đề thi ETS (Tùy chọn — hiện chia đôi màn hình)
            </label>
            <input
              id="ets-pdf-file"
              type="file"
              accept="application/pdf,.pdf"
              className="field-input"
              onChange={(e) => setPdfFile(e.target.files?.[0] ?? null)}
            />
            {pdfFile && (
              <span style={{ fontSize: '0.78rem', color: 'var(--success)', fontWeight: 600 }}>
                Đã chọn: {pdfFile.name} ({formatFileSize(pdfFile.size)})
              </span>
            )}
          </div>
        </div>

        {mode === 'answer-sheet' ? (
          <>
            <div className="field-group">
              <label className="field-label" htmlFor="ets-preset">
                Cấu trúc phân bổ Part 1–7
              </label>
              <select
                id="ets-preset"
                className="field-select"
                value={preset}
                onChange={(e) => {
                  const next = e.target.value as AnswerSheetPreset;
                  setPreset(next);
                  setDurationMinutes(PRESET_DEFAULTS[next].duration);
                }}
              >
                {(Object.keys(PRESET_DEFAULTS) as AnswerSheetPreset[]).map((key) => (
                  <option key={key} value={key}>
                    {PRESET_DEFAULTS[key].label}
                  </option>
                ))}
              </select>
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="ets-answer-key">
                Dán bảng đáp án chuẩn ETS (tối đa 200 câu)
              </label>
              <textarea
                id="ets-answer-key"
                className="field-input"
                rows={5}
                value={answerKeyText}
                onChange={(e) => setAnswerKeyText(e.target.value)}
                placeholder={'Hỗ trợ mọi kiểu dán nhanh:\n• 1A 2B 3C 4D 5A 6C ...\n• 1. A  2. B  3. C ...\n• Hoặc chuỗi liền: ABCDABCA...'}
                style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem', resize: 'vertical' }}
              />
              {parsedKeyPreview && parsedKeyPreview.answers.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--success)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                    <CheckCircle2 size={14} />
                    Đã nhận diện {parsedKeyPreview.answers.length} câu đáp án chuẩn!
                  </span>
                  {parsedKeyPreview.errors.map((err, i) => (
                    <span key={i} style={{ fontSize: '0.78rem', color: 'var(--amber)' }}>
                      {err}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="field-group">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
              <label className="field-label" htmlFor="ets-json-textarea">
                Nội dung JSON bộ đề (hỗ trợ câu hỏi, đoạn văn Part 6–7 & mốc giây MP3)
              </label>
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleDownloadSampleJson}>
                <Download size={14} />
                Tải file JSON mẫu
              </button>
            </div>
            <input
              type="file"
              accept=".json,application/json"
              className="field-input"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void handleJsonFilePick(file);
              }}
            />
            <textarea
              id="ets-json-textarea"
              className="field-input"
              rows={6}
              value={jsonText}
              onChange={(e) => setJsonText(e.target.value)}
              placeholder='Dán nội dung JSON theo mẫu hoặc chọn file .json ở trên...'
              style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', resize: 'vertical' }}
            />
          </div>
        )}

        {errorMsg && (
          <div className="tip-box" role="alert">
            {errorMsg}
          </div>
        )}
      </div>

      <div className="dialog-footer">
        <button type="button" className="btn btn-secondary" onClick={onClose} disabled={saving}>
          Hủy
        </button>
        <button type="button" className="btn btn-primary" onClick={handleSave} disabled={saving}>
          {saving ? 'Đang lưu cục bộ...' : 'Lưu bộ đề ETS & Sẵn sàng thi'}
        </button>
      </div>
    </dialog>
  );
};
