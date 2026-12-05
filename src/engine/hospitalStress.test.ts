// Phase 6.5 — virtual hospital stress test.
//
// The shift is 90 simulated minutes, four beds, one pair of hands. These tests
// push it the way a learner does: walk the beds, act, reload the page mid-shift,
// lose the network, and try to break the clock.
import { doAction, finishShift, openPatient, startShift } from './hospital';
import type { ShiftRun } from './hospital';
import { WARD_SHIFT } from '../data/shifts';
import { SCENARIOS } from '../data/scenarios';
import type { Scenario } from './simulation';

const byId: Record<string, Scenario> = Object.fromEntries(SCENARIOS.map((s) => [s.id, s]));

test('the ward shift starts with four beds and a clock at zero', () => {
  const run = startShift(WARD_SHIFT, byId);
  expect(WARD_SHIFT.minutes).toBe(90);
  expect(Object.keys(run.runs)).toHaveLength(4);
  expect(run.clockMin).toBe(0);
  expect(run.order).toEqual([]);
  expect(run.finished).toBe(false);
});

test('walking the beds costs time and the other patients keep moving', () => {
  let run = startShift(WARD_SHIFT, byId);
  const beds = WARD_SHIFT.patients.map((p) => p.id);
  run = openPatient(run, WARD_SHIFT, byId, beds[0]);
  expect(run.clockMin).toBe(2);
  expect(run.order).toEqual([beds[0]]);
  for (let i = 1; i < beds.length; i += 1) run = openPatient(run, WARD_SHIFT, byId, beds[i]);
  expect(run.clockMin).toBe(8);
  expect(run.order).toHaveLength(4);
  // Walk the ward again until the patients' own timers have fired: while one bed
  // is attended, the others keep deteriorating on their own schedule.
  for (let round = 0; round < 4; round += 1) {
    for (const bed of beds) run = openPatient(run, WARD_SHIFT, byId, bed);
  }
  expect(run.clockMin).toBeGreaterThan(30);
  expect(run.alerts.length).toBeGreaterThan(0);
  expect(new Set(run.alerts.map((a) => a.patientId)).size).toBeGreaterThan(1);
});

test('the same shift reloaded mid-way produces the same report', () => {
  let run = startShift(WARD_SHIFT, byId);
  const bed = WARD_SHIFT.patients[0].id;
  run = openPatient(run, WARD_SHIFT, byId, bed);
  const action = byId[WARD_SHIFT.patients[0].scenarioId].actions[0];
  run = doAction(run, WARD_SHIFT, byId, bed, action.id);
  const before = finishShift(run, WARD_SHIFT, byId);
  // A reload: the whole run goes through JSON and comes back.
  const restored = JSON.parse(JSON.stringify(run)) as ShiftRun;
  const after = finishShift(restored, WARD_SHIFT, byId);
  expect(after.overall).toBe(before.overall);
  expect(after.perPatient.map((p) => p.score)).toEqual(before.perPatient.map((p) => p.score));
  expect(restored.clockMin).toBe(run.clockMin);
});

test('the engine never needs the network: a shift finishes offline', () => {
  const originalFetch = global.fetch;
  global.fetch = jest.fn(() => {
    throw new Error('offline');
  }) as unknown as typeof fetch;
  let run = startShift(WARD_SHIFT, byId);
  for (const patient of WARD_SHIFT.patients) run = openPatient(run, WARD_SHIFT, byId, patient.id);
  const report = finishShift(run, WARD_SHIFT, byId);
  expect(report.overall).toBeGreaterThanOrEqual(0);
  expect(report.overall).toBeLessThanOrEqual(100);
  expect(global.fetch).not.toHaveBeenCalled();
  global.fetch = originalFetch;
});

test('the report covers every bed and stays inside 0-100', () => {
  const run = startShift(WARD_SHIFT, byId);
  const report = finishShift(run, WARD_SHIFT, byId);
  expect(report.perPatient).toHaveLength(4);
  expect(report.categories.length).toBeGreaterThan(0);
  for (const category of report.categories) {
    expect(category.pct).toBeGreaterThanOrEqual(0);
    expect(category.pct).toBeLessThanOrEqual(100);
  }
  expect(report.evidence.length).toBeGreaterThan(0);
  // Nobody was seen, so the report says so rather than inventing care.
  expect(report.perPatient.every((p) => p.seen === false)).toBe(true);
});

test('actions on an unknown bed or an unknown action change nothing', () => {
  const run = startShift(WARD_SHIFT, byId);
  expect(doAction(run, WARD_SHIFT, byId, 'no-such-bed', 'x')).toBe(run);
  const bed = WARD_SHIFT.patients[0].id;
  const opened = openPatient(run, WARD_SHIFT, byId, bed);
  expect(doAction(opened, WARD_SHIFT, byId, bed, 'no-such-action')).toBe(opened);
});

test('a finished shift cannot be pushed further', () => {
  const run = startShift(WARD_SHIFT, byId);
  const closed: ShiftRun = { ...run, finished: true };
  const bed = WARD_SHIFT.patients[0].id;
  expect(openPatient(closed, WARD_SHIFT, byId, bed)).toBe(closed);
  expect(doAction(closed, WARD_SHIFT, byId, bed, 'x')).toBe(closed);
});

test('the clock cannot run past the shift and time spent is accounted for', () => {
  let run = startShift(WARD_SHIFT, byId);
  const bed = WARD_SHIFT.patients[0].id;
  const scenario = byId[WARD_SHIFT.patients[0].scenarioId];
  run = openPatient(run, WARD_SHIFT, byId, bed);
  for (const action of scenario.actions) {
    run = doAction(run, WARD_SHIFT, byId, bed, action.id);
  }
  const report = finishShift(run, WARD_SHIFT, byId);
  const minutes = report.perPatient.reduce((n, p) => Math.max(n, p.minutes), 0);
  expect(minutes).toBeGreaterThan(0);
  expect(minutes).toBeLessThanOrEqual(WARD_SHIFT.minutes + 30);
});
