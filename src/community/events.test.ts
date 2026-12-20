/**
 * FRONT B: study sessions / events — pure logic + safe storage.
 * Pins the honesty rules: sessions exist only when the learner
 * creates them on this device, RSVP is the learner's own answer
 * (there is no attendee count to invent), corrupt storage reads as
 * no sessions, and the .ics export is a real RFC 5545 file.
 */
import {
  MAX_STUDY_SESSIONS,
  STUDY_SESSIONS_STORAGE_KEY,
  addStudySession,
  buildStudySessionIcs,
  buildStudySessionShareText,
  createStudySession,
  deleteStudySession,
  escapeIcsText,
  foldIcsLine,
  joinedUpcomingSessions,
  loadStudySessions,
  localDateString,
  parseLocalDateTime,
  parseStudySessions,
  pastSessions,
  saveStudySessions,
  serializeStudySessions,
  sessionsForGroup,
  setSessionRsvp,
  studySessionIcsFilename,
  toggleSessionRsvp,
  upcomingSessions,
  type StudySession,
} from './events';
import { LOCAL_DATA_INVENTORY } from '../state/localData';

const NOW = new Date(2026, 11, 11, 10, 0, 0); // local 2026-12-11 10:00

const session = (overrides: Partial<StudySession> = {}): StudySession => ({
  id: 'session-1',
  topic: 'Sepsis bundle revision',
  notes: '',
  startsAtISO: new Date(2026, 11, 12, 19, 0).toISOString(),
  durationMin: 45,
  groupId: null,
  createdAtISO: NOW.toISOString(),
  joined: true,
  ...overrides,
});

describe('parseLocalDateTime', () => {
  it('parses a real local date/time', () => {
    const parsed = parseLocalDateTime('2026-12-12', '19:30');
    expect(parsed?.getFullYear()).toBe(2026);
    expect(parsed?.getMonth()).toBe(11);
    expect(parsed?.getDate()).toBe(12);
    expect(parsed?.getHours()).toBe(19);
    expect(parsed?.getMinutes()).toBe(30);
  });

  it('rejects impossible dates instead of rolling over', () => {
    expect(parseLocalDateTime('2026-02-30', '19:00')).toBeNull();
    expect(parseLocalDateTime('2026-13-01', '19:00')).toBeNull();
    expect(parseLocalDateTime('2026-12-12', '24:00')).toBeNull();
    expect(parseLocalDateTime('12/12/2026', '7pm')).toBeNull();
    expect(parseLocalDateTime('', '')).toBeNull();
  });

  it('localDateString round-trips', () => {
    expect(localDateString(new Date(2026, 0, 5))).toBe('2026-01-05');
  });
});

describe('createStudySession', () => {
  it('creates a future session, creator joined on this device', () => {
    const result = createStudySession(
      {
        topic: '  DKA   fluids  ',
        notes: 'Bring questions',
        date: '2026-12-12',
        time: '19:00',
        durationMin: 45,
        groupId: 'specialty:icu',
      },
      NOW,
      () => 'session-test',
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.session).toMatchObject({
      id: 'session-test',
      topic: 'DKA fluids',
      notes: 'Bring questions',
      durationMin: 45,
      groupId: 'specialty:icu',
      joined: true,
    });
    expect(new Date(result.session.startsAtISO).getHours()).toBe(19);
  });

  it('rejects short/long topics, past dates, bad durations and non-group tags', () => {
    const base = { topic: 'Valid topic', date: '2026-12-12', time: '19:00', durationMin: 45 };
    expect(createStudySession({ ...base, topic: 'ab' }, NOW).ok).toBe(false);
    expect(createStudySession({ ...base, topic: 'x'.repeat(81) }, NOW).ok).toBe(false);
    expect(createStudySession({ ...base, date: '2026-12-11', time: '09:00' }, NOW).ok).toBe(false);
    expect(createStudySession({ ...base, date: '2026-02-30' }, NOW).ok).toBe(false);
    expect(createStudySession({ ...base, durationMin: 5 }, NOW).ok).toBe(false);
    expect(createStudySession({ ...base, durationMin: 600 }, NOW).ok).toBe(false);
    expect(createStudySession({ ...base, groupId: 'random-tag' }, NOW).ok).toBe(false);
    expect(createStudySession({ ...base, notes: 'x'.repeat(281) }, NOW).ok).toBe(false);
  });

  it('errors are bilingual (EN first, Arabic under)', () => {
    const result = createStudySession(
      { topic: 'ab', date: '2026-12-12', time: '19:00', durationMin: 45 },
      NOW,
    );
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errorEn.length).toBeGreaterThan(0);
    expect(result.errorAr).toMatch(/[\u0600-\u06FF]/);
  });
});

