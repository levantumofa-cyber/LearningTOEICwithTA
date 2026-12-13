import React, { useMemo, useState } from 'react';
import { Crosshair, Loader2, PlayCircle, Wand2 } from 'lucide-react';
import type { AppState, Question, QuestionGroup } from '../types/toeic';
import { generateAiQuestions, hasActiveCloudAi } from '../utils/aiClient';
import { analyzeWeakness, buildWeaknessDrill } from '../utils/weakness';

interface WeaknessDrillCardProps {
  appState: AppState;
  questionMap: Map<string, Question>;
  groupMap: Map<string, QuestionGroup>;
  onLaunchQuestions: (label: string, questionIds: string[]) => void;
  onSaveCustomContent: (questions: Question[], groups: QuestionGroup[]) => void;
  /** Hiển thị gọn (trên Tổng quan). */
  compact?: boolean;
}

export const WeaknessDrillCard: React.FC<WeaknessDrillCardProps> = ({
  appState,
  questionMap,
  groupMap,
  onLaunchQuestions,
  onSaveCustomContent,
  compact = false,
}) => {
  const profile = useMemo(() => analyzeWeakness(appState, questionMap), [appState, questionMap]);
  const cloud = hasActiveCloudAi(appState.settings.ai);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  const startBankDrill = () => {
    const drill = buildWeaknessDrill(appState, questionMap, groupMap, profile, 10);
    if (drill.questionIds.length === 0) {
      setNote('Bạn đã làm đúng hết các câu cùng dạng trong ngân hàng đề. Hãy thử "AI sáng tác câu mới".');
      return;
    }
    onLaunchQuestions(drill.label, drill.questionIds);
  };

  const startAiDrill = async () => {
    if (busy) return;
    setBusy(true);
    setNote(null);
    try {
      const res = await generateAiQuestions({
        part: 'auto',
        difficulty: appState.settings.targetScore >= 850 ? '850-950' : '750-850',
        topic: '',
        count: 5,
        ai: appState.settings.ai,
        appState,
        questionMap,
        groupMap,
        weakness: profile,
      });
      if (res.questions.length === 0) {
        setNote(res.noteVi || 'AI chưa tạo được câu hợp lệ, thử lại sau nhé.');
        return;
      }
      onSaveCustomContent(res.questions, res.groups);
      onLaunchQuestions(`AI luyện điểm yếu • ${res.providerLabel}`, res.questions.map((q) => q.id));
    } catch (err) {
      setNote(`Không tạo được đề: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="surface-card section-card" aria-label="Đề luyện theo điểm yếu">
      <h2 className="section-title" style={compact ? { fontSize: '1rem' } : undefined}>
        <Crosshair size={18} />
        Đề luyện theo điểm yếu
      </h2>
      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{profile.summaryVi}</p>
      {!compact && profile.weakTraps.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {profile.weakTraps.map((t) => (
            <span key={t.trapType} className="badge badge-danger mono-num">
              {t.trapType}: sai {t.errorRate}%
            </span>
          ))}
        </div>
      )}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
        <button type="button" className="btn btn-primary btn-sm" onClick={startBankDrill}>
          <PlayCircle size={15} />
          Luyện ~10 câu điểm yếu
        </button>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={startAiDrill}
          disabled={busy || !cloud}
          title={cloud ? undefined : 'Nhập khóa Gemini trong Cài đặt để dùng'}
        >
          {busy ? <Loader2 size={15} className="spin" /> : <Wand2 size={15} />}
          {busy ? 'AI đang soạn đề…' : 'AI sáng tác câu mới theo điểm yếu'}
        </button>
      </div>
      {!cloud && !compact && (
        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          "Luyện ~10 câu" lấy câu chưa làm đúng trong 8 đề có sẵn. Muốn AI viết câu hoàn toàn mới cùng dạng bẫy, nhập khóa Gemini trong Cài đặt.
        </p>
      )}
      {note && (
        <p role="status" style={{ fontSize: '0.84rem', color: 'var(--amber)' }}>
          {note}
        </p>
      )}
    </section>
  );
};
