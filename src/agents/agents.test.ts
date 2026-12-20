/**
 * NurseVerse V3 — unit tests for the in-app agents (src/agents/).
 * Pure logic only: deterministic dates, no React, no storage.
 */

import {
  addDays,
  dayString,
  daysBetween,
  dueByDeck,
  dueCards,
  dueReviewedOutsideDecks,
  nextReviewFor,
} from './studyCoach';
import type { CardReview } from './studyCoach';
import {
  explanationFor,
  masteryOfSet,
  missedQuestions,
  orderQuestions,
  recommendLessonForSet,
} from './adaptiveQuiz';
import { computeStreak, nextAction, nextMilestone, overallProgress } from './progressAgent';
import type { FlashcardDeck, Lesson, QuizQuestion } from '../data/types';

const TODAY = '2026-12-02';

describe('studyCoach — date helpers', () => {
  it('formats and adds days across month boundaries', () => {
    expect(dayString(new Date('2026-12-02T10:00:00.000Z'))).toBe('2026-12-02');
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2026-12-02', -1)).toBe('2026-12-01');
    expect(daysBetween('2026-11-30', '2026-12-02')).toBe(2);
  });
});

describe('studyCoach — nextReviewFor (SM-2 lite)', () => {
  it('schedules a new known card for tomorrow', () => {
    const r = nextReviewFor(undefined, 'c1', true, TODAY);
    expect(r).toMatchObject({
      cardId: 'c1',
      ease: 2.5,
      intervalDays: 1,
      repetitions: 1,
      nextReviewDay: '2026-12-03',
      lastReviewedDay: TODAY,
    });
  });

  it('keeps a new missed card due today', () => {
    const r = nextReviewFor(undefined, 'c1', false, TODAY);
    expect(r.intervalDays).toBe(0);
    expect(r.repetitions).toBe(0);
    expect(r.nextReviewDay).toBe(TODAY);
  });

  it('grows the interval on repeated correct recalls', () => {
    const first = nextReviewFor(undefined, 'c1', true, TODAY);
    const second = nextReviewFor(first, 'c1', true, '2026-12-03');
    expect(second.repetitions).toBe(2);
    expect(second.intervalDays).toBeGreaterThan(1);
    expect(second.nextReviewDay).toBe(addDays('2026-12-03', second.intervalDays));
  });

  it('resets a missed card to due-today and lowers ease', () => {
    const known: CardReview = {
      cardId: 'c1',
      ease: 2.5,
      intervalDays: 6,
      repetitions: 3,
      nextReviewDay: '2026-12-08',
      lastReviewedDay: '2026-12-02',
    };
    const r = nextReviewFor(known, 'c1', false, TODAY);
    expect(r.intervalDays).toBe(0);
    expect(r.repetitions).toBe(0);
    expect(r.ease).toBeCloseTo(2.3);
    expect(r.nextReviewDay).toBe(TODAY);
  });

  it('never lets ease drop below 1.3', () => {
    const low: CardReview = {
      cardId: 'c1',
      ease: 1.3,
      intervalDays: 1,
      repetitions: 1,
      nextReviewDay: TODAY,
      lastReviewedDay: TODAY,
    };
    expect(nextReviewFor(low, 'c1', false, TODAY).ease).toBe(1.3);
  });
});

const deck = (id: string, cardIds: string[]): FlashcardDeck => ({
  id,
  title: `Deck ${id}`,
  description: '',
  cards: cardIds.map((cid) => ({
    id: cid,
    front: `Front ${cid}`,
    back: `Back ${cid}`,
    backAr: `الخلف ${cid}`,
  })),
});

describe('studyCoach — dueCards', () => {
  it('treats never-reviewed cards as due and orders most-overdue first', () => {
    const decks = [deck('d1', ['c1', 'c2']), deck('d2', ['c3'])];
    const reviews: Record<string, CardReview> = {
      c1: {
        cardId: 'c1',
        ease: 2.5,
        intervalDays: 3,
        repetitions: 2,
        nextReviewDay: '2026-11-29',
        lastReviewedDay: '2026-11-26',
      },
      c3: {
        cardId: 'c3',
        ease: 2.5,
        intervalDays: 5,
        repetitions: 2,
        nextReviewDay: '2026-12-10',
        lastReviewedDay: '2026-12-02',
      },
    };
    const due = dueCards(decks, reviews, TODAY);
    expect(due.map((d) => d.card.id)).toEqual(['c1', 'c2']);
    expect(due[0].overdueDays).toBe(3);
    expect(dueByDeck(due)).toEqual([{ deckId: 'd1', deckTitle: 'Deck d1', count: 2 }]);
  });

  it('returns an empty queue when nothing is due', () => {
    const decks = [deck('d1', ['c1'])];
    const reviews: Record<string, CardReview> = {
      c1: {
        cardId: 'c1',
        ease: 2.5,
        intervalDays: 4,
        repetitions: 2,
        nextReviewDay: '2026-12-06',
        lastReviewedDay: TODAY,
      },
    };
    expect(dueCards(decks, reviews, TODAY)).toEqual([]);
  });

  it('counts due reviewed lesson-deck cards outside the starter decks', () => {
    const decks = [deck('d1', ['c1'])];
    const mk = (cardId: string, nextReviewDay: string): CardReview => ({
      cardId,
      ease: 2.5,
      intervalDays: 1,
      repetitions: 1,
      nextReviewDay,
      lastReviewedDay: '2026-12-01',
    });
    const reviews = {
      c1: mk('c1', '2026-12-01'), // in starter deck: not counted here
      'lesson-card-1': mk('lesson-card-1', '2026-12-02'), // due today
      'lesson-card-2': mk('lesson-card-2', '2026-12-09'), // future
    };
    expect(dueReviewedOutsideDecks(decks, reviews, TODAY)).toBe(1);
  });
});

