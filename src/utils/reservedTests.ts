import type { Question } from '../types/toeic';

/** Đề #1–#4: lộ trình dùng làm bài thi thử ngắn. */
const RESERVED_SHORT_TESTS = new Set<string>(['test-1', 'test-2', 'test-3', 'test-4']);

/**
 * Câu thuộc các đề mà lộ trình và kế hoạch về đích dùng để thi thử (Đề #1–#4 và các Đề Xu Hướng).
 * Bài luyện không lấy câu chưa gặp của những đề này: gặp trước rồi thì điểm thi thử cao hơn sức thật.
 */
export function isReservedForMock(q: Question): boolean {
  return RESERVED_SHORT_TESTS.has(q.testId) || q.testId.startsWith('trend-');
}
