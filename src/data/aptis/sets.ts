import type { AptisObjectiveSkill, ObjectivePage, ObjectiveSet } from '../../types/aptis';
import { LESSON_SETS } from './lessons';
import { APTIS_SET_1 } from './set1';
import { APTIS_SET_2 } from './set2';
import { APTIS_SET_3 } from './set3';

export const APTIS_SETS: ObjectiveSet[] = [APTIS_SET_1, APTIS_SET_2, APTIS_SET_3];

/** Tìm cả trong câu luyện của bài học, để mở lại được lượt làm cũ từ lịch sử. */
export const findSet = (id: string): ObjectiveSet | undefined =>
  APTIS_SETS.find((s) => s.id === id) ?? LESSON_SETS.find((s) => s.id === id);

export function getPages(set: ObjectiveSet, skill: AptisObjectiveSkill, part?: number): ObjectivePage[] {
  return part ? set[skill].filter((p) => p.part === part) : set[skill];
}