const question = (id: string): QuizQuestion => ({
  id,
  question: `Q ${id}?`,
  options: ['A', 'B', 'C'],
  correctIndex: 0,
  explanation: `Why ${id}`,
  explanationAr: `لماذا ${id}`,
});

describe('adaptiveQuiz', () => {
  it('puts previously-missed questions first, in original order', () => {
    const qs = [question('q1'), question('q2'), question('q3'), question('q4')];
    expect(orderQuestions(qs, ['q3', 'q1']).map((q) => q.id)).toEqual(['q1', 'q3', 'q2', 'q4']);
  });

  it('returns the original order when nothing was missed', () => {
    const qs = [question('q1'), question('q2')];
    expect(orderQuestions(qs, []).map((q) => q.id)).toEqual(['q1', 'q2']);
  });

  it('finds the lesson that teaches a quiz set', () => {
    const lessons: Lesson[] = [
      {
        id: 'l1',
        level: 1,
        levelName: 'Foundations',
        unit: 'U',
        title: 'L1',
        subtitle: '',
        durationMin: 5,
        sections: [],
        quizSetId: 'set-1',
      },
    ];
    expect(recommendLessonForSet('set-1', lessons)?.id).toBe('l1');
    expect(recommendLessonForSet('nope', lessons)).toBeUndefined();
  });

  it('finds missed questions from the answer map', () => {
    const qs = [question('q1'), question('q2'), question('q3')];
    expect(missedQuestions(qs, { q1: 0, q2: 2 }).map((q) => q.id)).toEqual(['q2']);
  });

  it('returns the question own bilingual explanation', () => {
    expect(explanationFor(question('q1'))).toEqual({ en: 'Why q1', ar: 'لماذا q1' });
  });

  it('computes set mastery from wrong counts', () => {
    expect(masteryOfSet(10, 0)).toBe(1);
    expect(masteryOfSet(10, 3)).toBeCloseTo(0.7);
    expect(masteryOfSet(0, 0)).toBe(0);
  });
});

describe('progressAgent', () => {
  it('counts consecutive active days ending today', () => {
    expect(computeStreak(['2026-11-30', '2026-12-01', '2026-12-02'], TODAY)).toBe(3);
  });

  it('keeps the streak alive when today is not active yet', () => {
    expect(computeStreak(['2026-11-30', '2026-12-01'], TODAY)).toBe(2);
  });

  it('breaks the streak on a gap day', () => {
    expect(computeStreak(['2026-11-28', '2026-12-01', '2026-12-02'], TODAY)).toBe(2);
  });

  it('returns 0 with no activity', () => {
    expect(computeStreak([], TODAY)).toBe(0);
  });

  it('weights lessons 50 / quizzes 25 / flashcards 25', () => {
    const full = overallProgress({
      completedLessonIds: ['a', 'b'],
      totalLessons: 2,
      quizBestScores: { s1: 100 },
      flashcardMastery: { d1: { known: 5, total: 5 } },
      activityDays: [],
    });
    expect(full).toBe(100);
    const empty = overallProgress({
      completedLessonIds: [],
      totalLessons: 10,
      quizBestScores: {},
      flashcardMastery: {},
      activityDays: [],
    });
    expect(empty).toBe(0);
  });

  it('finds the next 25/50/75/100 milestone', () => {
    expect(nextMilestone(2, 10)).toEqual({ next: 25, lessonsRemaining: 1 });
    expect(nextMilestone(10, 10)).toBeNull();
    expect(nextMilestone(0, 0)).toBeNull();
  });

  it('prioritises due reviews, then lessons, then weakest quiz, then streak', () => {
    expect(
      nextAction({
        dueCount: 5,
        firstDueDeckId: 'd1',
        nextLesson: { id: 'l1', title: 'L1' },
        streak: 3,
      }).kind,
    ).toBe('review');
    expect(nextAction({ dueCount: 0, nextLesson: { id: 'l1', title: 'L1' }, streak: 0 }).kind).toBe(
      'lesson',
    );
    expect(
      nextAction({
        dueCount: 0,
        weakestQuizSet: { id: 's1', title: 'S1' },
        streak: 0,
      }).kind,
    ).toBe('quiz');
    expect(nextAction({ dueCount: 0, streak: 0 }).kind).toBe('streak');
  });
});
