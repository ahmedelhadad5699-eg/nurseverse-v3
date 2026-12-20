/**
 * Tests for the pure, React-free helpers in ProfileContext.
 * Provider persistence / AsyncStorage behaviour is intentionally not
 * tested here — these helpers are the logic the providers delegate to.
 */

// AsyncStorage mock FIRST: ProfileContext imports AsyncStorage, whose
// native module is null under Jest. Same official mock pattern as
// src/__tests__/navigation.test.tsx.
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import {
  ROLES,
  buildProfile,
  checkPin,
  computeAchievements,
  initials,
  isValidEmailOptional,
  isValidPin,
  matchesIdentifier,
  parseProfile,
  signInCheck,
  validateStep1,
  validateStep3,
  type CreateProfileInput,
  type UserProfile,
} from './ProfileContext';

const input = (overrides: Partial<CreateProfileInput> = {}): CreateProfileInput => ({
  name: 'Basma Ahmed',
  email: 'basma.ahmed@example.com',
  role: 'Nursing Student',
  academic: {
    institution: 'Cairo University - Faculty of Nursing',
    program: 'Nursing',
    year: '1st Year',
    studentId: '20251234',
    graduationYear: '2029',
  },
  localPin: '1234',
  ...overrides,
});

const storedProfile = (): UserProfile => buildProfile(input());

describe('parseProfile', () => {
  it('parses a valid stored profile', () => {
    const parsed = parseProfile(JSON.stringify(storedProfile()));
    expect(parsed?.name).toBe('Basma Ahmed');
    expect(parsed?.role).toBe('Nursing Student');
    expect(parsed?.academic.institution).toBe('Cairo University - Faculty of Nursing');
    expect(parsed?.academic.studentId).toBe('20251234');
    // The password itself is never stored — only its hash.
    expect(parsed?.localPinHash).toMatch(/^[0-9a-f]{64}$/);
    expect(JSON.stringify(parsed)).not.toContain('"localPin":"1234"');
  });

  it('returns null for missing, corrupt or non-object data', () => {
    expect(parseProfile(null)).toBeNull();
    expect(parseProfile('')).toBeNull();
    expect(parseProfile('not json')).toBeNull();
    expect(parseProfile('[]')).toBeNull();
    expect(parseProfile('{"name": 42}')).toBeNull();
    expect(parseProfile('{"name": "  "}')).toBeNull();
  });

  it('falls back to Other for an unknown role and trims text', () => {
    const parsed = parseProfile(
      JSON.stringify({ name: '  Omar Ali  ', role: 'Super Nurse', academic: {} }),
    );
    expect(parsed?.name).toBe('Omar Ali');
    expect(parsed?.role).toBe('Other');
    expect(parsed?.academic).toEqual({});
  });

  it('drops empty optional strings', () => {
    const parsed = parseProfile(
      JSON.stringify({ name: 'Lina', role: 'Nurse', email: '   ', academic: { year: '' } }),
    );
    expect(parsed?.email).toBeUndefined();
    expect(parsed?.academic.year).toBeUndefined();
  });
});

describe('validateStep1', () => {
  it('accepts a complete valid step 1', () => {
    expect(
      validateStep1({
        name: 'Basma Ahmed',
        email: 'b@example.com',
        localPin: '12345678',
        confirmPin: '12345678',
      }),
    ).toEqual([]);
  });

  it('accepts an empty optional email', () => {
    expect(
      validateStep1({
        name: 'Basma Ahmed',
        email: '',
        localPin: '12345678',
        confirmPin: '12345678',
      }),
    ).toEqual([]);
  });

  it('rejects a missing or too-short name', () => {
    const base = { email: '', localPin: '12345678', confirmPin: '12345678' };
    expect(validateStep1({ ...base, name: '' })).toHaveLength(1);
    expect(validateStep1({ ...base, name: 'A' })).toHaveLength(1);
    expect(validateStep1({ ...base, name: '  ' })).toHaveLength(1);
  });

  it('rejects an invalid email and a short or mismatched password', () => {
    expect(
      validateStep1({
        name: 'Basma',
        email: 'not-an-email',
        localPin: '12345678',
        confirmPin: '12345678',
      }),
    ).toHaveLength(1);
    expect(
      validateStep1({ name: 'Basma', email: '', localPin: '1234567', confirmPin: '1234567' }),
    ).toHaveLength(1);
    expect(
      validateStep1({ name: 'Basma', email: '', localPin: '12345678', confirmPin: '87654321' }),
    ).toHaveLength(1);
  });
});

describe('validateStep3', () => {
  it('requires a role', () => {
    expect(validateStep3(null)).toHaveLength(1);
    expect(validateStep3('Nurse')).toEqual([]);
  });
});

