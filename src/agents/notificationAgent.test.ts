/**
 * NurseVerse V3 — unit tests for the Notification agent
 * (src/agents/notificationAgent.ts). Pure logic only: deterministic
 * dates, no React, no storage. Specialty-track expectations use the
 * real 10 tracks from src/data/specialties.ts.
 */

import {
  buildNotifications,
  filterCounts,
  filterNotifications,
  notificationDayLabel,
  unreadCount,
} from './notificationAgent';
import type { NotificationInput } from './notificationAgent';
import type { CardReview } from './studyCoach';
import type { FlashcardDeck } from '../data/types';
import { SPECIALTY_TRACKS } from '../data/specialties';

const TODAY = '2026-12-02';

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

function baseInput(overrides: Partial<NotificationInput> = {}): NotificationInput {
  return {
    decks: [deck('d1', ['c1', 'c2'])],
    cardReviews: {},
    quizAttempts: {},
    completedLessonIds: new Set<string>(),
    totalLessons: 10,
    activityDays: [],
    openedSpecialtyIds: new Set(SPECIALTY_TRACKS.map((t) => t.id)),
    today: TODAY,
    ...overrides,
  };
}

describe('notificationAgent — due reviews', () => {
  it('emits one review notification per deck with due cards', () => {
    const notes = buildNotifications(baseInput());
    const reviews = notes.filter((n) => n.kind === 'review');
    expect(reviews).toHaveLength(1);
    expect(reviews[0].id).toBe('review:d1');
    expect(reviews[0].route).toBe('FlashcardDeck');
    expect(reviews[0].params).toEqual({ deckId: 'd1', reviewOnly: true });
    expect(reviews[0].body).toContain('2 cards');
  });

  it('emits nothing for reviews when nothing is due', () => {
    const far: CardReview = {
      cardId: 'c1',
      ease: 2.5,
      intervalDays: 5,
      repetitions: 2,
      nextReviewDay: '2026-12-10',
      lastReviewedDay: TODAY,
    };
    const notes = buildNotifications(
      baseInput({
        cardReviews: { c1: far, c2: { ...far, cardId: 'c2' } },
      }),
    );
    expect(notes.filter((n) => n.kind === 'review')).toEqual([]);
  });

  it('dates a due-review notification on the most overdue card’s real due day', () => {
    const overdue: CardReview = {
      cardId: 'c1',
      ease: 2.5,
      intervalDays: 3,
      repetitions: 2,
      nextReviewDay: '2026-11-29',
      lastReviewedDay: '2026-11-26',
    };
    const notes = buildNotifications(baseInput({ cardReviews: { c1: overdue } }));
    const review = notes.find((n) => n.kind === 'review');
    // c2 was never reviewed (due today) but c1 is 3 days overdue: the
    // notification is dated on c1's real due day.
    expect(review?.date).toBe('2026-11-29');
    expect(review?.createdAt).toBe('2026-11-29T00:00:00.000Z');
  });
});

describe('notificationAgent — streak at risk', () => {
  it('warns only when a live streak exists and today has no activity', () => {
    const withStreak = buildNotifications(
      baseInput({
        activityDays: ['2026-11-30', '2026-12-01'],
      }),
    );
    const risk = withStreak.filter((n) => n.kind === 'streak');
    expect(risk).toHaveLength(1);
    expect(risk[0].title).toContain('2-day streak');
    expect(risk[0].route).toBe('Home');

    const activeToday = buildNotifications(
      baseInput({
        activityDays: ['2026-11-30', '2026-12-01', '2026-12-02'],
      }),
    );
    expect(activeToday.filter((n) => n.kind === 'streak')).toEqual([]);

    const noStreak = buildNotifications(baseInput({ activityDays: [] }));
    expect(noStreak.filter((n) => n.kind === 'streak')).toEqual([]);
  });
});

describe('notificationAgent — milestones', () => {
  it('emits a milestone per reached lesson-completion threshold', () => {
    const notes = buildNotifications(
      baseInput({
        completedLessonIds: new Set(['a', 'b', 'c', 'd', 'e']),
        totalLessons: 10, // 50%
      }),
    );
    const milestones = notes.filter(
      (n) => n.kind === 'milestone' && n.id.startsWith('milestone:lessons'),
    );
    expect(milestones.map((n) => n.id)).toEqual(['milestone:lessons:25', 'milestone:lessons:50']);
  });

  it('emits streak milestones at 3/7/14/30 days', () => {
    const days = [
      '2026-11-26',
      '2026-11-27',
      '2026-11-28',
      '2026-11-29',
      '2026-11-30',
      '2026-12-01',
      '2026-12-02',
    ];
    const notes = buildNotifications(baseInput({ activityDays: days }));
    const streakMilestones = notes.filter((n) => n.id.startsWith('milestone:streak'));
    expect(streakMilestones.map((n) => n.id)).toEqual(['milestone:streak:3', 'milestone:streak:7']);
  });

  it('emits no milestones at 0% with no activity', () => {
    const notes = buildNotifications(baseInput());
    expect(notes.filter((n) => n.kind === 'milestone')).toEqual([]);
  });
});

