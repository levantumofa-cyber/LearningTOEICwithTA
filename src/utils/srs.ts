import type { SrsCardState, VocabCard } from '../types/toeic';

const MS_PER_DAY = 24 * 60 * 60 * 1000;

/**
 * 14-day sprint-calibrated SM-2 Spaced Repetition scheduler.
 * Intervals stay compact (10m -> 1d -> 2d -> 4d -> 7d..10d) to fit a 2-week exam window.
 */
export function reviewSrsCard(
  prev: SrsCardState | undefined,
  cardId: string,
  quality: 1 | 2 | 3 | 4,
  nowMs: number = Date.now()
): SrsCardState {
  const prevEase = prev?.easeFactor ?? 2.5;
  const prevReps = prev?.reps ?? 0;
  const prevInterval = prev?.intervalDays ?? 0;

  let reps = prevReps;
  let intervalDays = 1;
  let easeFactor = prevEase;

  if (quality === 1) {
    // Forgot -> review again in 10 minutes
    reps = 0;
    intervalDays = 10 / (24 * 60);
    easeFactor = Math.max(1.3, prevEase - 0.25);
  } else if (quality === 2) {
    // Hard -> next day
    reps = Math.max(1, prevReps);
    intervalDays = 1;
    easeFactor = Math.max(1.3, prevEase - 0.12);
  } else if (quality === 3) {
    // Good -> compact 2-week progression
    reps = prevReps + 1;
    if (prevReps === 0) intervalDays = 2;
    else if (prevReps === 1) intervalDays = 4;
    else intervalDays = Math.min(7, Math.round(Math.max(2, prevInterval) * prevEase));
    easeFactor = Math.min(2.8, prevEase + 0.04);
  } else {
    // Easy -> fast graduation
    reps = prevReps + 1;
    if (prevReps === 0) intervalDays = 4;
    else intervalDays = Math.min(10, Math.round(Math.max(3, prevInterval) * (prevEase + 0.15)));
    easeFactor = Math.min(3.0, prevEase + 0.12);
  }

  return {
    cardId,
    intervalDays,
    easeFactor: Number(easeFactor.toFixed(2)),
    reps,
    dueAt: new Date(nowMs + intervalDays * MS_PER_DAY).toISOString(),
    lastQuality: quality,
  };
}

/** Thẻ soạn sẵn chưa chấm lần nào. Thẻ lấy từ câu làm sai không tính ở đây vì cần ôn ngay. */
export function isNewCard(card: VocabCard, srsMap: Record<string, SrsCardState>): boolean {
  return !srsMap[card.id] && card.category !== 'Từ câu làm sai';
}

/** Thẻ tới lịch ôn: đã học và đến hạn, hoặc thẻ lấy từ câu làm sai chưa ôn lần nào. */
export function isCardDue(
  card: VocabCard,
  srsMap: Record<string, SrsCardState>,
  nowMs: number = Date.now()
): boolean {
  const state = srsMap[card.id];
  if (!state) return !isNewCard(card, srsMap);
  const dueMs = new Date(state.dueAt).getTime();
  return Number.isNaN(dueMs) || dueMs <= nowMs;
}

export function getDueVocabIds(
  cards: VocabCard[],
  srsMap: Record<string, SrsCardState>,
  nowMs: number = Date.now()
): string[] {
  return cards.filter((c) => isCardDue(c, srsMap, nowMs)).map((c) => c.id);
}

export function formatNextDueLabel(
  state: SrsCardState | undefined,
  nowMs: number = Date.now()
): string {
  if (!state) return 'Chưa học';
  const dueMs = new Date(state.dueAt).getTime();
  if (Number.isNaN(dueMs) || dueMs <= nowMs) return 'Cần ôn ngay';
  const diffMins = Math.round((dueMs - nowMs) / 60000);
  if (diffMins < 60) return `Ôn lại sau ${Math.max(1, diffMins)} phút`;
  const diffHours = Math.round(diffMins / 60);
  if (diffHours < 24) return `Ôn lại sau ${diffHours} giờ`;
  const diffDays = Math.max(1, Math.round(diffHours / 24));
  return `Ôn lại sau ${diffDays} ngày`;
}
