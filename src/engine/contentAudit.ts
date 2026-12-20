// Content audit trail — Phase 7A.
//
// The review workflow already refuses to let content look approved without a
// named reviewer. This module covers the other half of the brief: a record of
// every modification, so an approval can be traced to the exact content it was
// given for.
//
// Two rules, both enforced here rather than documented:
//   1. A change to clinical content on approved or published material
//      invalidates the approval: the record drops back to draft, the reviewer
//      fields are cleared, and the change history says why. Nothing can be
//      edited under a live approval.
//   2. Every modification is appended, never overwritten: who, when, which
//      field, what it was, what it became, and the version it belonged to.
//
// The same entries are written to the server audit table (src/reviews/audit.ts)
// so the trail survives a cleared browser and cannot be edited by a client.

import type { ClinicalRecord } from './clinicalReview';
import { isReviewRequired } from './clinicalReview';

export type AuditAction =
  'create' | 'modify' | 'advance' | 'revise' | 'retire' | 'restore' | 'reject';

/** Fields whose change alters what the clinical content claims. */
export const CLINICAL_FIELDS = ['source', 'reference', 'objective', 'competencyIds'] as const;

export type ClinicalField = (typeof CLINICAL_FIELDS)[number];

export interface ContentChange {
  at: string;
  actor: string;
  action: AuditAction;
  version: string;
  /** The field that changed, for a modification. */
  field?: string;
  from?: string;
  to?: string;
  note?: string;
  /** True when this change cleared an earlier approval. */
  invalidatedApproval?: boolean;
}

/** The record shape this module works with: a clinical record plus its trail. */
export type AuditedRecord = ClinicalRecord & { changeHistory: ContentChange[] };

const show = (value: unknown): string => {
  if (value === undefined || value === null) return '';
  if (Array.isArray(value)) return value.join(',');
  return String(value);
};

export interface FieldChange {
  field: string;
  from: string;
  to: string;
}

/** Every field that differs between two versions of the same record. */
export function diffRecords(before: ClinicalRecord, after: ClinicalRecord): FieldChange[] {
  const fields = [
    'source',
    'reference',
    'objective',
    'version',
    'notes',
    'competencyIds',
    'stage',
  ] as const;
  const changes: FieldChange[] = [];
  for (const field of fields) {
    const from = show(before[field]);
    const to = show(after[field]);
    if (from !== to) changes.push({ field, from, to });
  }
  return changes;
}

export interface ModificationInput {
  actor: string;
  at: string;
  note: string;
}

export interface ModificationResult {
  ok: boolean;
  record: AuditedRecord;
  changes: FieldChange[];
  reason?: string;
}

/**
 * Record a modification to a clinical record.
 *
 * `after` is the edited record. The caller keeps ownership of the edit itself;
 * this function decides what the edit costs: a change to clinical content on
 * approved or published material clears the approval and returns the record to
 * draft, with the reason written into the history.
 */
export function recordModification(
  before: AuditedRecord,
  after: ClinicalRecord,
  input: ModificationInput,
): ModificationResult {
  const changes = diffRecords(before, after);
  if (changes.length === 0) {
    return { ok: false, record: before, changes, reason: 'Nothing changed.' };
  }
  if (!input.actor.trim()) {
    return { ok: false, record: before, changes, reason: 'A modification needs a named person.' };
  }
  if (!input.note.trim()) {
    return {
      ok: false,
      record: before,
      changes,
      reason: 'A modification needs a note saying what changed and why.',
    };
  }

  const touchedClinical = changes.some((change) =>
    (CLINICAL_FIELDS as readonly string[]).includes(change.field),
  );
  const wasApproved = !isReviewRequired(before);
  const invalidated = touchedClinical && wasApproved;

  const next: AuditedRecord = {
    ...after,
    ...(invalidated
      ? {
          stage: 'draft' as const,
          clinicalReviewer: undefined,
          clinicalReviewDate: undefined,
          safetyReviewer: undefined,
          safetyReviewDate: undefined,
          approvedBy: undefined,
          approvedAt: undefined,
        }
      : {}),
    changeHistory: [
      ...before.changeHistory,
      ...changes.map((change) => ({
        at: input.at,
        actor: input.actor,
        action: 'modify' as const,
        version: after.version,
        field: change.field,
        from: change.from,
        to: change.to,
        note: input.note,
        invalidatedApproval: invalidated,
      })),
    ],
  };

  return { ok: true, record: next, changes };
}

/** Append a lifecycle entry (advance / revise / retire) to the trail. */
export function recordLifecycle(
  before: AuditedRecord,
  after: ClinicalRecord,
  input: { actor: string; at: string; action: AuditAction; note?: string },
): AuditedRecord {
  return {
    ...after,
    changeHistory: [
      ...before.changeHistory,
      {
        at: input.at,
        actor: input.actor,
        action: input.action,
        version: after.version,
        from: before.stage,
        to: after.stage,
        note: input.note,
      },
    ],
  };
}

/** A new record starts its trail with a create entry. */
export function newAuditedRecord(
  record: ClinicalRecord,
  input: { actor: string; at: string },
): AuditedRecord {
  return {
    ...record,
    changeHistory: [
      {
        at: input.at,
        actor: input.actor,
        action: 'create',
        version: record.version,
        to: record.stage,
        note: 'record created',
      },
    ],
  };
}

/** One line per entry, newest last, for a history list. */
export function auditLines(record: AuditedRecord): string[] {
  return record.changeHistory.map((entry) => {
    const what =
      entry.action === 'modify'
        ? `${entry.field}: "${entry.from}" → "${entry.to}"`
        : `${entry.from ?? ''} → ${entry.to ?? ''}`.trim();
    const flag = entry.invalidatedApproval ? ' · approval cleared' : '';
    const note = entry.note ? ` — ${entry.note}` : '';
    return `${entry.at.slice(0, 10)} · ${entry.actor} · ${entry.action} v${entry.version} · ${what}${flag}${note}`;
  });
}

/** True when the trail shows an approval that a later change invalidated. */
export function approvalInvalidatedSince(record: AuditedRecord): boolean {
  return record.changeHistory.some((entry) => entry.invalidatedApproval);
}
