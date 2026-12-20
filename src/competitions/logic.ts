/**
 * NurseVerse V3 — university competitions (Phase 3, goal 6).
 *
 * Real mechanics, local-first:
 * - A learner creates a team (name + university from their local
 *   profile) and gets a shareable team code, or joins a team by
 *   entering its code. Membership is recorded on this device.
 * - A round is a timed set of REAL questions from the existing NCLEX
 *   diagnostic bank (src/diagnostic/questions.ts). The question set is
 *   chosen deterministically from team code + date, so teammates who
 *   play the same day on any device face the same questions.
 * - Scoring is computed from the answers actually given; the local
 *   leaderboard aggregates ONLY results recorded on this device.
 *   No other universities, teams, scores or rankings are invented.
 * - Cross-device sync is wired in src/competitions/remote.ts and
 *   switches on when Ahmed applies
 *   db/schema-v5.4-community-competitions.sql and the learner is
 *   signed in: teams/membership/results are pushed and the server
 *   leaderboard is merged in (mergeLeaderboards below). Until the
 *   SQL is applied every sync attempt fails honestly and the UI
 *   says scores from other devices are not included yet — that is
 *   honest scope, not a dead end: create/join/play/score/leaderboard
 *   all work end-to-end locally, which is why the flag is ON.
 *
 * AsyncStorage is loaded lazily inside the storage helpers only (same
 * pattern as src/diagnostic/logic.ts) so the pure functions stay
 * testable without the native module.
 */

import type { DiagnosticQuestion } from '../diagnostic/questions';

export const COMPETITIONS_STORAGE_KEY = '@nurseverse/competitions/v1';
export const ROUND_QUESTION_COUNT = 10;
/** 60 seconds per question. */
export const ROUND_TIME_LIMIT_SEC = ROUND_QUESTION_COUNT * 60;
export const POINTS_PER_CORRECT = 100;
/** Speed bonus: up to this many extra points per correct answer. */
export const MAX_SPEED_BONUS_PER_CORRECT = 10;

export interface CompetitionTeam {
  /** Team code is the identity (shareable, e.g. NV-7K2QX9). */
  code: string;
  name: string;
  university: string;
  /** Display name of the learner who created/joined on this device. */
  memberName: string;
  joinedAtISO: string;
  /** True when this device created the team, false when joined by code. */
  createdHere: boolean;
}

export type RoundMode = 'sprint' | 'classic' | 'marathon';

export const ROUND_MODES: Record<
  RoundMode,
  { questions: number; secondsPerQuestion: number; title: string; titleAr: string }
> = {
  sprint: { questions: 5, secondsPerQuestion: 30, title: 'Sprint', titleAr: 'سباق سريع' },
  classic: { questions: 10, secondsPerQuestion: 60, title: 'Classic', titleAr: 'كلاسيكي' },
  marathon: { questions: 20, secondsPerQuestion: 60, title: 'Marathon', titleAr: 'ماراثون' },
};

export interface RoundResult {
  mode?: RoundMode;
  id: string;
  teamCode: string;
  teamName: string;
  university: string;
  memberName: string;
  correct: number;
  total: number;
  pct: number;
  points: number;
  secondsUsed: number;
  questionIds: string[];
  finishedAtISO: string;
}

export interface CompetitionsState {
  teams: CompetitionTeam[];
  activeTeamCode: string | null;
  results: RoundResult[];
}

export const EMPTY_COMPETITIONS_STATE: CompetitionsState = {
  teams: [],
  activeTeamCode: null,
  results: [],
};

/* ------------------------------------------------------------------ */
/* Team codes                                                          */
/* ------------------------------------------------------------------ */

// Unambiguous alphabet: no 0/O, 1/I/L confusion when read aloud.
const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export const TEAM_CODE_PATTERN = /^NV-[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}$/;

