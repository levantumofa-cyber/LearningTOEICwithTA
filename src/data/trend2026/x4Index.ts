import type { Question, QuestionGroup } from '../../types/toeic';
import { arrangeAnswerKey } from './builders';
import { X4_PART1, X4_PART2 } from './x4Part12';
import { X4_PART3 } from './x4Part3';
import { X4_PART4 } from './x4Part4';
import { X4_PART5, X4_PART6 } from './x4Part56';
import { X4_PART7_SINGLE } from './x4Part7a';
import { X4_PART7_MULTI } from './x4Part7b';

/**
 * Đề Xu Hướng 2026 #4 — đề Full 200 câu NGUYÊN BẢN (tự soạn), bám cấu trúc đề TOEIC L&R hiện hành:
 * Part 1: 6 • Part 2: 25 • Part 3: 39 • Part 4: 30 • Part 5: 30 • Part 6: 16 • Part 7: 54.
 * Không sao chép đề ETS hay đề của trang khác.
 */
const RAW_QUESTIONS: Question[] = [
  ...X4_PART1,
  ...X4_PART2,
  ...X4_PART3.questions,
  ...X4_PART4.questions,
  ...X4_PART5,
  ...X4_PART6.questions,
  ...X4_PART7_SINGLE.questions,
  ...X4_PART7_MULTI.questions,
];

export const X4_QUESTIONS: Question[] = arrangeAnswerKey(RAW_QUESTIONS, 'trend-4');
export const X4_LISTENING_QUESTIONS: Question[] = X4_QUESTIONS.filter((q) => q.part <= 4);
export const X4_READING_QUESTIONS: Question[] = X4_QUESTIONS.filter((q) => q.part >= 5);

export const X4_GROUPS: QuestionGroup[] = [
  ...X4_PART3.groups,
  ...X4_PART4.groups,
  ...X4_PART6.groups,
  ...X4_PART7_SINGLE.groups,
  ...X4_PART7_MULTI.groups,
];
