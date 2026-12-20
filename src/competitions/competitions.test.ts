/**
 * Phase 3 (goal 6): team codes, create/join, deterministic rounds,
 * scoring and leaderboard — pure logic from src/competitions/logic.ts
 * against the real diagnostic question bank.
 */
import { DIAGNOSTIC_QUESTIONS } from '../diagnostic/questions';
import {
  EMPTY_COMPETITIONS_STATE,
  ROUND_QUESTION_COUNT,
  ROUND_TIME_LIMIT_SEC,
  addCreatedTeam,
  buildRoundResult,
  computeLeaderboard,
  createTeam,
  generateTeamCode,
  isValidTeamCode,
  joinTeam,
  normalizeTeamCode,
  parseCompetitionsState,
  recordResult,
  scoreRound,
  selectRoundQuestions,
  validateTeamInput,
  ROUND_MODES,
  leaderboardForPeriod,
  teamStats,
  memberContributions,
  nextPointsMilestone,
  type RoundResult,
} from './logic';

const INPUT = { name: 'Cairo Nursing Stars', university: 'Cairo University', memberName: 'Ahmed' };
const NOW = '2026-12-06T10:00:00.000Z';

describe('team codes', () => {
  it('generates valid, deterministic NV- codes', () => {
    const code = generateTeamCode('seed');
    expect(isValidTeamCode(code)).toBe(true);
    expect(generateTeamCode('seed')).toBe(code);
    expect(generateTeamCode('other-seed')).not.toBe(code);
  });

  it('normalizes typed codes and rejects invalid ones', () => {
    expect(normalizeTeamCode(' nv-7k2qx9 ')).toBe('NV-7K2QX9');
    expect(normalizeTeamCode('7k2qx9')).toBe('NV-7K2QX9');
    expect(isValidTeamCode('NV-000000')).toBe(false); // 0 not in alphabet
    expect(isValidTeamCode('hello')).toBe(false);
    expect(isValidTeamCode('')).toBe(false);
  });
});

describe('create / join team', () => {
  it('validates team input', () => {
    expect(validateTeamInput(INPUT)).toEqual([]);
    expect(validateTeamInput({ name: '', university: '', memberName: '' }).length).toBe(3);
    expect(() => createTeam({ name: 'x', university: 'U', memberName: 'A' }, NOW)).toThrow();
  });

  it('creates a team with a shareable code and makes it active', () => {
    const team = createTeam(INPUT, NOW, 'salt');
    expect(isValidTeamCode(team.code)).toBe(true);
    expect(team.createdHere).toBe(true);
    const state = addCreatedTeam(EMPTY_COMPETITIONS_STATE, team);
    expect(state.activeTeamCode).toBe(team.code);
    expect(state.teams).toHaveLength(1);
  });

  it('joins by code, registering the team on this device', () => {
    const { state, team } = joinTeam(EMPTY_COMPETITIONS_STATE, 'nv-7k2qx9', INPUT, NOW);
    expect(team.code).toBe('NV-7K2QX9');
    expect(team.createdHere).toBe(false);
    expect(state.activeTeamCode).toBe('NV-7K2QX9');
  });

  it('joining an existing local team keeps its stored identity', () => {
    const created = createTeam(INPUT, NOW, 'salt');
    const withTeam = addCreatedTeam(EMPTY_COMPETITIONS_STATE, created);
    const { state, team } = joinTeam(
      withTeam,
      created.code,
      { name: 'Renamed Hijack', university: 'Elsewhere', memberName: 'Sara' },
      NOW,
    );
    expect(team.name).toBe(INPUT.name);
    expect(state.teams).toHaveLength(1);
  });

  it('rejects joining with an invalid code', () => {
    expect(() => joinTeam(EMPTY_COMPETITIONS_STATE, 'nope', INPUT, NOW)).toThrow(/valid team code/);
  });
});

