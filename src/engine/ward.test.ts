import { delegate, documentBed, dueEvents, endOfShift, handle, startWard, tick } from './ward';
import { WARD_V2 } from '../data/wardV2';

describe('ward v2 — the clock and the queue', () => {
  it('starts with every bed present and no events due yet at minute zero except handover', () => {
    const run = startWard(WARD_V2);
    expect(Object.keys(run.beds)).toHaveLength(5);
    expect(dueEvents(WARD_V2, run).map((event) => event.id)).toEqual(['handover']);
    expect(run.clockMin).toBe(0);
  });

  it('brings events into the queue as the clock passes them', () => {
    const run = tick(startWard(WARD_V2), WARD_V2, 16);
    const due = dueEvents(WARD_V2, run).map((event) => event.id);
    expect(due).toContain('dka-deterioration');
    expect(due).toContain('pph-bleeding');
    expect(due).not.toContain('ward-emergency');
  });

  it('turns an event left past its window into missed care with its consequence', () => {
    const run = tick(startWard(WARD_V2), WARD_V2, 25);
    expect(run.missed.map((item) => item.eventId)).toContain('dka-deterioration');
    expect(run.missed.map((item) => item.eventId)).toContain('pph-bleeding');
    expect(run.beds['bed-1'].state).toBe('critical');
    expect(run.beds['bed-1'].risks.join(' ')).toContain('Unassessed deterioration');
  });

  it('does not miss an event that was handled inside its window', () => {
    let run = tick(startWard(WARD_V2), WARD_V2, 12);
    run = handle(run, WARD_V2, 'dka-deterioration', 'assess-airway');
    run = tick(run, WARD_V2, 20);
    expect(run.missed.map((item) => item.eventId)).not.toContain('dka-deterioration');
    expect(run.beds['bed-1'].state).toBe('improving');
    expect(run.beds['bed-1'].seen).toBe(true);
  });

  it('charges the choice minutes to the whole ward, so handling one event lets others age', () => {
    let run = tick(startWard(WARD_V2), WARD_V2, 12);
    const before = run.clockMin;
    run = handle(run, WARD_V2, 'dka-deterioration', 'assess-airway');
    expect(run.clockMin).toBe(before + 12);
    expect(run.missed.map((item) => item.eventId)).toContain('pph-bleeding');
  });

  it('lets a poor choice create a downstream consequence for the same patient', () => {
    let run = tick(startWard(WARD_V2), WARD_V2, 12);
    run = handle(run, WARD_V2, 'dka-deterioration', 'recheck-later');
    expect(run.beds['bed-1'].vitals.rr).toBeGreaterThan(28);
    expect(run.beds['bed-1'].state).toBe('deteriorating');
    const entry = run.log.find((item) => item.text.includes('recheck in half an hour'));
    expect(entry?.correct).toBeUndefined();
  });

  it('counts delegation as communication without doing the care', () => {
    const run = delegate(tick(startWard(WARD_V2), WARD_V2, 20), WARD_V2, 'admission');
    expect(run.delegated).toContain('admission');
    expect(run.handled).not.toContain('admission');
    expect(run.beds['bed-5'].seen).toBe(false);
    expect(run.log.some((item) => item.kind === 'delegation')).toBe(true);
  });

  it('logs a ward-wide note once, not once per bed', () => {
    const run = handle(startWard(WARD_V2), WARD_V2, 'handover', 'listen');
    const notes = run.log.filter((entry) => entry.text === 'Handover taken; allergies checked.');
    expect(notes).toHaveLength(1);
    expect(run.handled).toEqual(['handover']);
  });

  it('marks a bed documented and charges two minutes', () => {
    const run = documentBed(tick(startWard(WARD_V2), WARD_V2, 5), WARD_V2, 'bed-3');
    expect(run.beds['bed-3'].documented).toBe(true);
    expect(run.clockMin).toBe(7);
  });
});

describe('ward v2 — end of shift report', () => {
  it('scores every required category from the log', () => {
    const report = endOfShift(tick(startWard(WARD_V2), WARD_V2, 60), WARD_V2);
    expect(report.categories.map((item) => item.id)).toEqual([
      'time',
      'safety',
      'prioritisation',
      'communication',
      'documentation',
      'reasoning',
      'missedCare',
      'escalation',
    ]);
    expect(report.overall).toBeGreaterThanOrEqual(0);
    expect(report.overall).toBeLessThanOrEqual(100);
  });

  it('reports missed care by name and lowers the missed-care score', () => {
    const clean = endOfShift(startWard(WARD_V2), WARD_V2);
    const messy = endOfShift(tick(startWard(WARD_V2), WARD_V2, 60), WARD_V2);
    const missedClean = clean.categories.find((item) => item.id === 'missedCare')!;
    const missedMessy = messy.categories.find((item) => item.id === 'missedCare')!;
    expect(missedClean.pct).toBe(100);
    expect(missedMessy.pct).toBeLessThan(100);
    expect(messy.lines.join(' ')).toContain('Missed care:');
  });

  it('scores a well-run shift above a neglected one', () => {
    let good = tick(startWard(WARD_V2), WARD_V2, 0);
    good = handle(good, WARD_V2, 'handover', 'listen');
    good = tick(good, WARD_V2, 6);
    good = handle(good, WARD_V2, 'dka-deterioration', 'assess-airway');
    good = handle(good, WARD_V2, 'pph-bleeding', 'rub-fundus');
    const bad = tick(startWard(WARD_V2), WARD_V2, 120);
    expect(endOfShift(good, WARD_V2).overall).toBeGreaterThan(endOfShift(bad, WARD_V2).overall);
  });

  it('writes the ward competencies as evidence', () => {
    const report = endOfShift(startWard(WARD_V2), WARD_V2);
    expect(report.evidence.map((item) => item.competencyId)).toContain('patient-safety');
    expect(report.evidence.every((item) => item.note.includes('ward shift v2'))).toBe(true);
  });
});
