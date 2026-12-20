/**
 * NurseVerse V3 — FSRS flashcard scheduler (ts-fsrs).
 *
 * Graded recall (Again / Hard / Good / Easy) is scheduled with the FSRS
 * algorithm instead of the old SM-2-style multipliers, but the persisted
 * learner-progress shape does not change: results are written back into
 * the existing CardReview fields (cardId, ease, intervalDays,
 * repetitions, nextReviewDay, lastReviewedDay), so stored progress
 * needs no migration and every existing consumer (due queue, agents,
 * notifications) keeps working unchanged.
 *
 * Mapping between the two models — CardReview has no stability or
 * difficulty field, so both are carried through the fields that exist:
 *
 * - Difficulty (FSRS 1–10) is encoded invertibly in `ease` (the legacy
 *   SM-2 factor, clamped to [1.3, 2.8]): ease 2.8 ↔ difficulty 1
 *   (easiest), ease 1.3 ↔ difficulty 10 (hardest), linear in between.
 *   `easeFromDifficulty` / `difficultyFromEase` are exact inverses
 *   inside those ranges, so difficulty survives the round trip.
 * - Stability is approximated by `intervalDays`. At the target
 *   retention of 0.9 the FSRS interval is, to within rounding, the
 *   stability itself, so the stored interval is a sound stand-in for
 *   the next scheduling step. A lapsed card (interval 0, repetitions
 *   reset) is reconstructed as Relearning with a nominal 1-day
 *   stability — the exact post-lapse stability is the one piece of
 *   FSRS state the legacy shape cannot carry, and this approximation
 *   only affects the first interval after a lapse.
 * - Lapses are not stored either and are reconstructed as 0; FSRS
 *   scheduling itself does not depend on the lapse count.
 *
 * Determinism: fuzz is disabled and the review instant is always UTC
 * midnight of the caller's 'YYYY-MM-DD' day, so the same inputs always
 * produce the same schedule (no random interval spreading, no
 * timezone drift). Short-term (minute-scale) learning steps are
 * disabled because CardReview is day-granular; an Again grade is
 * instead due again today, in-session, exactly as the previous
 * scheduler behaved, with repetitions reset. The 180-day interval cap
 * of the previous scheduler is kept as FSRS `maximum_interval`.
 */

import { Rating, State, createEmptyCard, fsrs, generatorParameters } from 'ts-fsrs';
import type { Card, Grade } from 'ts-fsrs';

import { addDays } from '../agents/studyCoach';
import type { CardReview } from '../agents/studyCoach';

/** How recall felt, graded by the learner after flipping the card. */
export type FsrsGrade = 'again' | 'hard' | 'good' | 'easy';

/** Target probability of recall at the next review. */
export const FSRS_REQUEST_RETENTION = 0.9;

/** Longest interval ever scheduled, as under the previous scheduler. */
export const FSRS_MAX_INTERVAL_DAYS = 180;

const EASE_MIN = 1.3;
const EASE_MAX = 2.8;
const DIFFICULTY_MIN = 1;
const DIFFICULTY_MAX = 10;
/** Nominal stability (days) for a lapsed card; see module header. */
const LAPSED_STABILITY_DAYS = 1;

const RATING_BY_GRADE: Record<FsrsGrade, Grade> = {
  again: Rating.Again,
  hard: Rating.Hard,
  good: Rating.Good,
  easy: Rating.Easy,
};

const scheduler = fsrs(
  generatorParameters({
    request_retention: FSRS_REQUEST_RETENTION,
    enable_fuzz: false,
    enable_short_term: false,
    maximum_interval: FSRS_MAX_INTERVAL_DAYS,
  }),
);

