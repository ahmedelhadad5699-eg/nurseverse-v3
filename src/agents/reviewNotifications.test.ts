/**
 * Smart Review notification: a due review question must show up as a real
 * notification, dated on its real due day, and must not appear when nothing
 * is due. Uses the real notification agent with the smallest input it needs.
 */

import { buildNotifications } from './notificationAgent';
import type { NotificationInput } from './notificationAgent';
import type { ReviewItem } from './reviewQueue';

const TODAY = '2026-12-04';

function baseInput(over: Partial<NotificationInput> = {}): NotificationInput {
  return {
    decks: [],
    cardReviews: {},
    quizAttempts: {},
    completedLessonIds: [],
    totalLessons: 10,
    activityDays: [TODAY],
    openedSpecialtyIds: [],
    today: TODAY,
    ...over,
  };
}

function reviewItem(over: Partial<ReviewItem> = {}): ReviewItem {
  return {
    questionId: 'dka-q03',
    setId: 'dka-distinctive-presentations',
    misses: 2,
    streak: 0,
    dueDay: TODAY,
    lastSeenDay: TODAY,
    ...over,
  };
}

describe('buildNotifications — Smart Review', () => {
  it('adds one due-review notification with the real count and route', () => {
    const list = buildNotifications(
      baseInput({
        reviewItems: {
          a: reviewItem({ questionId: 'a' }),
          b: reviewItem({ questionId: 'b', dueDay: '2026-12-01' }),
          c: reviewItem({ questionId: 'c', dueDay: '2026-12-20' }),
        },
      }),
    );
    const smart = list.find((n) => n.id === 'review:smart');
    expect(smart).toBeDefined();
    expect(smart?.route).toBe('Review');
    expect(smart?.title).toContain('2 questions');
    // Dated on the oldest due question's real due day.
    expect(smart?.date).toBe('2026-12-01');
  });

  it('stays quiet when nothing is due', () => {
    const list = buildNotifications(
      baseInput({ reviewItems: { a: reviewItem({ dueDay: '2027-01-01' }) } }),
    );
    expect(list.some((n) => n.id === 'review:smart')).toBe(false);
  });

  it('stays quiet when the queue is empty or absent', () => {
    expect(buildNotifications(baseInput()).some((n) => n.id === 'review:smart')).toBe(false);
    expect(buildNotifications(baseInput({ reviewItems: {} })).some((n) => n.id === 'review:smart')).toBe(
      false,
    );
  });

  it('uses the singular form for one due question', () => {
    const list = buildNotifications(baseInput({ reviewItems: { a: reviewItem() } }));
    const smart = list.find((n) => n.id === 'review:smart');
    expect(smart?.title).toContain('1 question due');
    expect(smart?.body).toContain('1 question you missed');
  });
});
