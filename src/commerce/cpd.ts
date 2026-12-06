/**
 * NurseVerse V3 — CPD hours self-tracking model (goal 8, Phase 4).
 *
 * Honest scope: this is a SELF-TRACKED learning log computed from real
 * on-device activity (completed lessons + recorded quiz attempts). It
 * is NOT accredited CPD/CME: accreditation needs a licensed partner
 * (guardrails §12), the `cpdCme` flag stays off, and the UI must say
 * "self-tracked, not accredited" wherever hours are shown.
 *
 * How minutes are derived (labelled estimates, never invented time):
 * - Lesson: the catalog's own `durationMin` for that completed lesson.
 * - Quiz: questions in the recorded attempt × QUIZ_MINUTES_PER_QUESTION.
 *   Only the last attempt per quiz set is stored by ProgressContext,
 *   so repeat attempts do not stack — stated in the UI copy.
 * - Completed lessons carry no completion timestamp in progress state,
 *   so the ledger stamps each entry with the date it was first
 *   RECORDED here (`recordedAtISO`), not a claimed completion date.
 *   Quiz entries use the attempt's real date.
 */

export const CPD_STORAGE_KEY = '@nurseverse/cpd/v1';

/** Labelled estimate: one minute of study per quiz question answered. */
export const QUIZ_MINUTES_PER_QUESTION = 1;

/**
 * Default PERSONAL annual target. CPD requirements differ by regulator
 * and country, so this is a learner-set goal, never presented as a
 * regulatory requirement.
 */
export const DEFAULT_ANNUAL_TARGET_HOURS = 30;
export const MIN_ANNUAL_TARGET_HOURS = 1;
export const MAX_ANNUAL_TARGET_HOURS = 200;

export type CpdEntryKind = 'lesson' | 'quiz';

export interface CpdEntry {
  /** Stable id: `lesson:<lessonId>` or `quiz:<setId>`. */
  id: string;
  kind: CpdEntryKind;
  sourceId: string;
  minutes: number;
  /** Quiz attempt date, or first-recorded date for lessons. */
  dateISO: string;
}

export interface CpdLedger {
  entries: CpdEntry[];
  annualTargetHours: number;
}

export interface CpdProgressSnapshot {
  completedLessonIds: Iterable<string>;
  /** lessonId -> catalog durationMin (unknown ids are excluded). */
  lessonMinutes: ReadonlyMap<string, number>;
  quizAttempts: Record<string, { total: number; dateISO: string }>;
}

export interface CpdDiscovery {
  entries: CpdEntry[];
  /** Completed lesson ids with no catalog duration — excluded, counted. */
  unknownLessonIds: string[];
}

const validMinutes = (value: number): boolean =>
  Number.isFinite(value) && value > 0;

/**
 * Entries implied by real progress right now. Lesson dates are the
 * supplied `recordedAtISO` placeholder; mergeCpdLedger preserves the
 * original recorded date for entries already in the ledger.
 */
export function discoverCpdEntries(
  snapshot: CpdProgressSnapshot,
  recordedAtISO: string,
): CpdDiscovery {
  const entries: CpdEntry[] = [];
  const unknownLessonIds: string[] = [];
  for (const lessonId of snapshot.completedLessonIds) {
    const minutes = snapshot.lessonMinutes.get(lessonId);
    if (minutes === undefined || !validMinutes(minutes)) {
      unknownLessonIds.push(lessonId);
      continue;
    }
    entries.push({
      id: `lesson:${lessonId}`,
      kind: 'lesson',
      sourceId: lessonId,
      minutes: Math.round(minutes),
      dateISO: recordedAtISO,
    });
  }
  for (const [setId, attempt] of Object.entries(snapshot.quizAttempts)) {
    const total = Math.floor(attempt.total);
    if (!validMinutes(total) || !attempt.dateISO) continue;
    entries.push({
      id: `quiz:${setId}`,
      kind: 'quiz',
      sourceId: setId,
      minutes: total * QUIZ_MINUTES_PER_QUESTION,
      dateISO: attempt.dateISO,
    });
  }
  entries.sort((a, b) => a.id.localeCompare(b.id));
  return { entries, unknownLessonIds };
}

/**
 * Reconcile the persisted ledger with currently-discovered entries:
 * keep original dates for known entries, stamp new ones with `nowISO`
 * (quiz entries keep their real attempt date), refresh minutes when
 * the source changed, and drop entries whose activity no longer
 * exists (e.g. a lesson marked incomplete again).
 */
