/**
 * NurseVerse V3 — Study Coach agent (spaced repetition).
 *
 * Pure functions only: no React, no storage, no network. The agent
 * schedules flashcard reviews with a small SM-2-style algorithm and
 * builds the daily review queue from the stored per-card reviews.
 * All dates are plain 'YYYY-MM-DD' strings so the logic is trivially
 * testable and timezone-safe.
 */

import type { Flashcard, FlashcardDeck } from '../data/types';

export interface CardReview {
  cardId: string;
  /** SM-2 ease factor, clamped to [1.3, 2.8]. */
  ease: number;
  /** Days until the next review. 0 means "due again today". */
  intervalDays: number;
  /** Consecutive correct recalls. */
  repetitions: number;
  /** 'YYYY-MM-DD' of the next review. */
  nextReviewDay: string;
  /** 'YYYY-MM-DD' of the last review. */
  lastReviewedDay: string;
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** Format a Date as UTC 'YYYY-MM-DD'. */
export function dayString(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** 'YYYY-MM-DD' plus n days, returned as 'YYYY-MM-DD'. */
export function addDays(day: string, n: number): string {
  const d = new Date(`${day}T00:00:00.000Z`);
  return new Date(d.getTime() + n * DAY_MS).toISOString().slice(0, 10);
}

/** Whole days from `from` to `to` (negative when `to` is earlier). */
export function daysBetween(from: string, to: string): number {
  const a = new Date(`${from}T00:00:00.000Z`).getTime();
  const b = new Date(`${to}T00:00:00.000Z`).getTime();
  return Math.round((b - a) / DAY_MS);
}

function clampEase(ease: number): number {
  return Math.min(2.8, Math.max(1.3, ease));
}

/**
 * Compute the next review state for one card after an answer.
 * - Knew it: ease rises slightly, interval grows (1 day, then
 *   interval × ease), repetitions climb.
 * - Still learning: ease drops slightly, repetitions reset, the card
 *   is due again today (interval 0) so it comes back in this session.
 */
export function nextReviewFor(
  prev: CardReview | undefined,
  cardId: string,
  knewIt: boolean,
  today: string,
): CardReview {
  if (!prev) {
    if (knewIt) {
      return {
        cardId,
        ease: 2.5,
        intervalDays: 1,
        repetitions: 1,
        nextReviewDay: addDays(today, 1),
        lastReviewedDay: today,
      };
    }
    return {
      cardId,
      ease: 2.5,
      intervalDays: 0,
      repetitions: 0,
      nextReviewDay: today,
      lastReviewedDay: today,
    };
  }
  if (knewIt) {
    const ease = clampEase(prev.ease + 0.1);
    const repetitions = prev.repetitions + 1;
    const intervalDays =
      prev.repetitions === 0 ? 1 : Math.max(1, Math.round(prev.intervalDays * ease));
    return {
      cardId,
      ease,
      intervalDays,
      repetitions,
      nextReviewDay: addDays(today, intervalDays),
      lastReviewedDay: today,
    };
  }
  return {
    cardId,
    ease: clampEase(prev.ease - 0.2),
    intervalDays: 0,
    repetitions: 0,
    nextReviewDay: today,
    lastReviewedDay: today,
  };
}

export interface DueCard {
  deckId: string;
  deckTitle: string;
  card: Flashcard;
  /** Days overdue (0 = due today, negative = due in the future — never returned). */
  overdueDays: number;
}

/**
 * Every card due on or before `today`, most-overdue first.
 * Cards never reviewed count as due today.
 */
export function dueCards(
  decks: FlashcardDeck[],
  reviews: Record<string, CardReview>,
  today: string,
): DueCard[] {
  const due: DueCard[] = [];
  for (const deck of decks) {
    for (const card of deck.cards) {
      const review = reviews[card.id];
      if (!review) {
        due.push({ deckId: deck.id, deckTitle: deck.title, card, overdueDays: 0 });
      } else if (review.nextReviewDay <= today) {
        due.push({
          deckId: deck.id,
          deckTitle: deck.title,
          card,
          overdueDays: daysBetween(review.nextReviewDay, today),
        });
      }
    }
  }
  due.sort((a, b) => b.overdueDays - a.overdueDays);
  return due;
}

/**
 * Reviewed cards due today that live OUTSIDE the given decks —
 * i.e. lesson-derived deck cards the learner already studied.
 * Counts audit 2026-12-12: due totals used to count only the
 * starter decks, so lesson-deck reviews due today were invisible.
 * Never-reviewed lesson cards are NOT counted (that would claim
 * ~16,796 "due" cards nobody started).
 */
export function dueReviewedOutsideDecks(
  decks: FlashcardDeck[],
  reviews: Record<string, CardReview>,
  today: string,
): number {
  const inDecks = new Set<string>();
  for (const deck of decks) for (const card of deck.cards) inDecks.add(card.id);
  let count = 0;
  for (const [cardId, review] of Object.entries(reviews)) {
    if (!inDecks.has(cardId) && review.nextReviewDay <= today) count += 1;
  }
  return count;
}

export interface DueByDeck {
  deckId: string;
  deckTitle: string;
  count: number;
}

/** Group the due queue by deck (largest first) for the Home screen. */
export function dueByDeck(due: DueCard[]): DueByDeck[] {
  const map = new Map<string, DueByDeck>();
  for (const item of due) {
    const existing = map.get(item.deckId);
    if (existing) {
      existing.count += 1;
    } else {
      map.set(item.deckId, { deckId: item.deckId, deckTitle: item.deckTitle, count: 1 });
    }
  }
  return Array.from(map.values()).sort((a, b) => b.count - a.count);
}
