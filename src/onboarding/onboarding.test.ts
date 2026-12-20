import {
  buildOnboardingSteps,
  onboardingProgress,
  parseOnboardingState,
  shouldShowOnboarding,
  type OnboardingInput,
} from './onboarding';

const fresh: OnboardingInput = {
  diagnosticDone: false,
  completedLessonCount: 0,
  studyPlanOpened: false,
  remindersArmed: true,
  reminderPermission: 'default',
};

describe('buildOnboardingSteps', () => {
  it('starts with four real, undone steps for a new learner', () => {
    const steps = buildOnboardingSteps(fresh);
    expect(steps.map((s) => s.id)).toEqual(['diagnostic', 'firstLesson', 'studyPlan', 'reminders']);
    expect(steps.every((s) => !s.done)).toBe(true);
    expect(steps.every((s) => s.titleAr.length > 0 && s.route.length > 0)).toBe(true);
  });

  it('marks steps done only from real state', () => {
    const steps = buildOnboardingSteps({
      diagnosticDone: true,
      completedLessonCount: 1,
      studyPlanOpened: true,
      remindersArmed: true,
      reminderPermission: 'granted',
    });
    expect(onboardingProgress(steps)).toEqual({ done: 4, total: 4, complete: true });
  });

  it('a reminder toggle alone is not done — permission must be granted', () => {
    const denied = buildOnboardingSteps({ ...fresh, reminderPermission: 'denied' });
    expect(denied.find((s) => s.id === 'reminders')?.done).toBe(false);
    const off = buildOnboardingSteps({
      ...fresh,
      remindersArmed: false,
      reminderPermission: 'granted',
    });
    expect(off.find((s) => s.id === 'reminders')?.done).toBe(false);
  });
});

describe('shouldShowOnboarding', () => {
  const steps = buildOnboardingSteps(fresh);
  it('shows while steps remain and it was not dismissed', () => {
    expect(shouldShowOnboarding({ dismissed: false, studyPlanOpened: false }, steps)).toBe(true);
    expect(shouldShowOnboarding({ dismissed: true, studyPlanOpened: false }, steps)).toBe(false);
  });

  it('hides itself when complete', () => {
    const done = buildOnboardingSteps({
      diagnosticDone: true,
      completedLessonCount: 3,
      studyPlanOpened: true,
      remindersArmed: true,
      reminderPermission: 'granted',
    });
    expect(shouldShowOnboarding({ dismissed: false, studyPlanOpened: true }, done)).toBe(false);
  });
});

describe('parseOnboardingState', () => {
  it('falls back safely on corrupt data', () => {
    expect(parseOnboardingState(null)).toEqual({ dismissed: false, studyPlanOpened: false });
    expect(parseOnboardingState('not json')).toEqual({ dismissed: false, studyPlanOpened: false });
    expect(parseOnboardingState('{"dismissed":true}')).toEqual({
      dismissed: true,
      studyPlanOpened: false,
    });
  });
});