describe('notificationAgent — new specialty tracks', () => {
  it('lists the real 10 tracks as new only while never opened', () => {
    expect(SPECIALTY_TRACKS).toHaveLength(10);
    const notes = buildNotifications(baseInput({ openedSpecialtyIds: new Set() }));
    const fresh = notes.filter((n) => n.kind === 'specialty');
    expect(fresh).toHaveLength(10);
    expect(fresh[0].route).toBe('SpecialtyDetail');
    expect(fresh[0].params).toEqual({ trackId: SPECIALTY_TRACKS[0].id });

    const oneOpened = buildNotifications(
      baseInput({
        openedSpecialtyIds: new Set([SPECIALTY_TRACKS[0].id]),
      }),
    );
    expect(oneOpened.filter((n) => n.kind === 'specialty')).toHaveLength(9);
  });
});

describe('notificationAgent — weakest quiz retry', () => {
  it('suggests retrying the lowest-scoring set', () => {
    const notes = buildNotifications(
      baseInput({
        quizAttempts: {
          s1: { setId: 's1', pct: 80, dateISO: '2026-12-01T10:00:00.000Z' },
          s2: { setId: 's2', pct: 45, dateISO: '2026-12-01T11:00:00.000Z' },
        },
      }),
    );
    const quiz = notes.filter((n) => n.kind === 'quiz');
    expect(quiz).toHaveLength(1);
    expect(quiz[0].params).toEqual({ setId: 's2' });
    expect(quiz[0].body).toContain('45%');
  });

  it('suggests nothing when every attempted set is at 100%', () => {
    const notes = buildNotifications(
      baseInput({
        quizAttempts: {
          s1: { setId: 's1', pct: 100, dateISO: '2026-12-01T10:00:00.000Z' },
        },
      }),
    );
    expect(notes.filter((n) => n.kind === 'quiz')).toEqual([]);
  });
});

describe('notificationAgent — read state, filters, labels', () => {
  it('counts only current notifications as unread', () => {
    const notes = buildNotifications(baseInput());
    expect(unreadCount(notes, new Set())).toBe(notes.length);
    expect(unreadCount(notes, new Set(notes.map((n) => n.id)))).toBe(0);
    expect(unreadCount(notes, new Set(['review:d1']))).toBe(notes.length - 1);
    // A read id for a notification that no longer exists is ignored.
    expect(unreadCount(notes, new Set(['review:gone-deck']))).toBe(notes.length);
  });

  it('filters by reminders / milestones / new with real counts', () => {
    const notes = buildNotifications(
      baseInput({
        activityDays: ['2026-11-30', '2026-12-01'],
        openedSpecialtyIds: new Set(),
      }),
    );
    const counts = filterCounts(notes);
    expect(counts.all).toBe(notes.length);
    expect(counts.reminders).toBe(filterNotifications(notes, 'reminders').length);
    expect(counts.new).toBe(10);
    expect(filterNotifications(notes, 'milestones').every((n) => n.kind === 'milestone')).toBe(
      true,
    );
  });

  it('labels today, yesterday and earlier dates', () => {
    expect(notificationDayLabel('2026-12-02', TODAY)).toBe('Today');
    expect(notificationDayLabel('2026-12-01', TODAY)).toBe('Yesterday');
    expect(notificationDayLabel('2026-11-29', TODAY)).toBe('Nov 29');
  });

  it('produces an empty list — never invented rows — for a fresh user with tracks opened', () => {
    const far: CardReview = {
      cardId: 'c1',
      ease: 2.5,
      intervalDays: 5,
      repetitions: 2,
      nextReviewDay: '2026-12-10',
      lastReviewedDay: TODAY,
    };
    const notes = buildNotifications(
      baseInput({
        decks: [deck('d1', ['c1'])],
        cardReviews: { c1: far },
      }),
    );
    expect(notes).toEqual([]);
  });
});
