/**
 * NurseVerse V3 — unit tests for the Study Plan agent (src/agents/planAgent.ts).
 * Pure logic only: deterministic dates, no React, no storage.
 */

import {
  buildWeekPlan,
  maxWeeksFor,
  mondayOfWeek,
  nextUncompletedLessons,
  todayPlan,
  upcomingTasks,
  weakestQuizSets,
  weekDates,
} from './planAgent';
import type { PlanInput } from './planAgent';
import type { CardReview } from './studyCoach';
import type { FlashcardDeck, Lesson, QuizSet } from '../data/types';

const TODAY = '2026-12-02'; // a Wednesday

const lesson = (id: string, level = 3): Lesson => ({
  id,
  level,
  levelName: level === 3 ? 'Microbiology & Infection Control' : 'Foundations',
  unit: 'U',
  title: `Lesson ${id}`,
  subtitle: `About ${id}`,
  subtitleAr: `عن ${id}`,
  durationMin: 20,
  sections: [],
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

const quizSet = (id: string): QuizSet => ({
  id,
  title: `Quiz ${id}`,
  description: '',
  category: 'Quiz',
  questions: [
    {
      id: `${id}-q1`,
      question: 'Q?',
      options: ['A', 'B'],
      correctIndex: 0,
      explanation: 'E',
      explanationAr: 'ت',
    },
    {
      id: `${id}-q2`,
      question: 'Q?',
      options: ['A', 'B'],
      correctIndex: 0,
      explanation: 'E',
      explanationAr: 'ت',
    },
  ],
});

function baseInput(overrides: Partial<PlanInput> = {}): PlanInput {
  return {
    lessons: [lesson('l1'), lesson('l2'), lesson('l3')],
    decks: [deck('d1', ['c1', 'c2'])],
    quizSets: [quizSet('s1'), quizSet('s2')],
    completedLessonIds: new Set<string>(),
    cardReviews: {},
    quizAttempts: {},
    activityDays: [],
    today: TODAY,
    weekOffset: 0,
    ...overrides,
  };
}

describe('planAgent — week helpers', () => {
  it('finds the Monday of a week (weeks run Monday–Sunday)', () => {
    expect(mondayOfWeek('2026-12-02')).toBe('2026-11-30'); // Wednesday -> Monday
    expect(mondayOfWeek('2026-11-30')).toBe('2026-11-30'); // Monday stays
    expect(mondayOfWeek('2026-12-06')).toBe('2026-11-30'); // Sunday -> Monday
    expect(mondayOfWeek('2026-12-07')).toBe('2026-12-07'); // next Monday
  });

  it('returns 7 dates starting on Monday', () => {
    expect(weekDates('2026-11-30')).toEqual([
      '2026-11-30',
      '2026-12-01',
      '2026-12-02',
      '2026-12-03',
      '2026-12-04',
      '2026-12-05',
      '2026-12-06',
    ]);
  });
});

describe('planAgent — nextUncompletedLessons / weakestQuizSets', () => {
  it('returns uncompleted lessons in catalog order', () => {
    const lessons = [lesson('l1'), lesson('l2'), lesson('l3')];
    expect(nextUncompletedLessons(lessons, new Set(['l2'])).map((l) => l.id)).toEqual(['l1', 'l3']);
    expect(nextUncompletedLessons(lessons, ['l1', 'l2', 'l3'])).toEqual([]);
  });

  it('orders attempted sets weakest first and skips 100% sets', () => {
    const sets = [quizSet('s1'), quizSet('s2'), quizSet('s3')];
    const attempts = {
      s1: { setId: 's1', pct: 80, dateISO: '2026-12-01T10:00:00.000Z' },
      s2: { setId: 's2', pct: 40, dateISO: '2026-12-01T11:00:00.000Z' },
      s3: { setId: 's3', pct: 100, dateISO: '2026-12-01T12:00:00.000Z' },
    };
    expect(weakestQuizSets(sets, attempts).map((w) => w.set.id)).toEqual(['s2', 's1']);
  });

  it('falls back to the first catalog set when nothing was attempted', () => {
    const sets = [quizSet('s1'), quizSet('s2')];
    expect(weakestQuizSets(sets, {}).map((w) => w.set.id)).toEqual(['s1', 's2']);
    expect(weakestQuizSets(sets, {})[0].pct).toBeNull();
  });

  it('offers at least 3 weeks in the picker', () => {
    expect(maxWeeksFor(0)).toBe(3);
    expect(maxWeeksFor(2)).toBe(3);
    expect(maxWeeksFor(25)).toBe(4);
  });
});

describe('planAgent — buildWeekPlan', () => {
  it('schedules one lesson per day from Monday, in catalog order', () => {
    const plan = buildWeekPlan(baseInput());
    expect(plan.weekStart).toBe('2026-11-30');
    expect(plan.weekEnd).toBe('2026-12-06');
    expect(plan.weekNumber).toBe(1);
    expect(plan.dateRangeLabel).toBe('Nov 30 – Dec 6');
    const lessonTasks = plan.days.flatMap((d) => d.tasks).filter((t) => t.kind === 'lesson');
    expect(lessonTasks.map((t) => t.lessonId)).toEqual(['l1', 'l2', 'l3']);
    expect(lessonTasks.map((t) => t.date)).toEqual(['2026-11-30', '2026-12-01', '2026-12-02']);
    expect(plan.level).toBe(3);
  });

  it('marks a lesson task done only when the lesson is completed', () => {
    const plan = buildWeekPlan(baseInput({ completedLessonIds: new Set(['l1']) }));
    const tasks = plan.days.flatMap((d) => d.tasks);
    expect(tasks.find((t) => t.lessonId === 'l1')?.done).toBe(true);
    expect(tasks.find((t) => t.lessonId === 'l1')?.status).toBe('completed');
    expect(tasks.find((t) => t.lessonId === 'l2')?.done).toBe(false);
  });

  it('plans no lessons when everything is complete', () => {
    const plan = buildWeekPlan(baseInput({ completedLessonIds: new Set(['l1', 'l2', 'l3']) }));
    expect(plan.days.flatMap((d) => d.tasks).filter((t) => t.kind === 'lesson')).toEqual([]);
  });

  it('puts never-reviewed cards in a review task on today', () => {
    const plan = buildWeekPlan(baseInput());
    const today = todayPlan(plan, TODAY);
    const review = today?.tasks.find((t) => t.kind === 'review');
    expect(review).toBeDefined();
    expect(review?.deckId).toBe('d1');
    expect(review?.itemCount).toBe(2);
    expect(review?.done).toBe(false);
  });

  it('marks a review task done when its cards were reviewed today', () => {
    // Cards reviewed today whose next review is still today (answered
    // "still learning") form today's review task — and it is done,
    // because the review work happened today.
    const reviewedToday: CardReview = {
      cardId: 'c1',
      ease: 2.3,
      intervalDays: 0,
      repetitions: 0,
      nextReviewDay: TODAY,
      lastReviewedDay: TODAY,
    };
    const plan = buildWeekPlan(
      baseInput({
        cardReviews: { c1: reviewedToday, c2: { ...reviewedToday, cardId: 'c2' } },
      }),
    );
    const task = todayPlan(plan, TODAY)?.tasks.find((t) => t.kind === 'review');
    expect(task?.itemCount).toBe(2);
    expect(task?.reviewedCount).toBe(2);
    expect(task?.done).toBe(true);
    expect(task?.status).toBe('completed');
  });

  it('schedules already-planned reviews on their real next-review day', () => {
    const review: CardReview = {
      cardId: 'c1',
      ease: 2.5,
      intervalDays: 1,
      repetitions: 1,
      nextReviewDay: '2026-12-03',
      lastReviewedDay: TODAY,
    };
    const review2: CardReview = { ...review, cardId: 'c2' };
    const plan = buildWeekPlan(baseInput({ cardReviews: { c1: review, c2: review2 } }));
    // Both cards were reviewed today, so no review is due today — but the
    // cards are scheduled again on 2026-12-03 (Thursday).
    const thursday = plan.days.find((d) => d.date === '2026-12-03');
    const task = thursday?.tasks.find((t) => t.kind === 'review');
    expect(task?.itemCount).toBe(2);
    expect(task?.done).toBe(false);
    expect(todayPlan(plan, TODAY)?.tasks.find((t) => t.kind === 'review')).toBeUndefined();
  });

  it('schedules the weakest quiz on Wednesday and marks it done on an attempt that day', () => {
    const plan = buildWeekPlan(
      baseInput({
        quizAttempts: {
          s2: { setId: 's2', pct: 40, dateISO: '2026-11-30T10:00:00.000Z' },
          s1: { setId: 's1', pct: 80, dateISO: '2026-11-30T11:00:00.000Z' },
        },
      }),
    );
    const wednesday = plan.days.find((d) => d.date === '2026-12-02');
    const quiz = wednesday?.tasks.find((t) => t.kind === 'quiz');
    expect(quiz?.setId).toBe('s2');
    expect(quiz?.done).toBe(false);

    const donePlan = buildWeekPlan(
      baseInput({
        quizAttempts: {
          s2: { setId: 's2', pct: 90, dateISO: '2026-12-02T15:00:00.000Z' },
        },
      }),
    );
    expect(
      donePlan.days.find((d) => d.date === '2026-12-02')?.tasks.find((t) => t.kind === 'quiz')
        ?.done,
    ).toBe(true);
  });

  it('computes weekly goals from the same plan data', () => {
    const plan = buildWeekPlan(
      baseInput({
        completedLessonIds: new Set(['l1']),
        activityDays: ['2026-11-30', '2026-12-01', '2026-12-02'],
      }),
    );
    const byId = Object.fromEntries(plan.goals.map((g) => [g.id, g]));
    expect(byId.lessons).toMatchObject({ done: 1, target: 3 });
    expect(byId.streak).toMatchObject({ done: 3, target: 7 });
    expect(byId.quizzes.target).toBe(2); // two weakest sets: Wednesday + Sunday
    expect(plan.doneTasks).toBe(1);
    expect(plan.totalTasks).toBeGreaterThan(1);
  });

  it('plans the next slice of lessons for Week 2', () => {
    const lessons = Array.from({ length: 9 }, (_, i) => lesson(`l${i + 1}`));
    const week2 = buildWeekPlan(baseInput({ lessons, weekOffset: 1 }));
    expect(week2.weekNumber).toBe(2);
    expect(week2.weekStart).toBe('2026-12-07');
    const ids = week2.days
      .flatMap((d) => d.tasks)
      .filter((t) => t.kind === 'lesson')
      .map((t) => t.lessonId);
    expect(ids).toEqual(['l8', 'l9']);
  });

  it('returns upcoming undone tasks soonest first', () => {
    const plan = buildWeekPlan(baseInput());
    const upcoming = upcomingTasks(plan, TODAY, 3);
    expect(upcoming.length).toBeGreaterThan(0);
    expect(upcoming.every((t) => !t.done && t.date >= TODAY)).toBe(true);
    const dates = upcoming.map((t) => t.date);
    expect([...dates].sort()).toEqual(dates);
  });
});
