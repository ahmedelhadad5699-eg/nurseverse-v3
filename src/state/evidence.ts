// Evidence store — the durable record of demonstrated performance.
//
// Every system writes here through recordEvidence(); the analytics screen reads
// it back. A failed write must never break a screen, so loads fall back to an
// empty list and saves are best effort.
//
// Reliability: stored records are sanitized on load (one corrupt entry —
// null, a string score, an unknown source — must not crash mastery maths
// or poison it with NaN, and must not take the valid records with it),
// and mutations are serialized: several screens fire recordEvidence()
// without awaiting, and two overlapping load-modify-save cycles would
// otherwise silently drop one learner record.

import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  addEvidence,
  SOURCE_WEIGHTS,
  type EvidenceInput,
  type EvidenceRecord,
  type EvidenceSource,
} from '../engine/evidence';
import { COMPETENCIES, type CompetencyId } from '../engine/competency';

export const EVIDENCE_STORAGE_KEY = '@nurseverse/evidence/v1';

const COMPETENCY_IDS = new Set<string>(COMPETENCIES.map((c) => c.id));
const SOURCES = new Set<string>(Object.keys(SOURCE_WEIGHTS));

function isValidRecord(value: unknown): value is EvidenceRecord {
  if (typeof value !== 'object' || value === null) return false;
  const r = value as Partial<EvidenceRecord>;
  return (
    typeof r.id === 'string' &&
    r.id !== '' &&
    typeof r.competencyId === 'string' &&
    COMPETENCY_IDS.has(r.competencyId) &&
    typeof r.source === 'string' &&
    SOURCES.has(r.source) &&
    typeof r.sourceId === 'string' &&
    typeof r.atISO === 'string' &&
    Number.isFinite(Date.parse(r.atISO)) &&
    // addEvidence stores score normalized to 0..1; anything outside is
    // corruption, not a percentage to reinterpret.
    typeof r.score === 'number' &&
    Number.isFinite(r.score) &&
    r.score >= 0 &&
    r.score <= 1 &&
    typeof r.weight === 'number' &&
    Number.isFinite(r.weight) &&
    r.weight >= 0 &&
    typeof r.note === 'string'
  );
}

/** Keep only well-formed records from a parsed stored value. */
export function sanitizeEvidenceRecords(parsed: unknown): EvidenceRecord[] {
  if (!Array.isArray(parsed)) return [];
  return parsed.filter(isValidRecord).map((r) => ({
    id: r.id,
    competencyId: r.competencyId as CompetencyId,
    source: r.source as EvidenceSource,
    sourceId: r.sourceId,
    atISO: r.atISO,
    score: r.score,
    weight: r.weight,
    note: r.note,
  }));
}

async function loadEvidenceUnlocked(): Promise<EvidenceRecord[]> {
  try {
    const raw = await AsyncStorage.getItem(EVIDENCE_STORAGE_KEY);
    if (!raw) return [];
    return sanitizeEvidenceRecords(JSON.parse(raw));
  } catch {
    return [];
  }
}

async function saveEvidenceUnlocked(records: EvidenceRecord[]): Promise<void> {
  try {
    await AsyncStorage.setItem(
      EVIDENCE_STORAGE_KEY,
      JSON.stringify(sanitizeEvidenceRecords(records)),
    );
  } catch {
    // Storage is best effort: a failed save must not break the run.
  }
}

// Mutation queue: each write runs after the previous one settles, so a
// record/clear can never interleave with another load-modify-save.
let mutationChain: Promise<unknown> = Promise.resolve();
function enqueue<T>(task: () => Promise<T>): Promise<T> {
  const run = mutationChain.then(task, task);
  mutationChain = run.catch(() => undefined);
  return run;
}

export function loadEvidence(): Promise<EvidenceRecord[]> {
  // Queued behind pending mutations so a read right after an un-awaited
  // recordEvidence() still sees that record.
  return enqueue(loadEvidenceUnlocked);
}

export function saveEvidence(records: EvidenceRecord[]): Promise<void> {
  return enqueue(() => saveEvidenceUnlocked(records));
}

/** Append one or more evidence inputs and persist the result. */
export function recordEvidence(inputs: EvidenceInput[]): Promise<EvidenceRecord[]> {
  return enqueue(async () => {
    const current = await loadEvidenceUnlocked();
    const next = inputs.reduce((list, input) => addEvidence(list, input), current);
    await saveEvidenceUnlocked(next);
    return next;
  });
}

export function clearEvidence(): Promise<void> {
  return enqueue(async () => {
    try {
      await AsyncStorage.removeItem(EVIDENCE_STORAGE_KEY);
    } catch {
      // ignore
    }
  });
}
