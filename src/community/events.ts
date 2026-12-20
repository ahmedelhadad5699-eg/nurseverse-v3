/**
 * Community study sessions / events (FRONT B) — local-first, honest.
 *
 * Honesty rules:
 * - A session exists only because the learner created it on THIS
 *   device. There is no server table for sessions yet, so nothing
 *   here claims a session is published, visible to other learners,
 *   or attended by anyone.
 * - RSVP ("join" / "leave") is the learner's own on-device answer.
 *   There is deliberately NO attendee count anywhere in this module:
 *   other learners' answers are not known, so a count would be
 *   invented.
 * - Inviting other people works by handing them a real artefact —
 *   an .ics calendar file (web download) or share-sheet text — never
 *   by pretending the app notified them.
 * - Storage is safe: corrupt/unavailable storage reads as "no
 *   sessions" and writes fail soft, never crash the community tab.
 *   The key is registered in src/state/localData.ts so export and
 *   full local erasure cover it.
 */

/** AsyncStorage key for study sessions (device-only). */
export const STUDY_SESSIONS_STORAGE_KEY = '@nurseverse/community/study-sessions/v1';

/** Caps keep a hand-edited/corrupt store from growing unbounded. */
export const MAX_STUDY_SESSIONS = 50;
export const MAX_TOPIC_LENGTH = 80;
export const MIN_TOPIC_LENGTH = 3;
export const MAX_NOTES_LENGTH = 280;
export const MIN_DURATION_MIN = 15;
export const MAX_DURATION_MIN = 240;
export const DURATION_CHOICES_MIN = [30, 45, 60, 90] as const;

export interface StudySession {
  id: string;
  topic: string;
  notes: string;
  /** ISO instant the session starts (entered in local time). */
  startsAtISO: string;
  durationMin: number;
  /** Optional specialty-group tag (`specialty:<trackId>`), else null. */
  groupId: string | null;
  createdAtISO: string;
  /** The learner's own RSVP on this device. Never an attendee count. */
  joined: boolean;
}

export interface StudySessionInput {
  topic: string;
  notes?: string;
  /** Local calendar date, `YYYY-MM-DD`. */
  date: string;
  /** Local wall-clock time, 24h `HH:MM`. */
  time: string;
  durationMin: number;
  groupId?: string | null;
}

export type CreateSessionResult =
  { ok: true; session: StudySession } | { ok: false; errorEn: string; errorAr: string };

type AsyncStorageLike = {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
};

function getStorage(): AsyncStorageLike {
  // Lazy require, same pattern as bookmarks.ts: keeps this module
  // importable in plain jest/node without the native module.

  const mod = require('@react-native-async-storage/async-storage');
  return (mod.default ?? mod) as AsyncStorageLike;
}

/* ------------------------------------------------------------------ */
/* Validation + creation                                               */
/* ------------------------------------------------------------------ */

const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const TIME_RE = /^(\d{2}):(\d{2})$/;
const GROUP_ID_RE = /^specialty:[a-z0-9][a-z0-9-]*$/i;

export function isValidGroupId(groupId: unknown): groupId is string {
  return typeof groupId === 'string' && GROUP_ID_RE.test(groupId);
}

/**
 * Parse a local `YYYY-MM-DD` + `HH:MM` pair into a Date, or null.
 * Rejects impossible calendar dates (2026-02-30) by round-tripping
 * the components — `new Date(...)` alone would silently roll over.
 */
export function parseLocalDateTime(date: string, time: string): Date | null {
  const d = DATE_RE.exec((date ?? '').trim());
  const t = TIME_RE.exec((time ?? '').trim());
  if (!d || !t) return null;
  const [year, month, day] = [Number(d[1]), Number(d[2]), Number(d[3])];
  const [hour, minute] = [Number(t[1]), Number(t[2])];
  if (hour > 23 || minute > 59) return null;
  const parsed = new Date(year, month - 1, day, hour, minute, 0, 0);
  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day ||
    parsed.getHours() !== hour ||
    parsed.getMinutes() !== minute
  ) {
    return null;
  }
  return parsed;
}

