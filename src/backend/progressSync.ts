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

export interface ProgressSnapshot {
  completedLessonIds: string[];
  activityDays: string[];
}

export interface SyncResult {
  ok: boolean;
  pushedLessons: number;
  pushedDays: number;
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

/** One row per finished lesson, ready for upsert. */
export function lessonRows(userId: string, lessonIds: string[], completedAt: string | null = null): LessonRow[] {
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
export function dayRows(userId: string, days: string[], lessonsByDay: Record<string, number> = {}): DayRow[] {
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

async function currentUserId(): Promise<string | null> {
  const supabase = getSupabase();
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
  const userId = await currentUserId();
  if (!userId) return { ok: false, pushedLessons: 0, pushedDays: 0, error: 'not-signed-in' };

  const supabase = getSupabase();
  if (!supabase) return { ok: false, pushedLessons: 0, pushedDays: 0, error: 'not-configured' };

  const lessons = lessonRows(userId, snapshot.completedLessonIds);
  const days = dayRows(userId, snapshot.activityDays, lessonsByDay);
  let pushedLessons = 0;
  let pushedDays = 0;

  try {
    if (lessons.length) {
      const { error } = await supabase
        .from('lesson_progress')
        .upsert(lessons, { onConflict: 'user_id,lesson_id' });
      if (error) return { ok: false, pushedLessons: 0, pushedDays: 0, error: error.message };
      pushedLessons = lessons.length;
    }
    if (days.length) {
      const { error } = await supabase.from('activity_days').upsert(days, { onConflict: 'user_id,day' });
      if (error) return { ok: false, pushedLessons, pushedDays: 0, error: error.message };
      pushedDays = days.length;
    }
  } catch (e) {
    return {
      ok: false,
      pushedLessons,
      pushedDays,
      error: e instanceof Error ? e.message : 'network',
    };
  }

  return { ok: true, pushedLessons, pushedDays };
}

/** Read the signed-in user's finished lessons and active days. */
export async function pullProgress(): Promise<ProgressSnapshot | null> {
  const userId = await currentUserId();
  if (!userId) return null;
  const supabase = getSupabase();
  if (!supabase) return null;

  try {
    const [lessons, days] = await Promise.all([
      supabase.from('lesson_progress').select('lesson_id').eq('user_id', userId),
      supabase.from('activity_days').select('day').eq('user_id', userId),
    ]);
    if (lessons.error || days.error) return null;
    return {
      completedLessonIds: (lessons.data ?? []).map((r: { lesson_id: string }) => r.lesson_id),
      activityDays: (days.data ?? []).map((r: { day: string }) => r.day),
    };
  } catch {
    return null;
  }
}

/** Push, then merge anything the account already had back into the device. */
export async function syncProgress(snapshot: ProgressSnapshot): Promise<ProgressSnapshot | null> {
  await pushProgress(snapshot);
  const remote = await pullProgress();
  if (!remote) return null;
  return {
    completedLessonIds: mergeLessonIds(snapshot.completedLessonIds, remote.completedLessonIds),
    activityDays: mergeActivityDays(snapshot.activityDays, remote.activityDays),
  };
}
