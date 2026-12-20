import { DEFAULT_SETTINGS, type AppSettings } from '../state/settings';
import {
  REMINDER_CATCH_UP_MS,
  buildReminderContent,
  msUntilNextReminder,
  nextReminderAt,
  reminderStatusText,
  remindersArmed,
} from './studyReminders';

const armed: AppSettings = { ...DEFAULT_SETTINGS, reminderTime: '18:00' };
// Local-time construction keeps these tests timezone-independent.
const at = (h: number, m = 0) => new Date(2026, 11, 8, h, m, 0, 0);

describe('remindersArmed', () => {
  it('needs both switches and a valid time', () => {
    expect(remindersArmed(armed)).toBe(true);
    expect(remindersArmed({ ...armed, notificationsEnabled: false })).toBe(false);
    expect(remindersArmed({ ...armed, dailyReminderEnabled: false })).toBe(false);
    expect(remindersArmed({ ...armed, reminderTime: '25:00' })).toBe(false);
  });
});

describe('nextReminderAt', () => {
  it('is today at the chosen time while it is still ahead', () => {
    expect(nextReminderAt(armed, at(9), null)?.getTime()).toBe(at(18).getTime());
    expect(msUntilNextReminder(armed, at(9), null)).toBe(9 * 60 * 60 * 1000);
  });

  it('catches up once when opened shortly after the time', () => {
    const opened = new Date(at(18).getTime() + REMINDER_CATCH_UP_MS - 1000);
    expect(nextReminderAt(armed, opened, null)?.getTime()).toBe(at(18).getTime());
    expect(msUntilNextReminder(armed, opened, null)).toBe(0);
  });

  it('skips to tomorrow beyond the catch-up window', () => {
    const opened = new Date(at(18).getTime() + REMINDER_CATCH_UP_MS + 1000);
    const next = nextReminderAt(armed, opened, null);
    expect(next?.getDate()).toBe(9);
    expect(next?.getHours()).toBe(18);
  });

  it('never fires twice in one day', () => {
    const next = nextReminderAt(armed, at(18, 5), '2026-12-08');
    expect(next?.getDate()).toBe(9);
  });

  it('is null when not armed', () => {
    expect(nextReminderAt({ ...armed, dailyReminderEnabled: false }, at(9), null)).toBeNull();
    expect(msUntilNextReminder({ ...armed, notificationsEnabled: false }, at(9), null)).toBeNull();
  });
});

describe('buildReminderContent', () => {
  it('uses the real due count when known', () => {
    const c = buildReminderContent({ dueReviewCount: 3 });
    expect(c.body).toContain('3 reviews due');
    expect(c.bodyAr).toContain('3');
  });

  it('uses the streak only when the learner has not studied today', () => {
    expect(buildReminderContent({ streakDays: 5, studiedToday: false }).body).toContain('5-day');
    expect(buildReminderContent({ streakDays: 5, studiedToday: true }).body).not.toContain('5-day');
  });

  it('invents no numbers when state is unknown', () => {
    const c = buildReminderContent();
    expect(c.body).not.toMatch(/\d/);
    expect(c.titleAr.length).toBeGreaterThan(0);
  });
});

describe('reminderStatusText', () => {
  it('is honest about every permission state', () => {
    expect(reminderStatusText(armed, 'unsupported', at(9), null).en).toMatch(/does not support/);
    expect(reminderStatusText(armed, 'denied', at(9), null).en).toMatch(/blocked/);
    expect(reminderStatusText(armed, 'default', at(9), null).en).toMatch(/never sent without/);
    expect(reminderStatusText(armed, 'granted', at(9), null).en).toMatch(/today at 18:00/);
    expect(reminderStatusText(armed, 'granted', at(9), null).en).toMatch(
      /while NurseVerse is open/,
    );
  });

  it('reports the off switches before permission', () => {
    expect(
      reminderStatusText({ ...armed, dailyReminderEnabled: false }, 'granted', at(9), null).en,
    ).toMatch(/off/);
    expect(
      reminderStatusText({ ...armed, notificationsEnabled: false }, 'granted', at(9), null).en,
    ).toMatch(/Notifications are off/);
  });
});
