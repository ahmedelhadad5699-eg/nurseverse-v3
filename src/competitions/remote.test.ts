// Competitions sync client — Phase 4.
//
// Pins the contract: typed mapping on success, honest failure when
// the v5.4 tables do not exist yet or nobody is signed in, result
// backfill that never double-counts, and a leaderboard merge that
// preserves local scores.

import type { SupabaseClient } from '@supabase/supabase-js';
import {
  computeLeaderboard,
  mergeLeaderboards,
  type CompetitionTeam,
  type RoundResult,
} from './logic';
import {
  createRemoteTeam,
  fetchRemoteLeaderboard,
  joinRemoteTeam,
  leaderboardRowFromDb,
  submitRemoteResult,
  syncTeamToRemote,
} from './remote';

const USER_ID = '11111111-1111-4111-8111-111111111111';

interface Call {
  table: string;
  op: string;
  payload?: unknown;
  filters: [string, unknown][];
}

type Handler = (call: Call) => {
  data?: unknown;
  error?: { code?: string; message: string } | null;
};

function mockClient(handler: Handler, sessionUserId: string | null = USER_ID) {
  const calls: Call[] = [];
  const makeQuery = (table: string) => {
    const call: Call = { table, op: 'select', filters: [] };
    calls.push(call);
    const query: Record<string, unknown> = {};
    const chain =
      (op?: string) =>
      (...args: unknown[]) => {
        if (op) call.op = op;
        if (op === 'insert' || op === 'update') call.payload = args[0];
        if (op === undefined && args.length === 2) {
          call.filters.push([String(args[0]), args[1]]);
        }
        return query;
      };
    query.select = chain();
    query.insert = chain('insert');
    query.update = chain('update');
    query.delete = chain('delete');
    query.eq = chain();
    query.in = chain();
    query.order = chain();
    query.limit = chain();
    query.single = chain();
    query.maybeSingle = chain();
    query.then = (resolve: (value: unknown) => void) => {
      const result = handler(call);
      resolve({ data: result.data ?? null, error: result.error ?? null });
    };
    return query;
  };
  const client = {
    from: (table: string) => makeQuery(table),
    auth: {
      getSession: async () => ({
        data: { session: sessionUserId ? { user: { id: sessionUserId } } : null },
        error: null,
      }),
    },
  } as unknown as SupabaseClient;
  return { client, calls };
}

const MISSING_TABLE = {
  code: 'PGRST205',
  message: "Could not find the table 'public.competition_teams' in the schema cache",
};

const team: CompetitionTeam = {
  code: 'NV-7K2QX9',
  name: 'Cairo Nursing Stars',
  university: 'Cairo University',
  memberName: 'Ahmed',
  joinedAtISO: '2026-12-06T10:00:00.000Z',
  createdHere: true,
};

const teamRow = {
  code: team.code,
  name: team.name,
  university: team.university,
  created_by: USER_ID,
  created_at: '2026-12-06T10:00:00.000Z',
};

const result: RoundResult = {
  id: 'round-NV-7K2QX9-2026-12-06T11:00:00.000Z',
  teamCode: team.code,
  teamName: team.name,
  university: team.university,
  memberName: 'Ahmed',
  correct: 8,
  total: 10,
  pct: 80,
  points: 845,
  secondsUsed: 420,
  questionIds: ['q1', 'q2'],
  finishedAtISO: '2026-12-06T11:00:00.000Z',
};

describe('competitions remote: success mapping', () => {
  it('registers a created team as the signed-in user, then joins it', async () => {
    const { client, calls } = mockClient((call) =>
      call.table === 'competition_teams' ? { data: teamRow } : { data: null },
    );
    const synced = await syncTeamToRemote(team, { client, userId: USER_ID });
    expect(synced).toEqual({ ok: true, data: { code: team.code } });
    expect(calls[0]).toMatchObject({
      table: 'competition_teams',
      op: 'insert',
      payload: {
        code: team.code,
        name: team.name,
        university: team.university,
        created_by: USER_ID,
      },
    });
    expect(calls[1]).toMatchObject({
      table: 'competition_members',
      op: 'insert',
      payload: { team_code: team.code, user_id: USER_ID, member_name: 'Ahmed' },
    });
  });

  it('an already-synced team with the same identity is success, not an error', async () => {
    const { client } = mockClient((call) =>
      call.op === 'insert'
        ? { error: { code: '23505', message: 'duplicate key value' } }
        : { data: teamRow },
    );
    const created = await createRemoteTeam(team, { client, userId: USER_ID });
    expect(created.ok).toBe(true);
    if (created.ok) expect(created.data.alreadyExisted).toBe(true);
  });

  it('the same code with a different identity is refused', async () => {
    const { client } = mockClient((call) =>
      call.op === 'insert'
        ? { error: { code: '23505', message: 'duplicate key value' } }
        : { data: { ...teamRow, name: 'Another Team' } },
    );
    const created = await createRemoteTeam(team, { client, userId: USER_ID });
    expect(created.ok).toBe(false);
    if (!created.ok) expect(created.message).toContain('different team');
  });

  it('submits a result with the exact recorded numbers', async () => {
    const { client, calls } = mockClient((call) =>
      call.op === 'select' ? { data: [] } : { data: null },
    );
    const submitted = await submitRemoteResult(result, { client, userId: USER_ID });
    expect(submitted).toEqual({
      ok: true,
      data: { teamCode: team.code, alreadyRecorded: false },
    });
    const insert = calls.find((c) => c.op === 'insert');
    expect(insert?.payload).toEqual({
      team_code: team.code,
      user_id: USER_ID,
      correct: 8,
      total: 10,
      points: 845,
      seconds_used: 420,
      question_ids: ['q1', 'q2'],
      finished_at: result.finishedAtISO,
    });
  });

  it('backfill never double-counts: an existing identical result is already recorded', async () => {
    const { client, calls } = mockClient(() => ({ data: [{ id: 'existing-row' }] }));
    const submitted = await submitRemoteResult(result, { client, userId: USER_ID });
    expect(submitted).toEqual({
      ok: true,
      data: { teamCode: team.code, alreadyRecorded: true },
    });
    expect(calls.some((c) => c.op === 'insert')).toBe(false);
  });

  it('maps leaderboard rows including bigint-as-string columns', async () => {
    const row = {
      team_code: team.code,
      team_name: team.name,
      university: team.university,
      total_points: '1690',
      rounds: '2',
      best_pct: '90',
      last_played_at: '2026-12-06T11:00:00.000Z',
    };
    expect(leaderboardRowFromDb(row)).toEqual({
      teamCode: team.code,
      teamName: team.name,
      university: team.university,
      totalPoints: 1690,
      rounds: 2,
      bestPct: 90,
      lastPlayedISO: '2026-12-06T11:00:00.000Z',
    });
    const { client, calls } = mockClient(() => ({ data: [row] }));
    const board = await fetchRemoteLeaderboard(50, { client, userId: USER_ID });
    expect(board.ok).toBe(true);
    if (board.ok) expect(board.data[0].totalPoints).toBe(1690);
    expect(calls[0].table).toBe('competition_leaderboard');
  });
});

