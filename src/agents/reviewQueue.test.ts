import {
  MASTERED_STREAK,
  REVIEW_LADDER_DAYS,
  applyAttemptToReviews,
  buildReviewQueue,
  isDue,
  overdueDays,
  reviewAfterAnswer,
  reviewStats,
} from './reviewQueue';
import type { ReviewItem } from './reviewQueue';

const TODAY = '2026-12-04';

function item(over: Partial<ReviewItem> = {}): ReviewItem {
  return {
    questionId: 'q1',
    setId: 'set-a',
    misses: 1,
    streak: 0,
    dueDay: TODAY,
    lastSeenDay: TODAY,
    ...over,
  };
}

describe('reviewAfterAnswer', () => {
  it('schedules a missed question for today and resets the streak', () => {
    const next = reviewAfterAnswer(undefined, 'q1', 'set-a', false, TODAY);
    expect(next).toEqual({
      questionId: 'q1',
      setId: 'set-a',
      misses: 1,
      streak: 0,
      dueDay: TODAY,
      lastSeenDay: TODAY,
    });
  });

  it('counts repeated misses without losing the set', () => {
    const first = item({ misses: 2, streak: 0, dueDay: '2026-11-30' });
    const next = reviewAfterAnswer(first, 'q1', 'other-set', false, TODAY);
    expect(next?.misses).toBe(3);
    expect(next?.setId).toBe('set-a');
    expect(next?.dueDay).toBe(TODAY);
  });

  it('walks a correct answer down the ladder', () => {
    const first = reviewAfterAnswer(item(), 'q1', 'set-a', true, TODAY);
    expect(first?.streak).toBe(1);
    expect(first?.dueDay).toBe('2026-12-05'); // +1 day
    const second = reviewAfterAnswer(first ?? undefined, 'q1', 'set-a', true, TODAY);
    expect(second?.streak).toBe(2);
    expect(second?.dueDay).toBe('2026-12-07'); // +3 days
  });

  it('retires a question after MASTERED_STREAK correct answers', () => {
    let current: ReviewItem | null = item();
    for (let i = 0; i < MASTERED_STREAK; i += 1) {
      current = reviewAfterAnswer(current ?? undefined, 'q1', 'set-a', true, TODAY);
    }
    expect(current).toBeNull();
  });

  it('starts the ladder at one day and retires anything already at mastery', () => {
    expect(REVIEW_LADDER_DAYS[0]).toBe(1);
    expect(reviewAfterAnswer(item({ streak: 10 }), 'q1', 'set-a', true, TODAY)).toBeNull();
  });
});

describe('isDue / overdueDays', () => {
  it('treats today and earlier as due', () => {
    expect(isDue(item({ dueDay: TODAY }), TODAY)).toBe(true);
    expect(isDue(item({ dueDay: '2026-12-01' }), TODAY)).toBe(true);
    expect(isDue(item({ dueDay: '2026-12-10' }), TODAY)).toBe(false);
  });

  it('reports how many days overdue a question is', () => {
    expect(overdueDays(item({ dueDay: '2026-11-29' }), TODAY)).toBe(5);
    expect(overdueDays(item({ dueDay: '2026-12-09' }), TODAY)).toBe(-5);
  });
});

describe('applyAttemptToReviews', () => {
  it('adds every missed question and leaves the rest untracked', () => {
    const next = applyAttemptToReviews({}, 'set-a', ['q1', 'q2', 'q3'], ['q2'], TODAY);
    expect(Object.keys(next)).toEqual(['q2']);
    expect(next.q2.misses).toBe(1);
  });

  it('advances tracked questions that were answered correctly', () => {
    const store = { q1: item({ streak: 0 }) };
    const next = applyAttemptToReviews(store, 'set-a', ['q1', 'q2'], [], TODAY);
    expect(next.q1.streak).toBe(1);
    expect(next.q1.dueDay).toBe('2026-12-05');
    expect(next.q2).toBeUndefined();
  });

  it('keeps the store intact when a wrong answer repeats', () => {
    const store = { q1: item({ misses: 4, streak: 2 }) };
    const next = applyAttemptToReviews(store, 'set-a', ['q1'], ['q1'], TODAY);
    expect(next.q1.misses).toBe(5);
    expect(next.q1.streak).toBe(0);
    expect(next.q1.dueDay).toBe(TODAY);
  });

  it('queues a correct-but-guessed question for tomorrow without counting a miss', () => {
    const next = applyAttemptToReviews({}, 'set-a', ['q1', 'q2'], [], TODAY, ['q1']);
    expect(Object.keys(next)).toEqual(['q1']);
    expect(next.q1).toMatchObject({ misses: 0, streak: 0, dueDay: '2026-12-05' });
  });

  it('a guessed-correct answer never advances or retires a tracked question', () => {
    // Streak 2: one more confident correct would retire it as mastered.
    const store = { q1: item({ misses: 3, streak: 2 }) };
    const next = applyAttemptToReviews(store, 'set-a', ['q1'], [], TODAY, ['q1']);
    expect(next.q1).toMatchObject({ misses: 3, streak: 0, dueDay: '2026-12-05' });
  });

  it('wrong wins if an id is somehow both wrong and fragile', () => {
    const next = applyAttemptToReviews({}, 'set-a', ['q1'], ['q1'], TODAY, ['q1']);
    expect(next.q1).toMatchObject({ misses: 1, dueDay: TODAY });
  });
});

describe('buildReviewQueue', () => {
  it('returns due questions most overdue first, then most missed', () => {
    const store: Record<string, ReviewItem> = {
      a: item({ questionId: 'a', dueDay: '2026-12-03', misses: 1 }),
      b: item({ questionId: 'b', dueDay: '2026-11-28', misses: 1 }),
      c: item({ questionId: 'c', dueDay: '2026-12-04', misses: 5 }),
      d: item({ questionId: 'd', dueDay: '2026-12-20', misses: 9 }),
    };
    const queue = buildReviewQueue(store, TODAY);
    expect(queue.map((q) => q.questionId)).toEqual(['b', 'a', 'c']);
  });

  it('respects the limit', () => {
    const store: Record<string, ReviewItem> = {
      a: item({ questionId: 'a' }),
      b: item({ questionId: 'b' }),
      c: item({ questionId: 'c' }),
    };
    expect(buildReviewQueue(store, TODAY, 2)).toHaveLength(2);
    expect(buildReviewQueue(store, TODAY, 0)).toHaveLength(0);
  });

  it('is empty when nothing is due', () => {
    expect(buildReviewQueue({ x: item({ questionId: 'x', dueDay: '2027-01-01' }) }, TODAY)).toEqual(
      [],
    );
  });
});

describe('reviewStats', () => {
  it('splits tracked questions into due and upcoming', () => {
    const store: Record<string, ReviewItem> = {
      a: item({ questionId: 'a', dueDay: '2026-12-01', misses: 2 }),
      b: item({ questionId: 'b', dueDay: '2026-12-30', misses: 1, setId: 'set-b' }),
    };
    expect(reviewStats(store, TODAY)).toEqual({
      tracked: 2,
      due: 1,
      upcoming: 1,
      totalMisses: 3,
      sets: 2,
    });
  });

  it('handles an empty store', () => {
    expect(reviewStats({}, TODAY)).toEqual({
      tracked: 0,
      due: 0,
      upcoming: 0,
      totalMisses: 0,
      sets: 0,
    });
  });
});