/** `YYYY-MM-DD` for a Date in local time (form prefill / labels). */
export function localDateString(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

let idCounter = 0;
function defaultId(now: Date): string {
  idCounter += 1;
  return `session-${now.getTime().toString(36)}-${idCounter.toString(36)}-${Math.floor(
    Math.random() * 0xffffffff,
  ).toString(36)}`;
}

/**
 * Validate form input and build a session. The creator starts as
 * joined (it is their own plan on their own device) and can leave
 * with the same RSVP control as any session.
 */
export function createStudySession(
  input: StudySessionInput,
  now: Date = new Date(),
  makeId: (now: Date) => string = defaultId,
): CreateSessionResult {
  const topic = (input.topic ?? '').replace(/\s+/g, ' ').trim();
  if (topic.length < MIN_TOPIC_LENGTH) {
    return {
      ok: false,
      errorEn: `Give the session a topic of at least ${MIN_TOPIC_LENGTH} characters.`,
      errorAr: 'اكتب موضوعاً للجلسة لا يقل عن ٣ أحرف.',
    };
  }
  if (topic.length > MAX_TOPIC_LENGTH) {
    return {
      ok: false,
      errorEn: `Topic is too long (max ${MAX_TOPIC_LENGTH} characters).`,
      errorAr: 'الموضوع طويل جداً.',
    };
  }
  const notes = (input.notes ?? '').trim();
  if (notes.length > MAX_NOTES_LENGTH) {
    return {
      ok: false,
      errorEn: `Notes are too long (max ${MAX_NOTES_LENGTH} characters).`,
      errorAr: 'الملاحظات طويلة جداً.',
    };
  }
  const startsAt = parseLocalDateTime(input.date, input.time);
  if (!startsAt) {
    return {
      ok: false,
      errorEn: 'Enter a real date (YYYY-MM-DD) and time (HH:MM, 24-hour).',
      errorAr: 'أدخل تاريخاً حقيقياً ووقتاً صحيحاً.',
    };
  }
  if (startsAt.getTime() <= now.getTime()) {
    return {
      ok: false,
      errorEn: 'Pick a date and time in the future.',
      errorAr: 'اختر تاريخاً ووقتاً في المستقبل.',
    };
  }
  const durationMin = Math.round(input.durationMin);
  if (
    !Number.isFinite(durationMin) ||
    durationMin < MIN_DURATION_MIN ||
    durationMin > MAX_DURATION_MIN
  ) {
    return {
      ok: false,
      errorEn: `Duration must be ${MIN_DURATION_MIN}–${MAX_DURATION_MIN} minutes.`,
      errorAr: 'المدة يجب أن تكون بين ١٥ و٢٤٠ دقيقة.',
    };
  }
  const groupId = input.groupId ?? null;
  if (groupId !== null && !isValidGroupId(groupId)) {
    return {
      ok: false,
      errorEn: 'That group is not a specialty group.',
      errorAr: 'هذه ليست مجموعة تخصص.',
    };
  }
  return {
    ok: true,
    session: {
      id: makeId(now),
      topic,
      notes,
      startsAtISO: startsAt.toISOString(),
      durationMin,
      groupId,
      createdAtISO: now.toISOString(),
      joined: true,
    },
  };
}

/* ------------------------------------------------------------------ */
/* List operations (pure)                                              */
/* ------------------------------------------------------------------ */

function startMs(session: StudySession): number {
  const ms = Date.parse(session.startsAtISO);
  return Number.isFinite(ms) ? ms : Number.POSITIVE_INFINITY;
}

/** Soonest first; stable tie-break on id so the list never jitters. */
export function sortSessions(sessions: StudySession[]): StudySession[] {
  return [...sessions].sort((a, b) => startMs(a) - startMs(b) || a.id.localeCompare(b.id));
}

/** Sessions that have not ended yet (a session in progress counts). */
export function upcomingSessions(sessions: StudySession[], now: Date = new Date()): StudySession[] {
  return sortSessions(sessions.filter((s) => startMs(s) + s.durationMin * 60_000 > now.getTime()));
}

/** Sessions already over, most recent first. */
export function pastSessions(sessions: StudySession[], now: Date = new Date()): StudySession[] {
  return sortSessions(
    sessions.filter((s) => startMs(s) + s.durationMin * 60_000 <= now.getTime()),
  ).reverse();
}

/** Upcoming sessions the learner RSVP'd "join" to, on this device. */
export function joinedUpcomingSessions(
  sessions: StudySession[],
  now: Date = new Date(),
): StudySession[] {
  return upcomingSessions(sessions, now).filter((s) => s.joined);
}

/**
 * Add a session. Duplicate ids and additions past the cap return the
 * list unchanged so the caller can say so instead of dropping data.
 */
export function addStudySession(sessions: StudySession[], session: StudySession): StudySession[] {
  if (sessions.length >= MAX_STUDY_SESSIONS) return sessions;
  if (sessions.some((s) => s.id === session.id)) return sessions;
  return sortSessions([...sessions, session]);
}

/** Set the learner's own RSVP. Unknown ids return the list unchanged. */
export function setSessionRsvp(
  sessions: StudySession[],
  sessionId: string,
  joined: boolean,
): StudySession[] {
  if (!sessions.some((s) => s.id === sessionId)) return sessions;
  return sessions.map((s) => (s.id === sessionId ? { ...s, joined } : s));
}

export function toggleSessionRsvp(sessions: StudySession[], sessionId: string): StudySession[] {
  const target = sessions.find((s) => s.id === sessionId);
  if (!target) return sessions;
  return setSessionRsvp(sessions, sessionId, !target.joined);
}

export function deleteStudySession(sessions: StudySession[], sessionId: string): StudySession[] {
  return sessions.filter((s) => s.id !== sessionId);
}

/** Sessions tagged to one specialty group, soonest first. */
export function sessionsForGroup(sessions: StudySession[], groupId: string): StudySession[] {
  return sortSessions(sessions.filter((s) => s.groupId === groupId));
}

/* ------------------------------------------------------------------ */
/* Persistence (safe storage)                                          */
/* ------------------------------------------------------------------ */

function sanitizeSession(raw: unknown): StudySession | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const topic = typeof r.topic === 'string' ? r.topic.replace(/\s+/g, ' ').trim() : '';
  const startsAtMs = typeof r.startsAtISO === 'string' ? Date.parse(r.startsAtISO) : NaN;
  const durationMin = typeof r.durationMin === 'number' ? Math.round(r.durationMin) : NaN;
  if (
    typeof r.id !== 'string' ||
    !r.id ||
    topic.length < MIN_TOPIC_LENGTH ||
    topic.length > MAX_TOPIC_LENGTH ||
    !Number.isFinite(startsAtMs) ||
    !Number.isFinite(durationMin) ||
    durationMin < MIN_DURATION_MIN ||
    durationMin > MAX_DURATION_MIN
  ) {
    return null;
  }
  const notes = typeof r.notes === 'string' ? r.notes.trim().slice(0, MAX_NOTES_LENGTH) : '';
  const createdMs = typeof r.createdAtISO === 'string' ? Date.parse(r.createdAtISO) : NaN;
  return {
    id: r.id,
    topic,
    notes,
    startsAtISO: new Date(startsAtMs).toISOString(),
    durationMin,
    groupId: isValidGroupId(r.groupId) ? r.groupId : null,
    createdAtISO: Number.isFinite(createdMs)
      ? new Date(createdMs).toISOString()
      : new Date(startsAtMs).toISOString(),
    joined: r.joined === true,
  };
}