describe('list operations + RSVP (own device only)', () => {
  const later = session({ id: 'later', startsAtISO: new Date(2026, 11, 14, 19, 0).toISOString() });
  const sooner = session({
    id: 'sooner',
    startsAtISO: new Date(2026, 11, 12, 19, 0).toISOString(),
  });
  const finished = session({
    id: 'finished',
    startsAtISO: new Date(2026, 11, 10, 19, 0).toISOString(),
  });
  const inProgress = session({
    id: 'live',
    startsAtISO: new Date(2026, 11, 11, 9, 45).toISOString(),
    durationMin: 45,
  });

  it('upcoming is soonest-first and includes a session in progress', () => {
    expect(upcomingSessions([later, finished, sooner, inProgress], NOW).map((s) => s.id)).toEqual([
      'live',
      'sooner',
      'later',
    ]);
    expect(pastSessions([later, finished, sooner], NOW).map((s) => s.id)).toEqual(['finished']);
  });

  it('join/leave flips only the learner\u2019s own RSVP', () => {
    const left = setSessionRsvp([sooner, later], 'sooner', false);
    expect(left.find((s) => s.id === 'sooner')?.joined).toBe(false);
    expect(left.find((s) => s.id === 'later')?.joined).toBe(true);
    expect(toggleSessionRsvp(left, 'sooner').find((s) => s.id === 'sooner')?.joined).toBe(true);
    expect(setSessionRsvp([sooner], 'missing', false)).toEqual([sooner]);
    expect(joinedUpcomingSessions(left, NOW).map((s) => s.id)).toEqual(['later']);
  });

  it('add dedupes ids and respects the cap; delete removes', () => {
    expect(addStudySession([sooner], sooner)).toEqual([sooner]);
    const full = Array.from({ length: MAX_STUDY_SESSIONS }, (_, i) => session({ id: `s-${i}` }));
    expect(addStudySession(full, session({ id: 'one-more' }))).toBe(full);
    expect(deleteStudySession([sooner, later], 'sooner')).toEqual([later]);
  });

  it('sessionsForGroup returns only that group, soonest first', () => {
    const icuLater = session({
      id: 'icu-later',
      groupId: 'specialty:icu',
      startsAtISO: later.startsAtISO,
    });
    const icuSooner = session({
      id: 'icu-sooner',
      groupId: 'specialty:icu',
      startsAtISO: sooner.startsAtISO,
    });
    expect(
      sessionsForGroup([icuLater, sooner, icuSooner], 'specialty:icu').map((s) => s.id),
    ).toEqual(['icu-sooner', 'icu-later']);
  });
});