describe('competitions remote: honest failures', () => {
  it('missing v5.4 tables fail as backend-unavailable', async () => {
    const { client } = mockClient(() => ({ error: MISSING_TABLE }));
    const board = await fetchRemoteLeaderboard(50, { client, userId: USER_ID });
    expect(board.ok).toBe(false);
    if (!board.ok) {
      expect(board.reason).toBe('backend-unavailable');
      expect(board.message).toContain('not switched on yet');
    }
    const synced = await syncTeamToRemote(team, { client, userId: USER_ID });
    expect(synced.ok).toBe(false);
    if (!synced.ok) expect(synced.reason).toBe('backend-unavailable');
  });

  it('signed out and unconfigured fail before any table call', async () => {
    const { client, calls } = mockClient(() => ({ data: [] }), null);
    const signedOut = await fetchRemoteLeaderboard(50, { client, userId: null });
    expect(signedOut.ok).toBe(false);
    if (!signedOut.ok) expect(signedOut.reason).toBe('not-signed-in');
    const viaSession = await fetchRemoteLeaderboard(50, { client });
    expect(viaSession.ok).toBe(false);
    if (!viaSession.ok) expect(viaSession.reason).toBe('not-signed-in');
    expect(calls).toHaveLength(0);

    const unconfigured = await fetchRemoteLeaderboard(50, { client: null, userId: USER_ID });
    expect(unconfigured.ok).toBe(false);
    if (!unconfigured.ok) expect(unconfigured.reason).toBe('not-configured');
  });

  it('joining a team that is not on the server yet fails honestly', async () => {
    const { client } = mockClient(() => ({
      error: { code: '23503', message: 'insert or update violates foreign key constraint' },
    }));
    const joined = await joinRemoteTeam(team.code, 'Ahmed', { client, userId: USER_ID });
    expect(joined.ok).toBe(false);
    if (!joined.ok) expect(joined.message).toContain('not on the server yet');
  });

  it('invalid codes and impossible results never reach the network', async () => {
    const { client, calls } = mockClient(() => ({ data: [] }));
    const deps = { client, userId: USER_ID };
    expect((await joinRemoteTeam('NOPE', 'Ahmed', deps)).ok).toBe(false);
    expect((await submitRemoteResult({ ...result, correct: 11 }, deps)).ok).toBe(false);
    expect(calls).toHaveLength(0);
  });
});

describe('competitions leaderboard merge: local data preserved', () => {
  it('with no server rows the local leaderboard is unchanged', () => {
    const local = computeLeaderboard([result]);
    expect(mergeLeaderboards(local, [])).toEqual(local);
  });

  it('merging never double-counts a round present on both sides', () => {
    const local = computeLeaderboard([result]);
    const remote = [
      {
        teamCode: team.code,
        teamName: team.name,
        university: team.university,
        totalPoints: 845,
        rounds: 1,
        bestPct: 80,
        lastPlayedISO: result.finishedAtISO,
      },
    ];
    const merged = mergeLeaderboards(local, remote);
    expect(merged).toHaveLength(1);
    expect(merged[0].totalPoints).toBe(845);
    expect(merged[0].rounds).toBe(1);
  });

  it('teammate scores from the server join without erasing local-only rounds', () => {
    const local = computeLeaderboard([result]);
    const remote = [
      {
        teamCode: team.code,
        teamName: team.name,
        university: team.university,
        totalPoints: 1690,
        rounds: 2,
        bestPct: 90,
        lastPlayedISO: '2026-12-06T12:00:00.000Z',
      },
      {
        teamCode: 'NV-AAAAAA',
        teamName: 'Rival University',
        university: 'Elsewhere',
        totalPoints: 500,
        rounds: 1,
        bestPct: 50,
        lastPlayedISO: '2026-12-06T12:00:00.000Z',
      },
    ];
    const merged = mergeLeaderboards(local, remote);
    expect(merged.map((r) => r.teamCode)).toEqual([team.code, 'NV-AAAAAA']);
    expect(merged[0].totalPoints).toBe(1690);
  });
});
