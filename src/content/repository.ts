// Content repository: the single entry point screens use to reach lesson and
// quiz content. Today the heavy level modules are still imported statically by
// `src/data/catalog.ts`; this module is the seam that lets each level become a
// lazily loaded chunk (Phase 1 of the V4 upgrade) without touching screens.
//
// Contract:
//   await ensureLevel(8)            // load level 8 content into the cache
//   findLesson('NV-L08-026')        // read from the cache (or the catalog)
//   findQuizSet('quiz-NV-L08-026')  // read from the cache (or the catalog)

import type { Lesson, QuizSet } from '../data/types';
import { LESSON_INDEX, QUIZ_INDEX, levelOfLesson, levelOfQuiz } from '../data/catalog-index';

type LevelBundle = { lessons: Lesson[]; quizzes: QuizSet[] };

/**
 * One loader per chunk. 0 is the legacy hand-written content, 1..18 are the
 * curriculum levels. Each returns that chunk's lessons and quiz sets.
 */
const LOADERS: Record<number, () => Promise<LevelBundle>> = {
  0: async () => {
    const mod = await import('../data/legacy-bundle');
    return mod.legacyBundle();
  },
  1: async () => {
    const [content, quizzes, ext] = await Promise.all([
      import('../data/curriculum-content/level-01'),
      import('../data/curriculum-content/quizzes-level-01'),
      import('../data/curriculum-content/level-01-ext'),
    ]);
    return {
      lessons: [...content.LEVEL_01_CONTENT_WAVE1, ...ext.LEVEL_01_EXT_CONTENT],
      quizzes: [...quizzes.LEVEL_01_QUIZZES_WAVE1, ...ext.LEVEL_01_EXT_QUIZZES],
    };
  },
  2: async () => {
    const mod = await import('../data/curriculum-content/level-02');
    return { lessons: mod.LEVEL_02_CONTENT, quizzes: mod.LEVEL_02_QUIZZES };
  },
  3: async () => {
    const mod = await import('../data/curriculum-content/level-03');
    return { lessons: mod.LEVEL_03_CONTENT, quizzes: mod.LEVEL_03_QUIZZES };
  },
  4: async () => {
    const [content, quizzes] = await Promise.all([
      import('../data/curriculum-content/level-04'),
      import('../data/curriculum-content/quizzes-level-04'),
    ]);
    return { lessons: content.LEVEL_04_CONTENT, quizzes: quizzes.LEVEL_04_QUIZZES };
  },
  5: async () => {
    const [content, quizzes] = await Promise.all([
      import('../data/curriculum-content/level-05'),
      import('../data/curriculum-content/quizzes-level-05'),
    ]);
    return { lessons: content.LEVEL_05_CONTENT, quizzes: quizzes.LEVEL_05_QUIZZES };
  },
  6: async () => {
    const [content, quizzes] = await Promise.all([
      import('../data/curriculum-content/level-06'),
      import('../data/curriculum-content/quizzes-level-06'),
    ]);
    return { lessons: content.LEVEL_06_CONTENT, quizzes: quizzes.LEVEL_06_QUIZZES };
  },
  7: async () => {
    const [content, quizzes] = await Promise.all([
      import('../data/curriculum-content/level-07'),
      import('../data/curriculum-content/quizzes-level-07'),
    ]);
    return { lessons: content.LEVEL_07_CONTENT, quizzes: quizzes.LEVEL_07_QUIZZES };
  },
  8: async () => {
    const [content, quizzes] = await Promise.all([
      import('../data/curriculum-content/level-08'),
      import('../data/curriculum-content/quizzes-level-08'),
    ]);
    return { lessons: content.LEVEL_08_CONTENT, quizzes: quizzes.LEVEL_08_QUIZZES };
  },
  9: async () => {
    const [content, quizzes] = await Promise.all([
      import('../data/curriculum-content/level-09'),
      import('../data/curriculum-content/quizzes-level-09'),
    ]);
    return { lessons: content.LEVEL_09_CONTENT, quizzes: quizzes.LEVEL_09_QUIZZES };
  },
  10: async () => {
    const [content, quizzes] = await Promise.all([
      import('../data/curriculum-content/level-10'),
      import('../data/curriculum-content/quizzes-level-10'),
    ]);
    return { lessons: content.LEVEL_10_CONTENT, quizzes: quizzes.LEVEL_10_QUIZZES };
  },
  11: async () => {
    const [content, quizzes] = await Promise.all([
      import('../data/curriculum-content/level-11'),
      import('../data/curriculum-content/quizzes-level-11'),
    ]);
    return { lessons: content.LEVEL_11_CONTENT, quizzes: quizzes.LEVEL_11_QUIZZES };
  },
  12: async () => {
    const [content, quizzes] = await Promise.all([
      import('../data/curriculum-content/level-12'),
      import('../data/curriculum-content/quizzes-level-12'),
    ]);
    return { lessons: content.LEVEL_12_CONTENT, quizzes: quizzes.LEVEL_12_QUIZZES };
  },
  13: async () => {
    const mod = await import('../data/curriculum-content/level-13');
    return { lessons: mod.LEVEL_13_CONTENT, quizzes: mod.LEVEL_13_QUIZZES };
  },
  14: async () => {
    const mod = await import('../data/curriculum-content/level-14');
    return { lessons: mod.LEVEL_14_CONTENT, quizzes: mod.LEVEL_14_QUIZZES };
  },
  15: async () => {
    const mod = await import('../data/curriculum-content/level-15');
    return { lessons: mod.LEVEL_15_CONTENT, quizzes: mod.LEVEL_15_QUIZZES };
  },
  16: async () => {
    const mod = await import('../data/curriculum-content/level-16');
    return { lessons: mod.LEVEL_16_CONTENT, quizzes: mod.LEVEL_16_QUIZZES };
  },
  17: async () => {
    const mod = await import('../data/curriculum-content/level-17');
    return { lessons: mod.LEVEL_17_CONTENT, quizzes: mod.LEVEL_17_QUIZZES };
  },
  18: async () => {
    const mod = await import('../data/curriculum-content/level-18');
    return { lessons: mod.LEVEL_18_CONTENT, quizzes: mod.LEVEL_18_QUIZZES };
  },
};

