/**
 * NurseVerse V3 — Study Plan agent.
 *
 * Pure functions only: no React, no storage, no network. The agent
 * builds a real weekly study plan from the learner's actual state:
 * next uncompleted lessons (catalog order), due flashcard reviews
 * (Study Coach SM-2 due logic), and the weakest quiz sets
 * (last-attempt percentages). Nothing is invented: a week with no
 * remaining lessons plans no lessons, a day with no due cards plans
 * no review, and a quiz task only exists for a real quiz set.
 *
 * Week numbering is relative because the app stores no enrolment or
 * start date: Week 1 is always the current week (Monday–Sunday),
 * Week 2 the next, and so on. Dates shown are the real calendar
 * dates of those weeks — never the reference screenshots' April 2025
 * demo dates.
 *
 * "In Progress" is a derived label, not stored state: a lesson is
 * either complete or not, so the first not-yet-done task of today is
 * shown as the current (in-progress) task.
 */

import { addDays } from './studyCoach';
import type { CardReview } from './studyCoach';
import type { FlashcardDeck, Lesson, QuizSet } from '../data/types';

export type PlanTaskKind = 'lesson' | 'review' | 'quiz';

export type PlanTaskStatus = 'completed' | 'in-progress' | 'not-started';

export interface PlanTask {
  id: string;
  kind: PlanTaskKind;
  /** 'YYYY-MM-DD' the task is scheduled. */
  date: string;
  title: string;
  titleAr?: string;
  subtitle: string;
  subtitleAr?: string;
  durationMin: number;
  lessonId?: string;
  deckId?: string;
  setId?: string;
  level?: number;
  levelName?: string;
  /** Cards in a review task / questions in a quiz task. */
  itemCount?: number;
  /** For review tasks: how many of the cards were reviewed on the task day. */
  reviewedCount?: number;
  done: boolean;
  status: PlanTaskStatus;
}

export interface WeekDayPlan {
  /** 'YYYY-MM-DD'. */
  date: string;
  weekday: string;
  dayNum: number;
  monthShort: string;
  isToday: boolean;
  isPast: boolean;
  tasks: PlanTask[];
  doneCount: number;
  totalCount: number;
  complete: boolean;
}

export interface WeeklyGoal {
  id: 'lessons' | 'reviews' | 'quizzes' | 'streak';
  title: string;
  titleAr: string;
  done: number;
  target: number;
  pct: number;
}

export interface WeekPlan {
  /** 0 = current week, 1 = next week, … */
  weekOffset: number;
  /** Week number shown to the user (Week 1 = current week). */
  weekNumber: number;
  weekStart: string;
  weekEnd: string;
  /** e.g. "Dec 7 – Dec 13". */
  dateRangeLabel: string;
  /** e.g. "Dec 7 – Dec 13, 2026". */
  dateRangeLabelLong: string;
  level: number;
  levelName: string;
  days: WeekDayPlan[];
  totalTasks: number;
  doneTasks: number;
  /** doneTasks / totalTasks, 0 when there are no tasks. */
  overallPct: number;
  goals: WeeklyGoal[];
  /** How many weeks the picker should offer (at least 3). */
  maxWeeks: number;
}

export interface QuizAttemptInput {
  setId: string;
  pct: number;
  /** ISO timestamp of the attempt. */
  dateISO: string;
}

/** The metadata a plan needs from a lesson (no section bodies). */
export type PlanLesson = Pick<
  Lesson,
  'id' | 'title' | 'subtitle' | 'durationMin' | 'level' | 'levelName'
> & { subtitleAr?: string };

/** The metadata a plan needs from a quiz set (no questions). */
export type PlanQuizSet = {
  id: string;
  title: string;
  category: string;
  level?: number;
  questionCount?: number;
};

export interface PlanInput {
  lessons: PlanLesson[];
  decks: FlashcardDeck[];
  quizSets: PlanQuizSet[];
  completedLessonIds: ReadonlySet<string> | string[];
  cardReviews: Record<string, CardReview>;
  quizAttempts: Record<string, QuizAttemptInput>;
  /** 'YYYY-MM-DD' days with any learning activity. */
  activityDays: string[];
  /** 'YYYY-MM-DD'. */
  today: string;
  /** 0 = current week. Defaults to 0. */
  weekOffset?: number;
}

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

/** Monday of the week containing `day` (weeks run Monday–Sunday). */
export function mondayOfWeek(day: string): string {
  const d = new Date(`${day}T00:00:00.000Z`);
  // getUTCDay: 0 = Sunday … 6 = Saturday. Monday is 1.
  const dow = d.getUTCDay();
  const back = dow === 0 ? 6 : dow - 1;
  return addDays(day, -back);
}

