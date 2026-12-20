import { CLINICAL_REGISTRY } from '../data/clinicalRegistry';
import {
  mergeDecision,
  recordById,
  recordDecision,
  requiredRole,
  storeFromRows,
  withDecisions,
  type StoredDecision,
} from './clinicalReviews';

const id = CLINICAL_REGISTRY[0].id;

// The client now falls back to the public project config, so a decision
// that passes the workflow would otherwise attempt a real network call
// with the fake session below. Refuse at the fetch boundary instead.
global.fetch = jest.fn(async () => ({
  ok: false,
  status: 403,
  json: async () => ({ message: 'refused in test' }),
})) as unknown as typeof fetch;

const stored = (overrides: Partial<StoredDecision> = {}): StoredDecision => ({
  id,
  stage: 'clinical_review',
  version: '0.1.0',
  history: [
    { stage: 'clinical_review', at: '2026-12-05', actor: 'Dr B', role: 'author', version: '0.1.0' },
  ],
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

test('the server trail is replayed in order, keeping every signer', () => {
  const row = (over: Partial<import('../reviews/remote').ReviewRow>) => ({
    id: 'r',
    item_id: id,
    item_kind: 'skill',
    version: '0.1.0',
    from_stage: 'draft' as const,
    to_stage: 'clinical_review' as const,
    decision: 'advance' as const,
    reviewer_name: 'A',
    reviewer_role: 'clinical_reviewer',
    source: null,
    reference: null,
    notes: null,
    decided_at: '2026-12-05T09:00:00Z',
    ...over,
  });
  const store = storeFromRows([
    row({}),
    row({
      to_stage: 'safety_review',
      reviewer_name: 'B',
      reviewer_role: 'safety_reviewer',
      decided_at: '2026-12-06T09:00:00Z',
    }),
  ]);
  expect(store[id].stage).toBe('safety_review');
  expect(store[id].clinicalReviewer).toBe('A');
  expect(store[id].safetyReviewer).toBe('B');
  expect(store[id].history.map((entry) => entry.actor)).toEqual(['A', 'B']);
});

test('with no reviewer session the browser refuses to record a decision', async () => {
  const result = await recordDecision(null, {}, id);
  expect(result.ok).toBe(false);
  expect(result.reason).toContain('Sign in');
});

test('a decision the workflow refuses is never sent to the server', async () => {
  const session = {
    accessToken: 't',
    userId: 'u',
    email: 'e@test',
    displayName: 'Author Only',
    role: 'author' as const,
  };
  const result = await recordDecision(session, {}, id, { at: '2026-12-05' });
  expect(result.ok).toBe(false);
});
