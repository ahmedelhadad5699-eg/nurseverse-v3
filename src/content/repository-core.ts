// Shared content repository logic. `repository.ts` (native/bundled build) and
// `repository.web.ts` (web build, chunks fetched as JSON) both bind this factory
// to their own chunk loader, so the caching, lookup and level-metadata rules stay
// in one place.
import type { Lesson, QuizSet } from '../data/types';
import { LESSON_INDEX, QUIZ_INDEX, levelOfLesson, levelOfQuiz } from '../data/catalog-index';

export type LevelBundle = { lessons: Lesson[]; quizzes: QuizSet[] };

export function createRepository(loaders: Record<number, () => Promise<LevelBundle>>) {
const cache = new Map<number, LevelBundle>();
const pending = new Map<number, Promise<boolean>>();

/** Lessons and quiz sets of a level, once it has been loaded. */
function getLoadedLevel(level: number): LevelBundle | undefined {
  return cache.get(level);
}

function isLevelLoaded(level: number): boolean {
  return cache.has(level);
}

/** Put a level's content in the cache directly (used by tests and by loaders). */
function registerLevel(level: number, bundle: LevelBundle): void {
  cache.set(level, bundle);
}

/** Load one level's content into the cache. Safe to call repeatedly. */
async function ensureLevel(level: number): Promise<boolean> {
  if (cache.has(level)) return true;
  const inFlight = pending.get(level);
  if (inFlight) return inFlight;
  const loader = loaders[level];
  if (!loader) return false;
  const job = loader()
    .then((bundle) => {
      cache.set(level, normalize(level, bundle));
      return true;
    })
    .catch(() => {
      // Phase 8: a failed chunk (offline, HTTP error) is NOT cached as
      // an empty level. The next call retries, so reconnecting and
      // reopening the lesson works without restarting the app.
      return false;
    })
    .finally(() => {
      pending.delete(level);
    });
  pending.set(level, job);
  return job;
}

/** Load several levels at once (used by library-wide search). */
async function ensureLevels(levels: number[]): Promise<void> {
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
function findLesson(id: string): Lesson | undefined {
  return fromCache<Lesson>((b) => b.lessons, (l) => l.id === id);
}

/** Look up a quiz set that has already been loaded. */
function findQuizSet(id: string): QuizSet | undefined {
  return fromCache<QuizSet>((b) => b.quizzes, (q) => q.id === id);
}

/** Load the chunk that holds this lesson, then return the full lesson. */
async function loadLesson(id: string): Promise<Lesson | undefined> {
  const level = levelOfLesson(id);
  if (level !== undefined) await ensureLevel(level);
  return findLesson(id);
}

/** Load the chunk that holds this quiz set, then return it with its questions. */
async function loadQuizSet(id: string): Promise<QuizSet | undefined> {
  const level = levelOfQuiz(id);
  if (level !== undefined) await ensureLevel(level);
  return findQuizSet(id);
}

/** Chunk 0 holds the legacy hand-written content, outside the 18 levels. */
const LEGACY_CHUNK = 0;

/** Load every chunk (search, tutor retrieval, owner stats). */
async function loadAllContent(): Promise<LevelBundle> {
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

/** Test hook: drop everything from the cache. */
function resetContentCache(): void {
  cache.clear();
  pending.clear();
}

  const LEVEL_NUMBERS = Object.keys(loaders)
    .map(Number)
    .filter((level) => level > 0)
    .sort((a, b) => a - b);

  return {
    getLoadedLevel,
    isLevelLoaded,
    registerLevel,
    ensureLevel,
    ensureLevels,
    normalize,
    findLesson,
    findQuizSet,
    loadLesson,
    loadQuizSet,
    loadAllContent,
    resetContentCache,
    LEVEL_NUMBERS,
  };
}

export type ContentRepository = ReturnType<typeof createRepository>;