describe('selectRoundQuestions', () => {
  it('picks the round size from the real bank, deterministically per team+day', () => {
    const a = selectRoundQuestions(DIAGNOSTIC_QUESTIONS, 'NV-7K2QX9', '2026-12-06');
    const b = selectRoundQuestions(DIAGNOSTIC_QUESTIONS, 'NV-7K2QX9', '2026-12-06');
    expect(a).toHaveLength(ROUND_QUESTION_COUNT);
    expect(a.map((q) => q.id)).toEqual(b.map((q) => q.id));
    expect(new Set(a.map((q) => q.id)).size).toBe(ROUND_QUESTION_COUNT);
    for (const q of a) expect(DIAGNOSTIC_QUESTIONS).toContain(q);
  });

  it('different days give a different set (fair same-day, fresh next day)', () => {
    const a = selectRoundQuestions(DIAGNOSTIC_QUESTIONS, 'NV-7K2QX9', '2026-12-06');
    const b = selectRoundQuestions(DIAGNOSTIC_QUESTIONS, 'NV-7K2QX9', '2026-12-07');
    expect(a.map((q) => q.id)).not.toEqual(b.map((q) => q.id));
  });
});

describe('scoreRound', () => {
  const questions = selectRoundQuestions(DIAGNOSTIC_QUESTIONS, 'NV-7K2QX9', '2026-12-06');
  const allCorrect = Object.fromEntries(questions.map((q) => [q.id, q.correctIndex]));

  it('scores accuracy first: 100 points per correct answer', () => {
    const score = scoreRound(questions, allCorrect, ROUND_TIME_LIMIT_SEC);
    expect(score.correct).toBe(ROUND_QUESTION_COUNT);
    expect(score.pct).toBe(100);
    expect(score.points).toBe(ROUND_QUESTION_COUNT * 100); // no time left, no bonus
  });

  it('adds a capped speed bonus that never outweighs a correct answer', () => {
    const fast = scoreRound(questions, allCorrect, 0);
    expect(fast.speedBonus).toBe(ROUND_QUESTION_COUNT * 10);
    const half = Object.fromEntries(questions.slice(0, 5).map((q) => [q.id, q.correctIndex]));
    expect(scoreRound(questions, half, 0).points).toBeLessThan(
      scoreRound(
        questions,
        { ...half, [questions[5].id]: questions[5].correctIndex },
        ROUND_TIME_LIMIT_SEC,
      ).points,
    );
  });

  it('counts unanswered (timeout) questions as wrong', () => {
    const score = scoreRound(questions, {}, 60);
    expect(score.correct).toBe(0);
    expect(score.points).toBe(0);
    expect(score.pct).toBe(0);
  });
});

describe('leaderboard from recorded results only', () => {
  const team = createTeam(INPUT, NOW, 'salt');
  const questions = selectRoundQuestions(DIAGNOSTIC_QUESTIONS, team.code, '2026-12-06');
  const allCorrect = Object.fromEntries(questions.map((q) => [q.id, q.correctIndex]));

  it('is empty with no recorded results (no invented rivals)', () => {
    expect(computeLeaderboard([])).toEqual([]);
  });

  it('aggregates points, rounds and best pct per team, ranked by points', () => {
    const r1 = buildRoundResult(team, questions, allCorrect, 300, '2026-12-06T11:00:00.000Z');
    const other: RoundResult = {
      ...r1,
      id: 'round-other',
      teamCode: 'NV-7K2QX9',
      teamName: 'Alex Medics',
      university: 'Alexandria University',
      correct: 5,
      pct: 50,
      points: 500,
      finishedAtISO: '2026-12-06T12:00:00.000Z',
    };
    const r2 = buildRoundResult(team, questions, {}, 600, '2026-12-06T13:00:00.000Z');
    const board = computeLeaderboard([other, r1, r2]);
    expect(board).toHaveLength(2);
    expect(board[0].teamCode).toBe(team.code);
    expect(board[0].rounds).toBe(2);
    expect(board[0].totalPoints).toBe(r1.points);
    expect(board[0].bestPct).toBe(100);
    expect(board[1].teamName).toBe('Alex Medics');
  });

  it('recordResult de-duplicates by id', () => {
    const r1 = buildRoundResult(team, questions, allCorrect, 300, '2026-12-06T11:00:00.000Z');
    const once = recordResult(EMPTY_COMPETITIONS_STATE, r1);
    expect(recordResult(once, r1).results).toHaveLength(1);
  });
});

