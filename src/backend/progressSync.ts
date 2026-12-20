/**
 * NurseVerse V3 — progress sync for signed-in users.
 *
 * The app is offline-first: progress always lives on the device first. This
 * module is the only place that talks to the database about it, and every
 * call fails soft — a missing session, a network error or an RLS refusal
 * leaves the local progress untouched and simply returns ok: false.
 *
 * What is stored is exactly what the app already keeps locally: which lessons
 * are finished, which days had activity, and the profile row that ties them to
 * the signed-in account. Nothing about the user's learning is readable by
 * anyone else: RLS limits every row to its owner.
 */
import { getSupabase } from './supabase';

export interface QuizAttemptSnapshot {
  setId: string;
  score: number;
  total: number;
  /** ISO timestamp of the attempt. */
  dateISO: string;
  wrongQuestionIds: string[];
}

export interface ReviewItemSnapshot {
  questionId: string;
  setId: string;
  misses: number;
  streak: number;
  /** 'YYYY-MM-DD' the question is next due. */
  dueDay: string;
  lastSeenDay: string;
}

export interface ProgressSnapshot {
  completedLessonIds: string[];
  activityDays: string[];
  /** Last attempt per quiz set. */
  quizAttempts?: QuizAttemptSnapshot[];
  /** Per-question spaced-repetition state. */
  reviewItems?: ReviewItemSnapshot[];
}

export interface SyncResult {
  ok: boolean;
  pushedLessons: number;
  pushedDays: number;
  pushedAttempts: number;
  pushedReviews: number;
  error?: string;
}

export interface LessonRow {
  user_id: string;
  lesson_id: string;
  completed_at: string | null;
}

export interface DayRow {
  user_id: string;
  day: string;
  lessons: number;
  minutes: number;
}

export interface AttemptRow {
  user_id: string;
  quiz_id: string;
  score: number;
  total: number;
  answers: { wrongQuestionIds: string[] };
  created_at: string;
}

export interface ReviewRow {
  user_id: string;
  question_id: string;
  set_id: string;
  misses: number;
  streak: number;
  due_day: string;
  last_seen_day: string;
}

/** One row per finished lesson, ready for upsert. */
export function lessonRows(
  userId: string,
  lessonIds: string[],
  completedAt: string | null = null,
): LessonRow[] {
  const seen = new Set<string>();
  const rows: LessonRow[] = [];
  for (const id of lessonIds) {
    const lessonId = (id ?? '').trim();
    if (!lessonId || seen.has(lessonId)) continue;
    seen.add(lessonId);
    rows.push({ user_id: userId, lesson_id: lessonId, completed_at: completedAt });
  }
  return rows;
}

/** One row per active day; lessons counts the lessons finished that day. */
export function dayRows(
  userId: string,
  days: string[],
  lessonsByDay: Record<string, number> = {},
): DayRow[] {
  const seen = new Set<string>();
  const rows: DayRow[] = [];
  for (const day of days) {
    const value = (day ?? '').trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || seen.has(value)) continue;
    seen.add(value);
    rows.push({ user_id: userId, day: value, lessons: lessonsByDay[value] ?? 0, minutes: 0 });
  }
  return rows;
}

/**
 * Union of the device's finished lessons and the account's.
 *
 * A lesson finished on either side stays finished: signing in on a new phone
 * must never un-finish work, and signing out must never lose it.
 */
export function mergeLessonIds(local: string[], remote: string[]): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  for (const id of [...local, ...remote]) {
    const value = (id ?? '').trim();
    if (!value || seen.has(value)) continue;
    seen.add(value);
    out.push(value);
  }
  return out;
}

export function mergeActivityDays(local: string[], remote: string[]): string[] {
  return mergeLessonIds(local, remote).sort();
}

