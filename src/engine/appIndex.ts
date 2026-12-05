import { ALL_LESSONS, ALL_QUIZ_SETS } from '../data/catalog';
import { buildQuestionIndex } from './questionEngine';
import type { IndexedQuestion } from './questionEngine';

/**
 * App-wide question index: built once on first use, then cached.
 * Maps every question to its lesson, section, topic, difficulty and
 * source quote. Quotes are auto-matched and always pending clinician
 * review (sourceNeedsReview is true) — never shown as approved text.
 */
let cache: IndexedQuestion[] | null = null;
let byQuestionId: Map<string, IndexedQuestion> | null = null;

export function appQuestionIndex(): IndexedQuestion[] {
  if (!cache) {
    cache = buildQuestionIndex(ALL_QUIZ_SETS, ALL_LESSONS);
    byQuestionId = new Map(cache.map((entry) => [entry.question.id, entry]));
  }
  return cache;
}

export function indexedByQuestionId(questionId: string): IndexedQuestion | undefined {
  appQuestionIndex();
  return byQuestionId?.get(questionId);
}
