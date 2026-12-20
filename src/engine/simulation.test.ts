import {
  applyAction,
  createRun,
  debriefLines,
  endRun,
  finishRun,
  happenedBefore,
} from './simulation';
import { DKA_VIRTUAL_PATIENT, scenarioById } from '../data/virtualPatients';

const scenario = DKA_VIRTUAL_PATIENT;

function runSequence(ids: string[]) {
  let run = createRun(scenario);
  for (const id of ids) run = applyAction(run, scenario, id);
  return endRun(run);
}

const SAFE_ORDER = [
  'assess-abcde',
  'check-glucose-ketones',
  'send-labs',
  'check-potassium',
  'start-fluids',
  'start-insulin',
  'recheck-glucose',
  'escalate',
  'sbar-handover',
  'document',
];

describe('virtual patient — state', () => {
  it('starts with only the numbers the source states', () => {
    const run = createRun(scenario);
    expect(run.snapshot.numbers.gcs).toBe(13);
    expect(run.snapshot.numbers.glucoseMgDl).toBeNull();
    expect(run.snapshot.numbers.potassiumMeqL).toBeNull();
  });

  it('reveals a number only when the action measures it', () => {
    let run = createRun(scenario);
    run = applyAction(run, scenario, 'check-glucose-ketones');
    expect(run.snapshot.numbers.glucoseMgDl).toBe(486);
    run = applyAction(run, scenario, 'check-potassium');
    expect(run.snapshot.numbers.potassiumMeqL).toBe(5.1);
  });

  it('advances the clock and logs every action', () => {
    let run = createRun(scenario);
    run = applyAction(run, scenario, 'assess-abcde');
    run = applyAction(run, scenario, 'start-fluids');
    expect(run.snapshot.timeMin).toBe(14);
    expect(run.trace).toHaveLength(2);
    expect(run.trace[1].event).toMatch(/fluids/i);
  });

  it('ignores an unknown action', () => {
    const run = createRun(scenario);
    expect(applyAction(run, scenario, 'nope')).toBe(run);
  });
});

describe('virtual patient — scoring', () => {
  it('scores a safe, complete run at full marks', () => {
    const run = runSequence(SAFE_ORDER);
    const result = finishRun(run, scenario);
    expect(result.score).toBe(100);
    expect(result.errors).toEqual([]);
    expect(result.categories).toHaveLength(8);
    expect(result.inTime).toBe(true);
  });

  it('flags insulin before potassium as a safety error', () => {
    const run = runSequence([
      'assess-abcde',
      'check-glucose-ketones',
      'start-fluids',
      'start-insulin',
    ]);
    const result = finishRun(run, scenario);
    expect(result.errors.join(' ')).toMatch(/potassium/i);
    expect(result.score).toBeLessThan(100);
  });

  it('names what was missed when actions are skipped', () => {
    const run = runSequence(['assess-abcde']);
    const result = finishRun(run, scenario);
    expect(result.missedPriorities.length).toBeGreaterThan(0);
    expect(result.score).toBeLessThan(50);
  });

  it('marks a run that overruns the window', () => {
    // 14 hourly checks at 5 simulated minutes each runs past the 60-minute window.
    const run = runSequence(['assess-abcde', ...Array<string>(14).fill('recheck-glucose')]);
    const result = finishRun(run, scenario);
    expect(result.inTime).toBe(false);
    expect(debriefLines(run, scenario, result).join(' ')).toMatch(/time ran past/i);
  });

  it('keeps an ordered helper honest', () => {
    const run = runSequence(['check-potassium', 'start-insulin']);
    expect(happenedBefore(run.trace, 'check-potassium', 'start-insulin')).toBe(true);
    expect(happenedBefore(run.trace, 'start-insulin', 'check-potassium')).toBe(false);
  });

  it('resolves a scenario by id and falls back to the first', () => {
    expect(scenarioById('vp-dka-deterioration').id).toBe('vp-dka-deterioration');
    expect(scenarioById(undefined).id).toBe('vp-dka-deterioration');
  });

  it('writes a debrief that carries the source and the training caveat', () => {
    const run = runSequence(SAFE_ORDER);
    const lines = debriefLines(run, scenario, finishRun(run, scenario));
    expect(lines.join(' ')).toMatch(/Source: DKA/);
    expect(lines.join(' ')).toMatch(/not a protocol for a real patient/i);
  });
});
