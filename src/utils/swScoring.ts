import type { SwPrompt, SwTaskMeta } from '../data/swTasks';
import { alignShadowingText } from './shadowing';

export interface SwCorrection {
  original: string;
  better: string;
  whyVi: string;
}

export interface SwFeedback {
  score: number;
  maxScore: number;
  /** Ước lượng điểm quy đổi 0–200 nếu làm cả bài ở mức này. */
  scaledEstimate: number;
  summaryVi: string;
  criteria: { nameVi: string; commentVi: string }[];
  corrections: SwCorrection[];
  improved: string;
  tipsVi: string[];
  providerLabel: string;
  fromCloud: boolean;
  /** Độ khớp từng từ (chỉ có với "Đọc to"). */
  readAloudAccuracy?: number;
}

/**
 * Quy đổi điểm từng câu sang thang 0–200 (ước lượng tuyến tính, KHÔNG phải bảng quy đổi chính thức của ETS).
 */
export function estimateScaled(score: number, maxScore: number): number {
  const ratio = Math.max(0, Math.min(1, maxScore > 0 ? score / maxScore : 0));
  return Math.round((ratio * 200) / 10) * 10;
}

const LINKERS = [
  'because', 'however', 'therefore', 'for example', 'for instance', 'in addition', 'moreover', 'first', 'second',
  'finally', 'although', 'while', 'so', 'also', 'as a result', 'in my opinion', 'i believe', 'on the other hand',
];

