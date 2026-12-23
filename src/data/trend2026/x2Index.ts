import type { Question, QuestionGroup } from '../../types/toeic';
import { arrangeAnswerKey } from './builders';
import { X2_PART1, X2_PART2 } from './x2Part12';
import { X2_PART3 } from './x2Part3';
import { X2_PART4 } from './x2Part4';
import { X2_PART5, X2_PART6 } from './x2Part56';
import { X2_PART7_SINGLE } from './x2Part7a';
import { X2_PART7_MULTI } from './x2Part7b';

/**
 * Đề Xu Hướng 2026 #2 — đề Full 200 câu NGUYÊN BẢN (tự soạn), bám cấu trúc đề TOEIC L&R hiện hành:
 * Part 1: 6 • Part 2: 25 • Part 3: 39 • Part 4: 30 • Part 5: 30 • Part 6: 16 • Part 7: 54.
 * Không sao chép đề ETS hay đề của trang khác.
 */
const RAW_QUESTIONS: Question[] = [
  ...X2_PART1,
  ...X2_PART2,
  ...X2_PART3.questions,
  ...X2_PART4.questions,
  ...X2_PART5,
  ...X2_PART6.questions,
  ...X2_PART7_SINGLE.questions,
  ...X2_PART7_MULTI.questions,
];

export const X2_QUESTIONS: Question[] = arrangeAnswerKey(RAW_QUESTIONS, 'trend-2');
export const X2_LISTENING_QUESTIONS: Question[] = X2_QUESTIONS.filter((q) => q.part <= 4);
export const X2_READING_QUESTIONS: Question[] = X2_QUESTIONS.filter((q) => q.part >= 5);

export const X2_GROUPS: QuestionGroup[] = [
  ...X2_PART3.groups,
  ...X2_PART4.groups,
  ...X2_PART6.groups,
  ...X2_PART7_SINGLE.groups,
  ...X2_PART7_MULTI.groups,
];
