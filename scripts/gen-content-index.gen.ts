/**
 * Generates src/data/catalog-index.ts — the lightweight, metadata-only content
 * index the app loads at startup.
 *
 * The full lesson bodies (18 MB of curriculum) stay in per-level chunks that
 * `src/content/repository.ts` loads on demand. Screens read titles, levels,
 * counts and tags from the generated index, so the first paint never waits on
 * the whole library.
 *
 * Run with:
 *   NODE_OPTIONS=--experimental-vm-modules npx jest --testMatch '**\/scripts/*.gen.ts'
 *
 * The file is not named *.test.ts so a normal `npm test` never regenerates it.
 */
import fs from 'fs';
import path from 'path';

import { ensureLevel, getLoadedLevel } from '../src/content/repository';
import { ALL_DECKS, ALL_LESSONS, ALL_QUIZ_SETS, LESSON_NUMBER } from '../src/data/catalog';
import { CURRICULUM_LEVELS, newLevel } from '../src/data/curriculum/levels';

const LEVELS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

const OUT = path.join(__dirname, '..', 'src', 'data', 'catalog-index.ts');

function str(value: string | undefined | null): string {
  return JSON.stringify(value ?? '');
}

const LEVEL_TITLE = new Map(CURRICULUM_LEVELS.map((l) => [l.number, l.title] as const));

let CHUNK_LEVEL: Record<string, number> = {};
/** Display level for a lesson: teaching-order number of the chunk it lives in. */
function chunkLevelOf(id: string, fallback: number): number {
  const chunk = CHUNK_LEVEL[id];
  return chunk && chunk > 0 ? newLevel(chunk) : fallback;
}