function clamp(value: number, min: number, max: number, fallback = min): number {
  // Stored progress can be corrupted (NaN/Infinity from a hand-edited or
  // half-written payload). Math.min/max propagate NaN into the persisted
  // ease, after which every future schedule for that card stays NaN.
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

/**
 * FSRS difficulty (1 = easiest … 10 = hardest) as the legacy ease
 * factor (2.8 = easiest … 1.3 = hardest). Exact inverse of
 * `difficultyFromEase` inside both ranges.
 */
export function easeFromDifficulty(difficulty: number): number {
  const d = clamp(difficulty, DIFFICULTY_MIN, DIFFICULTY_MAX, 5);
  const fraction = (d - DIFFICULTY_MIN) / (DIFFICULTY_MAX - DIFFICULTY_MIN);
  return EASE_MAX - fraction * (EASE_MAX - EASE_MIN);
}

/** Legacy ease factor back to FSRS difficulty; see `easeFromDifficulty`. */
export function difficultyFromEase(ease: number): number {
  const e = clamp(ease, EASE_MIN, EASE_MAX, 2.5);
  const fraction = (EASE_MAX - e) / (EASE_MAX - EASE_MIN);
  return DIFFICULTY_MIN + fraction * (DIFFICULTY_MAX - DIFFICULTY_MIN);
}

/** 'YYYY-MM-DD' as UTC midnight, or null when the stored day is unusable. */
function parseDay(day: string | undefined): Date | null {
  if (!day || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return null;
  const date = new Date(`${day}T00:00:00.000Z`);
  // JS rolls overflow dates forward (2026-02-31 -> 2026-03-03); a stored
  // day that does not round-trip is corrupt, not a real review day.
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) return null;
  return date;
}

/** Rebuild the FSRS card a stored CardReview represents. */
function toFsrsCard(prev: CardReview | undefined, now: Date): Card {
  if (!prev) return createEmptyCard(now);
  const intervalDays = Math.max(0, Math.round(prev.intervalDays) || 0);
  const repetitions = Math.max(0, Math.round(prev.repetitions) || 0);
  const lapsed = repetitions === 0 && intervalDays === 0;
  const lastReview = parseDay(prev.lastReviewedDay) ?? now;
  return {
    due: parseDay(prev.nextReviewDay) ?? now,
    stability: lapsed ? LAPSED_STABILITY_DAYS : Math.max(intervalDays, LAPSED_STABILITY_DAYS),
    difficulty: difficultyFromEase(prev.ease),
    scheduled_days: intervalDays,
    learning_steps: 0,
    reps: repetitions,
    lapses: 0,
    state: lapsed ? State.Relearning : State.Review,
    elapsed_days: Math.max(0, Math.round((now.getTime() - lastReview.getTime()) / 86400000)),
    last_review: lastReview,
  };
}

/**
 * Next card schedule after a graded recall, computed by FSRS and
 * returned in the existing CardReview shape:
 * - again: lapse — repetitions reset, due again today (in-session),
 *   ease re-derived from the raised FSRS difficulty.
 * - hard / good / easy: FSRS interval for that rating (hard shortest,
 *   easy longest), capped at 180 days, repetitions climb by one.
 */
export function nextReviewWithFsrs(
  prev: CardReview | undefined,
  cardId: string,
  grade: FsrsGrade,
  today: string,
): CardReview {
  const parsedToday = parseDay(today);
  const now = parsedToday ?? new Date();
  // Never echo a corrupt `today` into persisted fields (addDays on it
  // throws RangeError); fall back to the real current UTC day.
  const effectiveToday = parsedToday ? today : now.toISOString().slice(0, 10);
  const { card } = scheduler.next(toFsrsCard(prev, now), now, RATING_BY_GRADE[grade]);
  const ease = easeFromDifficulty(card.difficulty);

  if (grade === 'again') {
    return {
      cardId,
      ease,
      intervalDays: 0,
      repetitions: 0,
      nextReviewDay: effectiveToday,
      lastReviewedDay: effectiveToday,
    };
  }

  const intervalDays = clamp(Math.round(card.scheduled_days) || 1, 1, FSRS_MAX_INTERVAL_DAYS);
  return {
    cardId,
    ease,
    intervalDays,
    // Sanitised the same way toFsrsCard reads it: a corrupt stored
    // repetitions (NaN/negative/fractional) must not persist forward.
    repetitions: Math.max(0, Math.round(prev?.repetitions ?? 0) || 0) + 1,
    nextReviewDay: addDays(effectiveToday, intervalDays),
    lastReviewedDay: effectiveToday,
  };
}
