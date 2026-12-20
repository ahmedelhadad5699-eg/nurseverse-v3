/**
 * NurseVerse V3 — competitions sync client (Phase 4, goal 6).
 *
 * Typed Supabase calls for the competition tables in
 * db/schema-v5.4-community-competitions.sql (competition_teams,
 * competition_members, competition_results, competition_leaderboard
 * view). That SQL is written but NOT applied yet — Ahmed applies it
 * manually. Until then every call fails honestly with reason
 * 'backend-unavailable' and competitions stay local-only, exactly as
 * the UI copy says.
 *
 * Rules, same as src/backend/progressSync.ts and
 * src/community/remote.ts: local-first (nothing here touches local
 * state), never throw into the UI, never fake success, signed-out /
 * unconfigured / missing tables are failure results. RLS does the
 * real authorization: a result can only be inserted for yourself and
 * only for a team you belong to, so team membership is synced before
 * results.
 *
 * The optional `deps` parameter is the test seam (mock client + user).
 */

import type { SupabaseClient } from '@supabase/supabase-js';
import { getSupabase } from '../backend/supabase';
import {
  TEAM_CODE_PATTERN,
  normalizeTeamCode,
  validateTeamInput,
  type CompetitionTeam,
  type LeaderboardRow,
  type RoundResult,
} from './logic';

export type CompetitionFailureReason =
  | 'not-configured'
  | 'not-signed-in'
  /** Tables missing (v5.4 not applied yet) or server unreachable. */
  | 'backend-unavailable'
  /** Server refused the row (RLS, constraint, FK, code taken). */
  | 'refused'
  | 'invalid';

export type CompetitionResult<T> =
  { ok: true; data: T } | { ok: false; reason: CompetitionFailureReason; message: string };

export interface CompetitionRemoteDeps {
  /** undefined = real client from getSupabase(); null = not configured. */
  client?: SupabaseClient | null;
  /** undefined = read the session; null = signed out. */
  userId?: string | null;
}

export interface RemoteCompetitionTeam {
  code: string;
  name: string;
  university: string;
  createdByMe: boolean;
  createdAtISO: string;
}

function fail<T>(reason: CompetitionFailureReason, message: string): CompetitionResult<T> {
  return { ok: false, reason, message };
}

interface PgErrorLike {
  code?: string;
  message?: string;
}

export function classifyCompetitionError(error: PgErrorLike | null | undefined): {
  reason: CompetitionFailureReason;
  message: string;
} {
  const message = error?.message ?? 'The competition server refused the request.';
  const code = error?.code ?? '';
  if (
    code === 'PGRST205' ||
    code === '42P01' ||
    /could not find the table|does not exist|schema cache/i.test(message)
  ) {
    return {
      reason: 'backend-unavailable',
      message:
        'The competition backend is not switched on yet (its tables do not exist on the server). Scores stay on this device.',
    };
  }
  if (code === '23503') {
    // Foreign key: the team row does not exist server-side yet.
    return {
      reason: 'refused',
      message:
        'That team is not on the server yet. The teammate who created it needs to sign in with the backend switched on so the team syncs first.',
    };
  }
  return { reason: 'refused', message };
}

type Resolved =
  | { ok: true; client: SupabaseClient; userId: string }
  | { ok: false; reason: CompetitionFailureReason; message: string };

async function resolve(deps: CompetitionRemoteDeps): Promise<Resolved> {
  const client = deps.client === undefined ? await getSupabase() : deps.client;
  if (!client) {
    return {
      ok: false,
      reason: 'not-configured',
      message: 'The backend is not configured in this build. Competitions stay on this device.',
    };
  }
  if (deps.userId !== undefined) {
    if (!deps.userId) {
      return {
        ok: false,
        reason: 'not-signed-in',
        message: 'Sign in to sync competition scores. Until then they stay on this device.',
      };
    }
    return { ok: true, client, userId: deps.userId };
  }
  try {
    const { data, error } = await client.auth.getSession();
    const userId = error ? null : (data.session?.user?.id ?? null);
    if (!userId) {
      return {
        ok: false,
        reason: 'not-signed-in',
        message: 'Sign in to sync competition scores. Until then they stay on this device.',
      };
    }
    return { ok: true, client, userId };
  } catch {
    return {
      ok: false,
      reason: 'backend-unavailable',
      message: 'Could not reach the competition server. Scores stay on this device.',
    };
  }
}

async function guarded<T>(
  deps: CompetitionRemoteDeps,
  fn: (client: SupabaseClient, userId: string) => Promise<CompetitionResult<T>>,
): Promise<CompetitionResult<T>> {
  const resolved = await resolve(deps);
  if (!resolved.ok) return fail(resolved.reason, resolved.message);
  try {
    return await fn(resolved.client, resolved.userId);
  } catch (e) {
    return fail(
      'backend-unavailable',
      e instanceof Error
        ? `Could not reach the competition server (${e.message}). Scores stay on this device.`
        : 'Could not reach the competition server. Scores stay on this device.',
    );
  }
}

const UNIQUE_VIOLATION = '23505';

