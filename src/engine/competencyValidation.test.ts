// Phase 6.5 — competency validation. These are the invariants the platform
// promises: exposure never becomes mastery, every score change has a reason, and
// the same evidence always produces the same number.
import {
  addEvidence,
  allStates,
  explainChange,
  overallMastery,
  recencyWeight,
  stateFor,
  SOURCE_WEIGHTS,
} from './evidence';
import type { EvidenceRecord } from './evidence';

const NOW = '2026-12-05T12:00:00.000Z';

test('reading lessons alone can never produce mastery', () => {
  let list: EvidenceRecord[] = [];
  for (let i = 0; i < 40; i += 1) {
    list = addEvidence(list, {
      competencyId: 'assessment',
      source: 'lesson',
      sourceId: `L${i}`,
      score: 100,
      atISO: NOW,
    });
  }
  const state = stateFor('assessment', list, NOW);
  expect(SOURCE_WEIGHTS.lesson).toBe(0);
  expect(state.mastery).toBe(0);
  expect(state.scoredCount).toBe(0);
  expect(state.confidence).toBe('none');
  expect(state.reasons.join(' ')).toMatch(/exposure only/i);
  expect(overallMastery([state])).toBe(0);
});

test('every scored source contributes, and lessons never shift the number', () => {
  const sources = ['question', 'exam', 'skill', 'simulation', 'hospital'] as const;
  for (const source of sources) {
    const list = addEvidence([], {
      competencyId: 'clinical-judgment',
      source,
      sourceId: `${source}-1`,
      score: 80,
      atISO: NOW,
    });
    const state = stateFor('clinical-judgment', list, NOW);
    expect(state.mastery).toBe(80);
    expect(state.lastSource).toBe(source);
  }
  const withScored = addEvidence([], {
    competencyId: 'clinical-judgment',
    source: 'exam',
    sourceId: 'e',
    score: 80,
    atISO: NOW,
  });
  const withLessonToo = addEvidence(withScored, {
    competencyId: 'clinical-judgment',
    source: 'lesson',
    sourceId: 'L1',
    score: 0,
    atISO: NOW,
  });
  expect(stateFor('clinical-judgment', withLessonToo, NOW).mastery).toBe(80);
});

test('a score change is always explained by the evidence behind it', () => {
  const before = addEvidence([], {
    competencyId: 'medication-safety',
    source: 'question',
    sourceId: 'q1',
    score: 40,
    atISO: '2026-12-04T12:00:00.000Z',
  });
  const after = addEvidence(before, {
    competencyId: 'medication-safety',
    source: 'skill',
    sourceId: 'skill-med-rights',
    score: 95,
    atISO: NOW,
  });
  const line = explainChange(
    stateFor('medication-safety', before, NOW),
    stateFor('medication-safety', after, NOW),
  );
  expect(line).toMatch(/skill/i);
  expect(line).toMatch(/\d/);
  expect(line.length).toBeGreaterThan(10);
});

test('the same evidence always gives the same mastery', () => {
  const build = () => {
    let list: EvidenceRecord[] = [];
    list = addEvidence(list, {
      competencyId: 'patient-safety',
      source: 'question',
      sourceId: 'q1',
      score: 60,
      atISO: '2026-11-20T12:00:00.000Z',
    });
    list = addEvidence(list, {
      competencyId: 'patient-safety',
      source: 'simulation',
      sourceId: 's1',
      score: 85,
      atISO: '2026-12-01T12:00:00.000Z',
    });
    list = addEvidence(list, {
      competencyId: 'patient-safety',
      source: 'hospital',
      sourceId: 'h1',
      score: 70,
      atISO: '2026-12-04T12:00:00.000Z',
    });
    return list;
  };
  const a = stateFor('patient-safety', build(), NOW).mastery;
  const b = stateFor('patient-safety', build(), NOW).mastery;
  expect(a).toBe(b);
  expect(a).toBeGreaterThan(60);
  expect(a).toBeLessThan(85);
});

test('old evidence fades but never disappears from the count', () => {
  const fresh = stateFor(
    'assessment',
    addEvidence([], {
      competencyId: 'assessment',
      source: 'exam',
      sourceId: 'e1',
      score: 90,
      atISO: NOW,
    }),
    NOW,
  );
  const stale = stateFor(
    'assessment',
    addEvidence([], {
      competencyId: 'assessment',
      source: 'exam',
      sourceId: 'e1',
      score: 90,
      atISO: '2026-09-05T12:00:00.000Z',
    }),
    NOW,
  );
  expect(recencyWeight('2026-09-05T12:00:00.000Z', NOW)).toBeLessThan(0.2);
  expect(stale.mastery).toBe(fresh.mastery);
  expect(stale.evidenceCount).toBe(fresh.evidenceCount);
  expect(stale.confidence).toBe('low');
});

test('a competency with no scored evidence is reported as unproven, not as zero mastery with proof', () => {
  const states = allStates([], NOW);
  expect(states.length).toBeGreaterThan(0);
  for (const state of states) {
    expect(state.mastery).toBe(0);
    expect(state.scoredCount).toBe(0);
    expect(state.reasons.length).toBeGreaterThan(0);
  }
});

test('a weak competency is one with real evidence below the threshold', () => {
  const list = addEvidence([], {
    competencyId: 'assessment',
    source: 'question',
    sourceId: 'q1',
    score: 30,
    atISO: NOW,
  });
  const state = stateFor('assessment', list, NOW);
  expect(state.mastery).toBe(30);
  expect(state.mastery).toBeLessThan(60);
});