describe('persistence (safe storage)', () => {
  it('round-trips through serialize/parse, sorted', () => {
    const a = session({ id: 'a', startsAtISO: new Date(2026, 11, 14, 19, 0).toISOString() });
    const b = session({ id: 'b', joined: false });
    expect(parseStudySessions(serializeStudySessions([a, b]))).toEqual([b, a]);
  });

  it('corrupt or malformed storage reads as no sessions — nothing invented', () => {
    expect(parseStudySessions(null)).toEqual([]);
    expect(parseStudySessions('not json')).toEqual([]);
    expect(parseStudySessions('{"sessions":"nope"}')).toEqual([]);
    expect(
      parseStudySessions(
        JSON.stringify({
          version: 1,
          sessions: [
            { id: 'bad-date', topic: 'Valid topic', startsAtISO: 'junk', durationMin: 45 },
            { id: 'bad-topic', topic: 'x', startsAtISO: session().startsAtISO, durationMin: 45 },
            {
              id: 'bad-duration',
              topic: 'Valid topic',
              startsAtISO: session().startsAtISO,
              durationMin: 9999,
            },
            session({ id: 'good', groupId: 'not-a-group' as never }),
            session({ id: 'good' }),
          ],
        }),
      ),
    ).toEqual([session({ id: 'good', groupId: null })]);
  });

  it('load/save use the registered key and fail soft', async () => {
    const store = new Map<string, string>();
    const fake = {
      getItem: async (key: string) => store.get(key) ?? null,
      setItem: async (key: string, value: string) => {
        store.set(key, value);
      },
    };
    expect(await saveStudySessions([session()], fake)).toBe(true);
    expect([...store.keys()]).toEqual([STUDY_SESSIONS_STORAGE_KEY]);
    expect(await loadStudySessions(fake)).toEqual([session()]);

    const broken = {
      getItem: async () => {
        throw new Error('unavailable');
      },
      setItem: async () => {
        throw new Error('unavailable');
      },
    };
    expect(await loadStudySessions(broken)).toEqual([]);
    expect(await saveStudySessions([session()], broken)).toBe(false);
  });

  it('the storage key is registered in the local-data inventory (export/erasure)', () => {
    const entry = LOCAL_DATA_INVENTORY.find((e) => e.key === STUDY_SESSIONS_STORAGE_KEY);
    expect(entry).toBeDefined();
    expect(entry?.sync).toBe('local-only');
    expect(entry?.labelAr).toMatch(/[\u0600-\u06FF]/);
  });
});

describe('.ics calendar export', () => {
  it('builds a valid RFC 5545 event with UTC start/end', () => {
    const ics = buildStudySessionIcs(session({ notes: 'Bring 20 questions' }), NOW);
    expect(ics.startsWith('BEGIN:VCALENDAR\r\n')).toBe(true);
    expect(ics).toContain('VERSION:2.0');
    expect(ics).toContain('BEGIN:VEVENT');
    expect(ics).toContain('UID:session-1@nurseverse.local');
    const start = new Date(session().startsAtISO);
    const stamp = (d: Date) =>
      d
        .toISOString()
        .replace(/[-:]/g, '')
        .replace(/\.\d{3}/, '');
    expect(ics).toContain(`DTSTART:${stamp(start)}`);
    expect(ics).toContain(`DTEND:${stamp(new Date(start.getTime() + 45 * 60_000))}`);
    expect(ics).toContain('SUMMARY:Study session: Sepsis bundle revision');
    expect(ics).toContain('Bring 20 questions');
    expect(ics.endsWith('END:VCALENDAR\r\n')).toBe(true);
    // No content line exceeds 75 octets.
    for (const line of ics.split('\r\n')) {
      expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75);
    }
  });

  it('escapes commas/semicolons/newlines and folds long Arabic safely', () => {
    expect(escapeIcsText('a,b;c\\d\ne')).toBe('a\\,b\\;c\\\\d\\ne');
    const longArabic = `DESCRIPTION:${'جلسة مذاكرة تمريض '.repeat(12)}`;
    const folded = foldIcsLine(longArabic);
    for (const line of folded.split('\r\n')) {
      expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75);
    }
    expect(folded.replace(/\r\n /g, '')).toBe(longArabic);
    expect(foldIcsLine('SUMMARY:short')).toBe('SUMMARY:short');
  });

  it('filename is a safe slug', () => {
    expect(studySessionIcsFilename(session())).toBe(
      'nurseverse-study-session-sepsis-bundle-revision.ics',
    );
    expect(studySessionIcsFilename(session({ topic: '!!!' }))).toBe('nurseverse-study-session.ics');
  });

  it('share text is EN first with Arabic under, and invents no attendees', () => {
    const text = buildStudySessionShareText(session({ notes: 'Bring questions' }), 'ICU');
    const lines = text.split('\n');
    expect(lines[0]).toBe('Study session: Sepsis bundle revision');
    expect(text).toContain('45 min · ICU');
    expect(text).toContain('Bring questions');
    expect(lines[lines.length - 1]).toMatch(/[\u0600-\u06FF]/);
    expect(text.toLowerCase()).not.toMatch(/attendees|going|joined/);
  });
});
