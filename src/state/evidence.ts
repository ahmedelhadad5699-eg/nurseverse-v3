// Evidence store — the durable record of demonstrated performance.
//
// Every system writes here through recordEvidence(); the analytics screen reads
// it back. A failed write must never break a screen, so loads fall back to an
// empty list and saves are best effort.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { addEvidence, type EvidenceInput, type EvidenceRecord } from '../engine/evidence';

export const EVIDENCE_STORAGE_KEY = '@nurseverse/evidence/v1';

export async function loadEvidence(): Promise<EvidenceRecord[]> {
  try {
    const raw = await AsyncStorage.getItem(EVIDENCE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as EvidenceRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveEvidence(records: EvidenceRecord[]): Promise<void> {
  try {
    await AsyncStorage.setItem(EVIDENCE_STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Storage is best effort: a failed save must not break the run.
  }
}

/** Append one or more evidence inputs and persist the result. */
export async function recordEvidence(inputs: EvidenceInput[]): Promise<EvidenceRecord[]> {
  const current = await loadEvidence();
  const next = inputs.reduce((list, input) => addEvidence(list, input), current);
  await saveEvidence(next);
  return next;
}

export async function clearEvidence(): Promise<void> {
  try {
    await AsyncStorage.removeItem(EVIDENCE_STORAGE_KEY);
  } catch {
    // ignore
  }
}
