/**
 * NurseVerse V3 — local study-reminder worker (Phase 22).
 *
 * Shows the daily study-plan reminder as a real system notification
 * through the Web Notifications API (service-worker registration when
 * available, plain Notification otherwise), under three hard rules:
 *
 * 1. Permission-gated: `requestReminderPermission` is called only from
 *    an explicit learner tap; the scheduler never prompts, and it
 *    shows nothing unless permission is already 'granted'.
 * 2. Local only: no push server exists, so the timer lives in the open
 *    app. Closing the app stops reminders until it is opened again —
 *    the UI says so plainly. Opening the app within the catch-up
 *    window after the reminder time still shows today's reminder once.
 * 3. Once a day: the last-fired day is stored on-device, so reloads,
 *    multiple tabs' timers and visibility re-checks cannot double-fire
 *    (a second tab may still race the storage write; the notification
 *    `tag` collapses duplicates into one system notification).
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { loadSettings } from '../state/settings';
import {
  REMINDER_LAST_FIRED_KEY,
  buildReminderContent,
  msUntilNextReminder,
  reminderDayOf,
  type ReminderContentInput,
  type ReminderPermission,
} from './studyReminders';

interface NotificationLike {
  permission: string;
  requestPermission?: () => Promise<string>;
  new (title: string, options?: Record<string, unknown>): unknown;
}

function notificationCtor(): NotificationLike | null {
  const ctor = (globalThis as { Notification?: NotificationLike }).Notification;
  return typeof ctor === 'function' ? ctor : null;
}

export function reminderPermission(): ReminderPermission {
  const ctor = notificationCtor();
  if (!ctor) return 'unsupported';
  if (ctor.permission === 'granted') return 'granted';
  if (ctor.permission === 'denied') return 'denied';
  return 'default';
}

/**
 * Ask for notification permission. Call ONLY from an explicit learner
 * action (button tap / turning the reminder switch on).
 */
export async function requestReminderPermission(): Promise<ReminderPermission> {
  const ctor = notificationCtor();
  if (!ctor) return 'unsupported';
  if (ctor.permission === 'granted') return 'granted';
  if (ctor.permission === 'denied') return 'denied';
  if (!ctor.requestPermission) return 'unsupported';
  try {
    const result = await ctor.requestPermission();
    return result === 'granted' ? 'granted' : result === 'denied' ? 'denied' : 'default';
  } catch {
    return reminderPermission();
  }
}

export async function loadLastFiredDay(): Promise<string | null> {
  try {
    const raw = await AsyncStorage.getItem(REMINDER_LAST_FIRED_KEY);
    return raw && /^\d{4}-\d{2}-\d{2}$/.test(raw) ? raw : null;
  } catch {
    return null;
  }
}

async function saveLastFiredDay(day: string): Promise<void> {
  try {
    await AsyncStorage.setItem(REMINDER_LAST_FIRED_KEY, day);
  } catch {
    // Storage unavailable — the tag still collapses duplicates today.
  }
}

/**
 * Show one reminder notification now. Returns false (and shows
 * nothing) unless permission is granted. Used by the scheduler and by
 * the card's explicit "Send a test reminder" button.
 */
export async function showStudyReminder(input: ReminderContentInput = {}): Promise<boolean> {
  if (reminderPermission() !== 'granted') return false;
  const content = buildReminderContent(input);
  const options: Record<string, unknown> = {
    body: `${content.body}\n${content.bodyAr}`,
    tag: 'nurseverse-study-reminder',
    icon: 'icon-192.png',
    badge: 'icon-192.png',
  };
  try {
    const nav = (globalThis as { navigator?: { serviceWorker?: { ready?: Promise<unknown> } } })
      .navigator;
    const ready = nav?.serviceWorker?.ready;
    if (ready) {
      const registration = (await ready) as {
        showNotification?: (title: string, opts: Record<string, unknown>) => Promise<void>;
      };
      if (registration?.showNotification) {
        await registration.showNotification(content.title, options);
        return true;
      }
    }
    const ctor = notificationCtor();
    if (!ctor) return false;
    new ctor(content.title, options);
    return true;
  } catch {
    return false;
  }
}

/**
 * Start the daily reminder timer for the open app. Re-reads settings
 * on every cycle (so toggle/time changes apply without a restart),
 * re-checks when the tab becomes visible again, and returns a stop
 * function. Never prompts for permission.
 */
export function startStudyReminderScheduler(
  getContent: () => ReminderContentInput = () => ({}),
): () => void {
  let stopped = false;
  let timer: ReturnType<typeof setTimeout> | null = null;

  const schedule = async () => {
    if (stopped) return;
    if (timer) clearTimeout(timer);
    const [settings, lastFired] = await Promise.all([loadSettings(), loadLastFiredDay()]);
    if (stopped) return;
    const wait = msUntilNextReminder(settings, new Date(), lastFired);
    if (wait === null) {
      // Not armed: re-check in an hour in case the learner enables it
      // in Settings without restarting the app.
      timer = setTimeout(() => void schedule(), 60 * 60 * 1000);
      return;
    }
    // setTimeout overflows past ~24.8 days; a daily reminder is far
    // below that, but clamp anyway and re-evaluate on wake.
    timer = setTimeout(() => void fire(), Math.min(wait, 6 * 60 * 60 * 1000));
  };

  const fire = async () => {
    if (stopped) return;
    const [settings, lastFired] = await Promise.all([loadSettings(), loadLastFiredDay()]);
    const now = new Date();
    const wait = msUntilNextReminder(settings, now, lastFired);
    if (wait === null || wait > 1000) {
      void schedule();
      return;
    }
    const shown = await showStudyReminder(getContent());
    if (shown) await saveLastFiredDay(reminderDayOf(now));
    void schedule();
  };

  const onVisible = () => {
    const doc = (globalThis as { document?: { visibilityState?: string } }).document;
    if (!doc || doc.visibilityState === 'visible') void schedule();
  };
  const doc = (
    globalThis as {
      document?: {
        addEventListener?: (type: string, fn: () => void) => void;
        removeEventListener?: (type: string, fn: () => void) => void;
      };
    }
  ).document;
  doc?.addEventListener?.('visibilitychange', onVisible);

  void schedule();
  return () => {
    stopped = true;
    if (timer) clearTimeout(timer);
    doc?.removeEventListener?.('visibilitychange', onVisible);
  };
}
