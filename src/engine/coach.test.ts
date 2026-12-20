import {
  analyseEvidence,
  coachingAllowed,
  coachMessage,
  debriefFor,
  remediationPlan,
} from './coach';
import type { EvidenceRecord } from './evidence';

const now = '2026-12-05T12:00:00.000Z';

function record(overrides: Partial<EvidenceRecord>): EvidenceRecord {
  return {
    id: `ev-${Math.random()}`,
    competencyId: 'assessment',
    source: 'question',
    sourceId: 'set-1',
    atISO: now,
    score: 0.4,
    weight: 1,
    note: '',
    ...overrides,
  };
}

describe('clinical coach — error patterns', () => {
  it('calls weak question evidence a knowledge gap', () => {
    const analysis = analyseEvidence(
      [record({ competencyId: 'medication-safety', source: 'question', score: 0.3 })],
      now,
    );
    expect(analysis.patterns).toHaveLength(1);
    expect(analysis.patterns[0].kind).toBe('knowledge');
    expect(analysis.focus?.competencyId).toBe('medication-safety');
    expect(analysis.summary).toContain('knowledge gap');
  });

  it('calls weak simulation evidence a reasoning gap, not a knowledge gap', () => {
    const analysis = analyseEvidence(
      [record({ competencyId: 'clinical-judgment', source: 'simulation', score: 0.35 })],
      now,
    );
    expect(analysis.patterns[0].kind).toBe('clinical-reasoning');
    expect(analysis.patterns[0].detail).toContain('virtual patient');
  });

  it('marks a pattern recurring only when the same activity repeated it', () => {
    const once = analyseEvidence([record({ source: 'question', score: 0.4 })], now);
    expect(once.patterns[0].recurring).toBe(false);
    const twice = analyseEvidence(
      [record({ source: 'question', score: 0.4 }), record({ source: 'question', score: 0.5 })],
      now,
    );
    expect(twice.patterns[0].recurring).toBe(true);
  });

  it('says there is not enough evidence instead of inventing a plan', () => {
    const analysis = analyseEvidence([], now);
    expect(analysis.patterns).toHaveLength(0);
    expect(analysis.focus).toBeNull();
    expect(analysis.summary).toContain('not enough evidence');
  });

  it('records strong competencies as strengths, not gaps', () => {
    const analysis = analyseEvidence(
      [record({ competencyId: 'infection-control', source: 'skill', score: 0.95, weight: 1.1 })],
      now,
    );
    expect(analysis.patterns).toHaveLength(0);
    expect(analysis.strengths[0].competencyId).toBe('infection-control');
  });
});

describe('clinical coach — debrief', () => {
  const run = {
    kind: 'simulation' as const,
    title: 'DKA — the first hour',
    score: 45,
    competencyIds: ['clinical-judgment' as const],
    decisions: [
      {
        label: 'Give 1 L sodium chloride 0.9% over 1 hour',
        correct: true,
        rationale: 'Fluid first in DKA.',
      },
      {
        label: 'Give 20 units insulin IV bolus',
        correct: false,
        rationale: 'A bolus is not the protocol in this case.',
        consequence: 'Blood glucose fell faster than the potassium was replaced.',
        risk: 'Hypokalaemia and a rebound hypoglycaemia.',
      },
    ],
  };

  it('answers the five questions from the case data', () => {
    const debrief = debriefFor(run);
    expect(debrief.whatHappened).toContain('2 decisions');
    expect(debrief.whatHappened).toContain('45%');
    expect(debrief.whyItMattered).toContain('20 units insulin IV bolus');
    expect(debrief.risk).toContain('Hypokalaemia');
    expect(debrief.improve).toContain('Blood glucose fell faster');
    expect(debrief.practiceNext).toContain('clinical judgement');
    expect(debrief.clean).toBe(false);
  });

  it('does not invent a problem when the run was clean', () => {
    const debrief = debriefFor({ ...run, score: 90, decisions: run.decisions.slice(0, 1) });
    expect(debrief.clean).toBe(true);
    expect(debrief.risk).toContain('No avoidable risk');
  });
});

describe('clinical coach — mode rules', () => {
  it('refuses to coach during a timed assessment', () => {
    const analysis = analyseEvidence([], now);
    expect(coachingAllowed('timed-exam')).toBe(false);
    expect(coachMessage('timed-exam', analysis).allowed).toBe(false);
    expect(coachMessage('timed-exam', analysis).text).toContain('off during a timed assessment');
  });

  it('stays quiet during a run and speaks in study mode', () => {
    const analysis = analyseEvidence([record({ source: 'question', score: 0.3 })], now);
    expect(coachMessage('simulation', analysis).text).toContain('debrief follows');
    expect(coachMessage('study', analysis).allowed).toBe(true);
    expect(coachMessage('study', analysis).text).toContain('knowledge gap');
  });
});

describe('clinical coach — remediation plan', () => {
  it('turns the focus into the full loop', () => {
    const analysis = analyseEvidence(
      [record({ competencyId: 'assessment', source: 'question', score: 0.3 })],
      now,
    );
    const plan = remediationPlan(analysis, () => [
      { kind: 'lesson', label: 'Focused assessment', id: 'found-01' },
      { kind: 'question-set', label: 'Assessment questions', id: 'q-1' },
      { kind: 'skill', label: 'Vital signs', id: 'skill-vitals' },
      { kind: 'scenario', label: 'Deteriorating patient', id: 'vp-dka-deterioration' },
      { kind: 'reassess', label: 'Reassess', id: 'q-2' },
    ]);
    expect(plan.map((step) => step.kind)).toEqual([
      'lesson',
      'practice',
      'skill',
      'simulation',
      'reassess',
    ]);
    expect(plan[0].why).toContain('Patient assessment');
  });

  it('returns nothing when there is no focus', () => {
    expect(remediationPlan(analyseEvidence([], now), () => [])).toHaveLength(0);
  });
});