test('generate src/data/catalog-index.ts', async () => {
  const lessonLevel: Record<string, number> = {};
  const quizLevel: Record<string, number> = {};

  for (const level of LEVELS) {
    await ensureLevel(level);
    const bundle = getLoadedLevel(level);
    if (!bundle) continue;
    for (const lesson of bundle.lessons) lessonLevel[lesson.id] = level;
    for (const quiz of bundle.quizzes) quizLevel[quiz.id] = level;
  }
  CHUNK_LEVEL = lessonLevel;

  const orphanLessons = ALL_LESSONS.filter((l) => lessonLevel[l.id] === undefined);
  const orphanQuizzes = ALL_QUIZ_SETS.filter((q) => quizLevel[q.id] === undefined);
  if (orphanLessons.length > 0) {
    throw new Error(
      `lessons not reachable through any level loader (${orphanLessons.length}): ` +
        orphanLessons.slice(0, 8).map((l) => l.id).join(', '),
    );
  }
  if (orphanQuizzes.length > 0) {
    throw new Error(
      `quiz sets not reachable through any level loader (${orphanQuizzes.length}): ` +
        orphanQuizzes.slice(0, 8).map((q) => q.id).join(', '),
    );
  }

  // Rows are positional tuples: key names would add ~200 KB of noise for no
  // runtime benefit, and the index module rebuilds typed objects from them.
  const lessonRows = ALL_LESSONS.map((lesson) =>
    '  [' +
    [
      str(lesson.id),
      String(LESSON_NUMBER.get(lesson.id) ?? 0),
      // The lesson's own level field is rewritten by the repository from the
      // index it is regenerating, so trust the loader that produced the chunk:
      // writing lesson.level back here is how 434 rows ended up labelled with
      // their position inside the level instead of the level itself.
      // Legacy lessons all live in chunk 0, but they keep their own display
      // level, so only a real chunk level (1-18) replaces the lesson's level.
      // The chunk a lesson lives in is its ORIGINAL level number; the app shows
      // teaching-order numbers. Convert here so the index, the home level cards
      // and the lesson lists all speak the same numbering, and the level name
      // is the one for the number actually written.
      String(chunkLevelOf(lesson.id, lesson.level)),
      str(lesson.unit),
      str(lesson.title),
      str(lesson.subtitle),
      str(lesson.subtitleAr),
      String(lesson.durationMin),
      String(lesson.sections.length),
      lesson.sections.some((s) => s.draft) ? '1' : '0',
      str(lesson.quizSetId),
str(lesson.summary),
      str(lesson.difficulty),
      JSON.stringify(lesson.competencyTags ?? []),
      JSON.stringify(lesson.domainIds ?? []),
      str(lesson.status),
    ].join(', ') +
    '],',
  );

  const quizRows = ALL_QUIZ_SETS.map((quiz) =>
    '  [' +
    [
      str(quiz.id),
      str(quiz.title),
      str(quiz.titleAr),
      // Mastery Expansion descriptions are generated prose repeated
      // 751 times; the full text ships with the runtime-generated set,
      // so the index row drops it to protect the entry bundle.
      str(quiz.id.startsWith('quiz-exp-') ? '' : quiz.description),
      // Arabic quiz description ships in the full quiz chunk; no index
      // consumer renders it, and its ~59 KB in the entry bundle is what
      // forced Drug Reference lazy. Keep the row shape, drop the prose.
      str(''),
      str(quiz.category),
      typeof quiz.level === 'number' ? String(quiz.level) : '-1',
      String(quiz.questions.length),
      String(quiz.questions.filter((q) => q.draft).length),
    ].join(', ') +
    '],',
  );

  const lessonLevelRows = ALL_LESSONS.map((l) => `  ${str(l.id)}: ${lessonLevel[l.id]},`);
  const quizLevelRows = ALL_QUIZ_SETS.map((q) => `  ${str(q.id)}: ${quizLevel[q.id]},`);

  const source = `// AUTO-GENERATED by scripts/gen-content-index.gen.ts — do not edit by hand.
// Metadata-only view of the curriculum: safe to import at startup.
// Full lesson bodies live in per-level chunks loaded by src/content/repository.ts.
import type { FlashcardDeck, Lesson, QuizSet } from './types';

export type LessonMeta = Omit<Lesson, 'sections'> & {
  /** Display order number, identical to the one the full catalog assigns. */
  number: number;
  sectionCount: number;
  hasDraft: boolean;
};

export type QuizSetMeta = Omit<QuizSet, 'questions'> & {
  questionCount: number;
  draftCount: number;
};

/** Positional rows: id, number, level, levelName, unit, title, subtitle, subtitleAr,
 * durationMin, sectionCount, hasDraft, quizSetId, summary, difficulty,
 * competencyTags, domainIds, status. */
type LessonRow = [
  string, number, number, string, string, string, string,
  number, number, number, string, string, string, string[], string[], string,
];

/** Level name by display level (deduplicated out of every row to keep the
 * entry bundle under the publish size limit). */
const LEVEL_NAMES: Record<number, string> = ${JSON.stringify(Object.fromEntries(LEVEL_TITLE))};

/** Positional rows: id, title, titleAr, description, descriptionAr, category,
 * level, questionCount, draftCount. */
type QuizRow = [string, string, string, string, string, string, number, number, number];

const LESSON_ROWS: LessonRow[] = [
${lessonRows.join('\n')}
];

const QUIZ_ROWS: QuizRow[] = [
${quizRows.join('\n')}
];

/** Every lesson, in the same order as the full catalog. */
export const LESSON_INDEX: LessonMeta[] = LESSON_ROWS.map((row) => {
  const meta: LessonMeta = {
    id: row[0],
    number: row[1],
    level: row[2],
    levelName: LEVEL_NAMES[row[2]] ?? '',
    unit: row[3],
    title: row[4],
    subtitle: row[5],
    durationMin: row[7],
    sectionCount: row[8],
    hasDraft: row[9] === 1,
  };
  if (row[6]) meta.subtitleAr = row[6];
  if (row[10]) meta.quizSetId = row[10];
  if (row[11]) meta.summary = row[11];
  if (row[12]) meta.difficulty = row[12] as LessonMeta['difficulty'];
  if (row[13].length) meta.competencyTags = row[13];
  if (row[14].length) meta.domainIds = row[14];
  if (row[15]) meta.status = row[15] as LessonMeta['status'];
  return meta;
});

/** Every quiz set, in the same order as the full catalog. */
export const QUIZ_INDEX: QuizSetMeta[] = QUIZ_ROWS.map((row) => {
  const meta: QuizSetMeta = {
    id: row[0],
    title: row[1],
    description: row[3],
    category: row[5],
    questionCount: row[7],
    draftCount: row[8],
  };
  if (row[2]) meta.titleAr = row[2];
  if (row[4]) meta.descriptionAr = row[4];
  if (row[6] >= 0) meta.level = row[6];
  return meta;
});

/** Flashcard decks (small enough to ship with the index). */
export const DECK_INDEX: FlashcardDeck[] = ${JSON.stringify(ALL_DECKS)};

/** Which lazily loaded chunk holds each lesson (0 = legacy content). */
export const LESSON_LEVEL: Record<string, number> = {
${lessonLevelRows.join('\n')}
};

/** Which lazily loaded chunk holds each quiz set (0 = legacy content). */
export const QUIZ_LEVEL: Record<string, number> = {
${quizLevelRows.join('\n')}
};

const lessonById = new Map(LESSON_INDEX.map((lesson) => [lesson.id, lesson]));
const quizById = new Map(QUIZ_INDEX.map((quiz) => [quiz.id, quiz]));

export function lessonMeta(id: string): LessonMeta | undefined {
  return lessonById.get(id);
}

export function quizMeta(id: string): QuizSetMeta | undefined {
  return quizById.get(id);
}

export function levelOfLesson(id: string): number | undefined {
  return LESSON_LEVEL[id];
}

export function levelOfQuiz(id: string): number | undefined {
  return QUIZ_LEVEL[id];
}

export const TOTAL_LESSONS = LESSON_INDEX.length;
export const TOTAL_QUIZ_SETS = QUIZ_INDEX.length;
export const TOTAL_QUESTIONS = QUIZ_INDEX.reduce((sum, quiz) => sum + quiz.questionCount, 0);
export const TOTAL_SECTIONS = LESSON_INDEX.reduce((sum, lesson) => sum + lesson.sectionCount, 0);
`;


  // Light index + summaries (bundle split): same rows minus summary /
  // status, so the entry bundle never ships the summary prose. The
  // runtime imports lessonIndex.ts everywhere; catalog-index.ts remains
  // the full reference the parity test (lessonIndex.test.ts) pins to.
  const lightLessonRows = ALL_LESSONS.map((lesson) =>
    '  [' +
    [
      str(lesson.id),
      String(LESSON_NUMBER.get(lesson.id) ?? 0),
      String(chunkLevelOf(lesson.id, lesson.level)),
      str(lesson.unit),
      str(lesson.title),
      str(lesson.subtitle),
      str(lesson.subtitleAr),
      String(lesson.durationMin),
      String(lesson.sections.length),
      lesson.sections.some((s) => s.draft) ? '1' : '0',
      str(lesson.quizSetId),
      str(lesson.difficulty),
      JSON.stringify(lesson.competencyTags ?? []),
      JSON.stringify(lesson.domainIds ?? []),
    ].join(', ') +
    '],',
  );
  const lightSource = [
    '// AUTO-GENERATED by scripts/gen-content-index.gen.ts — do not edit by hand.',
    '// NurseVerse V3 — LIGHT lesson index (751 lessons, metadata only).',
    '//',
    '// Bundle split (same pattern as specialtyIndex.ts): catalog-index.ts',
    '// carries every lesson summary (~157 KB of prose) plus status, and Metro',
    '// hoists a module shared by the eager tabs / Learn / LessonDetail and',
    '// many lazy screens into the entry bundle — so the summaries shipped on',
    '// first paint even though only lesson search (Curriculum) and the',
    '// body-system matcher (BodyMap) read them. This light index carries',
    '// every field the eager graph renders (id/number/level/unit/title/',
    '// subtitles/duration/sections/quiz link/difficulty/tags/domains, the',
    '// quiz + deck indexes and the chunk maps); summaries live in',
    '// lessonSummaries.ts behind the single async loader in',
    '// src/content/lessonSummaries.ts. lessonIndex.test.ts pins every field',
    '// here to catalog-index.ts, so the light index can never drift.',
    "import type { FlashcardDeck, Lesson, QuizSet } from './types';",
    '',
    "/** Lesson metadata without the summary prose / status (see header). */",
    "export type LessonLightMeta = Omit<Lesson, 'sections' | 'summary' | 'status'> & {",
    '  summary?: string;',
    "  status?: Lesson['status'];",
    '  /** Display order number, identical to the one the full catalog assigns. */',
    '  number: number;',
    '  sectionCount: number;',
    '  hasDraft: boolean;',
    '};',
    '',
    '/** Back-compat alias: summary/status are optional on Lesson, so light',
    ' * rows satisfy every existing LessonMeta consumer. */',
    'export type LessonMeta = LessonLightMeta;',
    '',
    "export type QuizSetMeta = Omit<QuizSet, 'questions'> & {",
    '  questionCount: number;',
    '  draftCount: number;',
    '};',
    '',
    '/** Positional rows: id, number, level, unit, title, subtitle, subtitleAr,',
    ' * durationMin, sectionCount, hasDraft, quizSetId, difficulty,',
    ' * competencyTags, domainIds. */',
    'type LessonRow = [',
    '  string, number, number, string, string, string, string,',
    '  number, number, number, string, string, string[], string[],',
    '];',
    '',
    '/** Level name by display level (deduplicated out of every row). */',
    `const LEVEL_NAMES: Record<number, string> = ${JSON.stringify(Object.fromEntries(LEVEL_TITLE))};`,
    '',
    '/** Positional rows: id, title, titleAr, description, descriptionAr, category,',
    ' * level, questionCount, draftCount. */',
    'type QuizRow = [string, string, string, string, string, string, number, number, number];',
    '',
    'const LESSON_ROWS: LessonRow[] = [',
    ...lightLessonRows,
    '];',
    '',
    'const QUIZ_ROWS: QuizRow[] = [',
    ...quizRows,
    '];',
    '',
    '/** Every lesson, in the same order as the full catalog. */',
    'export const LESSON_INDEX: LessonLightMeta[] = LESSON_ROWS.map((row) => {',
    '  const meta: LessonLightMeta = {',
    '    id: row[0],',
    '    number: row[1],',
    '    level: row[2],',
    "    levelName: LEVEL_NAMES[row[2]] ?? '',",
    '    unit: row[3],',
    '    title: row[4],',
    '    subtitle: row[5],',
    '    durationMin: row[7],',
    '    sectionCount: row[8],',
    '    hasDraft: row[9] === 1,',
    '  };',
    '  if (row[6]) meta.subtitleAr = row[6];',
    '  if (row[10]) meta.quizSetId = row[10];',
    "  if (row[11]) meta.difficulty = row[11] as LessonLightMeta['difficulty'];",
    '  if (row[12].length) meta.competencyTags = row[12];',
    '  if (row[13].length) meta.domainIds = row[13];',
    '  return meta;',
    '});',
    '',
    '/** Every quiz set, in the same order as the full catalog. */',
    'export const QUIZ_INDEX: QuizSetMeta[] = QUIZ_ROWS.map((row) => {',
    '  const meta: QuizSetMeta = {',
    '    id: row[0],',
    '    title: row[1],',
    '    description: row[3],',
    '    category: row[5],',
    '    questionCount: row[7],',
    '    draftCount: row[8],',
    '  };',
    '  if (row[2]) meta.titleAr = row[2];',
    '  if (row[4]) meta.descriptionAr = row[4];',
    '  if (row[6] >= 0) meta.level = row[6];',
    '  return meta;',
    '});',
    '',
    '/** Flashcard decks (small enough to ship with the index). */',
    `export const DECK_INDEX: FlashcardDeck[] = ${JSON.stringify(ALL_DECKS)};`,
    '',
    '/** Which lazily loaded chunk holds each lesson (0 = legacy content). */',
    'export const LESSON_LEVEL: Record<string, number> = {',
    ...lessonLevelRows,
    '};',
    '',
    '/** Which lazily loaded chunk holds each quiz set (0 = legacy content). */',
    'export const QUIZ_LEVEL: Record<string, number> = {',
    ...quizLevelRows,
    '};',
    '',
    'const lessonById = new Map(LESSON_INDEX.map((lesson) => [lesson.id, lesson]));',
    'const quizById = new Map(QUIZ_INDEX.map((quiz) => [quiz.id, quiz]));',
    '',
    'export function lessonMeta(id: string): LessonLightMeta | undefined {',
    '  return lessonById.get(id);',
    '}',
    '',
    'export function quizMeta(id: string): QuizSetMeta | undefined {',
    '  return quizById.get(id);',
    '}',
    '',
    'export function levelOfLesson(id: string): number | undefined {',
    '  return LESSON_LEVEL[id];',
    '}',
    '',
    'export function levelOfQuiz(id: string): number | undefined {',
    '  return QUIZ_LEVEL[id];',
    '}',
    '',
    'export const TOTAL_LESSONS = LESSON_INDEX.length;',
    'export const TOTAL_QUIZ_SETS = QUIZ_INDEX.length;',
    'export const TOTAL_QUESTIONS = QUIZ_INDEX.reduce((sum, quiz) => sum + quiz.questionCount, 0);',
    'export const TOTAL_SECTIONS = LESSON_INDEX.reduce((sum, lesson) => sum + lesson.sectionCount, 0);',
    '',
  ].join('\n');
  const lightOut = path.join(__dirname, '..', 'src', 'data', 'lessonIndex.ts');
  fs.writeFileSync(lightOut, lightSource, 'utf8');

  const summaryRows = ALL_LESSONS.filter((l) => l.summary).map(
    (l) => `  ${str(l.id)}: ${str(l.summary)},`,
  );
  const statusRows = ALL_LESSONS.filter((l) => l.status).map(
    (l) => `  ${str(l.id)}: ${str(l.status)},`,
  );
  const summariesSource = [
    '// AUTO-GENERATED by scripts/gen-content-index.gen.ts — do not edit by hand.',
    '// Lesson summary prose + status, split out of the entry bundle: only',
    '// lesson search (Curriculum) and the body-system matcher (BodyMap) read',
    '// summaries, so they load through the single async loader in',
    '// src/content/lessonSummaries.ts instead of shipping on first paint.',
    '// lessonIndex.test.ts pins every entry to catalog-index.ts.',
    '',
    '/** Summary prose by lesson id (lessons without one are absent). */',
    'export const LESSON_SUMMARIES: Record<string, string> = {',
    ...summaryRows,
    '};',
    '',
    '/** Publication status by lesson id (lessons without one are absent). */',
    'export const LESSON_STATUSES: Record<string, string> = {',
    ...statusRows,
    '};',
    '',
  ].join('\n');
  const summariesOut = path.join(__dirname, '..', 'src', 'data', 'lessonSummaries.ts');
  fs.writeFileSync(summariesOut, summariesSource, 'utf8');

  fs.writeFileSync(OUT, source, 'utf8');

  // eslint-disable-next-line no-console
  console.log(
    `wrote ${OUT}: ${ALL_LESSONS.length} lessons, ${ALL_QUIZ_SETS.length} quiz sets, ` +
      `${ALL_DECKS.length} decks, ${(source.length / 1024).toFixed(0)} KB`,
  );
});
