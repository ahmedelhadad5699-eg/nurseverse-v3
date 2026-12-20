import { doAction, finishShift, openPatient, startShift } from './hospital';
import { SCENARIOS } from '../data/scenarios';
import { WARD_SHIFT } from '../data/shifts';
import type { Scenario } from './simulation';

const registry: Record<string, Scenario> = Object.fromEntries(
  SCENARIOS.map((scenario) => [scenario.id, scenario]),
);

test('a shift starts with every bed alive and unseen', () => {
  const run = startShift(WARD_SHIFT, registry);
  expect(Object.keys(run.runs).length).toBe(4);
  expect(run.order).toEqual([]);
  expect(run.clockMin).toBe(0);
});

test('walking to a bed costs time and records the order', () => {
  const run = openPatient(startShift(WARD_SHIFT, registry), WARD_SHIFT, registry, 'bed-1-dka');
  expect(run.clockMin).toBe(2);
  expect(run.order).toEqual(['bed-1-dka']);
});

test('time passes for the beds you are not standing at', () => {
  let run = startShift(WARD_SHIFT, registry);
  run = openPatient(run, WARD_SHIFT, registry, 'bed-1-dka');
  run = doAction(run, WARD_SHIFT, registry, 'bed-1-dka', 'assess-abcde');
  run = doAction(run, WARD_SHIFT, registry, 'bed-1-dka', 'check-glucose-ketones');
  run = doAction(run, WARD_SHIFT, registry, 'bed-1-dka', 'send-labs');
  expect(run.runs['bed-2-pph'].snapshot.timeMin).toBe(run.clockMin);
});

test('deterioration alerts fire for unattended beds', () => {
  let run = startShift(WARD_SHIFT, registry);
  run = openPatient(run, WARD_SHIFT, registry, 'bed-1-dka');
  for (const id of [
    'assess-abcde',
    'check-glucose-ketones',
    'send-labs',
    'check-potassium',
    'start-fluids',
    'start-insulin',
  ]) {
    run = doAction(run, WARD_SHIFT, registry, 'bed-1-dka', id);
  }
  expect(run.alerts.length).toBeGreaterThan(0);
  expect(
    run.alerts.some(
      (alert) => alert.patientId === 'bed-2-pph' || alert.patientId === 'bed-3-sepsis',
    ),
  ).toBe(true);
});

test('seeing the sickest beds first scores higher on prioritisation', () => {
  let good = startShift(WARD_SHIFT, registry);
  good = openPatient(good, WARD_SHIFT, registry, 'bed-1-dka');
  good = openPatient(good, WARD_SHIFT, registry, 'bed-2-pph');
  good = openPatient(good, WARD_SHIFT, registry, 'bed-3-sepsis');
  const goodReport = finishShift(good, WARD_SHIFT, registry);

  let bad = startShift(WARD_SHIFT, registry);
  bad = openPatient(bad, WARD_SHIFT, registry, 'bed-4-hypo');
  bad = openPatient(bad, WARD_SHIFT, registry, 'bed-3-sepsis');
  bad = openPatient(bad, WARD_SHIFT, registry, 'bed-1-dka');
  const badReport = finishShift(bad, WARD_SHIFT, registry);

  const pick = (report: typeof goodReport, id: string) =>
    report.categories.find((category) => category.id === id)!.pct;
  expect(pick(goodReport, 'prioritisation')).toBeGreaterThan(pick(badReport, 'prioritisation'));
  expect(pick(goodReport, 'safety')).toBeGreaterThanOrEqual(pick(badReport, 'safety'));
});

test('the report names every bed and produces competency evidence', () => {
  let run = startShift(WARD_SHIFT, registry);
  run = openPatient(run, WARD_SHIFT, registry, 'bed-1-dka');
  run = doAction(run, WARD_SHIFT, registry, 'bed-1-dka', 'assess-abcde');
  const report = finishShift(run, WARD_SHIFT, registry);
  expect(report.perPatient.length).toBe(4);
  expect(report.perPatient.find((item) => item.patientId === 'bed-1-dka')!.seen).toBe(true);
  expect(report.perPatient.find((item) => item.patientId === 'bed-4-hypo')!.seen).toBe(false);
  expect(report.evidence.length).toBe(WARD_SHIFT.competencyIds.length);
  expect(report.lines.join(' ')).toContain('training shift');
  expect(report.categories.length).toBe(6);
});