function words(text: string): string[] {
  return text.toLowerCase().match(/[a-z']+/g) ?? [];
}

function sentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

/** Chấm sơ bộ khi không có AI đám mây: dựa trên độ dài, độ khớp, từ nối và yêu cầu đề. */
export function scoreSwLocally(task: SwTaskMeta, prompt: SwPrompt, response: string): SwFeedback {
  const text = response.trim();
  const w = words(text);
  const sents = sentences(text);
  const lower = ` ${text.toLowerCase()} `;
  const linkersUsed = LINKERS.filter((l) => lower.includes(` ${l}`));
  const uniqueRatio = w.length ? new Set(w).size / w.length : 0;
  const criteria: { nameVi: string; commentVi: string }[] = [];
  const tips: string[] = [];
  let score = 0;
  let readAloudAccuracy: number | undefined;

  const clamp = (n: number) => Math.max(0, Math.min(task.maxScore, Math.round(n)));

  switch (task.type) {
    case 'read-aloud': {
      const res = alignShadowingText(prompt.prompt, text);
      readAloudAccuracy = res.accuracy;
      score = res.accuracy >= 92 ? 3 : res.accuracy >= 75 ? 2 : res.accuracy >= 45 ? 1 : 0;
      criteria.push({ nameVi: 'Độ khớp từ', commentVi: `Máy nhận diện khớp ${res.accuracy}% số từ của đoạn văn.` });
      tips.push('Ngắt hơi ở dấu phẩy và trước các cụm danh từ dài; nhấn mạnh từ mang nghĩa (danh từ, động từ, số liệu).');
      tips.push('Lên giọng ở các ý liệt kê (A, B, ↗) và xuống giọng ở ý cuối (and C ↘).');
      break;
    }
    case 'write-sentence': {
      const [k1, k2] = prompt.keywords ?? ['', ''];
      const has = (k: string) => {
        const stem = k.toLowerCase().split(' ')[0].replace(/e$/, '');
        return lower.includes(stem);
      };
      const both = has(k1) && has(k2);
      const oneSentence = sents.length <= 1;
      score = !text ? 0 : both && oneSentence && w.length >= 6 ? 2 : both ? 1 : 0;
      criteria.push({ nameVi: 'Dùng đủ 2 từ', commentVi: both ? 'Có đủ 2 từ cho sẵn.' : `Thiếu từ: ${[k1, k2].filter((k) => !has(k)).join(', ')}.` });
      criteria.push({ nameVi: 'Một câu', commentVi: oneSentence ? 'Đúng một câu.' : 'Đề chỉ yêu cầu MỘT câu.' });
      tips.push('Ngữ pháp chỉ chấm chính xác được khi bật AI đám mây; chấm cục bộ tối đa 2/3.');
      break;
    }
    default: {
      const target =
        task.type === 'opinion-essay' ? 300 : task.type === 'respond-email' ? 120 : task.type === 'express-opinion' ? 110 : 45;
      const lenRatio = Math.min(1, w.length / target);
      const organisation = Math.min(1, linkersUsed.length / (task.type === 'respond-questions' || task.type === 'respond-info' ? 1 : 4));
      const variety = Math.min(1, uniqueRatio / 0.55);
      // Độ dài nhân vào cả điểm: bài quá ngắn không thể đạt cao dù dùng nhiều từ nối.
      const raw = lenRatio * (0.4 + organisation * 0.35 + variety * 0.25) * task.maxScore;
      // Chấm cục bộ không đánh giá được ngữ pháp/phát âm: giới hạn dưới điểm tối đa 1 bậc.
      score = clamp(Math.min(raw, task.maxScore - 1));
      criteria.push({ nameVi: 'Độ dài', commentVi: `${w.length} từ (mục tiêu khoảng ${target}+).` });
      criteria.push({
        nameVi: 'Từ nối, bố cục',
        commentVi: linkersUsed.length ? `Có dùng: ${linkersUsed.slice(0, 6).join(', ')}.` : 'Chưa thấy từ nối (because, for example, however...).',
      });
      criteria.push({ nameVi: 'Đa dạng từ vựng', commentVi: `Tỉ lệ từ không lặp: ${Math.round(uniqueRatio * 100)}%.` });
      if (task.type === 'express-opinion' || task.type === 'opinion-essay') {
        tips.push('Khung gợi ý: nêu quan điểm → lý do 1 + ví dụ → lý do 2 + ví dụ → kết luận nhắc lại quan điểm.');
      }
      if (task.type === 'respond-email') {
        tips.push('Liệt kê lại các nhiệm vụ đề yêu cầu (ví dụ 2 gợi ý + 1 câu hỏi) và làm đủ từng cái, mở thư và kết thư lịch sự.');
      }
      if (task.type === 'respond-info') {
        tips.push('Trích chính xác giờ, tên, địa điểm trong tài liệu; nếu thông tin người hỏi sai thì đính chính lịch sự.');
      }
      tips.push('Chấm cục bộ chưa đánh giá được ngữ pháp và phát âm; bật Gemini trong Cài đặt để có chấm chi tiết và sửa lỗi.');
    }
  }

  score = clamp(score);
  return {
    score,
    maxScore: task.maxScore,
    scaledEstimate: estimateScaled(score, task.maxScore),
    summaryVi: text ? 'Chấm sơ bộ trên máy (ước lượng).' : 'Chưa có bài làm.',
    criteria,
    corrections: [],
    improved: '',
    tipsVi: tips,
    providerLabel: 'AI Cục Bộ',
    fromCloud: false,
    readAloudAccuracy,
  };
}

interface RawSwFeedback {
  score?: unknown;
  summaryVi?: unknown;
  criteria?: unknown;
  corrections?: unknown;
  improved?: unknown;
  tipsVi?: unknown;
}

const str = (v: unknown): string => (typeof v === 'string' ? v.trim() : '');

/** Đọc JSON mô hình trả về; ném lỗi nếu không hợp lệ. */
export function parseSwFeedbackJson(raw: string, task: SwTaskMeta): Omit<SwFeedback, 'providerLabel' | 'fromCloud'> {
  const cleaned = raw.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '').trim();
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  const parsed = JSON.parse(start >= 0 && end > start ? cleaned.slice(start, end + 1) : cleaned) as RawSwFeedback;
  const scoreNum = Number(parsed.score);
  if (!Number.isFinite(scoreNum)) throw new Error('Thiếu điểm trong phản hồi của AI.');
  const score = Math.max(0, Math.min(task.maxScore, Math.round(scoreNum)));
  const criteria = Array.isArray(parsed.criteria)
    ? parsed.criteria
        .map((c) => ({ nameVi: str((c as Record<string, unknown>)?.nameVi), commentVi: str((c as Record<string, unknown>)?.commentVi) }))
        .filter((c) => c.nameVi && c.commentVi)
        .slice(0, 6)
    : [];
  const corrections = Array.isArray(parsed.corrections)
    ? parsed.corrections
        .map((c) => {
          const r = c as Record<string, unknown>;
          return { original: str(r?.original), better: str(r?.better), whyVi: str(r?.whyVi) };
        })
        .filter((c) => c.original && c.better && c.original !== c.better)
        .slice(0, 8)
    : [];
  const tipsVi = Array.isArray(parsed.tipsVi) ? parsed.tipsVi.map(str).filter(Boolean).slice(0, 4) : [];
  return {
    score,
    maxScore: task.maxScore,
    scaledEstimate: estimateScaled(score, task.maxScore),
    summaryVi: str(parsed.summaryVi),
    criteria,
    corrections,
    improved: str(parsed.improved),
    tipsVi,
  };
}
