// NurseVerse V3 — Stage C full lesson content, Level 01 lessons 006-030 (Nursing Foundations).
// English first with Arabic under every section, four sections per lesson,
// 12 NCLEX-style questions per lesson, same shape as Levels 7-18. Metadata is
// merged from the canonical index by content-builder.ts. Standards are cited
// as "aligned to, not certified by".
import { buildLevel } from './content-builder';
import type { AuthoredLesson } from './content-builder';
import { LEVEL_01_LESSONS } from '../curriculum/level-01';

const AUTHORED: AuthoredLesson[] = [
// @@APPEND
];

const built = buildLevel(AUTHORED, LEVEL_01_LESSONS.slice(5));

/** Lesson content for Level 01 lessons 006-030 (Nursing Foundations). */
export const LEVEL_01_EXT_CONTENT = built.lessons;

/** The 12-question NCLEX-style banks that match LEVEL_01_EXT_CONTENT. */
export const LEVEL_01_EXT_QUIZZES = built.quizzes;
