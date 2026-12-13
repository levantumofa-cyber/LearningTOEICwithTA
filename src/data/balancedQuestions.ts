import { ALL_QUESTIONS } from './mockTests';
import { LOCAL_ADAPTIVE_BANK } from '../utils/aiCoach';

// Số phương án của các câu đã được cân bằng đáp án (ngân hàng có sẵn + AI Cục Bộ).
// Dùng để chuyển bài làm cũ sang thứ tự phương án mới.
const OPTION_COUNT = new Map<string, number>(
  [...ALL_QUESTIONS, ...LOCAL_ADAPTIVE_BANK].map((q) => [q.id, q.options.length])
);

export function balancedOptionCount(questionId: string): number | undefined {
  return OPTION_COUNT.get(questionId);
}
