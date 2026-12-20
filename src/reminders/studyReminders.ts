/**
 * NurseVerse V3 — study-plan reminders, pure logic (Phase 22).
 *
 * The Settings toggle/time used to be a stored preference only ("no
 * system notification yet"). This module is the scheduling brain for
 * the real local reminder worker (reminderWorker.ts):
 *
 * - Permission-gated: a system notification is shown only after the
 *   learner explicitly grants the browser/OS notification permission.
 *   Nothing here ever requests permission by itself.
 * - Local and honest: there is no push server, so a reminder can fire
 *   only while NurseVerse is open (or installed and running) on this
 *   device. The UI copy says exactly that — no closed-app promise.
 * - Real content: counts in the message come from the learner's own
 *   due reviews / streak when the caller supplies them; otherwise the
 *   message is a plain study-plan prompt with no invented numbers.
 */

import { isValidReminderTime, type AppSettings } from '../state/settings';

/** AsyncStorage key: 'YYYY-MM-DD' of the last day a reminder was shown. */
export const REMINDER_LAST_FIRED_KEY = '@nurseverse/reminders/last-fired/v1';

/** Browser Notification permission, plus 'unsupported' (native/no API). */
export type ReminderPermission = 'unsupported' | 'default' | 'granted' | 'denied';

/**
 * If the app is opened shortly after the reminder time, still show
 * today's reminder once. Beyond this window it would be a late,
 * confusing ping, so it is skipped until tomorrow.
 */
export const REMINDER_CATCH_UP_MS = 4 * 60 * 60 * 1000;

export function remindersArmed(settings: AppSettings): boolean {
  return (
    settings.notificationsEnabled &&
    settings.dailyReminderEnabled &&
    isValidReminderTime(settings.reminderTime)
  );
}

/** Local 'YYYY-MM-DD' for a Date (device timezone, like dayString). */
export function reminderDayOf(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Today's reminder moment (local time), or null when not armed. */
export function reminderMomentToday(settings: AppSettings, now: Date): Date | null {
  if (!remindersArmed(settings)) return null;
  const [h, m] = settings.reminderTime.split(':').map(Number);
  const at = new Date(now);
  at.setHours(h, m, 0, 0);
  return at;
}

/**
 * The next moment a reminder should fire: today at the chosen time if
 * it is still ahead (or within the catch-up window and not yet shown
 * today), otherwise tomorrow at the chosen time. Null when not armed.
 */
export function nextReminderAt(
  settings: AppSettings,
  now: Date,
  lastFiredDay: string | null,
): Date | null {
  const todayAt = reminderMomentToday(settings, now);
  if (!todayAt) return null;
  const alreadyFiredToday = lastFiredDay === reminderDayOf(now);
  if (!alreadyFiredToday && now.getTime() - todayAt.getTime() <= REMINDER_CATCH_UP_MS) {
    // Still ahead today, or just passed and not shown yet: fire at the
    // moment itself (callers clamp a past moment to "now").
    return todayAt;
  }
  const tomorrow = new Date(todayAt);
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow;
}

/** Milliseconds until the next reminder (0 = due now), null if not armed. */
export function msUntilNextReminder(
  settings: AppSettings,
  now: Date,
  lastFiredDay: string | null,
): number | null {
  const at = nextReminderAt(settings, now, lastFiredDay);
  if (!at) return null;
  return Math.max(0, at.getTime() - now.getTime());
}

export interface ReminderContentInput {
  /** Real due flashcard + smart-review count, when the caller knows it. */
  dueReviewCount?: number;
  /** Real current streak in days, when the caller knows it. */
  streakDays?: number;
  /** Whether the learner already studied today, when known. */
  studiedToday?: boolean;
}

export interface ReminderContent {
  title: string;
  titleAr: string;
  body: string;
  bodyAr: string;
}

/**
 * Bilingual reminder text from real state only. Unknown counts are
 * omitted, never guessed; a learner who already studied today gets a
 * review-focused nudge instead of a false "you haven't studied".
 */
export function buildReminderContent(input: ReminderContentInput = {}): ReminderContent {
  const due = input.dueReviewCount;
  const streak = input.streakDays;
  if (typeof due === 'number' && due > 0) {
    return {
      title: 'Time for your study plan',
      titleAr: 'حان وقت خطة مذاكرتك',
      body: `${due} review${due === 1 ? '' : 's'} due today — a few minutes now locks it in.`,
      bodyAr: `${due} مراجعة مستحقة اليوم — دقائق قليلة الآن تثبّت المعلومة.`,
    };
  }
  if (typeof streak === 'number' && streak > 0 && input.studiedToday === false) {
    return {
      title: 'Keep your streak alive',
      titleAr: 'حافظ على سلسلة مذاكرتك',
      body: `Your ${streak}-day streak is waiting — any lesson, quiz or review counts.`,
      bodyAr: `سلسلة الـ ${streak} أيام بانتظارك — أي درس أو اختبار أو مراجعة يُحتسب.`,
    };
  }
  return {
    title: 'Time for your study plan',
    titleAr: 'حان وقت خطة مذاكرتك',
    body: 'Open NurseVerse and take the next step in today\u2019s plan.',
    bodyAr: 'افتح NurseVerse وخذ الخطوة التالية في خطة اليوم.',
  };
}

/** Honest one-line status for the reminder card, EN + AR. */
export function reminderStatusText(
  settings: AppSettings,
  permission: ReminderPermission,
  now: Date,
  lastFiredDay: string | null,
): { en: string; ar: string } {
  if (!settings.notificationsEnabled) {
    return {
      en: 'Notifications are off in Settings, so no reminder will be shown.',
      ar: 'الإشعارات متوقفة في الإعدادات، فلن يظهر أي تذكير.',
    };
  }
  if (!settings.dailyReminderEnabled) {
    return {
      en: 'Daily study reminders are off.',
      ar: 'تذكيرات المذاكرة اليومية متوقفة.',
    };
  }
  if (permission === 'unsupported') {
    return {
      en: 'This device/browser does not support system notifications. Your in-app reminders still appear in Notifications.',
      ar: 'هذا الجهاز/المتصفح لا يدعم إشعارات النظام. تذكيراتك داخل التطبيق تظهر في الإشعارات.',
    };
  }
  if (permission === 'denied') {
    return {
      en: 'Notification permission is blocked in your browser settings — allow it there to receive reminders.',
      ar: 'إذن الإشعارات محظور في إعدادات المتصفح — اسمح به من هناك لتصلك التذكيرات.',
    };
  }
  if (permission === 'default') {
    return {
      en: 'Tap "Enable notifications" and allow permission — reminders are never sent without it.',
      ar: 'اضغط «تفعيل الإشعارات» واسمح بالإذن — لا تُرسل التذكيرات أبداً بدونه.',
    };
  }
  const next = nextReminderAt(settings, now, lastFiredDay);
  if (!next) {
    return {
      en: 'Reminders are on.',
      ar: 'التذكيرات مفعّلة.',
    };
  }
  const when =
    reminderDayOf(next) === reminderDayOf(now)
      ? `today at ${settings.reminderTime}`
      : `tomorrow at ${settings.reminderTime}`;
  return {
    en: `Reminders are on — next one ${when}, while NurseVerse is open on this device.`,
    ar: `التذكيرات مفعّلة — التالي ${reminderDayOf(next) === reminderDayOf(now) ? 'اليوم' : 'غداً'} الساعة ${settings.reminderTime} أثناء فتح NurseVerse على هذا الجهاز.`,
  };
}
