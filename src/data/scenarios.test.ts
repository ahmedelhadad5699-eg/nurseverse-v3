import { SCENARIOS, getScenario, scenarioCompetencies, validateScenario } from './scenarios';
import { COMPETENCY_IDS } from '../engine/competency';
import { advance, createRun, finishRun, applyAction } from '../engine/simulation';

test('every registered scenario passes structural validation', () => {
  const problems = SCENARIOS.flatMap((scenario) => validateScenario(scenario));
  expect(problems).toEqual([]);
});

test('scenario ids are unique and DKA stays the first validated case', () => {
  const ids = SCENARIOS.map((scenario) => scenario.id);
  expect(new Set(ids).size).toBe(ids.length);
  expect(SCENARIOS[0].id).toBe('vp-dka-deterioration');
});

test('every scenario records a source and a review status', () => {
  for (const scenario of SCENARIOS) {
    expect(scenario.governance?.source.length).toBeGreaterThan(10);
    expect(['draft', 'unreviewed', 'in-review', 'reviewed']).toContain(scenario.governance?.reviewStatus);
    expect(scenario.sourceLessonIds.length).toBeGreaterThan(0);
  }
});

test('competency mappings resolve to real competencies', () => {
  for (const scenario of SCENARIOS) {
    const mapped = scenarioCompetencies(scenario);
    expect(mapped.length).toBeGreaterThan(0);
    expect(mapped.every((id) => COMPETENCY_IDS.includes(id))).toBe(true);
  }
});

test('a scenario can be found by id and unknown ids return undefined', () => {
  expect(getScenario('vp-sepsis')?.title).toContain('Sepsis');
  expect(getScenario('nope')).toBeUndefined();
});

test('timed events fire on their own and change the patient state', () => {
  const sepsis = getScenario('vp-sepsis')!;
  const run = createRun(sepsis);
  const later = advance(run, sepsis, 30);
  expect(later.snapshot.timeMin).toBe(30);
  expect(later.snapshot.findings).toContain('urine output falling');
  expect(later.snapshot.status).toBe('critical');
  expect(later.trace.some((step) => step.actionId.startsWith('timed:'))).toBe(true);
});

test('doing nothing still scores zero, and doing the right things scores higher', () => {
  const hypo = getScenario('vp-hypoglycaemia')!;
  const idle = finishRun(createRun(hypo), hypo);
  expect(idle.score).toBe(0);
  let run = createRun(hypo);
  for (const id of ['check-glucose', 'give-fast-carb', 'recheck-glucose', 'give-long-acting', 'document', 'teach', 'review-cause']) {
    run = applyAction(run, hypo, id);
  }
  const good = finishRun(run, hypo);
  expect(good.score).toBeGreaterThan(80);
  expect(good.errors).toEqual([]);
});

test('chocolate as the first treatment is caught as a safety error', () => {
  const hypo = getScenario('vp-hypoglycaemia')!;
  const run = applyAction(createRun(hypo), hypo, 'give-chocolate');
  const result = finishRun(run, hypo);
  expect(result.errors.join(' ')).toContain('chocolate');
});