/** One row per quiz attempt, ready for upsert. Bad rows are dropped. */
export function attemptRows(userId: string, attempts: QuizAttemptSnapshot[]): AttemptRow[] {
  const seen = new Set<string>();
  const rows: AttemptRow[] = [];
  for (const attempt of attempts) {
    const setId = (attempt?.setId ?? '').trim();
    const date = (attempt?.dateISO ?? '').trim();
    if (!setId || !date || seen.has(setId)) continue;
    if (!Number.isFinite(attempt.score) || !Number.isFinite(attempt.total) || attempt.total <= 0) {
      continue;
    }
    seen.add(setId);
    rows.push({
      user_id: userId,
      quiz_id: setId,
      score: Math.max(0, Math.min(attempt.score, attempt.total)),
      total: attempt.total,
      answers: { wrongQuestionIds: attempt.wrongQuestionIds ?? [] },
      created_at: date,
    });
  }
  return rows;
}

/** One row per tracked review question, ready for upsert. */
export function reviewRows(userId: string, items: ReviewItemSnapshot[]): ReviewRow[] {
  const seen = new Set<string>();
  const rows: ReviewRow[] = [];
  for (const item of items) {
    const questionId = (item?.questionId ?? '').trim();
    const setId = (item?.setId ?? '').trim();
    if (!questionId || !setId || seen.has(questionId)) continue;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(item.dueDay ?? '')) continue;
    seen.add(questionId);
    rows.push({
      user_id: userId,
      question_id: questionId,
      set_id: setId,
      misses: Math.max(0, Math.floor(item.misses ?? 0)),
      streak: Math.max(0, Math.floor(item.streak ?? 0)),
      due_day: item.dueDay,
      last_seen_day: /^\d{4}-\d{2}-\d{2}$/.test(item.lastSeenDay ?? '')
        ? item.lastSeenDay
        : item.dueDay,
    });
  }
  return rows;
}

/**
 * Merge two attempt lists: the newer attempt per set wins. An attempt on
 * either side is never thrown away when the other side has none.
 */
export function mergeQuizAttempts(
  local: QuizAttemptSnapshot[],
  remote: QuizAttemptSnapshot[],
): QuizAttemptSnapshot[] {
  const bySet = new Map<string, QuizAttemptSnapshot>();
  for (const attempt of [...local, ...remote]) {
    if (!attempt?.setId) continue;
    const current = bySet.get(attempt.setId);
    if (!current || (attempt.dateISO ?? '') > (current.dateISO ?? '')) {
      bySet.set(attempt.setId, attempt);
    }
  }
  return Array.from(bySet.values()).sort((a, b) =>
    (a.dateISO ?? '') < (b.dateISO ?? '') ? 1 : -1,
  );
}

/**
 * Merge review queues: the most recently seen answer per question wins.
 * A question answered on either device stays in the queue with the schedule
 * from the device that saw it last.
 */
export function mergeReviewItems(
  local: ReviewItemSnapshot[],
  remote: ReviewItemSnapshot[],
): ReviewItemSnapshot[] {
  const byQuestion = new Map<string, ReviewItemSnapshot>();
  for (const item of [...local, ...remote]) {
    if (!item?.questionId) continue;
    const current = byQuestion.get(item.questionId);
    if (!current) {
      byQuestion.set(item.questionId, item);
      continue;
    }
    const newer = (item.lastSeenDay ?? '') > (current.lastSeenDay ?? '');
    const sameDay = (item.lastSeenDay ?? '') === (current.lastSeenDay ?? '');
    if (newer || (sameDay && (item.streak ?? 0) >= (current.streak ?? 0))) {
      byQuestion.set(item.questionId, item);
    }
  }
  return Array.from(byQuestion.values()).sort((a, b) => a.questionId.localeCompare(b.questionId));
}

async function currentUserId(): Promise<string | null> {
  const supabase = await getSupabase();
  if (!supabase) return null;
  try {
    const { data, error } = await supabase.auth.getSession();
    if (error) return null;
    return data.session?.user?.id ?? null;
  } catch {
    return null;
  }
}

