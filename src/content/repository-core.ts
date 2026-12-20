// Shared content repository logic. `repository.ts` (native/bundled build) and
// `repository.web.ts` (web build, chunks fetched as JSON) both bind this factory
// to their own chunk loader, so the caching, lookup and level-metadata rules stay
// in one place.
import type { Lesson, QuizSet } from '../data/types';
import { LESSON_INDEX, QUIZ_INDEX, levelOfLesson, levelOfQuiz } from '../data/lessonIndex';
import { balancedQuizSet } from '../data/questionAudit';
import { expansionSetsForLessons, isExpansionSetId } from '../data/questionExpansion';
import { enrichLessonQuality } from './contentQuality';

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
    // Test hook only: registers verbatim (production loads go through
    // ensureLevel -> normalize). Callers registering catalog copies are
    // already balanced/enriched at catalog load.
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
   * The single content-load point every runtime surface inherits from
   * (native loaders and web JSON chunks both pass through here):
   *  - level numbers from the generated index, so a lazily loaded lesson
   *    matches the same level its list entry showed;
   *  - quiz answer-position balancing (balancedQuizSet) — applied here
   *    only, so QuizRunner, adaptive ordering, Review, Exam and retrieval
   *    all render and grade the identical option order. Persisted quiz
   *    attempts store no option indexes, so nothing stored can mis-grade
   *    (see questionAudit header; the diagnostic bank is separate and
   *    deliberately untouched);
   *  - lesson quality enrichment (enrichLessonQuality): derivable §5
   *    fields filled verbatim from the lesson + its linked quiz set in
   *    this bundle. A lesson whose quiz set lives in another chunk still
   *    gets keyConcepts/commonMistakes/safetyAlerts; only quizQuestionIds
   *    waits for the catalog copy, which enriches with the full bank.
   * Both transforms are idempotent, so re-registering an already
   * normalized bundle (tests, catalog copies) changes nothing.
   */
  function normalize(level: number, bundle: LevelBundle): LevelBundle {
    const lessonMeta = new Map(LESSON_INDEX.map((meta) => [meta.id, meta]));
    const quizMeta = new Map(QUIZ_INDEX.map((meta) => [meta.id, meta]));
    const quizzes = bundle.quizzes
      .filter((quiz) => !isExpansionSetId(quiz.id))
      .map((quiz) => {
        const meta = quizMeta.get(quiz.id);
        const leveled =
          meta && typeof meta.level === 'number' ? { ...quiz, level: meta.level } : quiz;
        return Array.isArray(leveled.questions) &&
          leveled.questions.every((q) => Array.isArray(q.options))
          ? balancedQuizSet(leveled)
          : leveled;
      });
    const quizById = new Map(quizzes.map((quiz) => [quiz.id, quiz]));
    const lessons = bundle.lessons.map((lesson) => {
      const meta = lessonMeta.get(lesson.id);
      const leveled = meta ? { ...lesson, level: meta.level, levelName: meta.levelName } : lesson;
      return Array.isArray(leveled.sections)
        ? enrichLessonQuality(
            leveled,
            leveled.quizSetId ? (quizById.get(leveled.quizSetId) ?? null) : null,
          ).lesson
        : leveled;
    });
    // Mastery Expansion (2026-12-11): generate this chunk's expansion
    // sets from its own lessons (identical to the catalog copy), so the
    // 26,770-question bank ships with zero extra content-chunk bytes.
    // Any expansion set already in the bundle is dropped above and
    // regenerated, keeping normalize idempotent.
    const expansion = expansionSetsForLessons(lessons.filter((l) => Array.isArray(l.sections))).map(
      (quiz) => {
        const meta = quizMeta.get(quiz.id);
        const leveled =
          meta && typeof meta.level === 'number' ? { ...quiz, level: meta.level } : quiz;
        return balancedQuizSet(leveled);
      },
    );
    return { lessons, quizzes: [...quizzes, ...expansion] };
  }

  /** Look up a lesson that has already been loaded (no network, no chunk fetch). */
  function findLesson(id: string): Lesson | undefined {
    return fromCache<Lesson>(
      (b) => b.lessons,
      (l) => l.id === id,
    );
  }

  /** Look up a quiz set that has already been loaded. */
  function findQuizSet(id: string): QuizSet | undefined {
    return fromCache<QuizSet>(
      (b) => b.quizzes,
      (q) => q.id === id,
    );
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
    // With the whole bank in hand, backfill quizQuestionIds for the few
    // legacy lessons whose quiz set lives in another chunk (per-chunk
    // normalize could not see it). Idempotent for every other lesson.
    const quizById = new Map(quizzes.map((quiz) => [quiz.id, quiz]));
    return {
      lessons: lessons.map((lesson) =>
        !lesson.quizQuestionIds?.length && lesson.quizSetId && Array.isArray(lesson.sections)
          ? enrichLessonQuality(lesson, quizById.get(lesson.quizSetId) ?? null).lesson
          : lesson,
      ),
      quizzes,
    };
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
