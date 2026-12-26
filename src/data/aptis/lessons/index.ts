import type { AptisLesson, ObjectiveSet } from '../../../types/aptis';
import { CORE_LESSONS } from './core';
import { LISTENING_LESSONS } from './listening';
import { READING_LESSONS } from './reading';
import { SPEAKING_LESSONS } from './speaking';
import { WRITING_LESSONS } from './writing';

/** 18 bài học ngắn theo dạng câu của Aptis Advanced. Bài nào làm buổi nào: xem APTIS_DAYS. */
export const APTIS_LESSONS: AptisLesson[] = [
  ...READING_LESSONS,
  ...LISTENING_LESSONS,
  ...CORE_LESSONS,
  ...WRITING_LESSONS,
  ...SPEAKING_LESSONS,
];

export const getAptisLesson = (id?: string): AptisLesson | undefined => APTIS_LESSONS.find((l) => l.id === id);

/** Câu luyện của bài học lưu vào lịch sử như một lượt làm đề, nhưng không tính vào điểm từng kỹ năng. */
export const LESSON_SETS: ObjectiveSet[] = APTIS_LESSONS.flatMap((l) => (l.practice ? [l.practice] : []));
export const isLessonSet = (setId: string) => LESSON_SETS.some((s) => s.id === setId);
