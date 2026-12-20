/**
 * NurseVerse V3 — community activation / retention (goal 5, product side).
 *
 * Everything here is derived from REAL local state only:
 * - the learner's own profile (name / country / role / academic year),
 * - their own posts, joined groups and followed authors (ForumContext),
 * - the real specialty groups (src/community/groups.ts),
 * - their real dated study activity (activityDays + quiz attempt dates).
 * No fake users, posts, member counts or progress are invented. Where a
 * signal does not exist yet (e.g. groups are not split by country), the
 * copy says so instead of pretending a match happened.
 *
 * Pure logic only — no React, no storage. The panel
 * (src/community/ActivationPanel.tsx) owns the weekly-challenge opt-in
 * persistence on this device.
 */

import type { SpecialtyGroup } from './groups';

/* ------------------------------------------------------------------ */
/* First-post onboarding checklist                                     */
/* ------------------------------------------------------------------ */

/** Minimal profile shape (structural, so tests stay light). */
export interface ActivationProfileLike {
  name?: string;
  country?: string;
  role?: string;
  academic?: { year?: string; program?: string; institution?: string };
}

export interface ActivationState {
  profile: ActivationProfileLike | null;
  /** Real posts written by this learner (visible, not hidden). */
  myPostCount: number;
  joinedGroupCount: number;
  followedCount: number;
  /** Identifiable members that exist right now (0 = nobody to follow yet). */
  followableMemberCount: number;
}

export type ChecklistStepId = 'profile' | 'firstPost' | 'joinGroup' | 'followMember';

export interface ChecklistStep {
  id: ChecklistStepId;
  done: boolean;
  titleEn: string;
  titleAr: string;
  /** Honest next action / status line, from real state. */
  hintEn: string;
  hintAr: string;
}

export interface ActivationChecklist {
  steps: ChecklistStep[];
  doneCount: number;
  totalCount: number;
  complete: boolean;
  /** First incomplete step, or null when everything is done. */
  nextStepId: ChecklistStepId | null;
}

const clean = (v: string | undefined): string => (typeof v === 'string' ? v.trim() : '');

/** Profile counts as "set" only with a real name AND country on record. */
export function isProfileSet(profile: ActivationProfileLike | null): boolean {
  return !!profile && clean(profile.name).length > 0 && clean(profile.country).length > 0;
}

export function buildActivationChecklist(state: ActivationState): ActivationChecklist {
  const profileDone = isProfileSet(state.profile);
  const country = clean(state.profile?.country);
  const steps: ChecklistStep[] = [
    {
      id: 'profile',
      done: profileDone,
      titleEn: 'Set your name and country',
      titleAr: 'اكتب اسمك ودولتك',
      hintEn: profileDone
        ? `Profile set${country ? ` — ${country}` : ''}.`
        : 'Your name and country help match you to study groups. Add them in your profile.',
      hintAr: profileDone
        ? 'ملفك جاهز.'
        : 'اسمك ودولتك يساعدان في اقتراح مجموعات مذاكرة مناسبة. أضفهما من ملفك الشخصي.',
    },
    {
      id: 'firstPost',
      done: state.myPostCount > 0,
      titleEn: 'Write your first post',
      titleAr: 'اكتب أول منشور لك',
      hintEn:
        state.myPostCount > 0
          ? `You have ${state.myPostCount} real post${state.myPostCount === 1 ? '' : 's'} in the feed.`
          : 'Ask a study question or introduce yourself in the Forum — it will be a real post, not a sample.',
      hintAr:
        state.myPostCount > 0
          ? 'لديك منشورات حقيقية في الخلاصة.'
          : 'اسأل سؤال مذاكرة أو عرّف بنفسك في المنتدى — سيكون منشوراً حقيقياً لا تجريبياً.',
    },
    {
      id: 'joinGroup',
      done: state.joinedGroupCount > 0,
      titleEn: 'Join a study group',
      titleAr: 'انضم إلى مجموعة مذاكرة',
      hintEn:
        state.joinedGroupCount > 0
          ? `You joined ${state.joinedGroupCount} group${state.joinedGroupCount === 1 ? '' : 's'}.`
          : 'Join a suggested specialty group below — its real posts will collect in My Groups.',
      hintAr:
        state.joinedGroupCount > 0
          ? 'انضممت إلى مجموعة بالفعل.'
          : 'انضم إلى مجموعة تخصص مقترحة بالأسفل — منشوراتها الحقيقية ستتجمع في «مجموعاتي».',
    },
    {
      id: 'followMember',
      done: state.followedCount > 0,
      titleEn: 'Follow a member',
      titleAr: 'تابع أحد الأعضاء',
      hintEn:
        state.followedCount > 0
          ? `You follow ${state.followedCount} member${state.followedCount === 1 ? '' : 's'}.`
          : state.followableMemberCount > 0
            ? 'Follow a member from People below and their posts collect in Following.'
            : 'No identifiable members to follow yet — members appear from real posts and comments. Nothing is invented to fill this step.',
      hintAr:
        state.followedCount > 0
          ? 'تتابع أعضاء بالفعل.'
          : state.followableMemberCount > 0
            ? 'تابع عضواً من قسم «الأشخاص» بالأسفل وستتجمع منشوراته في «المتابَعون».'
            : 'لا يوجد أعضاء معروفون للمتابعة بعد — الأعضاء يظهرون من منشورات وتعليقات حقيقية، ولا نخترع أحداً لإكمال هذه الخطوة.',
    },
  ];
  const doneCount = steps.filter((s) => s.done).length;
  const next = steps.find((s) => !s.done);
  return {
    steps,
    doneCount,
    totalCount: steps.length,
    complete: doneCount === steps.length,
    nextStepId: next ? next.id : null,
  };
}

