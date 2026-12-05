// Reviewer decisions — Phase 6.5.
//
// The review workflow in `engine/clinicalReview.ts` is pure: it takes a record
// and returns the next one. This module is where a reviewer's decision is kept.
// It stores only the decisions (who, when, which stage), never the clinical text
// itself, and a record with no stored decision keeps the registry default, which
// is draft and REVIEW REQUIRED.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CLINICAL_REGISTRY } from '../data/clinicalRegistry';
import { advance, ROLE_FOR_STAGE, type AdvanceResult, type ClinicalRecord, type ReviewerRole } from '../engine/clinicalReview';

const KEY = '@nurseverse/clinical-reviews/v1';

export interface StoredDecision {
  id: string;
  stage: ClinicalRecord['stage'];
  version: string;
  clinicalReviewer?: string;
  clinicalReviewDate?: string;
  safetyReviewer?: string;
  safetyReviewDate?: string;
  approvedBy?: string;
  approvedAt?: string;
  notes?: string;
  history: ClinicalRecord['history'];
}

type Store = Record<string, StoredDecision>;

export async function loadDecisions(): Promise<Store> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Store;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

async function saveDecisions(store: Store): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(store));
}

/** The registry record with any stored decision applied. */
export function mergeDecision(record: ClinicalRecord, store: Store): ClinicalRecord {
  const stored = store[record.id];
  if (!stored) return record;
  return { ...record, ...stored, history: stored.history ?? record.history };
}

/** Every registry record, with stored decisions applied. */
export function withDecisions(store: Store): ClinicalRecord[] {
  return CLINICAL_REGISTRY.map((record) => mergeDecision(record, store));
}

export function recordById(store: Store, id: string): ClinicalRecord | undefined {
  const base = CLINICAL_REGISTRY.find((record) => record.id === id);
  return base ? mergeDecision(base, store) : undefined;
}

/** The role a reviewer must hold to sign this record into its next stage. */
export function requiredRole(record: ClinicalRecord): ReviewerRole | null {
  const target = ((): ClinicalRecord['stage'] | null => {
    const order: ClinicalRecord['stage'][] = ['draft', 'clinical_review', 'safety_review', 'approved', 'published', 'retired'];
    const index = order.indexOf(record.stage);
    return index < 0 || index === order.length - 1 ? null : order[index + 1];
  })();
  return target ? ROLE_FOR_STAGE[target] : null;
}

/**
 * Record one reviewer decision and persist it. The decision is refused when the
 * workflow refuses it (wrong role, missing source, missing date), so the stored
 * state can never be ahead of the rules.
 */
export async function recordDecision(
  id: string,
  input: { actor: string; at: string; role?: ReviewerRole; note?: string },
): Promise<AdvanceResult> {
  const store = await loadDecisions();
  const record = recordById(store, id);
  if (!record) return { ok: false, record: CLINICAL_REGISTRY[0], reason: 'Unknown clinical record.' };
  const role = input.role ?? requiredRole(record) ?? 'author';
  const result = advance(record, { actor: input.actor, at: input.at, role, note: input.note });
  if (!result.ok) return result;
  const next: StoredDecision = {
    id,
    stage: result.record.stage,
    version: result.record.version,
    clinicalReviewer: result.record.clinicalReviewer,
    clinicalReviewDate: result.record.clinicalReviewDate,
    safetyReviewer: result.record.safetyReviewer,
    safetyReviewDate: result.record.safetyReviewDate,
    approvedBy: result.record.approvedBy,
    approvedAt: result.record.approvedAt,
    notes: result.record.notes,
    history: result.record.history,
  };
  await saveDecisions({ ...store, [id]: next });
  return result;
}

/** Clear every stored decision (used by tests and by a reset in settings). */
export async function clearDecisions(): Promise<void> {
  await AsyncStorage.removeItem(KEY);
}
