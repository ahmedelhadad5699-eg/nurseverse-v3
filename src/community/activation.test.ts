/**
 * Community activation: checklist / group matching / weekly challenge.
 * Pure logic, real-state only — no fake users, posts or counts.
 */
import {
  buildActivationChecklist,
  isProfileSet,
  learnerBand,
  parseWeeklyOptIn,
  suggestStudyGroups,
  weekStartKey,
  weeklyChallengeProgress,
  type ActivationState,
} from './activation';
import type { SpecialtyGroup } from './groups';

const group = (over: Partial<SpecialtyGroup> = {}): SpecialtyGroup => ({
  id: 'specialty:comm',
  trackId: 'comm',
  name: 'Community Health',
  nameAr: 'صحة المجتمع',
  tagline: 'Health where people live',
  taglineAr: '',
  lessonCount: 2,
  quizCount: 1,
  myPostCount: 0,
  totalPostCount: 0,
  joined: false,
  ...over,
});

const state = (over: Partial<ActivationState> = {}): ActivationState => ({
  profile: null,
  myPostCount: 0,
  joinedGroupCount: 0,
  followedCount: 0,
  followableMemberCount: 0,
  ...over,
});

describe('buildActivationChecklist', () => {
  it('starts empty from real zero state, with an honest no-members hint', () => {
    const c = buildActivationChecklist(state());
    expect(c.doneCount).toBe(0);
    expect(c.totalCount).toBe(4);
    expect(c.complete).toBe(false);
    expect(c.nextStepId).toBe('profile');
    const follow = c.steps.find((s) => s.id === 'followMember');
    expect(follow?.hintEn).toMatch(/No identifiable members/);
  });

  it('profile needs both a name and a country', () => {
    expect(isProfileSet(null)).toBe(false);
    expect(isProfileSet({ name: 'Ahmed' })).toBe(false);
    expect(isProfileSet({ country: 'Egypt' })).toBe(false);
    expect(isProfileSet({ name: '  ', country: 'Egypt' })).toBe(false);
    expect(isProfileSet({ name: 'Ahmed', country: 'Egypt' })).toBe(true);
  });

  it('reflects real posts / joins / follows and completes only when all are real', () => {
    const partial = buildActivationChecklist(
      state({
        profile: { name: 'Ahmed', country: 'Canada' },
        myPostCount: 2,
        joinedGroupCount: 1,
        followedCount: 0,
        followableMemberCount: 3,
      }),
    );
    expect(partial.doneCount).toBe(3);
    expect(partial.nextStepId).toBe('followMember');
    expect(partial.steps.find((s) => s.id === 'firstPost')?.hintEn).toMatch(/2 real posts/);
    expect(partial.steps.find((s) => s.id === 'followMember')?.hintEn).toMatch(/People below/);

    const done = buildActivationChecklist(
      state({
        profile: { name: 'Ahmed', country: 'Canada' },
        myPostCount: 1,
        joinedGroupCount: 1,
        followedCount: 1,
        followableMemberCount: 1,
      }),
    );
    expect(done.complete).toBe(true);
    expect(done.nextStepId).toBeNull();
  });
});

describe('learnerBand', () => {
  it('derives band from academic year, then role', () => {
    expect(learnerBand(null)).toBe('unknown');
    expect(learnerBand({ academic: { year: '1st Year' } })).toBe('early');
    expect(learnerBand({ academic: { year: '2' } })).toBe('early');
    expect(learnerBand({ academic: { year: '4th Year' } })).toBe('mid');
    expect(learnerBand({ role: 'Nurse' })).toBe('practicing');
    expect(learnerBand({ role: 'College Lecturer' })).toBe('practicing');
    expect(learnerBand({ role: 'Nursing Student' })).toBe('early');
    expect(learnerBand({ role: 'Other' })).toBe('unknown');
  });
});