/* ------------------------------------------------------------------ */
/* Study-group matching suggestion (level / country / program)         */
/* ------------------------------------------------------------------ */

export type LearnerBand = 'early' | 'mid' | 'practicing' | 'unknown';

/** Band from the real profile: academic year first, then role. */
export function learnerBand(profile: ActivationProfileLike | null): LearnerBand {
  if (!profile) return 'unknown';
  const year = clean(profile.academic?.year).toLowerCase();
  const yearNum = year.match(/[1-9]/);
  if (yearNum) {
    const n = Number(yearNum[0]);
    if (n <= 2) return 'early';
    return 'mid';
  }
  const role = clean(profile.role);
  if (role === 'Nurse' || role === 'Teaching Assistant' || role === 'College Lecturer') {
    return 'practicing';
  }
  if (role === 'Nursing Student') return 'early';
  return 'unknown';
}

export const BAND_LABEL: Record<LearnerBand, { en: string; ar: string }> = {
  early: { en: 'early-year student', ar: 'طالب في السنوات الأولى' },
  mid: { en: 'later-year student', ar: 'طالب في السنوات المتقدمة' },
  practicing: { en: 'practicing nurse / educator', ar: 'ممرض ممارس أو معلّم' },
  unknown: { en: 'learner', ar: 'متعلم' },
};

/**
 * Editorial starting points per band (track ids from the real catalog).
 * This is a transparent recommendation, not a data claim: the reason
 * line says "suggested starting point", never "members like you".
 */
const BAND_STARTERS: Record<LearnerBand, string[]> = {
  early: ['comm', 'home', 'mh'],
  mid: ['peds', 'ob', 'surg'],
  practicing: ['icu', 'emerg', 'neph'],
  unknown: ['comm', 'emerg', 'mh'],
};

export interface GroupSuggestion {
  group: SpecialtyGroup;
  score: number;
  reasonsEn: string[];
  reasonsAr: string[];
}

export interface MatchContext {
  band: LearnerBand;
  country: string | null;
  /** True when the profile has no country yet — UI prompts instead of guessing. */
  countryMissing: boolean;
  suggestions: GroupSuggestion[];
}

/**
 * Suggest un-joined specialty groups from the real profile + real groups.
 * Signals, in order: program keyword match, band starting point, real
 * post activity in the feed. Country is reported honestly: groups are
 * specialty tracks and are NOT split by country yet, so country never
 * fabricates a score — it is shown as context / prompted when missing.
 */