/** Deterministic string hash (FNV-1a) — stable across devices/runs. */
export function hashSeed(seed: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Small deterministic PRNG (mulberry32). */
export function seededRandom(seed: string): () => number {
  let a = hashSeed(seed);
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateTeamCode(seed: string): string {
  const rand = seededRandom(seed);
  let code = 'NV-';
  for (let i = 0; i < 6; i += 1) {
    code += CODE_ALPHABET[Math.floor(rand() * CODE_ALPHABET.length)];
  }
  return code;
}

/** Normalize user-typed codes: trim, uppercase, tolerate missing NV- prefix/spaces. */
export function normalizeTeamCode(raw: string): string {
  const cleaned = (raw ?? '')
    .trim()
    .toUpperCase()
    .replace(/[\s_]+/g, '');
  if (/^[A-Z0-9]{6}$/.test(cleaned)) return `NV-${cleaned}`;
  return cleaned;
}

export function isValidTeamCode(raw: string): boolean {
  return TEAM_CODE_PATTERN.test(normalizeTeamCode(raw));
}

/* ------------------------------------------------------------------ */
/* Team create / join                                                  */
/* ------------------------------------------------------------------ */

export interface TeamInput {
  name: string;
  university: string;
  memberName: string;
}

export function validateTeamInput(input: TeamInput): string[] {
  const errors: string[] = [];
  if (!input.name || input.name.trim().length < 2)
    errors.push('Team name is required (at least 2 characters).');
  if (input.name && input.name.trim().length > 60)
    errors.push('Team name must be 60 characters or fewer.');
  if (!input.university || input.university.trim().length < 2)
    errors.push('University / college is required.');
  if (input.university && input.university.trim().length > 80)
    errors.push('University must be 80 characters or fewer.');
  if (!input.memberName || input.memberName.trim().length < 2)
    errors.push('Your name is required (at least 2 characters).');
  return errors;
}

export function createTeam(input: TeamInput, nowISO: string, seedSuffix = ''): CompetitionTeam {
  const errors = validateTeamInput(input);
  if (errors.length > 0) throw new Error(errors.join(' '));
  const code = generateTeamCode(
    `${input.name.trim().toLowerCase()}|${input.university.trim().toLowerCase()}|${nowISO}|${seedSuffix}`,
  );
  return {
    code,
    name: input.name.trim(),
    university: input.university.trim(),
    memberName: input.memberName.trim(),
    joinedAtISO: nowISO,
    createdHere: true,
  };
}

/**
 * Join by code. If the code already exists on this device, the stored
 * team identity (name/university) wins — a joiner cannot rename a team.
 * If it does not exist here, the joiner supplies the name/university
 * their captain shared; that registers the code on this device so
 * rounds played here count for that team. When signed in and the
 * competition backend is switched on (v5.4 applied), membership and
 * scores also sync via src/competitions/remote.ts; until then the UI
 * says scores from other devices are not included yet.
 */
export function joinTeam(
  state: CompetitionsState,
  rawCode: string,
  input: TeamInput,
  nowISO: string,
): { state: CompetitionsState; team: CompetitionTeam } {
  const code = normalizeTeamCode(rawCode);
  if (!TEAM_CODE_PATTERN.test(code)) {
    throw new Error('Enter a valid team code, for example NV-7K2QX9.');
  }
  const errors = validateTeamInput(input);
  if (errors.length > 0) throw new Error(errors.join(' '));
  const existing = state.teams.find((t) => t.code === code);
  if (existing) {
    return { state: { ...state, activeTeamCode: code }, team: existing };
  }
  const team: CompetitionTeam = {
    code,
    name: input.name.trim(),
    university: input.university.trim(),
    memberName: input.memberName.trim(),
    joinedAtISO: nowISO,
    createdHere: false,
  };
  return {
    state: { ...state, teams: [...state.teams, team], activeTeamCode: code },
    team,
  };
}

export function addCreatedTeam(state: CompetitionsState, team: CompetitionTeam): CompetitionsState {
  const teams = state.teams.some((t) => t.code === team.code)
    ? state.teams
    : [...state.teams, team];
  return { ...state, teams, activeTeamCode: team.code };
}

/* ------------------------------------------------------------------ */
/* Rounds                                                              */
/* ------------------------------------------------------------------ */

/**
 * Deterministic question selection: same team code + same date =>
 * same questions in the same order, on every device. That is what
 * makes a same-day team round fair without a server.
 */
export function selectRoundQuestions(
  bank: DiagnosticQuestion[],
  teamCode: string,
  dateISODate: string,
  count = ROUND_QUESTION_COUNT,
  mode: RoundMode = 'classic',
): DiagnosticQuestion[] {
  const rand = seededRandom(`${normalizeTeamCode(teamCode)}|${dateISODate}|${mode}`);
  const shuffled = [...bank];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, Math.max(0, Math.min(count, shuffled.length)));
}

export interface RoundScore {
  correct: number;
  total: number;
  pct: number;
  points: number;
  speedBonus: number;
}

/**
 * Score a finished round. Unanswered questions (timeout) count as
 * wrong. Speed bonus scales with the fraction of the time limit left,
 * capped per correct answer, so accuracy always dominates speed.
 */
export function scoreRound(
  questions: DiagnosticQuestion[],
  answers: Record<string, number>,
  secondsUsed: number,
  timeLimitSec = ROUND_TIME_LIMIT_SEC,
): RoundScore {
  const total = questions.length;
  const correct = questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const used = Math.max(0, Math.min(secondsUsed, timeLimitSec));
  const fractionLeft = timeLimitSec > 0 ? (timeLimitSec - used) / timeLimitSec : 0;
  const speedBonus = Math.round(correct * MAX_SPEED_BONUS_PER_CORRECT * fractionLeft);
  return {
    correct,
    total,
    pct: total === 0 ? 0 : Math.round((correct / total) * 100),
    points: correct * POINTS_PER_CORRECT + speedBonus,
    speedBonus,
  };
}

export function buildRoundResult(
  team: CompetitionTeam,
  questions: DiagnosticQuestion[],
  answers: Record<string, number>,
  secondsUsed: number,
  finishedAtISO: string,
  mode: RoundMode = 'classic',
): RoundResult {
  const timeLimit = ROUND_MODES[mode].questions * ROUND_MODES[mode].secondsPerQuestion;
  const score = scoreRound(questions, answers, secondsUsed, timeLimit);
  return {
    mode,
    id: `round-${team.code}-${finishedAtISO}`,
    teamCode: team.code,
    teamName: team.name,
    university: team.university,
    memberName: team.memberName,
    correct: score.correct,
    total: score.total,
    pct: score.pct,
    points: score.points,
    secondsUsed: Math.max(0, Math.round(secondsUsed)),
    questionIds: questions.map((q) => q.id),
    finishedAtISO,
  };
}

export function recordResult(state: CompetitionsState, result: RoundResult): CompetitionsState {
  if (state.results.some((r) => r.id === result.id)) return state;
  return { ...state, results: [...state.results, result] };
}

/* ------------------------------------------------------------------ */
/* Leaderboard — recorded results only                                 */
/* ------------------------------------------------------------------ */

export interface LeaderboardRow {
  teamCode: string;
  teamName: string;
  university: string;
  totalPoints: number;
  rounds: number;
  bestPct: number;
  lastPlayedISO: string;
}

/**
 * Aggregate ONLY results recorded on this device. Empty input =>
 * empty leaderboard (the UI shows an honest empty state). Ties break
 * by best percentage, then team name, so ordering is stable.
 */
export function computeLeaderboard(results: RoundResult[]): LeaderboardRow[] {
  const byCode = new Map<string, LeaderboardRow>();
  for (const r of results) {
    const row = byCode.get(r.teamCode) ?? {
      teamCode: r.teamCode,
      teamName: r.teamName,
      university: r.university,
      totalPoints: 0,
      rounds: 0,
      bestPct: 0,
      lastPlayedISO: r.finishedAtISO,
    };
    row.totalPoints += r.points;
    row.rounds += 1;
    row.bestPct = Math.max(row.bestPct, r.pct);
    if (r.finishedAtISO > row.lastPlayedISO) row.lastPlayedISO = r.finishedAtISO;
    byCode.set(r.teamCode, row);
  }
  return Array.from(byCode.values()).sort(
    (a, b) =>
      b.totalPoints - a.totalPoints ||
      b.bestPct - a.bestPct ||
      a.teamName.localeCompare(b.teamName),
  );
}

/**
 * Merge the on-device leaderboard with the server one (real synced
 * scores from signed-in teammates' devices). Per team the larger
 * recorded totals win — the server row includes other devices, the
 * local row may include rounds not synced yet — so merging never
 * double-counts a round that exists on both sides and never invents
 * points. With no server rows this is exactly the local leaderboard.
 */
export function mergeLeaderboards(
  local: LeaderboardRow[],
  remote: LeaderboardRow[],
): LeaderboardRow[] {
  const byCode = new Map<string, LeaderboardRow>();
  for (const row of [...local, ...remote]) {
    const current = byCode.get(row.teamCode);
    if (!current) {
      byCode.set(row.teamCode, { ...row });
      continue;
    }
    byCode.set(row.teamCode, {
      teamCode: row.teamCode,
      teamName: current.teamName || row.teamName,
      university: current.university || row.university,
      totalPoints: Math.max(current.totalPoints, row.totalPoints),
      rounds: Math.max(current.rounds, row.rounds),
      bestPct: Math.max(current.bestPct, row.bestPct),
      lastPlayedISO:
        current.lastPlayedISO > row.lastPlayedISO ? current.lastPlayedISO : row.lastPlayedISO,
    });
  }
  return Array.from(byCode.values()).sort(
    (a, b) =>
      b.totalPoints - a.totalPoints ||
      b.bestPct - a.bestPct ||
      a.teamName.localeCompare(b.teamName),
  );
}

/* ------------------------------------------------------------------ */
/* Persistence (parse is pure; storage helpers load AsyncStorage lazily) */
/* ------------------------------------------------------------------ */

function isTeam(value: unknown): value is CompetitionTeam {
  if (typeof value !== 'object' || value === null) return false;
  const t = value as Partial<CompetitionTeam>;
  return (
    typeof t.code === 'string' &&
    TEAM_CODE_PATTERN.test(t.code) &&
    typeof t.name === 'string' &&
    typeof t.university === 'string' &&
    typeof t.memberName === 'string'
  );
}

function isResult(value: unknown): value is RoundResult {
  if (typeof value !== 'object' || value === null) return false;
  const r = value as Partial<RoundResult>;
  return (
    typeof r.id === 'string' &&
    typeof r.teamCode === 'string' &&
    typeof r.correct === 'number' &&
    typeof r.total === 'number' &&
    typeof r.points === 'number' &&
    typeof r.finishedAtISO === 'string'
  );
}

export function parseCompetitionsState(raw: string | null): CompetitionsState {
  if (!raw) return EMPTY_COMPETITIONS_STATE;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return EMPTY_COMPETITIONS_STATE;
    const p = parsed as Partial<CompetitionsState>;
    const teams = Array.isArray(p.teams) ? p.teams.filter(isTeam) : [];
    const results = Array.isArray(p.results) ? p.results.filter(isResult) : [];
    const activeTeamCode =
      typeof p.activeTeamCode === 'string' && teams.some((t) => t.code === p.activeTeamCode)
        ? p.activeTeamCode
        : (teams[0]?.code ?? null);
    return { teams, activeTeamCode, results };
  } catch {
    return EMPTY_COMPETITIONS_STATE;
  }
}

