import type { AppState, Question, QuestionGroup, ToeicPart, TrapType } from '../types/toeic';
import { computePartStats } from './scoring';
import { isReservedForMock } from './reservedTests';

export interface TrapWeakness {
  trapType: TrapType;
  wrong: number;
  total: number;
  /** Tỷ lệ sai 0–100. */
  errorRate: number;
}

export interface WeaknessProfile {
  hasData: boolean;
  /** Part có độ chính xác thấp nhất (đã làm ít nhất 3 câu). */
  focusPart: ToeicPart | null;
  focusPartAccuracy: number | null;
  /** Dạng bẫy sai nhiều nhất theo tỷ lệ (đã gặp ít nhất 3 lần), tối đa 3. */
  weakTraps: TrapWeakness[];
  /** Vài câu sai gần đây (để AI tạo câu mới cùng dạng). */
  recentWrong: Question[];
  summaryVi: string;
}

const MIN_SAMPLES = 3;

export function analyzeWeakness(appState: AppState, questionMap: Map<string, Question>): WeaknessProfile {
  const trapAgg = new Map<TrapType, { wrong: number; total: number }>();
  const recentWrong: Question[] = [];
  const seenWrong = new Set<string>();

  // attempts: mới nhất trước
  const attempts = [...appState.attempts].sort((a, b) => (b.completedAt || '').localeCompare(a.completedAt || ''));
  for (const att of attempts) {
    for (const qid of att.questionIds) {
      const q = questionMap.get(qid);
      if (!q) continue;
      const ans = att.answers[qid];
      if (ans === undefined) continue; // bỏ trống không tính là "yếu dạng bẫy"
      const agg = trapAgg.get(q.trapType) ?? { wrong: 0, total: 0 };
      agg.total += 1;
      if (ans !== q.correctIndex) {
        agg.wrong += 1;
        if (!seenWrong.has(qid) && recentWrong.length < 6) {
          seenWrong.add(qid);
          recentWrong.push(q);
        }
      }
      trapAgg.set(q.trapType, agg);
    }
  }

  const weakTraps: TrapWeakness[] = [...trapAgg.entries()]
    .filter(([, v]) => v.total >= MIN_SAMPLES && v.wrong > 0)
    .map(([trapType, v]) => ({
      trapType,
      wrong: v.wrong,
      total: v.total,
      errorRate: Math.round((v.wrong / v.total) * 100),
    }))
    .sort((a, b) => b.errorRate - a.errorRate || b.wrong - a.wrong)
    .slice(0, 3);

  const partStats = computePartStats(appState.attempts, questionMap).filter(
    (s) => s.accuracy !== null && s.answered >= MIN_SAMPLES
  );
  const weakestPart = [...partStats].sort((a, b) => (a.accuracy ?? 100) - (b.accuracy ?? 100))[0];

  const hasData = weakTraps.length > 0 || Boolean(weakestPart);
  const summaryVi = !hasData
    ? 'Chưa đủ dữ liệu: hãy làm ít nhất một đề thi thử hoặc vài bài luyện Part để AI tìm điểm yếu. Tạm thời đề luyện sẽ trộn Part 2 và Part 5.'
    : [
        weakestPart ? `Yếu nhất: Part ${weakestPart.part} (đúng ${weakestPart.accuracy}%).` : '',
        weakTraps.length > 0
          ? `Bẫy hay sai: ${weakTraps.map((t) => `${t.trapType} (sai ${t.wrong}/${t.total})`).join(', ')}.`
          : '',
      ]
        .filter(Boolean)
        .join(' ');

  return {
    hasData,
    focusPart: weakestPart?.part ?? null,
    focusPartAccuracy: weakestPart?.accuracy ?? null,
    weakTraps,
    recentWrong: recentWrong.filter((q) => !weakestPart || q.part === weakestPart.part).slice(0, 3),
    summaryVi,
  };
}

/**
 * Đề luyện điểm yếu từ ngân hàng có sẵn (không cần AI): ưu tiên câu chưa làm đúng bao giờ,
 * cùng dạng bẫy hay sai và cùng Part yếu nhất. Câu thuộc cụm (Part 3/4/6/7) lấy nguyên cụm.
 * Không lấy câu chưa gặp của các đề để dành cho thi thử.
 */
export function buildWeaknessDrill(
  appState: AppState,
  questionMap: Map<string, Question>,
  groupMap: Map<string, QuestionGroup>,
  profile: WeaknessProfile,
  targetSize = 10
): { questionIds: string[]; label: string } {
  const answeredRight = new Set<string>();
  const answeredAny = new Set<string>();
  for (const att of appState.attempts) {
    for (const qid of att.questionIds) {
      const q = questionMap.get(qid);
      if (!q || att.answers[qid] === undefined) continue;
      answeredAny.add(qid);
      if (att.answers[qid] === q.correctIndex) answeredRight.add(qid);
    }
  }

  const weakTrapSet = new Set(profile.weakTraps.map((t) => t.trapType));
  const fallbackParts: ToeicPart[] = [2, 5];
  const pool = [...questionMap.values()].filter(
    (q) =>
      q.testId !== 'imported-ets' &&
      !answeredRight.has(q.id) &&
      (answeredAny.has(q.id) || !isReservedForMock(q))
  );

  const score = (q: Question): number => {
    let s = 0;
    if (weakTrapSet.has(q.trapType)) s += 3;
    if (profile.focusPart !== null ? q.part === profile.focusPart : fallbackParts.includes(q.part)) s += 2;
    if (!answeredAny.has(q.id)) s += 1; // câu mới hoàn toàn
    return s + Math.random() * 0.9; // xáo nhẹ trong cùng mức điểm
  };

  const ranked = pool
    .map((q) => ({ q, s: score(q) }))
    .filter((x) => x.s >= 2) // phải trúng ít nhất dạng bẫy hoặc Part yếu
    .sort((a, b) => b.s - a.s);

  const picked: string[] = [];
  const pickedSet = new Set<string>();
  const take = (candidates: { q: Question }[], limit: number) => {
    for (const { q } of candidates) {
      if (picked.length >= limit) break;
      if (pickedSet.has(q.id)) continue;
      const group = q.groupId ? groupMap.get(q.groupId) : undefined;
      const ids = group ? group.questionIds.filter((id) => questionMap.has(id)) : [q.id];
      // Không để một cụm làm đề vượt quá xa kích thước mong muốn.
      if (picked.length > 0 && picked.length + ids.length > limit + 2) continue;
      for (const id of ids) {
        if (!pickedSet.has(id)) {
          pickedSet.add(id);
          picked.push(id);
        }
      }
    }
  };

  // Lượt 1: dành khoảng một nửa đề cho Part yếu nhất, để nhãn "Part X" luôn đúng.
  if (profile.focusPart !== null) {
    take(
      ranked.filter((x) => x.q.part === profile.focusPart),
      Math.ceil(targetSize / 2)
    );
  }
  // Lượt 2: phần còn lại theo điểm (dạng bẫy hay sai, câu mới).
  take(ranked, targetSize);

  // Giữ thứ tự Part tăng dần như đề thật.
  picked.sort((a, b) => (questionMap.get(a)!.part - questionMap.get(b)!.part) || 0);

  const label = profile.focusPart
    ? `Luyện điểm yếu • Part ${profile.focusPart}${profile.weakTraps[0] ? ` • ${profile.weakTraps[0].trapType}` : ''}`
    : 'Luyện điểm yếu • Part 2 & 5';
  return { questionIds: picked, label };
}