interface TeamRow {
  code: string;
  name: string;
  university: string;
  created_by: string;
  created_at: string;
}

const TEAM_SELECT = 'code,name,university,created_by,created_at';

function mapTeam(row: TeamRow, userId: string): RemoteCompetitionTeam {
  return {
    code: row.code,
    name: row.name,
    university: row.university,
    createdByMe: row.created_by === userId,
    createdAtISO: row.created_at,
  };
}

function validCode(raw: string): string | null {
  const code = normalizeTeamCode(raw ?? '');
  return TEAM_CODE_PATTERN.test(code) ? code : null;
}

/* ------------------------------------------------------------------ */
/* Teams + membership                                                  */
/* ------------------------------------------------------------------ */

export async function fetchRemoteTeam(
  rawCode: string,
  deps: CompetitionRemoteDeps = {},
): Promise<CompetitionResult<RemoteCompetitionTeam | null>> {
  const code = validCode(rawCode);
  if (!code) return fail('invalid', 'Enter a valid team code, for example NV-7K2QX9.');
  return guarded(deps, async (client, userId) => {
    // Security hardening (2026-12-11): prefer lookup_team_by_code, an
    // exact-code RPC, so authenticated users never need table-wide
    // SELECT on competition_teams (which exposed every team's code).
    // The RPC ships in the hardened SQL Ahmed runs himself; until then
    // it errors (PGRST202/42883), so any RPC failure falls back to the
    // previous direct read and live behaviour is unchanged pre-SQL.
    if (typeof client.rpc === 'function') {
      try {
        const { data, error } = await client.rpc('lookup_team_by_code', { p_code: code });
        if (!error) {
          const row = Array.isArray(data) ? (data[0] as TeamRow | undefined) : undefined;
          return { ok: true, data: row ? mapTeam(row, userId) : null };
        }
      } catch {
        // Fall through to the direct read below.
      }
    }
    const { data, error } = await client
      .from('competition_teams')
      .select(TEAM_SELECT)
      .eq('code', code)
      .maybeSingle();
    if (error) {
      const c = classifyCompetitionError(error);
      return fail(c.reason, c.message);
    }
    return { ok: true, data: data ? mapTeam(data as TeamRow, userId) : null };
  });
}

/**
 * Register a team this device created. If the code already exists
 * server-side with the same name/university (an earlier sync), that
 * is success; the same code with a different identity is refused —
 * a code must never silently point at two teams.
 */
export async function createRemoteTeam(
  team: Pick<CompetitionTeam, 'code' | 'name' | 'university'>,
  deps: CompetitionRemoteDeps = {},
): Promise<CompetitionResult<{ team: RemoteCompetitionTeam; alreadyExisted: boolean }>> {
  const code = validCode(team.code);
  if (!code) return fail('invalid', 'That team code is not valid.');
  const errors = validateTeamInput({
    name: team.name,
    university: team.university,
    memberName: 'Member',
  });
  if (errors.length > 0) return fail('invalid', errors.join(' '));
  return guarded(deps, async (client, userId) => {
    const { data, error } = await client
      .from('competition_teams')
      .insert({
        code,
        name: team.name.trim(),
        university: team.university.trim(),
        created_by: userId,
      })
      .select(TEAM_SELECT)
      .single();
    if (!error) {
      return { ok: true, data: { team: mapTeam(data as TeamRow, userId), alreadyExisted: false } };
    }
    if (error.code !== UNIQUE_VIOLATION) {
      const c = classifyCompetitionError(error);
      return fail(c.reason, c.message);
    }
    const existing = await fetchRemoteTeam(code, { client, userId });
    if (!existing.ok) return existing;
    if (
      existing.data &&
      existing.data.name === team.name.trim() &&
      existing.data.university === team.university.trim()
    ) {
      return { ok: true, data: { team: existing.data, alreadyExisted: true } };
    }
    return fail(
      'refused',
      `Team code ${code} already belongs to a different team on the server. Create a new team to get a fresh code.`,
    );
  });
}

export async function joinRemoteTeam(
  rawCode: string,
  memberName: string,
  deps: CompetitionRemoteDeps = {},
): Promise<CompetitionResult<{ code: string; alreadyMember: boolean }>> {
  const code = validCode(rawCode);
  if (!code) return fail('invalid', 'Enter a valid team code, for example NV-7K2QX9.');
  if (!memberName || memberName.trim().length < 2) {
    return fail('invalid', 'Your name is required (at least 2 characters).');
  }
  return guarded(deps, async (client, userId) => {
    const { error } = await client.from('competition_members').insert({
      team_code: code,
      user_id: userId,
      member_name: memberName.trim().slice(0, 60),
    });
    if (error) {
      if (error.code === UNIQUE_VIOLATION) {
        return { ok: true, data: { code, alreadyMember: true } };
      }
      const c = classifyCompetitionError(error);
      return fail(c.reason, c.message);
    }
    return { ok: true, data: { code, alreadyMember: false } };
  });
}

