/**
 * Worker tests with a fake Web Notification constructor: permission is
 * requested only through the explicit call, and nothing is shown
 * unless permission is granted.
 */
import { reminderPermission, requestReminderPermission, showStudyReminder } from './reminderWorker';

type FakeCtor = jest.Mock & {
  permission: string;
  requestPermission: jest.Mock;
};

function installNotification(permission: string, requestResult?: string): FakeCtor {
  const ctor = jest.fn() as unknown as FakeCtor;
  ctor.permission = permission;
  ctor.requestPermission = jest.fn(async () => {
    ctor.permission = requestResult ?? permission;
    return ctor.permission;
  });
  (globalThis as { Notification?: unknown }).Notification = ctor;
  return ctor;
}

afterEach(() => {
  delete (globalThis as { Notification?: unknown }).Notification;
});

describe('reminderWorker permission gating', () => {
  it('reports unsupported when the API does not exist', async () => {
    delete (globalThis as { Notification?: unknown }).Notification;
    expect(reminderPermission()).toBe('unsupported');
    expect(await requestReminderPermission()).toBe('unsupported');
    expect(await showStudyReminder()).toBe(false);
  });

  it('shows nothing while permission is default or denied', async () => {
    const ctor = installNotification('default');
    expect(await showStudyReminder()).toBe(false);
    ctor.permission = 'denied';
    expect(await showStudyReminder()).toBe(false);
    expect(ctor).not.toHaveBeenCalled();
  });

  it('requests permission only via the explicit call and reports the result', async () => {
    const ctor = installNotification('default', 'granted');
    expect(ctor.requestPermission).not.toHaveBeenCalled();
    expect(await requestReminderPermission()).toBe('granted');
    expect(ctor.requestPermission).toHaveBeenCalledTimes(1);
  });

  it('does not re-prompt when already granted or denied', async () => {
    const granted = installNotification('granted');
    expect(await requestReminderPermission()).toBe('granted');
    expect(granted.requestPermission).not.toHaveBeenCalled();
    const denied = installNotification('denied');
    expect(await requestReminderPermission()).toBe('denied');
    expect(denied.requestPermission).not.toHaveBeenCalled();
  });

  it('shows a tagged bilingual notification when granted', async () => {
    const ctor = installNotification('granted');
    expect(await showStudyReminder({ dueReviewCount: 2 })).toBe(true);
    expect(ctor).toHaveBeenCalledTimes(1);
    const [title, options] = ctor.mock.calls[0] as [string, { body: string; tag: string }];
    expect(title).toMatch(/study plan/i);
    expect(options.body).toContain('2 reviews due');
    expect(options.tag).toBe('nurseverse-study-reminder');
  });
});
