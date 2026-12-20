/** Evidence store reliability: corruption recovery + serialized writes. */
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  clearEvidence,
  EVIDENCE_STORAGE_KEY,
  loadEvidence,
  recordEvidence,
  sanitizeEvidenceRecords,
} from './evidence';
import type { EvidenceRecord } from '../engine/evidence';

const valid: EvidenceRecord = {
  id: 'ev-1',
  competencyId: 'assessment',
  source: 'exam',
  sourceId: 'quiz-1',
  atISO: '2026-12-01T10:00:00.000Z',
  score: 0.8,
  weight: 1,
  note: 'ok',
};

beforeEach(async () => {
  await AsyncStorage.clear();
});

describe('sanitizeEvidenceRecords', () => {
  it('drops corrupt entries, keeps valid ones, strips unknown fields', () => {
    const out = sanitizeEvidenceRecords([
      valid,
      null,
      'junk',
      { ...valid, id: 'ev-2', score: '80' },
      { ...valid, id: 'ev-3', score: 1.5 },
      { ...valid, id: 'ev-4', weight: -1 },
      { ...valid, id: 'ev-5', source: 'telepathy' },
      { ...valid, id: 'ev-6', competencyId: 'not-a-competency' },
      { ...valid, id: 'ev-7', atISO: 'not-a-date' },
      { ...valid, id: 'ev-8', extra: 'drop-me' },
    ]);
    expect(out.map((r) => r.id)).toEqual(['ev-1', 'ev-8']);
    expect(out[1]).not.toHaveProperty('extra');
  });

  it('non-array stored values recover to empty', () => {
    expect(sanitizeEvidenceRecords(null)).toEqual([]);
    expect(sanitizeEvidenceRecords({ id: 'ev-1' })).toEqual([]);
    expect(sanitizeEvidenceRecords('[]')).toEqual([]);
  });
});

describe('evidence store', () => {
  it('loadEvidence recovers valid records from partially corrupt storage', async () => {
    await AsyncStorage.setItem(
      EVIDENCE_STORAGE_KEY,
      JSON.stringify([null, valid, { ...valid, id: 'ev-x', score: null }]),
    );
    expect((await loadEvidence()).map((r) => r.id)).toEqual(['ev-1']);
    await AsyncStorage.setItem(EVIDENCE_STORAGE_KEY, '{not json');
    expect(await loadEvidence()).toEqual([]);
  });

  it('concurrent recordEvidence calls do not lose records', async () => {
    const input = (sourceId: string) => ({
      competencyId: 'assessment' as const,
      source: 'exam' as const,
      sourceId,
      score: 90,
    });
    // Fire without awaiting between calls, as screens do.
    const pending = [
      recordEvidence([input('a')]),
      recordEvidence([input('b')]),
      recordEvidence([input('c')]),
    ];
    await Promise.all(pending);
    const stored = await loadEvidence();
    expect(stored.map((r) => r.sourceId).sort()).toEqual(['a', 'b', 'c']);
  });

  it('clear queued after a record does not resurrect it', async () => {
    const recording = recordEvidence([
      { competencyId: 'assessment', source: 'exam', sourceId: 'a', score: 50 },
    ]);
    const clearing = clearEvidence();
    await Promise.all([recording, clearing]);
    expect(await loadEvidence()).toEqual([]);
  });
});