/** Parse a stored value; anything malformed reads as no sessions. */
export function parseStudySessions(raw: string | null | undefined): StudySession[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    const list = Array.isArray(parsed)
      ? parsed
      : parsed &&
          typeof parsed === 'object' &&
          Array.isArray((parsed as { sessions?: unknown }).sessions)
        ? (parsed as { sessions: unknown[] }).sessions
        : null;
    if (!list) return [];
    const sessions: StudySession[] = [];
    for (const entry of list) {
      const session = sanitizeSession(entry);
      if (session && !sessions.some((s) => s.id === session.id)) sessions.push(session);
      if (sessions.length >= MAX_STUDY_SESSIONS) break;
    }
    return sortSessions(sessions);
  } catch {
    return [];
  }
}

export function serializeStudySessions(sessions: StudySession[]): string {
  const clean: StudySession[] = [];
  for (const entry of sessions) {
    const session = sanitizeSession(entry);
    if (session && !clean.some((s) => s.id === session.id)) clean.push(session);
    if (clean.length >= MAX_STUDY_SESSIONS) break;
  }
  return JSON.stringify({ version: 1, sessions: sortSessions(clean) });
}

/** Load sessions; unavailable/corrupt storage = honest empty list. */
export async function loadStudySessions(storage?: AsyncStorageLike): Promise<StudySession[]> {
  try {
    const store = storage ?? getStorage();
    return parseStudySessions(await store.getItem(STUDY_SESSIONS_STORAGE_KEY));
  } catch {
    return [];
  }
}

/** Persist sessions; returns false instead of throwing on failure. */
export async function saveStudySessions(
  sessions: StudySession[],
  storage?: AsyncStorageLike,
): Promise<boolean> {
  try {
    const store = storage ?? getStorage();
    await store.setItem(STUDY_SESSIONS_STORAGE_KEY, serializeStudySessions(sessions));
    return true;
  } catch {
    return false;
  }
}

/* ------------------------------------------------------------------ */
/* Calendar (.ics) export + invite text                                */
/* ------------------------------------------------------------------ */

function icsDateTimeUTC(date: Date): string {
  return date
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}/, '');
}

