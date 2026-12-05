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

type LevelBundle = { lessons: Lesson[]; quizzes: QuizSet[] };

/** One loader per level. Each returns that level's lessons and quiz sets. */
const LOADERS: Record<number, () => Promise<LevelBundle>> = {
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
      cache.set(level, bundle);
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

/** Look up a lesson from the loaded levels first, then from the static catalog. */
export function findLesson(id: string): Lesson | undefined {
  const cached = fromCache<Lesson>((b) => b.lessons, (l) => l.id === id);
  if (cached) return cached;
  // Lazy require keeps the catalog out of this module's eager graph.
  const catalog = require('../data/catalog') as typeof import('../data/catalog');
  return catalog.getLessonById(id);
}

/** Look up a quiz set from the loaded levels first, then from the static catalog. */
export function findQuizSet(id: string): QuizSet | undefined {
  const cached = fromCache<QuizSet>((b) => b.quizzes, (q) => q.id === id);
  if (cached) return cached;
  const catalog = require('../data/catalog') as typeof import('../data/catalog');
  return catalog.getQuizSetById(id);
}

/** Every level number that has a loader. */
export const LEVEL_NUMBERS = Object.keys(LOADERS)
  .map(Number)
  .sort((a, b) => a - b);

/** Test hook: drop everything from the cache. */
export function resetContentCache(): void {
  cache.clear();
  pending.clear();
}
