import type { Question, TestAttempt, ToeicPart } from '../types/toeic';
import { isReservedForMock } from './reservedTests';

/** Một lượt luyện Part: đủ ngắn để làm xong trong một lần ngồi (khoảng 10–25 phút). */
const BATCH_SIZE = 20;
/** Cụm câu Part 3, 4, 6, 7 không cắt đôi được nên số câu có thể xê dịch trong khoảng này. */
const MIN_BATCH = 18;
const MAX_BATCH = 21;
/** Đã có từng này câu thì không lấy thêm câu để dành cho thi thử. */
const ENOUGH_WITHOUT_RESERVED = 10;

export interface PartProgress {
  total: number;
  /** Số câu đã từng làm (thi thử hoặc luyện tập). */
  answered: number;
}

/** Kết quả lần làm gần nhất của từng câu. */
function latestResults(
  attempts: TestAttempt[],
  questions: Question[]
): Map<string, { correct: boolean; at: string }> {
  const byId = new Map(questions.map((q) => [q.id, q]));
  const latest = new Map<string, { correct: boolean; at: string }>();
  for (const att of attempts) {
    for (const [qid, choice] of Object.entries(att.answers)) {
      const q = byId.get(qid);
      if (!q) continue;
      const at = att.completedAt || '';
      const prev = latest.get(qid);
      if (!prev || at > prev.at) latest.set(qid, { correct: choice === q.correctIndex, at });
    }
  }
  return latest;
}

export function getPartProgress(attempts: TestAttempt[], questions: Question[]): PartProgress {
  return { total: questions.length, answered: latestResults(attempts, questions).size };
}

/**
 * Chọn khoảng 20 câu cho một lượt luyện, giữ nguyên cụm câu chung đoạn hội thoại/văn bản.
 * Thứ tự ưu tiên: câu chưa làm, rồi câu lần trước làm sai, rồi câu đã làm đúng từ lâu nhất.
 * Câu chưa làm thuộc các đề để dành cho thi thử chỉ lấy khi không còn đủ câu khác.
 */
export function buildPartBatch(attempts: TestAttempt[], questions: Question[]): string[] {
  const latest = latestResults(attempts, questions);

  const units = new Map<string, Question[]>();
  for (const q of questions) {
    const key = q.groupId ?? q.id;
    const unit = units.get(key);
    if (unit) unit.push(q);
    else units.set(key, [q]);
  }

  const ranked = [...units.values()].map((unit, order) => {
    const results = unit.map((q) => latest.get(q.id));
    const unseen = results.some((r) => !r);
    const reserved = unseen && isReservedForMock(unit[0]);
    const rank = reserved ? 3 : unseen ? 0 : results.some((r) => !r!.correct) ? 1 : 2;
    const lastAt = unseen ? '' : results.reduce((max, r) => (r!.at > max ? r!.at : max), '');
    return { unit, order, rank, lastAt, reserved };
  });
  ranked.sort((a, b) => a.rank - b.rank || a.lastAt.localeCompare(b.lastAt) || a.order - b.order);

  const ids: string[] = [];
  for (const { unit, reserved } of ranked) {
    if (ids.length >= BATCH_SIZE || (reserved && ids.length >= ENOUGH_WITHOUT_RESERVED)) break;
    if (ids.length + unit.length > MAX_BATCH) {
      if (ids.length >= MIN_BATCH) break;
      continue;
    }
    ids.push(...unit.map((q) => q.id));
  }
  return ids;
}

/** "part-5" → 5; dùng để biết một bài đã nộp là lượt luyện của Part nào. */
export function partFromSourceId(sourceId: string): ToeicPart | null {
  const m = /^part-([1-7])$/.exec(sourceId);
  return m ? (Number(m[1]) as ToeicPart) : null;
}