describe('buildProfile / isValidPin / isValidEmailOptional', () => {
  it('builds a profile with a creation timestamp', () => {
    const profile = buildProfile(input());
    expect(profile.createdAtISO).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    expect(profile.name).toBe('Basma Ahmed');
  });

  it('trims the name and drops empty optionals', () => {
    const profile = buildProfile(input({ name: '  Basma  ', email: '   ', phone: '' }));
    expect(profile.name).toBe('Basma');
    expect(profile.email).toBeUndefined();
    expect(profile.phone).toBeUndefined();
  });

  it('PIN needs 4+ characters', () => {
    expect(isValidPin('')).toBe(false);
    expect(isValidPin('123')).toBe(false);
    expect(isValidPin('1234')).toBe(true);
    expect(isValidPin('abcd')).toBe(true);
  });

  it('email is optional but must look valid when given', () => {
    expect(isValidEmailOptional('')).toBe(true);
    expect(isValidEmailOptional('   ')).toBe(true);
    expect(isValidEmailOptional('a@b.co')).toBe(true);
    expect(isValidEmailOptional('a@b')).toBe(false);
    expect(isValidEmailOptional('no-at-sign')).toBe(false);
  });
});

describe('matchesIdentifier / checkPin / signInCheck', () => {
  const profile = storedProfile();

  it('matches name, email or student ID (case-insensitive, trimmed)', () => {
    expect(matchesIdentifier(profile, 'Basma Ahmed')).toBe(true);
    expect(matchesIdentifier(profile, '  basma ahmed ')).toBe(true);
    expect(matchesIdentifier(profile, 'BASMA.AHMED@EXAMPLE.COM')).toBe(true);
    expect(matchesIdentifier(profile, '20251234')).toBe(true);
    expect(matchesIdentifier(profile, 'Someone Else')).toBe(false);
    expect(matchesIdentifier(profile, '')).toBe(false);
  });

  it('checks the PIN, and a profile without one needs none', () => {
    expect(checkPin(profile, '1234')).toBe(true);
    expect(checkPin(profile, '0000')).toBe(false);
    expect(checkPin({ ...profile, localPinHash: undefined }, 'anything')).toBe(true);
  });

  it('signs in with matching identifier + PIN, and fails otherwise', () => {
    expect(signInCheck(profile, 'Basma Ahmed', '1234')).toEqual({ ok: true });
    expect(signInCheck(profile, '20251234', '1234')).toEqual({ ok: true });
    expect(signInCheck(profile, 'Basma Ahmed', '0000').ok).toBe(false);
    expect(signInCheck(profile, 'Wrong Name', '1234').ok).toBe(false);
    expect(signInCheck(null, 'Basma Ahmed', '1234').ok).toBe(false);
  });
});

describe('initials', () => {
  it('takes first + last initials', () => {
    expect(initials('Basma Ahmed')).toBe('BA');
    expect(initials('Omar')).toBe('OM');
    expect(initials('  ')).toBe('N');
    expect(initials('Aya Mohamed Ali')).toBe('AA');
  });
});

describe('ROLES', () => {
  it('lists the reference roles with descriptions', () => {
    expect(ROLES.map((r) => r.id)).toEqual([
      'Nursing Student',
      'Nurse',
      'Teaching Assistant',
      'College Lecturer',
      'Other',
    ]);
    for (const role of ROLES) {
      expect(role.description.length).toBeGreaterThan(0);
      expect(role.descriptionAr.length).toBeGreaterThan(0);
    }
  });
});

describe('computeAchievements', () => {
  it('starts all achievements at zero for a fresh learner', () => {
    const list = computeAchievements({
      completedLessonCount: 0,
      streak: 0,
      quizBestScores: {},
      knownCards: 0,
      reviewedCards: 0,
    });
    expect(list).toHaveLength(5);
    expect(list.every((a) => a.completed === false && a.progress === 0)).toBe(true);
  });

  it('completes achievements only from real counts', () => {
    const list = computeAchievements({
      completedLessonCount: 3,
      streak: 7,
      quizBestScores: { q1: 92 },
      knownCards: 10,
      reviewedCards: 25,
    });
    const byId = new Map(list.map((a) => [a.id, a]));
    expect(byId.get('first-lesson')?.completed).toBe(true);
    expect(byId.get('streak-7')?.completed).toBe(true);
    expect(byId.get('streak-7')?.progress).toBe(7);
    expect(byId.get('quiz-90')?.completed).toBe(true);
    expect(byId.get('cards-10')?.completed).toBe(true);
    expect(byId.get('review-20')?.completed).toBe(true);
  });

  it('caps progress at the total and uses the best quiz score', () => {
    const list = computeAchievements({
      completedLessonCount: 0,
      streak: 10,
      quizBestScores: { q1: 60, q2: 85 },
      knownCards: 0,
      reviewedCards: 0,
    });
    const byId = new Map(list.map((a) => [a.id, a]));
    expect(byId.get('streak-7')?.progress).toBe(7);
    expect(byId.get('quiz-90')?.progress).toBe(85);
    expect(byId.get('quiz-90')?.completed).toBe(false);
  });
});

describe('legacy plaintext migration', () => {
  it('hashes a stored plaintext localPin on parse and drops the plaintext', () => {
    const legacy = JSON.stringify({
      name: 'Legacy Learner',
      email: 'legacy@example.com',
      role: 'Nurse',
      academic: {},
      localPin: 'server-password-1',
      createdAtISO: '2026-01-01T00:00:00.000Z',
    });
    const parsed = parseProfile(legacy);
    expect(parsed?.localPinHash).toMatch(/^[0-9a-f]{64}$/);
    expect(JSON.stringify(parsed)).not.toContain('server-password-1');
    expect(parsed && checkPin(parsed, 'server-password-1')).toBe(true);
    expect(parsed && checkPin(parsed, 'wrong-password')).toBe(false);
  });
});