/** RFC 5545 text escaping: backslash, semicolon, comma, newlines. */
export function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r\n|\r|\n/g, '\\n');
}

/**
 * RFC 5545 line folding: no content line over 75 octets, continuation
 * lines start with one space. Folds on character boundaries so a
 * multi-byte (Arabic) character is never split.
 */
export function foldIcsLine(line: string): string {
  const encoder = typeof TextEncoder !== 'undefined' ? new TextEncoder() : null;
  const byteLength = (s: string) => (encoder ? encoder.encode(s).length : s.length);
  if (byteLength(line) <= 75) return line;
  const parts: string[] = [];
  let current = '';
  let limit = 75;
  for (const char of line) {
    if (byteLength(current + char) > limit) {
      parts.push(current);
      current = ` ${char}`;
      limit = 75;
    } else {
      current += char;
    }
  }
  if (current) parts.push(current);
  return parts.join('\r\n');
}

export function studySessionIcsFilename(session: StudySession): string {
  const slug = session.topic
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
  return `nurseverse-study-session${slug ? `-${slug}` : ''}.ics`;
}

/**
 * A real RFC 5545 calendar file for one session. Times are UTC
 * instants, so the importing calendar shows the correct local time
 * in any timezone.
 */
export function buildStudySessionIcs(session: StudySession, now: Date = new Date()): string {
  const start = new Date(session.startsAtISO);
  const end = new Date(start.getTime() + session.durationMin * 60_000);
  const descriptionLines = [
    session.notes,
    'NurseVerse study session (created on the organiser\u2019s device).',
    'جلسة مذاكرة من NurseVerse.',
  ].filter(Boolean);
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//NurseVerse V3//Study Sessions//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${session.id}@nurseverse.local`,
    `DTSTAMP:${icsDateTimeUTC(now)}`,
    `DTSTART:${icsDateTimeUTC(start)}`,
    `DTEND:${icsDateTimeUTC(end)}`,
    `SUMMARY:${escapeIcsText(`Study session: ${session.topic}`)}`,
    `DESCRIPTION:${escapeIcsText(descriptionLines.join('\n'))}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return `${lines.map(foldIcsLine).join('\r\n')}\r\n`;
}

/** Plain-text invite for the share sheet (EN first, Arabic under). */
export function buildStudySessionShareText(
  session: StudySession,
  groupName?: string | null,
): string {
  const start = new Date(session.startsAtISO);
  const when = Number.isFinite(start.getTime()) ? start.toLocaleString() : session.startsAtISO;
  const lines = [
    `Study session: ${session.topic}`,
    `${when} · ${session.durationMin} min${groupName ? ` · ${groupName}` : ''}`,
  ];
  if (session.notes) lines.push(session.notes);
  lines.push('Planned in NurseVerse — add it to your calendar from the .ics file.');
  lines.push(`جلسة مذاكرة: ${session.topic}`);
  return lines.join('\n');
}

export type DeliverIcsResult =
  | { ok: true; method: 'download' | 'share-sheet'; filename: string }
  | { ok: false; filename: string; message: string };

/**
 * Deliver the .ics: a real file download on web; on native the
 * calendar text goes to the system share sheet (the receiving app
 * decides whether it can import it — we do not claim otherwise).
 * Never claims success it did not achieve.
 */
export async function deliverStudySessionIcs(
  session: StudySession,
  now: Date = new Date(),
): Promise<DeliverIcsResult> {
  const ics = buildStudySessionIcs(session, now);
  const filename = studySessionIcsFilename(session);
  const webDocument = (globalThis as { document?: Document }).document;
  if (webDocument && typeof URL !== 'undefined' && typeof Blob !== 'undefined') {
    try {
      const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      try {
        const anchor = webDocument.createElement('a');
        anchor.href = url;
        anchor.download = filename;
        webDocument.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
      } finally {
        URL.revokeObjectURL(url);
      }
      return { ok: true, method: 'download', filename };
    } catch {
      return { ok: false, filename, message: 'The calendar file could not be downloaded here.' };
    }
  }
  try {
    // Lazy require keeps the web bundle free of a native-only path,
    // matching localData.ts / shareLink.ts.

    const { Share } = require('react-native') as typeof import('react-native');
    const result = await Share.share({ title: filename, message: ics });
    if (result.action === Share.dismissedAction) {
      return { ok: false, filename, message: 'Sharing was dismissed — nothing was sent.' };
    }
    return { ok: true, method: 'share-sheet', filename };
  } catch {
    return { ok: false, filename, message: 'The calendar file could not be shared here.' };
  }
}