/** The 7 'YYYY-MM-DD' dates of the week starting on `weekStart` (a Monday). */
export function weekDates(weekStart: string): string[] {
  return Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
}

function parseDay(day: string): Date {
  return new Date(`${day}T00:00:00.000Z`);
}

export function weekdayName(day: string): string {
  const dow = parseDay(day).getUTCDay();
  return WEEKDAYS[dow === 0 ? 6 : dow - 1];
}

export function dayNumOf(day: string): number {
  return parseDay(day).getUTCDate();
}

export function monthShortOf(day: string): string {
  return MONTHS[parseDay(day).getUTCMonth()];
}

export function yearOf(day: string): number {
  return parseDay(day).getUTCFullYear();
}

function shortDate(day: string): string {
  return `${monthShortOf(day)} ${dayNumOf(day)}`;
}

/** Lessons not yet completed, in catalog order. */
export function nextUncompletedLessons<T extends { id: string }>(
  lessons: T[],
  completedLessonIds: ReadonlySet<string> | string[],
): T[] {
  const done = completedLessonIds instanceof Set
    ? completedLessonIds
    : new Set(completedLessonIds);
  return lessons.filter((lesson) => !done.has(lesson.id));
}

/**
 * Weakest quiz sets first: sets the learner has attempted, ordered by
 * last-attempt percentage ascending (lowest first), excluding sets
 * already at 100%. When nothing has been attempted yet, the first set
 * in catalog order is returned so the plan can still schedule a first
 * quiz — it is a real set, not invented content.
 */
export function weakestQuizSets(
  quizSets: PlanQuizSet[],
  quizAttempts: Record<string, QuizAttemptInput>,
  limit = 2,
): { set: PlanQuizSet; pct: number | null }[] {
  const attempted = Object.values(quizAttempts);
  if (attempted.length === 0) {
    return quizSets.slice(0, limit).map((set) => ({ set, pct: null }));
  }
  return attempted
    .filter((a) => a.pct < 100)
    .sort((a, b) => a.pct - b.pct)
    .map((a) => {
      const set = quizSets.find((s) => s.id === a.setId);
      return set ? { set, pct: a.pct } : null;
    })
    .filter((x): x is { set: QuizSet; pct: number } => x !== null)
    .slice(0, limit);
}

/** How many week-picker entries to offer (at least 3). */
export function maxWeeksFor(remainingLessons: number): number {
  if (remainingLessons <= 0) return 3;
  return Math.max(3, Math.ceil(remainingLessons / 7));
}

function lessonTask(lesson: PlanLesson, date: string, isCurrent: boolean): PlanTask {
  return {
    id: `lesson:${lesson.id}:${date}`,
    kind: 'lesson',
    date,
    title: lesson.title,
    subtitle: lesson.subtitle,
    subtitleAr: lesson.subtitleAr,
    durationMin: lesson.durationMin,
    lessonId: lesson.id,
    level: lesson.level,
    levelName: lesson.levelName,
    done: false, // filled in by the caller, which knows completion state
    status: isCurrent ? 'in-progress' : 'not-started',
  };
}

function applyDoneState(
  tasks: PlanTask[],
  completedLessonIds: ReadonlySet<string>,
  today: string,
): PlanTask[] {
  // The first not-done task of today is the current (in-progress) one.
  let currentMarked = false;
  return tasks.map((task) => {
    let done = task.done;
    if (task.kind === 'lesson' && task.lessonId) {
      done = completedLessonIds.has(task.lessonId);
    }
    let status: PlanTaskStatus = 'not-started';
    if (done) {
      status = 'completed';
    } else if (task.date === today && !currentMarked) {
      status = 'in-progress';
      currentMarked = true;
    }
    return { ...task, done, status };
  });
}

/**
 * Build the plan for one week. Every task is derived from real state:
 * lessons from the catalog + completion set, reviews from the Study
 * Coach due queue, quizzes from the weakest attempted sets.
 */
