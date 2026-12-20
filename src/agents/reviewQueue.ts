/**
 * NurseVerse V3 — Smart Review queue.
 *
 * Spaced repetition for the questions a learner actually got wrong.
 * Every missed quiz question becomes a ReviewItem with its own schedule;
 * a correct answer during review pushes it further out (1 → 3 → 7 → 21 →
 * 45 days) and three correct answers in a row retire it as mastered.
 *
 * Pure functions only: no React, no storage, no network. All dates are
 * plain 'YYYY-MM-DD' strings, so the logic is timezone-safe and trivially
 * testable.
 */

import { addDays, daysBetween } from './studyCoach';

export interface ReviewItem {
  questionId: string;
  /** The quiz set the question belongs to. */
  setId: string;
  /** How many times the question has been missed. */
  misses: number;
  /** Consecutive correct answers since the last miss. */
  streak: number;
  /** 'YYYY-MM-DD' the question is next due. */
  dueDay: string;
  /** 'YYYY-MM-DD' of the last answer. */
  lastSeenDay: string;
}

/** Days until the next review for streak 1, 2, 3 … (last value repeats). */
export const REVIEW_LADDER_DAYS = [1, 3, 7, 21, 45] as const;

/** Correct answers in a row that retire a question from the queue. */
export const MASTERED_STREAK = 3;

/**
 * Next review state for one question after an answer.
 * - Wrong: the question comes back today and the streak resets.
 * - Right: the streak climbs and the question is pushed down the ladder.
 * Returns null when the question reaches MASTERED_STREAK and is retired.
 */
export function reviewAfterAnswer(
  prev: ReviewItem | undefined,
  questionId: string,
  setId: string,
  correct: boolean,
  today: string,
): ReviewItem | null {
  if (!correct) {
    return {
      questionId,
      setId: prev?.setId ?? setId,
      misses: (prev?.misses ?? 0) + 1,
      streak: 0,
      dueDay: today,
      lastSeenDay: today,
    };
  }
  const streak = (prev?.streak ?? 0) + 1;
  if (streak >= MASTERED_STREAK) return null;
  const step = REVIEW_LADDER_DAYS[Math.min(streak - 1, REVIEW_LADDER_DAYS.length - 1)];
  return {
    questionId,
    setId: prev?.setId ?? setId,
    misses: prev?.misses ?? 0,
    streak,
    dueDay: addDays(today, step),
    lastSeenDay: today,
  };
}

/** True when the question is due today or overdue. */
export function isDue(item: ReviewItem, today: string): boolean {
  return daysBetween(item.dueDay, today) >= 0;
}

/** Days overdue (0 = due today, negative = not due yet). */
export function overdueDays(item: ReviewItem, today: string): number {
  return daysBetween(item.dueDay, today);
}

/** Days until a correct-but-guessed (fragile) question returns. */
export const FRAGILE_REVIEW_DAYS = 1;

/**
 * Fold one quiz attempt into the review store: every missed question is
 * (re)scheduled for today, and every already-tracked question from the same
 * set that was answered correctly moves down the ladder.
 *
 * `fragileQuestionIds` (correct but rated "guessing", see
 * src/engine/confidence.ts) are the exception: a guessed-correct answer
 * is not evidence of mastery, so it enters/stays in the queue due
 * tomorrow with its streak reset — it can never retire a question.
 * Misses are untouched: guessing right is not a miss.
 */
export function applyAttemptToReviews(
  items: Record<string, ReviewItem>,
  setId: string,
  questionIds: string[],
  wrongQuestionIds: string[],
  today: string,
  fragileQuestionIds: string[] = [],
): Record<string, ReviewItem> {
  const next: Record<string, ReviewItem> = { ...items };
  const wrong = new Set(wrongQuestionIds);
  const fragile = new Set(fragileQuestionIds.filter((id) => id && !wrong.has(id)));
  for (const id of wrongQuestionIds) {
    if (!id) continue;
    const updated = reviewAfterAnswer(next[id], id, setId, false, today);
    if (updated) next[id] = updated;
    else delete next[id];
  }
  for (const id of fragile) {
    const prev = next[id];
    next[id] = {
      questionId: id,
      setId: prev?.setId ?? setId,
      misses: prev?.misses ?? 0,
      streak: 0,
      dueDay: addDays(today, FRAGILE_REVIEW_DAYS),
      lastSeenDay: today,
    };
  }
  for (const id of questionIds) {
    if (!id || wrong.has(id) || fragile.has(id)) continue;
    const prev = next[id];
    if (!prev) continue; // Never missed — nothing to review.
    const updated = reviewAfterAnswer(prev, id, prev.setId || setId, true, today);
    if (updated) next[id] = updated;
    else delete next[id];
  }
  return next;
}

/** Due questions, most overdue first, then most-missed first. */
export function buildReviewQueue(
  items: Record<string, ReviewItem>,
  today: string,
  limit = 20,
): ReviewItem[] {
  return Object.values(items)
    .filter((item) => isDue(item, today))
    .sort((a, b) => {
      const overdue = overdueDays(b, today) - overdueDays(a, today);
      if (overdue !== 0) return overdue;
      if (b.misses !== a.misses) return b.misses - a.misses;
      return a.questionId.localeCompare(b.questionId);
    })
    .slice(0, Math.max(0, limit));
}

export interface ReviewStats {
  /** Questions currently tracked (missed at least once, not yet mastered). */
  tracked: number;
  /** Tracked questions due today or earlier. */
  due: number;
  /** Tracked questions scheduled for a later day. */
  upcoming: number;
  /** Sum of every recorded miss. */
  totalMisses: number;
  /** Distinct quiz sets with something in the queue. */
  sets: number;
}

export function reviewStats(items: Record<string, ReviewItem>, today: string): ReviewStats {
  const all = Object.values(items);
  let due = 0;
  let totalMisses = 0;
  const sets = new Set<string>();
  for (const item of all) {
    if (isDue(item, today)) due += 1;
    totalMisses += item.misses;
    sets.add(item.setId);
  }
  return {
    tracked: all.length,
    due,
    upcoming: all.length - due,
    totalMisses,
    sets: sets.size,
  };
}
