// Phase 6.5 — scenario engine stress test.
//
// New cases are content: a scenario is an object the engine reads. These tests
// prove the engine survives bad content, keeps scenarios isolated, and treats
// timers consistently.
import { advance, applyAction, createRun, finishRun, debriefLines } from './simulation';
import type { Scenario } from './simulation';
import { SCENARIOS, validateScenario } from '../data/scenarios';

const clone = (s: Scenario): Scenario => JSON.parse(JSON.stringify(s));

test('every shipped scenario validates and finishes inside 0-100', () => {
  for (const scenario of SCENARIOS) {
    expect(validateScenario(scenario)).toEqual([]);
    const run = advance(createRun(scenario), scenario, scenario.timeLimitMin);
    const result = finishRun(run, scenario);
    expect(result.score).toBeGreaterThanOrEqual(0);
    expect(result.score).toBeLessThanOrEqual(100);
    expect(debriefLines(run, scenario, result).length).toBeGreaterThan(0);
  }
});

test('scenarios are isolated: acting in one never touches another', () => {
  const a = SCENARIOS[0];
  const b = SCENARIOS[1];
  const runA = createRun(a);
  const runB = createRun(b);
  const afterA = applyAction(runA, a, a.actions[0].id);
  expect(afterA.trace).toHaveLength(1);
  expect(runB.trace).toHaveLength(0);
  expect(JSON.stringify(runB)).toBe(JSON.stringify(createRun(b)));
});

test('an unknown action is a no-op, not a crash', () => {
  const scenario = SCENARIOS[0];
  const run = createRun(scenario);
  expect(applyAction(run, scenario, 'no-such-action')).toBe(run);
});

test('time only moves forward', () => {
  const scenario = SCENARIOS[0];
  const run = createRun(scenario);
  expect(advance(run, scenario, -30).snapshot.timeMin).toBe(run.snapshot.timeMin);
  expect(advance(run, scenario, 0).snapshot.timeMin).toBe(run.snapshot.timeMin);
});

test('advancing in small steps reaches the same clock as one big step', () => {
  const scenario = SCENARIOS[0];
  const big = advance(createRun(scenario), scenario, 30);
  let small = createRun(scenario);
  for (let i = 0; i < 30; i += 1) small = advance(small, scenario, 1);
  expect(small.snapshot.timeMin).toBe(big.snapshot.timeMin);
});

test('the same action sequence always produces the same result', () => {
  const scenario = SCENARIOS[0];
  const play = () => {
    let run = createRun(scenario);
    for (const action of scenario.actions.slice(0, 4)) run = applyAction(run, scenario, action.id);
    return finishRun(run, scenario);
  };
  expect(JSON.stringify(play())).toBe(JSON.stringify(play()));
});

test('a malformed scenario is reported by the validator, not run silently', () => {
  const broken = clone(SCENARIOS[0]);
  broken.id = '';
  broken.timeLimitMin = 0;
  broken.actions = [];
  const problems = validateScenario(broken);
  expect(problems.length).toBeGreaterThan(0);
  expect(problems.join(' ')).toMatch(/id|actions|time/i);
});

test('a scenario whose rule points at an action it does not define is reported', () => {
  const broken = clone(SCENARIOS[0]);
  broken.rules = [
    {
      id: 'bad-rule',
      label: 'x',
      category: 'assessment',
    } as unknown as (typeof broken.rules)[number],
  ];
  const problems = validateScenario(broken);
  expect(problems.join(' ')).toMatch(/no test function/);
  // Scoring skips the bad rule instead of taking the debrief down with it.
  expect(() => finishRun(createRun(broken), broken)).not.toThrow();
});

test('an event with a time beyond the shift still lands without breaking the run', () => {
  const scenario = clone(SCENARIOS[0]);
  scenario.timedEvents = [
    { atMin: scenario.timeLimitMin + 120, event: 'late deterioration', status: 'critical' },
  ];
  const run = advance(createRun(scenario), scenario, scenario.timeLimitMin + 60);
  const result = finishRun(run, scenario);
  expect(result.score).toBeGreaterThanOrEqual(0);
  expect(result.score).toBeLessThanOrEqual(100);
});
