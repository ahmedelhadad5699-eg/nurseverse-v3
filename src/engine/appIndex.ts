import { loadAllContent } from '../content/repository';
import { buildQuestionIndex } from './questionEngine';
import type { IndexedQuestion } from './questionEngine';
import type { Lesson, QuizSet } from '../data/types';

/**
 * App-wide question index: every question mapped to its lesson, section, topic,
 * difficulty and source quote. Quotes are auto-matched and always pending
 * clinician review (sourceNeedsReview is true) — never shown as approved text.
 *
 * The index needs the full question bank, so it is built lazily from the
 * content repository's chunks instead of a static import. Screens that already
 * hold a set use `questionIndexFrom` and never touch the whole library.
 */
let cache: IndexedQuestion[] | null = null;
let byQuestionId: Map<string, IndexedQuestion> | null = null;
let pending: Promise<IndexedQuestion[]> | null = null;

/** Index a set of quiz sets directly (sync). */
export function questionIndexFrom(
  sets: QuizSet[],
  lessons: Lesson[] = [],
): Map<string, IndexedQuestion> {
  return new Map(
    buildQuestionIndex(sets, lessons).map((entry) => [entry.question.id, entry]),
  );
}

/** Build the whole-library index once, loading every content chunk. */
export async function appQuestionIndex(): Promise<IndexedQuestion[]> {
  if (cache) return cache;
  if (pending) return pending;
  pending = loadAllContent()
    .then(({ lessons, quizzes }) => {
      cache = buildQuestionIndex(quizzes, lessons);
      byQuestionId = new Map(cache.map((entry) => [entry.question.id, entry]));
      return cache;
    })
    .finally(() => {
      pending = null;
    });
  return pending;
}

export async function indexedByQuestionId(
  questionId: string,
): Promise<IndexedQuestion | undefined> {
  await appQuestionIndex();
  return byQuestionId?.get(questionId);
}

/** Test hook: drop the cached index. */
export function resetQuestionIndex(): void {
  cache = null;
  byQuestionId = null;
  pending = null;
}
