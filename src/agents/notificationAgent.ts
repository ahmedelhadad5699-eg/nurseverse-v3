/**
 * NurseVerse V3 — Notification agent.
 *
 * Pure functions only: no React, no storage, no network. Notifications
 * are derived from the learner's real state each time they are built —
 * nothing is invented, and there are no other people here:
 *
 * - due flashcard reviews (per deck, from the Study Coach due queue)
 * - streak at risk (no activity today and a live streak)
 * - milestones reached (lesson-completion % and streak days, from
 *   the Progress agent's own thresholds)
 * - new specialty tracks (the 10 real tracks, only while never opened)
 * - weakest quiz set to retry (last-attempt percentage below 100%)
 *
 * createdAt is derived, not invented: a due-review notification is
 * dated on the most overdue card's real next-review day; everything
 * else is dated today, the day the condition became visible, because
 * the app stores no history of when a condition first appeared.
 * Notification ids are stable per condition (except the streak one,
 * which is per day), so the read/unread set stored on the device
 * keeps working across renders. Read state itself is NOT kept here —
 * the screens own it in AsyncStorage; this module only computes
 * which of the current notifications are still unread.
 */

import { SPECIALTY_TRACK_INDEX } from '../data/specialtyIndex';
import type { FlashcardDeck } from '../data/types';
import { dueByDeck, dueCards, dueReviewedOutsideDecks } from './studyCoach';
import type { CardReview } from './studyCoach';
import { computeStreak } from './progressAgent';
import { buildReviewQueue, overdueDays } from './reviewQueue';
import type { ReviewItem } from './reviewQueue';
import type { QuizAttemptInput } from './planAgent';

/** AsyncStorage key for the set of read notification ids. */
export const NOTIFICATION_READ_KEY = '@nurseverse/notifications/read-ids/v1';

/** AsyncStorage key for the set of specialty track ids the user has opened. */
export const SPECIALTY_OPENED_KEY = '@nurseverse/specialties/opened-ids/v1';

export type NotificationKind = 'review' | 'streak' | 'milestone' | 'specialty' | 'quiz';

export interface NotificationTarget {
  route: string;
  params?: Record<string, string | boolean>;
}

export interface AppNotification {
  id: string;
  kind: NotificationKind;
  title: string;
  titleAr: string;
  body: string;
  bodyAr: string;
  /** ISO timestamp, derived (see header). */
  createdAt: string;
  /** 'YYYY-MM-DD' of createdAt, for day labels. */
  date: string;
  route: string;
  params?: Record<string, string | boolean>;
}

export interface NotificationInput {
  decks: FlashcardDeck[];
  cardReviews: Record<string, CardReview>;
  quizAttempts: Record<string, QuizAttemptInput>;
  completedLessonIds: ReadonlySet<string> | string[];
  totalLessons: number;
  /** 'YYYY-MM-DD' days with any learning activity. */
  activityDays: string[];
  /** Specialty track ids the user has already opened (device read set). */
  openedSpecialtyIds: ReadonlySet<string> | string[];
  /** 'YYYY-MM-DD'. */
  today: string;
  /** Smart Review queue: questions missed in quizzes (optional). */
  reviewItems?: Record<string, ReviewItem>;
}

export type NotificationFilter = 'all' | 'reminders' | 'milestones' | 'new';

const STREAK_MILESTONES = [3, 7, 14, 30];
const LESSON_MILESTONES = [25, 50, 75, 100];

function atMidnight(day: string): string {
  return `${day}T00:00:00.000Z`;
}

/**
 * Human day label for a notification date ("Today", "Yesterday", or
 * "Dec 5"). Exported for the Messages screen, which reuses it.
 */
export function notificationDayLabel(date: string, today: string): string {
  if (date === today) return 'Today';
  const d = new Date(`${date}T00:00:00.000Z`);
  const t = new Date(`${today}T00:00:00.000Z`);
  const diff = Math.round((t.getTime() - d.getTime()) / (24 * 60 * 60 * 1000));
  if (diff === 1) return 'Yesterday';
  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  return `${months[d.getUTCMonth()]} ${d.getUTCDate()}`;
}