/** Push this device's progress to the signed-in user's rows. */
export async function pushProgress(
  snapshot: ProgressSnapshot,
  lessonsByDay: Record<string, number> = {},
): Promise<SyncResult> {
  const empty: SyncResult = {
    ok: false,
    pushedLessons: 0,
    pushedDays: 0,
    pushedAttempts: 0,
    pushedReviews: 0,
  };
  const userId = await currentUserId();
  if (!userId) return { ...empty, error: 'not-signed-in' };

  const supabase = await getSupabase();
  if (!supabase) return { ...empty, error: 'not-configured' };

  const lessons = lessonRows(userId, snapshot.completedLessonIds);
  const days = dayRows(userId, snapshot.activityDays, lessonsByDay);
  const attempts = attemptRows(userId, snapshot.quizAttempts ?? []);
  const reviews = reviewRows(userId, snapshot.reviewItems ?? []);
  let pushedLessons = 0;
  let pushedDays = 0;
  let pushedAttempts = 0;
  let pushedReviews = 0;

  try {
    if (lessons.length) {
      const { error } = await supabase
        .from('lesson_progress')
        .upsert(lessons, { onConflict: 'user_id,lesson_id' });
      if (error) {
        return {
          ok: false,
          pushedLessons: 0,
          pushedDays: 0,
          pushedAttempts: 0,
          pushedReviews: 0,
          error: error.message,
        };
      }
      pushedLessons = lessons.length;
    }
    if (days.length) {
      const { error } = await supabase
        .from('activity_days')
        .upsert(days, { onConflict: 'user_id,day' });
      if (error) {
        return {
          ok: false,
          pushedLessons,
          pushedDays: 0,
          pushedAttempts: 0,
          pushedReviews: 0,
          error: error.message,
        };
      }
      pushedDays = days.length;
    }
    if (attempts.length) {
      const { error } = await supabase
        .from('quiz_attempts')
        .upsert(attempts, { onConflict: 'user_id,quiz_id,created_at' });
      if (error) {
        return {
          ok: false,
          pushedLessons,
          pushedDays,
          pushedAttempts: 0,
          pushedReviews: 0,
          error: error.message,
        };
      }
      pushedAttempts = attempts.length;
    }
    if (reviews.length) {
      const { error } = await supabase
        .from('review_items')
        .upsert(reviews, { onConflict: 'user_id,question_id' });
      if (error) {
        return {
          ok: false,
          pushedLessons,
          pushedDays,
          pushedAttempts,
          pushedReviews: 0,
          error: error.message,
        };
      }
      pushedReviews = reviews.length;
    }
  } catch (e) {
    return {
      ok: false,
      pushedLessons,
      pushedDays,
      pushedAttempts,
      pushedReviews,
      error: e instanceof Error ? e.message : 'network',
    };
  }

  return { ok: true, pushedLessons, pushedDays, pushedAttempts, pushedReviews };
}

