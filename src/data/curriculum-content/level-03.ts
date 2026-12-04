// NurseVerse V3 — Stage C full lesson content, Level 03 (Microbiology, Immunology and Infection Prevention).
// English first with Arabic under every section, four sections per lesson,
// 12 NCLEX-style questions per lesson, same shape as Levels 7-18. Metadata is
// merged from the canonical index by content-builder.ts. Standards are cited
// as "aligned to, not certified by".
import { buildLevel } from './content-builder';
import type { AuthoredLesson } from './content-builder';
import { LEVEL_03_LESSONS } from '../curriculum/level-03';

const AUTHORED: AuthoredLesson[] = [
// @@APPEND
];

const built = buildLevel(AUTHORED, LEVEL_03_LESSONS);

/** Lesson content for Level 03 (Microbiology, Immunology and Infection Prevention). */
export const LEVEL_03_CONTENT = built.lessons;

/** The 12-question NCLEX-style banks that match LEVEL_03_CONTENT. */
export const LEVEL_03_QUIZZES = built.quizzes;