describe('parseCompetitionsState', () => {
  it('round-trips valid state and rejects garbage', () => {
    const team = createTeam(INPUT, NOW, 'salt');
    const state = addCreatedTeam(EMPTY_COMPETITIONS_STATE, team);
    expect(parseCompetitionsState(JSON.stringify(state))).toEqual(state);
    expect(parseCompetitionsState(null)).toEqual(EMPTY_COMPETITIONS_STATE);
    expect(parseCompetitionsState('not json')).toEqual(EMPTY_COMPETITIONS_STATE);
    expect(parseCompetitionsState('{"teams":[{"code":"bad"}],"results":[{}]}')).toEqual(
      EMPTY_COMPETITIONS_STATE,
    );
  });
});

describe('round modes + seasons + team stats (2026-12-11 upgrade)', () => {
  const mk = (over: Partial<RoundResult>): RoundResult => ({
    id: Math.random().toString(),
    teamCode: 'NV-ABCDEF',
    teamName: 'Stars',
    university: 'Cairo',
    memberName: 'Ahmed',
    correct: 8,
    total: 10,
    pct: 80,
    points: 820,
    secondsUsed: 300,
    questionIds: [],
    finishedAtISO: '2026-12-10T10:00:00.000Z',
    ...over,
  });
  it('modes define real question counts and time', () => {
    expect(ROUND_MODES.sprint.questions).toBe(5);
    expect(ROUND_MODES.marathon.questions).toBe(20);
    const sprint = selectRoundQuestions(
      DIAGNOSTIC_QUESTIONS,
      'NV-ABCDEF',
      '2026-12-11',
      5,
      'sprint',
    );
    expect(sprint).toHaveLength(5);
    // same team+day+mode => same questions (fairness)
    expect(
      selectRoundQuestions(DIAGNOSTIC_QUESTIONS, 'NV-ABCDEF', '2026-12-11', 5, 'sprint').map(
        (q) => q.id,
      ),
    ).toEqual(sprint.map((q) => q.id));
  });
  it('period leaderboard counts only in-period recorded results', () => {
    const now = new Date('2026-12-11T12:00:00.000Z'); // Friday, week from Mon 2026-12-07
    const results = [
      mk({ points: 820 }),
      mk({ points: 500, finishedAtISO: '2026-11-20T10:00:00.000Z' }),
    ];
    expect(leaderboardForPeriod(results, 'week', now)[0].totalPoints).toBe(820);
    expect(leaderboardForPeriod(results, 'month', now)[0].totalPoints).toBe(820);
    expect(leaderboardForPeriod(results, 'all', now)[0].totalPoints).toBe(1320);
  });
  it('team stats and member contributions aggregate recorded rounds only', () => {
    const results = [
      mk({}),
      mk({ memberName: 'Sara', points: 400, pct: 40, mode: 'sprint', secondsUsed: 120 }),
    ];
    const stats = teamStats(results, 'NV-ABCDEF');
    expect(stats.rounds).toBe(2);
    expect(stats.totalPoints).toBe(1220);
    expect(stats.byMode.sprint).toBe(1);
    expect(stats.fastestSeconds).toBe(120);
    expect(memberContributions(results, 'NV-ABCDEF')[0].memberName).toBe('Ahmed');
    expect(nextPointsMilestone(1220)).toEqual({ target: 2500, remaining: 1280 });
  });
});