describe('suggestStudyGroups', () => {
  const groups = [
    group(),
    group({
      id: 'specialty:icu',
      trackId: 'icu',
      name: 'Critical Care (ICU)',
      tagline: 'Care for the sickest patients',
    }),
    group({
      id: 'specialty:peds',
      trackId: 'peds',
      name: 'Pediatrics',
      tagline: 'Small patients, different rules',
    }),
    group({
      id: 'specialty:home',
      trackId: 'home',
      name: 'Home Care',
      tagline: 'Safe care where the patient lives',
    }),
  ];

  it('excludes joined groups and suggests band starters first', () => {
    const m = suggestStudyGroups(
      { name: 'A', country: 'Egypt', academic: { year: '1st Year' } },
      groups,
    );
    expect(m.band).toBe('early');
    expect(m.country).toBe('Egypt');
    expect(m.countryMissing).toBe(false);
    expect(m.suggestions[0].group.trackId).toBe('comm');
    expect(m.suggestions.map((s) => s.group.trackId)).toContain('home');

    const joined = suggestStudyGroups(
      { academic: { year: '1st Year' } },
      groups.map((g) => (g.trackId === 'comm' ? { ...g, joined: true } : g)),
    );
    expect(joined.suggestions.map((s) => s.group.trackId)).not.toContain('comm');
  });

  it('boosts a real program keyword match and real post activity', () => {
    const m = suggestStudyGroups(
      { role: 'Nurse', academic: { program: 'Pediatrics nursing' } },
      groups.map((g) => (g.trackId === 'peds' ? { ...g, totalPostCount: 4 } : g)),
    );
    expect(m.suggestions[0].group.trackId).toBe('peds');
    expect(m.suggestions[0].reasonsEn.join(' ')).toMatch(/program/);
    expect(m.suggestions[0].reasonsEn.join(' ')).toMatch(/4 real posts/);
  });

  it('reports missing country honestly and returns [] when all joined', () => {
    const m = suggestStudyGroups(null, groups);
    expect(m.countryMissing).toBe(true);
    expect(m.country).toBeNull();
    const all = suggestStudyGroups(
      null,
      groups.map((g) => ({ ...g, joined: true })),
    );
    expect(all.suggestions).toEqual([]);
  });
});

describe('weekly challenge', () => {
  // Friday 2026-12-11 (local); week starts Monday 2026-12-07.
  const now = new Date(2026, 11, 11, 12, 0, 0);

  it('computes the Monday week start', () => {
    expect(weekStartKey(now)).toBe('2026-12-07');
    expect(weekStartKey(new Date(2026, 11, 7))).toBe('2026-12-07'); // Monday itself
    expect(weekStartKey(new Date(2026, 11, 13))).toBe('2026-12-07'); // Sunday
    expect(weekStartKey(new Date(2026, 11, 14))).toBe('2026-12-14'); // next Monday
  });

  it('counts only real activity inside this week; honest empty state', () => {
    const empty = weeklyChallengeProgress([], [], now);
    expect(empty.empty).toBe(true);
    expect(empty.activeDaysThisWeek).toBe(0);
    expect(empty.goalMet).toBe(false);

    const p = weeklyChallengeProgress(
      ['2026-12-07', '2026-12-09', '2026-12-09', '2026-11-30', '2026-12-20'],
      ['2026-12-08T10:00:00', '2026-11-01T10:00:00', 'not-a-date'],
      now,
    );
    expect(p.activeDaysThisWeek).toBe(2);
    expect(p.quizAttemptsThisWeek).toBe(1);
    expect(p.fraction).toBeCloseTo(2 / 3);
    expect(p.empty).toBe(false);

    const met = weeklyChallengeProgress(
      ['2026-12-07', '2026-12-08', '2026-12-10', '2026-12-11'],
      [],
      now,
    );
    expect(met.goalMet).toBe(true);
    expect(met.fraction).toBe(1);
  });

  it('opt-in parses only for the current week', () => {
    const raw = JSON.stringify({ weekStart: '2026-12-07', optedInAtISO: now.toISOString() });
    expect(parseWeeklyOptIn(raw, now)?.weekStart).toBe('2026-12-07');
    const stale = JSON.stringify({ weekStart: '2026-11-30', optedInAtISO: now.toISOString() });
    expect(parseWeeklyOptIn(stale, now)).toBeNull();
    expect(parseWeeklyOptIn(null, now)).toBeNull();
    expect(parseWeeklyOptIn('{broken', now)).toBeNull();
    expect(parseWeeklyOptIn('{"weekStart":7}', now)).toBeNull();
  });
});