export function mergeCpdLedger(
  existing: CpdEntry[],
  discovered: CpdEntry[],
  nowISO: string,
): CpdEntry[] {
  const byId = new Map(existing.map((e) => [e.id, e]));
  const merged = discovered.map((entry) => {
    const prior = byId.get(entry.id);
    if (!prior) {
      return entry.kind === 'quiz' ? entry : { ...entry, dateISO: nowISO };
    }
    return {
      ...entry,
      // Quiz date follows the latest recorded attempt; lesson date
      // stays the first-recorded date.
      dateISO: entry.kind === 'quiz' ? entry.dateISO : prior.dateISO,
    };
  });
  merged.sort((a, b) => a.dateISO.localeCompare(b.dateISO) || a.id.localeCompare(b.id));
  return merged;
}

export interface CpdSummary {
  totalMinutes: number;
  totalHours: number;
  lessonMinutes: number;
  quizMinutes: number;
  lessonCount: number;
  quizCount: number;
  /** Minutes per calendar year of entry date, e.g. { '2026': 450 }. */
  minutesByYear: Record<string, number>;
  currentYear: number;
  currentYearMinutes: number;
  currentYearHours: number;
  annualTargetHours: number;
  /** 0–100, capped; progress of current-year hours toward target. */
  targetPct: number;
  remainingHours: number;
}

const round1 = (value: number): number => Math.round(value * 10) / 10;

export function clampAnnualTarget(hours: number): number {
  if (!Number.isFinite(hours)) return DEFAULT_ANNUAL_TARGET_HOURS;
  return Math.min(
    MAX_ANNUAL_TARGET_HOURS,
    Math.max(MIN_ANNUAL_TARGET_HOURS, Math.round(hours)),
  );
}

export function summarizeCpd(
  entries: CpdEntry[],
  annualTargetHours: number,
  now: Date = new Date(),
): CpdSummary {
  const target = clampAnnualTarget(annualTargetHours);
  const currentYear = now.getFullYear();
  let lessonMinutes = 0;
  let quizMinutes = 0;
  let lessonCount = 0;
  let quizCount = 0;
  const minutesByYear: Record<string, number> = {};
  for (const entry of entries) {
    if (!validMinutes(entry.minutes)) continue;
    if (entry.kind === 'lesson') {
      lessonMinutes += entry.minutes;
      lessonCount += 1;
    } else {
      quizMinutes += entry.minutes;
      quizCount += 1;
    }
    const year = entry.dateISO.slice(0, 4);
    if (/^\d{4}$/.test(year)) minutesByYear[year] = (minutesByYear[year] ?? 0) + entry.minutes;
  }
  const totalMinutes = lessonMinutes + quizMinutes;
  const currentYearMinutes = minutesByYear[String(currentYear)] ?? 0;
  const currentYearHours = round1(currentYearMinutes / 60);
  return {
    totalMinutes,
    totalHours: round1(totalMinutes / 60),
    lessonMinutes,
    quizMinutes,
    lessonCount,
    quizCount,
    minutesByYear,
    currentYear,
    currentYearMinutes,
    currentYearHours,
    annualTargetHours: target,
    targetPct: Math.min(100, Math.round((currentYearMinutes / (target * 60)) * 100)),
    remainingHours: round1(Math.max(0, target - currentYearMinutes / 60)),
  };
}

/** Parse persisted ledger JSON; returns null on anything malformed. */
export function parseCpdLedger(raw: string | null): CpdLedger | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return null;
    const p = parsed as Partial<CpdLedger>;
    const entries: CpdEntry[] = [];
    if (Array.isArray(p.entries)) {
      for (const rawEntry of p.entries) {
        if (typeof rawEntry !== 'object' || rawEntry === null) continue;
        const e = rawEntry as Partial<CpdEntry>;
        if (
          typeof e.id === 'string' &&
          (e.kind === 'lesson' || e.kind === 'quiz') &&
          typeof e.sourceId === 'string' &&
          typeof e.minutes === 'number' &&
          validMinutes(e.minutes) &&
          typeof e.dateISO === 'string' &&
          e.dateISO.length >= 10
        ) {
          entries.push({
            id: e.id,
            kind: e.kind,
            sourceId: e.sourceId,
            minutes: Math.round(e.minutes),
            dateISO: e.dateISO,
          });
        }
      }
    }
    return {
      entries,
      annualTargetHours: clampAnnualTarget(
        typeof p.annualTargetHours === 'number'
          ? p.annualTargetHours
          : DEFAULT_ANNUAL_TARGET_HOURS,
      ),
    };
  } catch {
    return null;
  }
}
