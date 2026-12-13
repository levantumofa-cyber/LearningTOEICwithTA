import React, { useState } from 'react';
import { Loader2, RefreshCw, Wand2 } from 'lucide-react';
import type { AiConfig, Question, QuestionGroup } from '../types/toeic';
import { explainMistakeWithAi, hasActiveCloudAi } from '../utils/aiClient';
import { RichText } from './RichText';

// Lưu lời giải thích đã sinh để mở lại không phải gọi AI lần nữa (chỉ trên máy này).
const CACHE_KEY = 'toeic_ai_mistake_explain_v1';
const CACHE_LIMIT = 300;

interface CachedExplanation {
  text: string;
  providerLabel: string;
  createdAt: string;
}

function readCache(): Record<string, CachedExplanation> {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeCache(key: string, value: CachedExplanation): void {
  try {
    const cache = readCache();
    cache[key] = value;
    const keys = Object.keys(cache);
    if (keys.length > CACHE_LIMIT) {
      keys
        .sort((a, b) => cache[a].createdAt.localeCompare(cache[b].createdAt))
        .slice(0, keys.length - CACHE_LIMIT)
        .forEach((k) => delete cache[k]);
    }
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch {
    // ignore quota errors
  }
}

interface AiMistakeExplainerProps {
  question: Question;
  group?: QuestionGroup;
  /** Phương án học viên đã chọn; undefined = bỏ trống / không rõ. */
  chosenIndex: number | undefined;
  ai: AiConfig;
}

export const AiMistakeExplainer: React.FC<AiMistakeExplainerProps> = ({ question, group, chosenIndex, ai }) => {
  const cacheKey = `${question.id}:${chosenIndex ?? 'blank'}`;
  const [result, setResult] = useState<CachedExplanation | null>(() => readCache()[cacheKey] ?? null);
  const [loading, setLoading] = useState(false);
  const cloud = hasActiveCloudAi(ai);

  const run = async () => {
    setLoading(true);
    try {
      const res = await explainMistakeWithAi({ ai, question, group, chosenIndex });
      const entry: CachedExplanation = {
        text: res.text,
        providerLabel: res.providerLabel,
        createdAt: new Date().toISOString(),
      };
      setResult(entry);
      if (res.fromCloud) writeCache(cacheKey, entry);
    } finally {
      setLoading(false);
    }
  };

  if (!result) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-primary btn-sm" onClick={run} disabled={loading}>
          {loading ? <Loader2 size={14} className="spin" /> : <Wand2 size={14} />}
          {loading ? 'AI đang phân tích…' : 'AI giải thích vì sao sai'}
        </button>
        {!cloud && (
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Đang dùng AI Cục Bộ — nhập khóa Gemini trong Cài đặt để phân tích riêng lựa chọn của bạn.
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="ai-explain-box" role="status" aria-live="polite">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
        <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
          <Wand2 size={15} /> AI phân tích lỗi sai
        </strong>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <span className="badge badge-neutral">{result.providerLabel}</span>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={run}
            disabled={loading}
            aria-label="Giải thích lại"
            title="Giải thích lại"
          >
            {loading ? <Loader2 size={14} className="spin" /> : <RefreshCw size={14} />}
          </button>
        </div>
      </div>
      <RichText content={result.text} />
    </div>
  );
};