/** Build every notification the current state justifies, newest first. */
export function buildNotifications(input: NotificationInput): AppNotification[] {
  const out: AppNotification[] = [];
  const completed =
    input.completedLessonIds instanceof Set
      ? input.completedLessonIds
      : new Set(input.completedLessonIds);
  const opened =
    input.openedSpecialtyIds instanceof Set
      ? input.openedSpecialtyIds
      : new Set(input.openedSpecialtyIds);

  // 1. Due flashcard reviews, one per deck with cards due.
  const due = dueCards(input.decks, input.cardReviews, input.today);
  const groups = dueByDeck(due);
  for (const group of groups) {
    const groupCards = due.filter((d) => d.deckId === group.deckId);
    // Most overdue card's real next-review day dates the notification.
    const mostOverdue = groupCards.reduce((a, b) => (a.overdueDays >= b.overdueDays ? a : b));
    const review = input.cardReviews[mostOverdue.card.id];
    const dueDay = review ? review.nextReviewDay : input.today;
    out.push({
      id: `review:${group.deckId}`,
      kind: 'review',
      title: `Review due: ${group.deckTitle}`,
      titleAr: `مراجعة مستحقة: ${group.deckTitle}`,
      body: `${group.count} card${group.count === 1 ? '' : 's'} due for spaced repetition — a few minutes now locks it in.`,
      bodyAr: `بطاقة مستحقة للمراجعة بالتكرار المتباعد — دقائق قليلة الآن تثبّت المعلومة.`,
      createdAt: atMidnight(dueDay),
      date: dueDay,
      route: 'FlashcardDeck',
      params: { deckId: group.deckId, reviewOnly: true },
    });
  }

  // 1a. Lesson-deck cards already studied and due today (outside
  // the starter decks) — counts audit 2026-12-12.
  const lessonDue = dueReviewedOutsideDecks(input.decks, input.cardReviews, input.today);
  if (lessonDue > 0) {
    out.push({
      id: 'review:lesson-decks',
      kind: 'review',
      title: `Review due: ${lessonDue} lesson card${lessonDue === 1 ? '' : 's'}`,
      titleAr: `مراجعة مستحقة: ${lessonDue} بطاقة دروس`,
      body: `${lessonDue} flashcard${lessonDue === 1 ? '' : 's'} from your lessons ${lessonDue === 1 ? 'is' : 'are'} due for spaced repetition today.`,
      bodyAr: 'بطاقات من دروسك مستحقة للمراجعة بالتكرار المتباعد اليوم.',
      createdAt: atMidnight(input.today),
      date: input.today,
      route: 'Flashcards',
    });
  }

  // 1b. Smart Review: questions missed in quizzes that are due now. Dated on
  // the oldest due question's real due day, like the deck reviews above.
  const smartDue = input.reviewItems ? buildReviewQueue(input.reviewItems, input.today, 500) : [];
  if (smartDue.length) {
    const oldest = smartDue.reduce((a, b) =>
      overdueDays(a, input.today) >= overdueDays(b, input.today) ? a : b,
    );
    const count = smartDue.length;
    out.push({
      id: 'review:smart',
      kind: 'review',
      title: `Smart Review: ${count} question${count === 1 ? '' : 's'} due`,
      titleAr: `مراجعة ذكية: ${count} سؤال مستحق`,
      body: `${count} question${count === 1 ? '' : 's'} you missed in quizzes ${count === 1 ? 'is' : 'are'} due for review — the explanations are right there.`,
      bodyAr: `${count} سؤال أخطأت فيه في الاختبارات مستحق للمراجعة — الشرح موجود معه.`,
      createdAt: atMidnight(oldest.dueDay),
      date: oldest.dueDay,
      route: 'Review',
    });
  }

  // 2. Streak at risk: no activity today, but a live streak exists.
  const streak = computeStreak(input.activityDays, input.today);
  const activeToday = input.activityDays.includes(input.today);
  if (streak > 0 && !activeToday) {
    out.push({
      id: `streak:risk:${input.today}`,
      kind: 'streak',
      title: `Your ${streak}-day streak is at risk`,
      titleAr: `سلسلة الـ ${streak} أيام في خطر`,
      body: `Study today to keep your ${streak}-day streak alive — any lesson, quiz or review counts.`,
      bodyAr: `ذاكر اليوم لتحافظ على سلسلة الـ ${streak} أيام — أي درس أو اختبار أو مراجعة يُحتسب.`,
      createdAt: atMidnight(input.today),
      date: input.today,
      route: 'Home',
    });
  }

  // 3. Milestones reached: lesson-completion % and streak days.
  const total = input.totalLessons;
  const pct = total > 0 ? Math.round((completed.size / total) * 100) : 0;
  for (const target of LESSON_MILESTONES) {
    if (pct >= target) {
      out.push({
        id: `milestone:lessons:${target}`,
        kind: 'milestone',
        title: `Milestone reached: ${target}% of lessons complete`,
        titleAr: `إنجاز: أكملت ${target}% من الدروس`,
        body: `You have completed ${completed.size} of ${total} lessons — ${target}% of your learning path.`,
        bodyAr: `أكملت ${completed.size} من ${total} درساً — ${target}% من مسار التعلم.`,
        createdAt: atMidnight(input.today),
        date: input.today,
        route: 'Learn',
      });
    }
  }
  for (const days of STREAK_MILESTONES) {
    if (streak >= days) {
      out.push({
        id: `milestone:streak:${days}`,
        kind: 'milestone',
        title: `${days}-day study streak`,
        titleAr: `سلسلة مذاكرة ${days} أيام`,
        body: `You have studied ${streak} day${streak === 1 ? '' : 's'} in a row. Keep it going.`,
        bodyAr: `ذاكرت ${streak} أيام متتالية. واصل.`,
        createdAt: atMidnight(input.today),
        date: input.today,
        route: 'Home',
      });
    }
  }

  // 4. New specialty tracks: the 10 real tracks, only while never opened.
  for (const track of SPECIALTY_TRACK_INDEX) {
    if (opened.has(track.id)) continue;
    out.push({
      id: `specialty:${track.id}`,
      kind: 'specialty',
      title: `New specialty track: ${track.name}`,
      titleAr: `مسار تخصصي جديد: ${track.nameAr}`,
      body: track.tagline,
      bodyAr: track.taglineAr,
      createdAt: atMidnight(input.today),
      date: input.today,
      route: 'SpecialtyDetail',
      params: { trackId: track.id },
    });
  }

  // 5. Weakest quiz set to retry (lowest last-attempt score below 100%).
  const attempts = Object.values(input.quizAttempts).filter((a) => a.pct < 100);
  if (attempts.length > 0) {
    const weakest = attempts.reduce((a, b) => (a.pct <= b.pct ? a : b));
    out.push({
      id: `quiz:retry:${weakest.setId}`,
      kind: 'quiz',
      title: 'Retry your weakest quiz',
      titleAr: 'أعد اختبارك الأضعف',
      body: `Your lowest score is ${weakest.pct}% — the questions you missed come first this time.`,
      bodyAr: `أدنى نتيجة لك هي ${weakest.pct}% — الأسئلة التي أخطأت فيها تأتي أولاً هذه المرة.`,
      createdAt: atMidnight(input.today),
      date: input.today,
      route: 'QuizRunner',
      params: { setId: weakest.setId },
    });
  }

  // Newest first; ties keep the priority order above (reviews, streak,
  // milestones, specialties, quiz).
  return out.sort((a, b) => (a.createdAt < b.createdAt ? 1 : a.createdAt > b.createdAt ? -1 : 0));
}