export function suggestStudyGroups(
  profile: ActivationProfileLike | null,
  groups: SpecialtyGroup[],
  limit = 3,
): MatchContext {
  const band = learnerBand(profile);
  const country = clean(profile?.country) || null;
  const program = clean(profile?.academic?.program).toLowerCase();
  const starters = BAND_STARTERS[band];

  const scored = groups
    .filter((g) => !g.joined)
    .map((group) => {
      let score = 0;
      const reasonsEn: string[] = [];
      const reasonsAr: string[] = [];

      if (program.length >= 3) {
        const haystack = `${group.name} ${group.tagline}`.toLowerCase();
        const hit = program
          .split(/[^a-z]+/)
          .filter((w) => w.length >= 4)
          .find((w) => haystack.includes(w));
        if (hit) {
          score += 3;
          reasonsEn.push(`Matches your program (“${clean(profile?.academic?.program)}”).`);
          reasonsAr.push('يناسب برنامجك الدراسي المسجل في ملفك.');
        }
      }
      const starterIdx = starters.indexOf(group.trackId);
      if (starterIdx >= 0) {
        score += 2 - starterIdx * 0.25;
        reasonsEn.push(`Suggested starting point for a ${BAND_LABEL[band].en}.`);
        reasonsAr.push(`نقطة بداية مقترحة لـ${BAND_LABEL[band].ar}.`);
      }
      if (group.totalPostCount > 0) {
        score += Math.min(group.totalPostCount, 5) * 0.2;
        reasonsEn.push(
          `${group.totalPostCount} real post${group.totalPostCount === 1 ? '' : 's'} in this group’s feed.`,
        );
        reasonsAr.push('فيه منشورات حقيقية في خلاصة المجموعة.');
      }
      if (reasonsEn.length === 0) {
        reasonsEn.push(
          `${group.lessonCount} pathway lessons · ${group.quizCount} quiz set${group.quizCount === 1 ? '' : 's'} in this track.`,
        );
        reasonsAr.push('مسار تخصص حقيقي بدروس واختبارات من الكتالوج.');
      }
      return { group, score, reasonsEn, reasonsAr };
    })
    .sort((a, b) => b.score - a.score || a.group.name.localeCompare(b.group.name));

  return {
    band,
    country,
    countryMissing: country === null,
    suggestions: scored.slice(0, Math.max(0, limit)),
  };
}

/* ------------------------------------------------------------------ */
/* Weekly study challenge (local opt-in, real progress only)           */
/* ------------------------------------------------------------------ */

export const WEEKLY_CHALLENGE_STORAGE_KEY = '@nurseverse/community/weekly-challenge/v1';
/** Goal: study on this many different days in the week (Mon–Sun). */
export const WEEKLY_ACTIVE_DAY_GOAL = 3;

export interface WeeklyChallengeOptIn {
  /** Monday of the opted-in week, 'YYYY-MM-DD' (local). */
  weekStart: string;
  optedInAtISO: string;
}

const pad = (n: number): string => String(n).padStart(2, '0');

/** Local 'YYYY-MM-DD' for a Date. */
export function localDayKey(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Monday (local) of the week containing `date`, as 'YYYY-MM-DD'. */
export function weekStartKey(date: Date): string {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const offset = (d.getDay() + 6) % 7; // Mon=0 … Sun=6
  d.setDate(d.getDate() - offset);
  return localDayKey(d);
}

/** The 7 day keys Mon–Sun for the week starting at `weekStart`. */
export function weekDayKeys(weekStart: string): string[] {
  const [y, m, day] = weekStart.split('-').map(Number);
  const start = new Date(y, (m ?? 1) - 1, day ?? 1);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return localDayKey(d);
  });
}

/** Parse a stored opt-in. Returns null for missing/corrupt/stale-week data. */
export function parseWeeklyOptIn(raw: string | null, now: Date): WeeklyChallengeOptIn | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return null;
    const p = parsed as Partial<WeeklyChallengeOptIn>;
    if (typeof p.weekStart !== 'string' || typeof p.optedInAtISO !== 'string') return null;
    // A previous week's opt-in never silently rolls into this week.
    if (p.weekStart !== weekStartKey(now)) return null;
    return { weekStart: p.weekStart, optedInAtISO: p.optedInAtISO };
  } catch {
    return null;
  }
}

export interface WeeklyChallengeProgress {
  weekStart: string;
  /** Distinct real active days this week (from activityDays). */
  activeDaysThisWeek: number;
  /** Real quiz attempts dated this week. */
  quizAttemptsThisWeek: number;
  goal: number;
  /** 0..1, capped at the goal. */
  fraction: number;
  goalMet: boolean;
  /** True when there is no real activity at all this week yet. */
  empty: boolean;
}

export function weeklyChallengeProgress(
  activityDays: string[],
  quizAttemptDatesISO: string[],
  now: Date,
): WeeklyChallengeProgress {
  const weekStart = weekStartKey(now);
  const days = new Set(weekDayKeys(weekStart));
  const active = new Set(activityDays.filter((d) => days.has(d)));
  const attempts = quizAttemptDatesISO.filter((iso) => {
    const t = Date.parse(iso);
    return !Number.isNaN(t) && days.has(localDayKey(new Date(t)));
  }).length;
  return {
    weekStart,
    activeDaysThisWeek: active.size,
    quizAttemptsThisWeek: attempts,
    goal: WEEKLY_ACTIVE_DAY_GOAL,
    fraction: Math.min(1, active.size / WEEKLY_ACTIVE_DAY_GOAL),
    goalMet: active.size >= WEEKLY_ACTIVE_DAY_GOAL,
    empty: active.size === 0 && attempts === 0,
  };
}
