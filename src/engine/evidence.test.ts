import {
  addEvidence,
  allStates,
  explainChange,
  overallMastery,
  recentEvidence,
  recencyWeight,
  stateFor,
  weakCompetencies,
} from './evidence';
import type { EvidenceRecord } from './evidence';

const NOW = '2026-12-05T12:00:00.000Z';

function records(): EvidenceRecord[] {
  let list: EvidenceRecord[] = [];
  list = addEvidence(list, {
    competencyId: 'medication-safety',
    source: 'question',
    sourceId: 'quiz-1',
    score: 50,
    atISO: '2026-11-01T10:00:00.000Z',
  });
  list = addEvidence(list, {
    competencyId: 'medication-safety',
    source: 'skill',
    sourceId: 'skill-med-rights',
    score: 90,
    atISO: '2026-12-04T10:00:00.000Z',
    note: 'all seven rights checked',
  });
  return list;
}

test('a lesson read is exposure, never evidence', () => {
  const list = addEvidence([], {
    competencyId: 'clinical-judgment',
    source: 'lesson',
    sourceId: 'L01',
    score: 100,
    atISO: NOW,
  });
  const state = stateFor('clinical-judgment', list, NOW);
  expect(state.mastery).toBe(0);
  expect(state.scoredCount).toBe(0);
  expect(state.reasons.join(' ')).toContain('exposure only');
});

test('recent evidence weighs more than old evidence', () => {
  expect(recencyWeight('2026-12-05T12:00:00.000Z', NOW)).toBeCloseTo(1, 5);
  expect(recencyWeight('2026-11-05T12:00:00.000Z', NOW)).toBeCloseTo(0.5, 2);
});

test('mastery follows the recent, better result', () => {
  const state = stateFor('medication-safety', records(), NOW);
  expect(state.mastery).toBeGreaterThan(70);
  expect(state.lastSource).toBe('skill');
  expect(state.lastScore).toBe(90);
  expect(state.evidenceCount).toBe(2);
});

test('confidence grows with the amount of scored evidence', () => {
  let list: EvidenceRecord[] = [];
  expect(stateFor('patient-safety', list, NOW).confidence).toBe('none');
  list = addEvidence(list, {
    competencyId: 'patient-safety',
    source: 'question',
    sourceId: 'q1',
    score: 70,
    atISO: NOW,
  });
  expect(stateFor('patient-safety', list, NOW).confidence).toBe('low');
  list = addEvidence(list, {
    competencyId: 'patient-safety',
    source: 'exam',
    sourceId: 'e1',
    score: 70,
    atISO: NOW,
  });
  list = addEvidence(list, {
    competencyId: 'patient-safety',
    source: 'exam',
    sourceId: 'e2',
    score: 70,
    atISO: NOW,
  });
  list = addEvidence(list, {
    competencyId: 'patient-safety',
    source: 'exam',
    sourceId: 'e3',
    score: 70,
    atISO: NOW,
  });
  list = addEvidence(list, {
    competencyId: 'patient-safety',
    source: 'exam',
    sourceId: 'e4',
    score: 70,
    atISO: NOW,
  });
  expect(stateFor('patient-safety', list, NOW).confidence).toBe('high');
});

test('percent and fraction scores are both accepted', () => {
  const list = addEvidence([], {
    competencyId: 'infection-control',
    source: 'skill',
    sourceId: 's',
    score: 0.8,
    atISO: NOW,
  });
  expect(stateFor('infection-control', list, NOW).mastery).toBe(80);
});

test('weak competencies need evidence and sort by mastery', () => {
  let list: EvidenceRecord[] = [];
  list = addEvidence(list, {
    competencyId: 'medication-safety',
    source: 'question',
    sourceId: 'q',
    score: 30,
    atISO: NOW,
  });
  list = addEvidence(list, {
    competencyId: 'patient-safety',
    source: 'question',
    sourceId: 'q2',
    score: 45,
    atISO: NOW,
  });
  const states = allStates(list, NOW);
  const weak = weakCompetencies(states);
  expect(weak.map((state) => state.id)).toEqual(['medication-safety', 'patient-safety']);
  expect(weakCompetencies(states).length).toBe(2);
  // competencies with no evidence are not "weak", they are unproven
  expect(weak.find((state) => state.id === 'clinical-judgment')).toBeUndefined();
});

test('explainChange names the delta and the source', () => {
  const before = stateFor('medication-safety', records().slice(0, 1), NOW);
  const after = stateFor('medication-safety', records(), NOW);
  expect(explainChange(before, after)).toContain('points up after skills lab');
});

test('overall mastery ignores competencies without evidence', () => {
  const states = allStates(records(), NOW);
  const scored = states.filter((state) => state.scoredCount > 0);
  expect(scored.length).toBe(1);
  expect(overallMastery(states)).toBe(scored[0].mastery);
});

test('recent evidence excludes lesson reads', () => {
  let list = records();
  list = addEvidence(list, {
    competencyId: 'medication-safety',
    source: 'lesson',
    sourceId: 'L',
    score: 100,
    atISO: '2026-12-05T11:00:00.000Z',
  });
  expect(recentEvidence(list).every((record) => record.source !== 'lesson')).toBe(true);
  expect(recentEvidence(list)[0].source).toBe('skill');
});