/** The current notifications the user has not read yet. */
export function unreadNotifications(
  notifications: AppNotification[],
  readIds: ReadonlySet<string> | string[],
): AppNotification[] {
  const read = readIds instanceof Set ? readIds : new Set(readIds);
  return notifications.filter((n) => !read.has(n.id));
}

/** How many current notifications are unread. */
export function unreadCount(
  notifications: AppNotification[],
  readIds: ReadonlySet<string> | string[],
): number {
  return unreadNotifications(notifications, readIds).length;
}

/** Filter chips for the Notifications screen. */
export function filterNotifications(
  notifications: AppNotification[],
  filter: NotificationFilter,
): AppNotification[] {
  switch (filter) {
    case 'reminders':
      return notifications.filter(
        (n) => n.kind === 'review' || n.kind === 'streak' || n.kind === 'quiz',
      );
    case 'milestones':
      return notifications.filter((n) => n.kind === 'milestone');
    case 'new':
      return notifications.filter((n) => n.kind === 'specialty');
    case 'all':
    default:
      return notifications;
  }
}

/** Counts per filter chip, from the current list. */
export function filterCounts(notifications: AppNotification[]): Record<NotificationFilter, number> {
  return {
    all: notifications.length,
    reminders: filterNotifications(notifications, 'reminders').length,
    milestones: filterNotifications(notifications, 'milestones').length,
    new: filterNotifications(notifications, 'new').length,
  };
}
