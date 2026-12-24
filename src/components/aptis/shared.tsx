import React, { useEffect, useState } from 'react';
import { Check, ChevronRight, Lightbulb, Sparkles, Square, Volume2, X } from 'lucide-react';
import type { AptisFeedback } from '../../types/aptis';
import { bandLabel, GUIDES } from '../../data/aptis/guides';
import type { WorkEntry } from '../../utils/aptisWork';
import { toeicSpeech } from '../../utils/speech';

export const Paragraphs: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text
      .split(/\n\s*\n/)
      .filter((p) => p.trim())
      .map((p, i) => (
        <p key={i} className="ap-pre">
          {p.trim()}
        </p>
      ))}
  </>
);

export const GuidePanel: React.FC<{ guideId: string }> = ({ guideId }) => {
  const guide = GUIDES[guideId];
  if (!guide) return null;
  return (
    <details className="surface-card ap-details">
      <summary>
        <Lightbulb size={17} aria-hidden="true" />
        <span>Cách làm để đạt C1 và các cụm từ nên thuộc</span>
        <ChevronRight className="ap-chevron" size={17} aria-hidden="true" />
      </summary>
      <div className="ap-details-body">
        <p>{guide.specVi}</p>
        <div className="ap-guide-grid">
          <div>
            <h3>Các bước</h3>
            <ol>
              {guide.stepsVi.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
          <div>
            <h3>Giám khảo cần thấy</h3>
            <ul>
              {guide.c1Vi.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <h3>Nên tránh</h3>
            <ul>
              {guide.avoidVi.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
        <h3>Cụm từ nên thuộc</h3>
        <dl className="ap-phrases">
          {guide.phrases.map((p) => (
            <div key={p.labelVi}>
              <dt>{p.labelVi}</dt>
              {p.items.map((x) => (
                <dd key={x} lang="en">
                  {x}
                </dd>
              ))}
            </div>
          ))}
        </dl>
      </div>
    </details>
  );
};

/** Đọc bài mẫu bằng giọng Anh để nghe và nhại lại. */
export const ListenButton: React.FC<{ text: string; label?: string }> = ({ text, label = 'Nghe bài mẫu' }) => {
  const [playing, setPlaying] = useState(false);
  useEffect(
    () => () => {
      toeicSpeech.stop();
    },
    []
  );
  if (!toeicSpeech.isSupported()) return null;
  return (
    <button
      type="button"
      className="btn btn-secondary btn-sm"
      onClick={() => {
        if (playing) {
          toeicSpeech.stop();
          return;
        }
        toeicSpeech.playLines(
          text
            .split(/\n+/)
            .filter((t) => t.trim())
            .map((t) => ({ speaker: 'Woman' as const, accent: 'UK' as const, text: t })),
          { rate: 0.95, onStateChange: (s) => setPlaying(s !== 'idle') }
        );
      }}
    >
      {playing ? <Square size={14} /> : <Volume2 size={14} />}
      {playing ? 'Dừng' : label}
    </button>
  );
};

export const ModelAnswers: React.FC<{
  models: string[];
  labels: string[];
  notesVi: string[];
  spoken?: boolean;
}> = ({ models, labels, notesVi, spoken }) => (
  <details className="ap-details ap-details-inline">
    <summary>
      <span>Bài mẫu mức C1</span>
      <ChevronRight className="ap-chevron" size={17} aria-hidden="true" />
    </summary>
    <div className="ap-details-body">
      {models.map((m, i) => (
        <div key={labels[i] ?? i} className="ap-model" lang="en">
          <div className="ap-model-head" lang="vi">
            <h4>{labels[i]}</h4>
            {spoken && <ListenButton text={m} />}
          </div>
          <Paragraphs text={m} />
        </div>
      ))}
      <h4>Điều đáng học</h4>
      <ul>
        {notesVi.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </div>
  </details>
);

export const ScoreChip: React.FC<{ score?: number; max: number }> = ({ score, max }) =>
  score === undefined ? (
    <span className="badge badge-neutral">Chưa có điểm</span>
  ) : (
    <span className={`badge ${score >= 5 ? 'badge-success' : 'badge-amber'} mono-num`}>
      {score}/{max} • {bandLabel(score, max)}
    </span>
  );

export const FeedbackPanel: React.FC<{ feedback: AptisFeedback; onOpenSettings: () => void }> = ({ feedback, onOpenSettings }) => {
  const { score, max } = feedback;
  return (
    <div className="ap-feedback">
      <div className="ap-score-row">
        {score !== undefined ? (
          <>
            <span className="ap-score mono-num">
              {score}
              <small>/{max}</small>
            </span>
            <div>
              <strong>{bandLabel(score, max)}</strong>
              <p className="muted">
                {score >= 5
                  ? max === 5
                    ? 'Trọn điểm phần này.'
                    : 'Đạt mức cần cho C1.'
                  : `Cần 5/${max} để đạt mục tiêu.`}{' '}
                {feedback.providerLabel} chấm theo thang của Hội đồng Anh, chỉ để tham khảo.
              </p>
            </div>
          </>
        ) : (
          <div>
            <strong>Chưa có điểm</strong>
            <p className="muted">{feedback.summaryVi}</p>
            <button type="button" className="btn btn-secondary btn-sm" onClick={onOpenSettings}>
              <Sparkles size={14} /> Mở Cài đặt AI
            </button>
          </div>
        )}
      </div>
      {score !== undefined && feedback.summaryVi && <p>{feedback.summaryVi}</p>}

      {feedback.criteria.length > 0 && (
        <dl className="ap-criteria">
          {feedback.criteria.map((c) => (
            <div key={c.nameVi}>
              <dt>{c.nameVi}</dt>
              <dd>{c.commentVi}</dd>
            </div>
          ))}
        </dl>
      )}

      {feedback.corrections.length > 0 && (
        <section>
          <h4>Nên sửa</h4>
          <ul className="ap-corrections">
            {feedback.corrections.map((c, i) => (
              <li key={i}>
                <p lang="en">
                  <del>{c.original}</del> <ins>{c.better}</ins>
                </p>
                <p className="muted">{c.whyVi}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {feedback.checks.length > 0 && (
        <section>
          <h4>Máy kiểm tra nhanh</h4>
          <ul className="ap-checks">
            {feedback.checks.map((c) => (
              <li key={c.textVi} data-ok={c.ok}>
                {c.ok ? <Check size={15} aria-label="Đạt" /> : <X size={15} aria-label="Chưa đạt" />}
                <span>{c.textVi}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {feedback.nextStepsVi.length > 0 && (
        <section>
          <h4>Tập tiếp</h4>
          <ul>
            {feedback.nextStepsVi.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>
      )}

      {feedback.improved && (
        <details className="ap-details ap-details-inline">
          <summary>
            <span>Bài của bạn viết lại ở mức C1</span>
            <ChevronRight className="ap-chevron" size={17} aria-hidden="true" />
          </summary>
          <div className="ap-details-body" lang="en">
            <Paragraphs text={feedback.improved} />
          </div>
        </details>
      )}
    </div>
  );
};

export const WorkHistory: React.FC<{ entries: WorkEntry[] }> = ({ entries }) => {
  if (entries.length === 0) return null;
  return (
    <section className="surface-card section-card" aria-label="Bài đã làm">
      <h2 className="section-title">Bài đã làm</h2>
      <p className="page-subtitle">Lưu trên máy này, giữ 40 bài gần nhất.</p>
      <div>
        {entries.slice(0, 12).map((w) => (
          <details key={w.id} className="ap-details ap-details-inline">
            <summary>
              <span>
                {new Date(w.at).toLocaleDateString('vi-VN', { day: 'numeric', month: 'numeric' })}: phần {w.part}, {w.title}
              </span>
              <ScoreChip score={w.score} max={w.max} />
              <ChevronRight className="ap-chevron" size={17} aria-hidden="true" />
            </summary>
            <div className="ap-details-body" lang="en">
              {w.answers.map((a, i) => (
                <div key={i} className="ap-model">
                  {a.trim() ? <Paragraphs text={a} /> : <p lang="vi">(để trống)</p>}
                </div>
              ))}
              {w.improved && (
                <div className="ap-model">
                  <h4 lang="vi">Viết lại ở mức C1</h4>
                  <Paragraphs text={w.improved} />
                </div>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
};

/** Hàng chọn phần thi; "full" là làm trọn bài. */
export function PartTabs<T extends string | number>({
  tabs,
  value,
  onChange,
  label,
}: {
  tabs: { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
  label: string;
}) {
  return (
    <div className="tablist" role="tablist" aria-label={label}>
      {tabs.map((t) => (
        <button key={t.id} type="button" role="tab" className="tab-btn" aria-selected={value === t.id} onClick={() => onChange(t.id)}>
          {t.label}
        </button>
      ))}
    </div>
  );
}
