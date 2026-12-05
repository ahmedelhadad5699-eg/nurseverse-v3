// Reviewer decisions — the app's view of the server-side review trail.
//
// The decisions themselves live in Postgres (`public.clinical_reviews`, written
// only through Supabase Auth and RLS). This module holds no storage of its own:
// it turns the rows the server returns into the shape the workflow in
// `engine/clinicalReview.ts` understands, and it sends a new decision back
// through the authenticated path.
//
// A record with no server decision keeps the registry default, which is draft
// and REVIEW REQUIRED.
import { CLINICAL_REGISTRY } from '../data/clinicalRegistry';
import {
  advance,
  ROLE_FOR_STAGE,
  STAGE_ORDER,
  type AdvanceResult,
  type ClinicalRecord,
  type ReviewEntry,
  type ReviewerRole,
} from '../engine/clinicalReview';
import { postDecision, type ReviewerSession, type ReviewRow } from '../reviews/remote';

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
  history: ReviewEntry[];
}

export type Store = Record<string, StoredDecision>;

const REVIEWER_ROLES: ReviewerRole[] = ['author', 'clinical_reviewer', 'safety_reviewer', 'publisher'];

function asRole(value: string): ReviewerRole {
  return REVIEWER_ROLES.includes(value as ReviewerRole) ? (value as ReviewerRole) : 'author';
}

/**
 * Replay the server's rows into one decision per item. Rows arrive oldest
 * first, so each one is applied on top of the state the previous one left: the
 * history stays complete and a later stage keeps the names of the earlier ones.
 */
export function storeFromRows(rows: ReviewRow[]): Store {
  const store: Store = {};
  for (const row of rows) {
    const date = (row.decided_at ?? '').slice(0, 10);
    const entry: StoredDecision = store[row.item_id] ?? {
      id: row.item_id,
      stage: 'draft',
      version: row.version,
      history: [],
    };
    entry.stage = row.to_stage;
    entry.version = row.version;
    entry.history = [
      ...entry.history,
      { stage: row.to_stage, at: date, actor: row.reviewer_name, role: asRole(row.reviewer_role), version: row.version, note: row.notes ?? undefined },
    ];
    if (row.to_stage === 'clinical_review') {
      entry.clinicalReviewer = row.reviewer_name;
      entry.clinicalReviewDate = date;
    }
    if (row.to_stage === 'safety_review') {
      entry.safetyReviewer = row.reviewer_name;
      entry.safetyReviewDate = date;
    }
    if (row.to_stage === 'approved' || row.to_stage === 'published') {
      entry.approvedBy = row.reviewer_name;
      entry.approvedAt = date;
    }
    if (row.notes) entry.notes = row.notes;
    store[row.item_id] = entry;
  }
  return store;
}

/** The registry record with any server decision applied. */
export function mergeDecision(record: ClinicalRecord, store: Store): ClinicalRecord {
  const stored = store[record.id];
  if (!stored) return record;
  return { ...record, ...stored, history: stored.history ?? record.history };
}

/** Every registry record, with server decisions applied. */
export function withDecisions(store: Store): ClinicalRecord[] {
  return CLINICAL_REGISTRY.map((record) => mergeDecision(record, store));
}

export function recordById(store: Store, id: string): ClinicalRecord | undefined {
  const base = CLINICAL_REGISTRY.find((record) => record.id === id);
  return base ? mergeDecision(base, store) : undefined;
}

/** The role a reviewer must hold to sign this record into its next stage. */
export function requiredRole(record: ClinicalRecord): ReviewerRole | null {
  const index = STAGE_ORDER.indexOf(record.stage);
  const target = index < 0 || index === STAGE_ORDER.length - 1 ? null : STAGE_ORDER[index + 1];
  return target ? ROLE_FOR_STAGE[target] : null;
}

/**
 * Record one reviewer decision on the server. The workflow runs first, so a
 * step the rules refuse is never sent, and the server's own policy runs second,
 * so a step the reviewer's role does not cover is refused there too.
 */
export async function recordDecision(
  session: ReviewerSession | null,
  store: Store,
  id: string,
  input: { at: string; note?: string } = { at: new Date().toISOString().slice(0, 10) },
): Promise<AdvanceResult> {
  const record = recordById(store, id);
  const fallback = CLINICAL_REGISTRY[0];
  if (!record) return { ok: false, record: fallback, reason: 'Unknown clinical record.' };
  if (!session) {
    return { ok: false, record, reason: 'Sign in as a reviewer first. The browser does not record decisions.' };
  }
  const result = advance(record, {
    actor: session.displayName,
    at: input.at,
    role: session.role,
    note: input.note,
  });
  if (!result.ok) return result;

  const sent = await postDecision(session, {
    item_id: record.id,
    item_kind: record.kind,
    version: record.version,
    from_stage: record.stage,
    to_stage: result.record.stage,
    decision: 'advance',
    source: record.source || null,
    reference: record.reference ?? null,
    notes: input.note ?? null,
  });
  if (!sent.ok) return { ok: false, record, reason: sent.reason };
  return result;
}
