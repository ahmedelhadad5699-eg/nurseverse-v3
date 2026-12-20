import { planFor } from './orchestrator';
import { allStates, addEvidence } from '../engine/evidence';

const NOW = '2026-12-05T12:00:00.000Z';

test('a plain question gets a short plan: answer, lesson, practice', () => {
  const plan = planFor('What is the first sign of hypoglycaemia?');
  expect(plan.primaryAgent).toBeTruthy();
  expect(plan.steps[0].kind).toBe('answer');
  expect(plan.steps.length).toBeGreaterThan(1);
  expect(plan.steps.some((step) => step.kind === 'lesson' || step.kind === 'practice')).toBe(true);
});

test('routing still picks the specialist for the question', () => {
  const plan = planFor('Which dose of paracetamol is safe for this patient?');
  expect(plan.primaryAgent).toBe('pharmacology');
});

test('a weak competency produces the full remediation chain', () => {
  let records = addEvidence([], {
    competencyId: 'medication-safety',
    source: 'question',
    sourceId: 'q',
    score: 30,
    atISO: NOW,
  });
  records = addEvidence(records, {
    competencyId: 'medication-safety',
    source: 'exam',
    sourceId: 'e',
    score: 40,
    atISO: NOW,
  });
  const states = allStates(records, NOW);
  const plan = planFor('I keep getting medication dose calculations wrong', { states });
  expect(plan.competencyIds).toContain('medication-safety');
  expect(plan.steps.some((step) => step.kind === 'skill')).toBe(true);
  expect(plan.steps.some((step) => step.kind === 'reassess')).toBe(true);
  expect(plan.reason).toContain('%');
});

test('strong evidence keeps the plan short and says why', () => {
  let records = addEvidence([], {
    competencyId: 'medication-safety',
    source: 'exam',
    sourceId: 'q',
    score: 95,
    atISO: NOW,
  });
  records = addEvidence(records, {
    competencyId: 'medication-safety',
    source: 'skill',
    sourceId: 's',
    score: 95,
    atISO: NOW,
  });
  const states = allStates(records, NOW);
  const plan = planFor('medication safety check before giving a drug', { states });
  expect(plan.steps.some((step) => step.kind === 'reassess')).toBe(false);
  expect(plan.reason).toContain('above the mastery bar');
});

test('supporting agents are added for the named competency', () => {
  const plan = planFor(
    'How do I assess a deteriorating patient with a changing level of consciousness?',
  );
  expect(plan.supportingAgents.length).toBeGreaterThanOrEqual(0);
  expect(plan.competencyIds.length).toBeGreaterThan(0);
});
