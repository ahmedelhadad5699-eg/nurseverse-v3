// NurseVerse V3 — curriculum index (Master Command Stage A).
//
// Aggregates the 18 per-level metadata files into one index:
// 18 levels, 36 domains, 680 lesson records (status 'draft').
// ⚠️ The Master Command text claims 718 lessons, but its own §3 table
// sums to 680 — see levels.ts for the verified discrepancy. The index
// follows the per-level table exactly; the 38-lesson gap needs a product
// decision, not a silent fix.
// This is an INDEX, not content: full lesson content is written in
// Stage C, in batches, against the stable NV-Lxx-yyy ids here.
// Never renumber ids — later stages reference them.
import type { CurriculumLesson } from '../types';
import { CONTENT_DOMAINS } from './domains';
import { CURRICULUM_LEVELS, TOTAL_CURRICULUM_LESSONS } from './levels';
import { LEVEL_01_LESSONS } from './level-01';
import { LEVEL_02_LESSONS } from './level-02';
import { LEVEL_03_LESSONS } from './level-03';
import { LEVEL_04_LESSONS } from './level-04';
import { LEVEL_05_LESSONS } from './level-05';
import { LEVEL_06_LESSONS } from './level-06';
import { LEVEL_07_LESSONS } from './level-07';
import { LEVEL_08_LESSONS } from './level-08';
import { LEVEL_09_LESSONS } from './level-09';
import { LEVEL_10_LESSONS } from './level-10';
import { LEVEL_11_LESSONS } from './level-11';
import { LEVEL_12_LESSONS } from './level-12';
import { LEVEL_13_LESSONS } from './level-13';
import { LEVEL_14_LESSONS } from './level-14';
import { LEVEL_15_LESSONS } from './level-15';
import { LEVEL_16_LESSONS } from './level-16';
import { LEVEL_17_LESSONS } from './level-17';
import { LEVEL_18_LESSONS } from './level-18';

export { CONTENT_DOMAINS, CURRICULUM_LEVELS, TOTAL_CURRICULUM_LESSONS };

export const CURRICULUM_LESSONS: CurriculumLesson[] = [
  ...LEVEL_01_LESSONS,
  ...LEVEL_02_LESSONS,
  ...LEVEL_03_LESSONS,
  ...LEVEL_04_LESSONS,
  ...LEVEL_05_LESSONS,
  ...LEVEL_06_LESSONS,
  ...LEVEL_07_LESSONS,
  ...LEVEL_08_LESSONS,
  ...LEVEL_09_LESSONS,
  ...LEVEL_10_LESSONS,
  ...LEVEL_11_LESSONS,
  ...LEVEL_12_LESSONS,
  ...LEVEL_13_LESSONS,
  ...LEVEL_14_LESSONS,
  ...LEVEL_15_LESSONS,
  ...LEVEL_16_LESSONS,
  ...LEVEL_17_LESSONS,
  ...LEVEL_18_LESSONS,
];

export function getCurriculumLessonById(id: string): CurriculumLesson | undefined {
  return CURRICULUM_LESSONS.find((lesson) => lesson.id === id);
}

export function curriculumLessonsByLevel(level: number): CurriculumLesson[] {
  return CURRICULUM_LESSONS.filter((lesson) => lesson.level === level);
}

export function curriculumLessonsByDomain(domainId: string): CurriculumLesson[] {
  return CURRICULUM_LESSONS.filter((lesson) => lesson.domainIds.includes(domainId));
}

/** Lessons whose primary domain is the given domain. */
export function curriculumPrimaryLessonsByDomain(domainId: string): CurriculumLesson[] {
  return CURRICULUM_LESSONS.filter((lesson) => lesson.domainIds[0] === domainId);
}

/** Per-level counts from the index (must equal the §3 table). */
export function curriculumLevelCounts(): { level: number; levelId: string; title: string; total: number }[] {
  return CURRICULUM_LEVELS.map((level) => ({
    level: level.number,
    levelId: level.id,
    title: level.title,
    total: curriculumLessonsByLevel(level.number).length,
  }));
}
