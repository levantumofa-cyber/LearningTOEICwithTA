import type { Question, QuestionGroup } from '../../types/toeic';
import { arrangeAnswerKey } from './builders';
import { X1_PART1, X1_PART2 } from './x1Part12';
import { X1_PART3 } from './x1Part3';
import { X1_PART4 } from './x1Part4';
import { X1_PART5, X1_PART6 } from './x1Part56';
import { X1_PART7_SINGLE } from './x1Part7a';
import { X1_PART7_MULTI } from './x1Part7b';

/**
 * Đề Xu Hướng 2026 #1 — đề Full 200 câu NGUYÊN BẢN (tự soạn), bám cấu trúc đề TOEIC L&R hiện hành:
 * Part 1: 6 • Part 2: 25 • Part 3: 39 • Part 4: 30 • Part 5: 30 • Part 6: 16 • Part 7: 54.
 * Không sao chép đề ETS hay đề của trang khác.
 */
const RAW_QUESTIONS: Question[] = [
  ...X1_PART1,
  ...X1_PART2,
  ...X1_PART3.questions,
  ...X1_PART4.questions,
  ...X1_PART5,
  ...X1_PART6.questions,
  ...X1_PART7_SINGLE.questions,
  ...X1_PART7_MULTI.questions,
];

export const X1_QUESTIONS: Question[] = arrangeAnswerKey(RAW_QUESTIONS, 'trend-1');
export const X1_LISTENING_QUESTIONS: Question[] = X1_QUESTIONS.filter((q) => q.part <= 4);
export const X1_READING_QUESTIONS: Question[] = X1_QUESTIONS.filter((q) => q.part >= 5);

export const X1_GROUPS: QuestionGroup[] = [
  ...X1_PART3.groups,
  ...X1_PART4.groups,
  ...X1_PART6.groups,
  ...X1_PART7_SINGLE.groups,
  ...X1_PART7_MULTI.groups,
];
