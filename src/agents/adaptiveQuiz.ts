/**
 * NurseVerse V3 — Adaptive Quiz agent.
 *
 * Pure functions only: no React, no storage, no network. The agent
 * adapts a quiz run from the learner's own history — questions the
 * learner got wrong before come first, then unseen material — and
 * points the learner at the exact lesson that teaches a missed set.
 * Difficulty is never invented: it is derived from the learner's
 * recorded answers, and explanations always come from the question's
 * own EN+AR explanation fields.
 */

import type { Lesson, QuizQuestion } from '../data/types';

/**
 * Order questions for a run: previously-missed questions first (in
 * their original order), then the rest in original order. Deterministic
 * — the same history always produces the same order.
 */
export function orderQuestions(
  questions: QuizQuestion[],
  wrongQuestionIds: string[],
): QuizQuestion[] {
  const wrong = new Set(wrongQuestionIds);
  const missed = questions.filter((q) => wrong.has(q.id));
  const rest = questions.filter((q) => !wrong.has(q.id));
  return [...missed, ...rest];
}

/** The minimum a lesson needs to be recommended: id, title and its quiz link. */
export type LessonRef = { id: string; title: string; quizSetId?: string };

/** The lesson whose quizSetId matches this set, if one exists. */
export function recommendLessonForSet(
  setId: string,
  lessons: LessonRef[],
): LessonRef | undefined {
  return lessons.find((lesson) => lesson.quizSetId === setId);
}

/** Questions answered incorrectly, from a question-id → selected-index map. */
export function missedQuestions(
  questions: QuizQuestion[],
  selectedAnswers: Record<string, number>,
): QuizQuestion[] {
  return questions.filter(
    (q) => selectedAnswers[q.id] !== undefined && selectedAnswers[q.id] !== q.correctIndex,
  );
}

/** The question's own explanation, English first with Arabic. */
export function explanationFor(question: QuizQuestion): { en: string; ar: string } {
  return { en: question.explanation, ar: question.explanationAr };
}

/**
 * How much of a set the learner has already mastered, from the last
 * attempt: 1.0 means every question correct. Used to pick the weakest
 * set to retry — never a made-up difficulty score.
 */
export function masteryOfSet(total: number, wrongCount: number): number {
  if (total <= 0) return 0;
  return Math.max(0, Math.min(1, (total - wrongCount) / total));
}
