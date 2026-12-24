import type { AptisObjectiveSkill, ObjectivePage, ObjectiveSet } from '../../types/aptis';
import { APTIS_SET_1 } from './set1';
import { APTIS_SET_2 } from './set2';

export const APTIS_SETS: ObjectiveSet[] = [APTIS_SET_1, APTIS_SET_2];

export function getPages(set: ObjectiveSet, skill: AptisObjectiveSkill, part?: number): ObjectivePage[] {
  return part ? set[skill].filter((p) => p.part === part) : set[skill];
}
