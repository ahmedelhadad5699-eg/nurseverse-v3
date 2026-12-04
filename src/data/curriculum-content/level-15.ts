// NurseVerse V3 — Stage C full lesson content, Level 15
// (Perioperative, Oncology, Palliative & Rehabilitation Nursing), NV-L15-001..040.
//
// English first with Arabic under every section, four sections per lesson,
// 12 NCLEX-style questions per lesson — the same shape as Level 1
// (curriculum-content/level-01.ts, quizzes-level-01.ts). Lesson metadata
// (title, summary, objectives, domains, difficulty) is merged from the
// canonical index in ../curriculum/level-15.ts by content-builder.ts.
// Standards are cited as "aligned to, not certified by".
import { buildLevel } from './content-builder';
import type { AuthoredLesson } from './content-builder';
import { LEVEL_15_LESSONS } from '../curriculum/level-15';

const AUTHORED: AuthoredLesson[] = [
];

const built = buildLevel(AUTHORED, LEVEL_15_LESSONS);

/** Full lesson content for Level 15 (NV-L15-001..). */
export const LEVEL_15_CONTENT = built.lessons;

/** The 12-question NCLEX-style bank that matches LEVEL_15_CONTENT. */
export const LEVEL_15_QUIZZES = built.quizzes;