export function buildWeekPlan(input: PlanInput): WeekPlan {
  const offset = input.weekOffset ?? 0;
  const completed =
    input.completedLessonIds instanceof Set
      ? input.completedLessonIds
      : new Set(input.completedLessonIds);
  const weekStart = addDays(mondayOfWeek(input.today), offset * 7);
  const dates = weekDates(weekStart);
  const weekEnd = dates[6];
  const remaining = nextUncompletedLessons(input.lessons, completed);

  // This week's lessons: a stable 7-lesson block of the catalog — the
  // block containing the first uncompleted lesson. Completed lessons
  // inside the block stay visible as done tasks (so the week's progress
  // rings actually move), and finishing the block advances to the next
  // one. The block is derived from the completion set alone, so no
  // completion dates need to be stored.
  const firstUncompletedIdx = input.lessons.findIndex((l) => !completed.has(l.id));
  const blockStart =
    firstUncompletedIdx < 0
      ? 0
      : Math.floor(firstUncompletedIdx / 7) * 7 + offset * 7;
  const weekLessons =
    firstUncompletedIdx < 0
      ? []
      : input.lessons.slice(blockStart, blockStart + 7);

  const tasksByDate = new Map<string, PlanTask[]>();
  const push = (task: PlanTask) => {
    const list = tasksByDate.get(task.date) ?? [];
    list.push(task);
    tasksByDate.set(task.date, list);
  };

  weekLessons.forEach((lesson, i) => {
    push(lessonTask(lesson, dates[Math.min(i, 6)], false));
  });

  // Review tasks: every card's real next-review day decides its day.
  // Never-reviewed cards count as due today (current week only);
  // overdue cards land on today; cards already scheduled later this
  // week land on their own nextReviewDay. Future weeks only see cards
  // whose nextReviewDay actually falls in that week.
  const reviewGroups = new Map<string, { deckId: string; deckTitle: string; cardIds: string[]; date: string }>();
  const inWeek = (d: string) => d >= weekStart && d <= weekEnd;
  for (const deck of input.decks) {
    for (const card of deck.cards) {
      const review = input.cardReviews[card.id];
      let date: string;
      if (!review) {
        if (offset !== 0) continue;
        date = input.today;
      } else if (review.nextReviewDay <= input.today) {
        date = input.today;
      } else {
        date = review.nextReviewDay;
      }
      if (!inWeek(date)) continue;
      const key = `${date}:${deck.id}`;
      const group = reviewGroups.get(key) ?? {
        deckId: deck.id,
        deckTitle: deck.title,
        cardIds: [],
        date,
      };
      group.cardIds.push(card.id);
      reviewGroups.set(key, group);
    }
  }
  for (const group of reviewGroups.values()) {
    const reviewedCount = group.cardIds.filter(
      (id) => input.cardReviews[id]?.lastReviewedDay === group.date,
    ).length;
    const done = group.cardIds.length > 0 && reviewedCount === group.cardIds.length;
    push({
      id: `review:${group.deckId}:${group.date}`,
      kind: 'review',
      date: group.date,
      title: `Review: ${group.deckTitle}`,
      titleAr: `مراجعة: ${group.deckTitle}`,
      subtitle: `${group.cardIds.length} card${group.cardIds.length === 1 ? '' : 's'} due — spaced repetition`,
      subtitleAr: `بطاقة مستحقة للمراجعة بالتكرار المتباعد`,
      durationMin: Math.max(5, Math.min(30, group.cardIds.length * 2)),
      deckId: group.deckId,
      itemCount: group.cardIds.length,
      reviewedCount,
      done,
      status: 'not-started',
    });
  }

  // Quiz tasks: weakest set on Wednesday, second-weakest (or the same
  // rotation) on Sunday as the weekly review quiz.
  const weakest = weakestQuizSets(input.quizSets, input.quizAttempts, 2);
  const quizPlan: { set: PlanQuizSet; pct: number | null; date: string; title: string; titleAr: string }[] = [];
  if (weakest[0]) {
    quizPlan.push({
      ...weakest[0],
      date: dates[2],
      title: `Practice Quiz: ${weakest[0].set.title}`,
      titleAr: `اختبار تدريبي: ${weakest[0].set.title}`,
    });
  }
  if (weakest[1]) {
    quizPlan.push({
      ...weakest[1],
      date: dates[6],
      title: `Weekly Review Quiz: ${weakest[1].set.title}`,
      titleAr: `اختبار المراجعة الأسبوعية: ${weakest[1].set.title}`,
    });
  } else if (weakest[0] && offset > 0) {
    // Future weeks with a single weak set: review it again on Sunday.
    quizPlan.push({
      ...weakest[0],
      date: dates[6],
      title: `Weekly Review Quiz: ${weakest[0].set.title}`,
      titleAr: `اختبار المراجعة الأسبوعية: ${weakest[0].set.title}`,
    });
  }
  for (const item of quizPlan) {
    const attempt = input.quizAttempts[item.set.id];
    const done =
      attempt !== undefined && attempt.dateISO.slice(0, 10) === item.date;
    push({
      id: `quiz:${item.set.id}:${item.date}`,
      kind: 'quiz',
      date: item.date,
      title: item.title,
      titleAr: item.titleAr,
      subtitle:
        item.pct === null
          ? `${item.set.questionCount ?? 0} questions · your first try`
          : `${item.set.questionCount ?? 0} questions · last score ${item.pct}%`,
      subtitleAr:
        item.pct === null
          ? 'أول محاولة لك في هذا الاختبار'
          : `آخر نتيجة ${item.pct}%`,
      durationMin: Math.max(5, (item.set.questionCount ?? 0) * 2),
      setId: item.set.id,
      itemCount: item.set.questionCount ?? 0,
      done,
      status: 'not-started',
    });
  }

  const days: WeekDayPlan[] = dates.map((date) => {
    const raw = tasksByDate.get(date) ?? [];
    // Order within a day: lesson first, then review, then quiz.
    const order = { lesson: 0, review: 1, quiz: 2 } as const;
    const sorted = [...raw].sort((a, b) => order[a.kind] - order[b.kind]);
    const withDone = applyDoneState(sorted, completed, input.today);
    const doneCount = withDone.filter((t) => t.done).length;
    return {
      date,
      weekday: weekdayName(date),
      dayNum: dayNumOf(date),
      monthShort: monthShortOf(date),
      isToday: date === input.today,
      isPast: date < input.today,
      tasks: withDone,
      doneCount,
      totalCount: withDone.length,
      complete: withDone.length > 0 && doneCount === withDone.length,
    };
  });

  const allTasks = days.flatMap((d) => d.tasks);
  const totalTasks = allTasks.length;
  const doneTasks = allTasks.filter((t) => t.done).length;

  // Weekly goals, all from the same real data as the plan above.
  const plannedLessons = allTasks.filter((t) => t.kind === 'lesson');
  const lessonsDone = plannedLessons.filter((t) => t.done).length;
  const reviewTasks = allTasks.filter((t) => t.kind === 'review');
  const reviewTarget = reviewTasks.reduce((s, t) => s + (t.itemCount ?? 0), 0);
  const reviewDone = reviewTasks.reduce((s, t) => s + (t.reviewedCount ?? 0), 0);
  const quizTasks = allTasks.filter((t) => t.kind === 'quiz');
  const quizzesDone = quizTasks.filter((t) => t.done).length;
  const activeDaysThisWeek = input.activityDays.filter(
    (d) => d >= weekStart && d <= weekEnd,
  ).length;

  const pct = (done: number, target: number) =>
    target <= 0 ? 0 : Math.round((done / target) * 100);

  const goals: WeeklyGoal[] = [
    {
      id: 'lessons',
      title: 'Complete Weekly Goal',
      titleAr: 'أكمل هدف الأسبوع',
      done: lessonsDone,
      target: plannedLessons.length,
      pct: pct(lessonsDone, plannedLessons.length),
    },
    {
      id: 'reviews',
      title: 'Review Due Cards',
      titleAr: 'راجع البطاقات المستحقة',
      done: reviewDone,
      target: reviewTarget,
      pct: pct(reviewDone, reviewTarget),
    },
    {
      id: 'quizzes',
      title: 'Practice Quizzes',
      titleAr: 'تدرّب على الاختبارات',
      done: quizzesDone,
      target: quizTasks.length,
      pct: pct(quizzesDone, quizTasks.length),
    },
    {
      id: 'streak',
      title: 'Keep Streak',
      titleAr: 'حافظ على السلسلة',
      done: activeDaysThisWeek,
      target: 7,
      pct: pct(activeDaysThisWeek, 7),
    },
  ];

  const firstLesson = weekLessons[0] ?? remaining[0];
  const level = firstLesson ? firstLesson.level : 5;
  const levelName = firstLesson ? firstLesson.levelName : 'Specialty';

  return {
    weekOffset: offset,
    weekNumber: offset + 1,
    weekStart,
    weekEnd,
    dateRangeLabel: `${shortDate(weekStart)} – ${shortDate(weekEnd)}`,
    dateRangeLabelLong: `${shortDate(weekStart)} – ${shortDate(weekEnd)}, ${yearOf(weekEnd)}`,
    level,
    levelName,
    days,
    totalTasks,
    doneTasks,
    overallPct: totalTasks === 0 ? 0 : Math.round((doneTasks / totalTasks) * 100),
    goals,
    maxWeeks: maxWeeksFor(remaining.length),
  };
}

/** Today's day plan from a built week (or an empty day when today is outside it). */
export function todayPlan(plan: WeekPlan, today: string): WeekDayPlan | null {
  return plan.days.find((d) => d.date === today) ?? null;
}

/**
 * The next not-yet-done tasks on or after today, soonest first.
 * These feed the "Upcoming Tasks" section — no times are invented:
 * each task shows its real day, not a clock time.
 */
export function upcomingTasks(plan: WeekPlan, today: string, limit = 3): PlanTask[] {
  return plan.days
    .flatMap((d) => d.tasks)
    .filter((t) => t.date >= today && !t.done)
    .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0))
    .slice(0, limit);
}
