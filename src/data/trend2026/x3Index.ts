import type { Question, QuestionGroup } from '../../types/toeic';
import { arrangeAnswerKey } from './builders';
import { X3_PART1, X3_PART2 } from './x3Part12';
import { X3_PART3 } from './x3Part3';
import { X3_PART4 } from './x3Part4';
import { X3_PART5, X3_PART6 } from './x3Part56';
import { X3_PART7_SINGLE } from './x3Part7a';
import { X3_PART7_MULTI } from './x3Part7b';

/**
 * Đề Xu Hướng 2026 #3 — đề Full 200 câu NGUYÊN BẢN (tự soạn), bám cấu trúc đề TOEIC L&R hiện hành:
 * Part 1: 6 • Part 2: 25 • Part 3: 39 • Part 4: 30 • Part 5: 30 • Part 6: 16 • Part 7: 54.
 * Không sao chép đề ETS hay đề của trang khác.
 */
const RAW_QUESTIONS: Question[] = [
  ...X3_PART1,
  ...X3_PART2,
  ...X3_PART3.questions,
  ...X3_PART4.questions,
  ...X3_PART5,
  ...X3_PART6.questions,
  ...X3_PART7_SINGLE.questions,
  ...X3_PART7_MULTI.questions,
];

export const X3_QUESTIONS: Question[] = arrangeAnswerKey(RAW_QUESTIONS, 'trend-3');
export const X3_LISTENING_QUESTIONS: Question[] = X3_QUESTIONS.filter((q) => q.part <= 4);
export const X3_READING_QUESTIONS: Question[] = X3_QUESTIONS.filter((q) => q.part >= 5);

export const X3_GROUPS: QuestionGroup[] = [
  ...X3_PART3.groups,
  ...X3_PART4.groups,
  ...X3_PART6.groups,
  ...X3_PART7_SINGLE.groups,
  ...X3_PART7_MULTI.groups,
];
