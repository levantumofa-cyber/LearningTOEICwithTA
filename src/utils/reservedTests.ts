import type { Question } from '../types/toeic';

/** Đề #1–#4: lộ trình dùng làm bài thi thử ngắn. */
const RESERVED_SHORT_TESTS = new Set<string>(['test-1', 'test-2', 'test-3', 'test-4']);

/**
 * Câu để dành cho một chỗ khác trong lộ trình, nên bài luyện không lấy khi người học chưa gặp:
 * - Đề #1–#4 và các Đề Xu Hướng: gặp trước rồi thì điểm thi thử cao hơn sức thật.
 * - Câu cuối các bài học: để làm ngay sau khi đọc bài.
 */
export function isReserved(q: Question): boolean {
  return RESERVED_SHORT_TESTS.has(q.testId) || q.testId.startsWith('trend-') || q.testId === 'lesson-pack';
}