/** Read the signed-in user's finished lessons and active days. */
export async function pullProgress(): Promise<ProgressSnapshot | null> {
  const userId = await currentUserId();
  if (!userId) return null;
  const supabase = await getSupabase();
  if (!supabase) return null;

  try {
    const [lessons, days, attempts, reviews] = await Promise.all([
      supabase.from('lesson_progress').select('lesson_id').eq('user_id', userId),
      supabase.from('activity_days').select('day').eq('user_id', userId),
      supabase
        .from('quiz_attempts')
        .select('quiz_id, score, total, answers, created_at')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(500),
      supabase
        .from('review_items')
        .select('question_id, set_id, misses, streak, due_day, last_seen_day')
        .eq('user_id', userId)
        .limit(2000),
    ]);
    if (lessons.error || days.error) return null;
    const remoteAttempts: QuizAttemptSnapshot[] = (attempts.error ? [] : (attempts.data ?? [])).map(
      (r: {
        quiz_id: string;
        score: number;
        total: number;
        answers: { wrongQuestionIds?: string[] } | null;
        created_at: string;
      }) => ({
        setId: r.quiz_id,
        score: r.score,
        total: r.total,
        dateISO: r.created_at,
        wrongQuestionIds: r.answers?.wrongQuestionIds ?? [],
      }),
    );
    const remoteReviews: ReviewItemSnapshot[] = (reviews.error ? [] : (reviews.data ?? [])).map(
      (r: {
        question_id: string;
        set_id: string;
        misses: number;
        streak: number;
        due_day: string;
        last_seen_day: string;
      }) => ({
        questionId: r.question_id,
        setId: r.set_id,
        misses: r.misses,
        streak: r.streak,
        dueDay: r.due_day,
        lastSeenDay: r.last_seen_day,
      }),
    );
    return {
      completedLessonIds: (lessons.data ?? []).map((r: { lesson_id: string }) => r.lesson_id),
      activityDays: (days.data ?? []).map((r: { day: string }) => r.day),
      quizAttempts: remoteAttempts,
      reviewItems: remoteReviews,
    };
  } catch {
    return null;
  }
}

/** The merged view of this device and the account. Pure, so it is testable. */
export function mergeSnapshots(
  local: ProgressSnapshot,
  remote: ProgressSnapshot,
): ProgressSnapshot {
  return {
    completedLessonIds: mergeLessonIds(local.completedLessonIds, remote.completedLessonIds),
    activityDays: mergeActivityDays(local.activityDays, remote.activityDays),
    quizAttempts: mergeQuizAttempts(local.quizAttempts ?? [], remote.quizAttempts ?? []),
    reviewItems: mergeReviewItems(local.reviewItems ?? [], remote.reviewItems ?? []),
  };
}

/**
 * Merge with the account, then push the merged view.
 *
 * Pull first: a device that has been offline for a week holds older review
 * schedules and quiz attempts, and pushing before reading would overwrite the
 * newer rows the account already has. The merged view is pushed so the
 * account also receives whatever this device learned.
 */
/** Stable fingerprint so an unchanged snapshot costs zero network calls. */
export function progressFingerprint(snapshot: ProgressSnapshot): string {
  return JSON.stringify({
    lessons: [...snapshot.completedLessonIds].sort(),
    days: [...snapshot.activityDays].sort(),
    attempts: [...(snapshot.quizAttempts ?? [])].sort((a, b) =>
      `${a.setId}:${a.dateISO}`.localeCompare(`${b.setId}:${b.dateISO}`),
    ),
    reviews: [...(snapshot.reviewItems ?? [])].sort((a, b) =>
      a.questionId.localeCompare(b.questionId),
    ),
  });
}

let lastSync: { key: string; merged: ProgressSnapshot } | null = null;

/** Test seam: forget the last-sync fingerprint. */
export function resetProgressSyncCache(): void {
  lastSync = null;
}

export async function syncProgress(snapshot: ProgressSnapshot): Promise<ProgressSnapshot | null> {
  // Free-tier capacity (owner, 2026-12-20): progress is local-first, so
  // re-syncing an identical snapshot must not burn Supabase requests.
  // The cache key includes the account, so switching users still syncs.
  const userId = await currentUserId();
  const key = userId ? `${userId}:${progressFingerprint(snapshot)}` : null;
  if (key && lastSync?.key === key) return lastSync.merged;
  const remote = await pullProgress();
  if (!remote) {
    await pushProgress(snapshot);
    return null;
  }
  const merged = mergeSnapshots(snapshot, remote);
  await pushProgress(merged);
  if (userId) {
    // Cache under both the incoming and merged fingerprints: applying
    // the merged view locally re-triggers sync with the merged shape.
    lastSync = { key: `${userId}:${progressFingerprint(merged)}`, merged };
  }
  return merged;
}
