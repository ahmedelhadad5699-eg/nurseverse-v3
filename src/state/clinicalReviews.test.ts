import { CLINICAL_REGISTRY } from '../data/clinicalRegistry';
import { mergeDecision, recordById, requiredRole, withDecisions, type StoredDecision } from './clinicalReviews';

const id = CLINICAL_REGISTRY[0].id;

const stored = (overrides: Partial<StoredDecision> = {}): StoredDecision => ({
  id,
  stage: 'clinical_review',
  version: '0.1.0',
  history: [{ stage: 'clinical_review', at: '2026-12-05', actor: 'Dr B', role: 'author', version: '0.1.0' }],
  ...overrides,
});

test('a record with no stored decision keeps the registry default', () => {
  const merged = mergeDecision(CLINICAL_REGISTRY[0], {});
  expect(merged.stage).toBe('draft');
});

test('a stored decision overrides the default without touching the others', () => {
  const merged = mergeDecision(CLINICAL_REGISTRY[0], { [id]: stored() });
  expect(merged.stage).toBe('clinical_review');
  expect(merged.history).toHaveLength(1);
  expect(merged.history[0].actor).toBe('Dr B');
});

test('every registry record can be read back by id', () => {
  for (const record of CLINICAL_REGISTRY) {
    expect(recordById({}, record.id)?.id).toBe(record.id);
  }
  expect(recordById({}, 'nope')).toBeUndefined();
});

test('the required role follows the workflow, not the caller', () => {
  const record = CLINICAL_REGISTRY[0];
  expect(requiredRole({ ...record, stage: 'draft' })).toBe('author');
  expect(requiredRole({ ...record, stage: 'clinical_review' })).toBe('clinical_reviewer');
  expect(requiredRole({ ...record, stage: 'safety_review' })).toBe('safety_reviewer');
  expect(requiredRole({ ...record, stage: 'approved' })).toBe('publisher');
  expect(requiredRole({ ...record, stage: 'retired' })).toBeNull();
});

test('withDecisions applies decisions across the whole registry', () => {
  const merged = withDecisions({ [id]: stored() });
  expect(merged).toHaveLength(CLINICAL_REGISTRY.length);
  expect(merged.filter((record) => record.stage === 'clinical_review')).toHaveLength(1);
});