export async function leaveRemoteTeam(
  rawCode: string,
  deps: CompetitionRemoteDeps = {},
): Promise<CompetitionResult<{ code: string }>> {
  const code = validCode(rawCode);
  if (!code) return fail('invalid', 'Enter a valid team code, for example NV-7K2QX9.');
  return guarded(deps, async (client, userId) => {
    const { error } = await client
      .from('competition_members')
      .delete()
      .eq('team_code', code)
      .eq('user_id', userId);
    if (error) {
      const c = classifyCompetitionError(error);
      return fail(c.reason, c.message);
    }
    return { ok: true, data: { code } };
  });
}

export async function fetchMyTeamCodes(
  deps: CompetitionRemoteDeps = {},
): Promise<CompetitionResult<string[]>> {
  return guarded(deps, async (client, userId) => {
    const { data, error } = await client
      .from('competition_members')
      .select('team_code')
      .eq('user_id', userId);
    if (error) {
      const c = classifyCompetitionError(error);
      return fail(c.reason, c.message);
    }
    return {
      ok: true,
      data: (data ?? []).map((row: { team_code: string }) => row.team_code),
    };
  });
}

/**
 * Sync one local team: register it when this device created it, then
 * record membership either way (results RLS requires membership).
 * A joined-by-code team whose creator has not synced yet fails
 * honestly — the local team is untouched.
 */
export async function syncTeamToRemote(
  team: CompetitionTeam,
  deps: CompetitionRemoteDeps = {},
): Promise<CompetitionResult<{ code: string }>> {
  if (team.createdHere) {
    const created = await createRemoteTeam(team, deps);
    if (!created.ok) return created;
  }
  const joined = await joinRemoteTeam(team.code, team.memberName, deps);
  if (!joined.ok) return joined;
  return { ok: true, data: { code: joined.data.code } };
}

/* ------------------------------------------------------------------ */
/* Results + leaderboard                                               */
/* ------------------------------------------------------------------ */

/**
 * Record one finished round. Idempotent for backfill: an identical
 * (user, team, finished_at) row already on the server counts as
 * recorded, so re-syncing local history never double-counts points.
 */
export async function submitRemoteResult(
  result: RoundResult,
  deps: CompetitionRemoteDeps = {},
): Promise<CompetitionResult<{ teamCode: string; alreadyRecorded: boolean }>> {
  const code = validCode(result.teamCode);
  if (!code) return fail('invalid', 'That result has no valid team code.');
  if (
    !Number.isFinite(result.correct) ||
    !Number.isFinite(result.total) ||
    result.total <= 0 ||
    result.correct < 0 ||
    result.correct > result.total ||
    !Number.isFinite(result.points) ||
    result.points < 0 ||
    !result.finishedAtISO
  ) {
    return fail('invalid', 'That round result is incomplete, so it was not sent.');
  }
  return guarded(deps, async (client, userId) => {
    const existing = await client
      .from('competition_results')
      .select('id')
      .eq('user_id', userId)
      .eq('team_code', code)
      .eq('finished_at', result.finishedAtISO)
      .limit(1);
    if (existing.error) {
      const c = classifyCompetitionError(existing.error);
      return fail(c.reason, c.message);
    }
    if ((existing.data ?? []).length > 0) {
      return { ok: true, data: { teamCode: code, alreadyRecorded: true } };
    }
    const { error } = await client.from('competition_results').insert({
      team_code: code,
      user_id: userId,
      correct: Math.floor(result.correct),
      total: Math.floor(result.total),
      points: Math.floor(result.points),
      seconds_used: Math.max(0, Math.floor(result.secondsUsed ?? 0)),
      question_ids: result.questionIds ?? [],
      finished_at: result.finishedAtISO,
    });
    if (error) {
      const c = classifyCompetitionError(error);
      return fail(c.reason, c.message);
    }
    return { ok: true, data: { teamCode: code, alreadyRecorded: false } };
  });
}

interface LeaderboardDbRow {
  team_code: string;
  team_name: string;
  university: string;
  total_points: number | string;
  rounds: number | string;
  best_pct: number | string;
  last_played_at: string | null;
}

/** Pure mapping; bigint columns may arrive as strings. */
export function leaderboardRowFromDb(row: LeaderboardDbRow): LeaderboardRow {
  return {
    teamCode: row.team_code,
    teamName: row.team_name,
    university: row.university,
    totalPoints: Number(row.total_points) || 0,
    rounds: Number(row.rounds) || 0,
    bestPct: Number(row.best_pct) || 0,
    lastPlayedISO: row.last_played_at ?? '',
  };
}

export async function fetchRemoteLeaderboard(
  limit = 50,
  deps: CompetitionRemoteDeps = {},
): Promise<CompetitionResult<LeaderboardRow[]>> {
  return guarded(deps, async (client) => {
    const { data, error } = await client
      .from('competition_leaderboard')
      .select('team_code,team_name,university,total_points,rounds,best_pct,last_played_at')
      .order('total_points', { ascending: false })
      .limit(Math.max(1, Math.min(limit, 200)));
    if (error) {
      const c = classifyCompetitionError(error);
      return fail(c.reason, c.message);
    }
    return {
      ok: true,
      data: ((data ?? []) as LeaderboardDbRow[]).map(leaderboardRowFromDb),
    };
  });
}
