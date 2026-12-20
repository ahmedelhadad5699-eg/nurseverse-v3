/**
 * NurseVerse V3 — first-run onboarding checklist, pure logic (Phase 22).
 *
 * A new learner lands on Home with many surfaces and no obvious first
 * step. This checklist gives four real first steps, each derived from
 * actual state (never a fake "welcome tour" with invented progress):
 *
 * 1. NCLEX readiness diagnostic — done when a stored result exists.
 * 2. First lesson — done when any lesson is completed.
 * 3. Study plan — done when the learner opens it from here (stored).
 * 4. Study reminders — done when reminders are armed AND notification
 *    permission is granted (the honest end state, not just a toggle).
 *
 * The card hides itself when every step is done or the learner
 * dismisses it; dismissal and the study-plan visit live on-device.
 */

import type { ReminderPermission } from '../reminders/studyReminders';

/** AsyncStorage key for dismissal + study-plan-visited flags. */
export const ONBOARDING_STATE_KEY = '@nurseverse/onboarding/v1';

export interface OnboardingState {
  dismissed: boolean;
  studyPlanOpened: boolean;
}

export const DEFAULT_ONBOARDING_STATE: OnboardingState = {
  dismissed: false,
  studyPlanOpened: false,
};

export function parseOnboardingState(raw: string | null): OnboardingState {
  if (!raw) return { ...DEFAULT_ONBOARDING_STATE };
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) {
      return { ...DEFAULT_ONBOARDING_STATE };
    }
    const p = parsed as Partial<OnboardingState>;
    return {
      dismissed: p.dismissed === true,
      studyPlanOpened: p.studyPlanOpened === true,
    };
  } catch {
    return { ...DEFAULT_ONBOARDING_STATE };
  }
}

export type OnboardingStepId = 'diagnostic' | 'firstLesson' | 'studyPlan' | 'reminders';

export interface OnboardingStep {
  id: OnboardingStepId;
  title: string;
  titleAr: string;
  sub: string;
  subAr: string;
  done: boolean;
  /** Real destination route for the step. */
  route: string;
}

export interface OnboardingInput {
  diagnosticDone: boolean;
  completedLessonCount: number;
  studyPlanOpened: boolean;
  remindersArmed: boolean;
  reminderPermission: ReminderPermission;
}

export function buildOnboardingSteps(input: OnboardingInput): OnboardingStep[] {
  return [
    {
      id: 'diagnostic',
      title: 'Take the NCLEX readiness check',
      titleAr: 'اعمل اختبار جاهزية NCLEX',
      sub: '30 questions that show where you stand and what to study first.',
      subAr: '٣٠ سؤالاً يوضحون مستواك وما تذاكره أولاً.',
      done: input.diagnosticDone,
      route: 'NclexDiagnostic',
    },
    {
      id: 'firstLesson',
      title: 'Complete your first lesson',
      titleAr: 'أكمل أول درس لك',
      sub: 'English first, Arabic underneath, with a quiz at the end.',
      subAr: 'الإنجليزية أولاً والعربية تحتها، مع اختبار في النهاية.',
      done: input.completedLessonCount > 0,
      route: 'Learn',
    },
    {
      id: 'studyPlan',
      title: 'See your study plan',
      titleAr: 'شوف خطة مذاكرتك',
      sub: 'Your week, built from your real progress — lessons, reviews, quizzes.',
      subAr: 'أسبوعك مبني من تقدمك الحقيقي — دروس ومراجعات واختبارات.',
      done: input.studyPlanOpened,
      route: 'StudyPlan',
    },
    {
      id: 'reminders',
      title: 'Turn on study reminders',
      titleAr: 'فعّل تذكيرات المذاكرة',
      sub: 'A daily local reminder on this device, only with your permission.',
      subAr: 'تذكير يومي محلي على هذا الجهاز، بإذنك فقط.',
      done: input.remindersArmed && input.reminderPermission === 'granted',
      route: 'Settings',
    },
  ];
}

export function onboardingProgress(steps: OnboardingStep[]): {
  done: number;
  total: number;
  complete: boolean;
} {
  const done = steps.filter((s) => s.done).length;
  return { done, total: steps.length, complete: done === steps.length };
}

/** The card shows only while it can still help: not dismissed, not complete. */
export function shouldShowOnboarding(state: OnboardingState, steps: OnboardingStep[]): boolean {
  return !state.dismissed && !onboardingProgress(steps).complete;
}