const cache = new Map<number, LevelBundle>();
const pending = new Map<number, Promise<void>>();

/** Lessons and quiz sets of a level, once it has been loaded. */
export function getLoadedLevel(level: number): LevelBundle | undefined {
  return cache.get(level);
}

export function isLevelLoaded(level: number): boolean {
  return cache.has(level);
}

/** Put a level's content in the cache directly (used by tests and by loaders). */
export function registerLevel(level: number, bundle: LevelBundle): void {
  cache.set(level, bundle);
}

/** Load one level's content into the cache. Safe to call repeatedly. */
export async function ensureLevel(level: number): Promise<void> {
  if (cache.has(level)) return;
  const inFlight = pending.get(level);
  if (inFlight) return inFlight;
  const loader = LOADERS[level];
  if (!loader) return;
  const job = loader()
    .then((bundle) => {
      cache.set(level, normalize(level, bundle));
    })
    .finally(() => {
      pending.delete(level);
    });
  pending.set(level, job);
  return job;
}

/** Load several levels at once (used by library-wide search). */
export async function ensureLevels(levels: number[]): Promise<void> {
  await Promise.all(Array.from(new Set(levels)).map((level) => ensureLevel(level)));
}

function fromCache<T>(
  pick: (bundle: LevelBundle) => T[] | undefined,
  match: (item: T) => boolean,
): T | undefined {
  for (const bundle of cache.values()) {
    const found = pick(bundle)?.find(match);
    if (found) return found;
  }
  return undefined;
}

/**
 * Loaded bundles carry the level numbers the generated index records, so a
 * lazily loaded lesson matches the same level its list entry showed.
 */
function normalize(level: number, bundle: LevelBundle): LevelBundle {
  const lessonMeta = new Map(LESSON_INDEX.map((meta) => [meta.id, meta]));
  const quizMeta = new Map(QUIZ_INDEX.map((meta) => [meta.id, meta]));
  return {
    lessons: bundle.lessons.map((lesson) => {
      const meta = lessonMeta.get(lesson.id);
      if (!meta) return lesson;
      return { ...lesson, level: meta.level, levelName: meta.levelName };
    }),
    quizzes: bundle.quizzes.map((quiz) => {
      const meta = quizMeta.get(quiz.id);
      if (!meta || typeof meta.level !== 'number') return quiz;
      return { ...quiz, level: meta.level };
    }),
  };
}

/** Look up a lesson that has already been loaded (no network, no chunk fetch). */
export function findLesson(id: string): Lesson | undefined {
  return fromCache<Lesson>((b) => b.lessons, (l) => l.id === id);
}

/** Look up a quiz set that has already been loaded. */
export function findQuizSet(id: string): QuizSet | undefined {
  return fromCache<QuizSet>((b) => b.quizzes, (q) => q.id === id);
}

/** Load the chunk that holds this lesson, then return the full lesson. */
export async function loadLesson(id: string): Promise<Lesson | undefined> {
  const level = levelOfLesson(id);
  if (level !== undefined) await ensureLevel(level);
  return findLesson(id);
}

/** Load the chunk that holds this quiz set, then return it with its questions. */
export async function loadQuizSet(id: string): Promise<QuizSet | undefined> {
  const level = levelOfQuiz(id);
  if (level !== undefined) await ensureLevel(level);
  return findQuizSet(id);
}

/** Chunk 0 holds the legacy hand-written content, outside the 18 levels. */
export const LEGACY_CHUNK = 0;

/** Load every chunk (search, tutor retrieval, owner stats). */
export async function loadAllContent(): Promise<LevelBundle> {
  await ensureLevels([LEGACY_CHUNK, ...LEVEL_NUMBERS]);
  const lessons: Lesson[] = [];
  const quizzes: QuizSet[] = [];
  for (const level of [LEGACY_CHUNK, ...LEVEL_NUMBERS]) {
    const bundle = cache.get(level);
    if (!bundle) continue;
    lessons.push(...bundle.lessons);
    quizzes.push(...bundle.quizzes);
  }
  return { lessons, quizzes };
}

/** Every curriculum level that has a loader (1..18). */
export const LEVEL_NUMBERS = Object.keys(LOADERS)
  .map(Number)
  .filter((level) => level > 0)
  .sort((a, b) => a - b);

/** Test hook: drop everything from the cache. */
export function resetContentCache(): void {
  cache.clear();
  pending.clear();
}