export async function loadCompetitionsState(): Promise<CompetitionsState> {
  try {
    const AsyncStorage = require('@react-native-async-storage/async-storage').default;
    return parseCompetitionsState(await AsyncStorage.getItem(COMPETITIONS_STORAGE_KEY));
  } catch {
    return EMPTY_COMPETITIONS_STATE;
  }
}

export async function saveCompetitionsState(state: CompetitionsState): Promise<void> {
  try {
    const AsyncStorage = require('@react-native-async-storage/async-storage').default;
    await AsyncStorage.setItem(COMPETITIONS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage unavailable — state stays in memory for this session.
  }
}

/* ------------------------------------------------------------------ */
/* Seasons, team stats, member contributions — recorded results only  */
/* ------------------------------------------------------------------ */

export type LeaderboardPeriod = 'week' | 'month' | 'all';

/** Monday (UTC) of the week containing an ISO timestamp's date. */
export function periodStartISO(period: LeaderboardPeriod, now: Date): string | null {
  if (period === 'all') return null;
  if (period === 'month') {
    return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString();
  }
  const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const back = (d.getUTCDay() + 6) % 7;
  return new Date(d.getTime() - back * 86400000).toISOString();
}

export function resultsInPeriod(
  results: RoundResult[],
  period: LeaderboardPeriod,
  now: Date,
): RoundResult[] {
  const start = periodStartISO(period, now);
  if (!start) return results;
  return results.filter((r) => r.finishedAtISO >= start);
}

export function leaderboardForPeriod(
  results: RoundResult[],
  period: LeaderboardPeriod,
  now: Date,
): LeaderboardRow[] {
  return computeLeaderboard(resultsInPeriod(results, period, now));
}

export interface TeamStats {
  rounds: number;
  totalPoints: number;
  avgPct: number;
  bestPct: number;
  bestPoints: number;
  fastestSeconds: number | null;
  lastPlayedISO: string | null;
  byMode: Record<RoundMode, number>;
}

export function teamStats(results: RoundResult[], teamCode: string): TeamStats {
  const mine = results.filter((r) => r.teamCode === teamCode);
  const byMode: Record<RoundMode, number> = { sprint: 0, classic: 0, marathon: 0 };
  mine.forEach((r) => {
    byMode[r.mode ?? 'classic'] += 1;
  });
  return {
    rounds: mine.length,
    totalPoints: mine.reduce((s, r) => s + r.points, 0),
    avgPct: mine.length ? Math.round(mine.reduce((s, r) => s + r.pct, 0) / mine.length) : 0,
    bestPct: mine.reduce((m, r) => Math.max(m, r.pct), 0),
    bestPoints: mine.reduce((m, r) => Math.max(m, r.points), 0),
    fastestSeconds: mine.length ? Math.min(...mine.map((r) => r.secondsUsed)) : null,
    lastPlayedISO: mine.reduce<string | null>(
      (m, r) => (!m || r.finishedAtISO > m ? r.finishedAtISO : m),
      null,
    ),
    byMode,
  };
}

export interface MemberContribution {
  memberName: string;
  rounds: number;
  totalPoints: number;
  bestPct: number;
}

export function memberContributions(
  results: RoundResult[],
  teamCode: string,
): MemberContribution[] {
  const byName = new Map<string, MemberContribution>();
  for (const r of results.filter((x) => x.teamCode === teamCode)) {
    const row = byName.get(r.memberName) ?? {
      memberName: r.memberName,
      rounds: 0,
      totalPoints: 0,
      bestPct: 0,
    };
    row.rounds += 1;
    row.totalPoints += r.points;
    row.bestPct = Math.max(row.bestPct, r.pct);
    byName.set(r.memberName, row);
  }
  return Array.from(byName.values()).sort((a, b) => b.totalPoints - a.totalPoints);
}

/** Next points milestone for a team total (real recorded points only). */
export function nextPointsMilestone(totalPoints: number): { target: number; remaining: number } {
  const milestones = [500, 1000, 2500, 5000, 10000, 25000, 50000];
  const target =
    milestones.find((m) => totalPoints < m) ?? Math.ceil((totalPoints + 1) / 50000) * 50000;
  return { target, remaining: target - totalPoints };
}
