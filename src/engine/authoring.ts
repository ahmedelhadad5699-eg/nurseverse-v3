// Content authoring CMS — Phase 7H.
//
// The brief asks for no-code authoring of lessons, questions, skills, scenarios,
// cases, exams and remediation paths, moving Draft → Review → Approve → Publish →
// Version → Retire, with a preview before publication, validation for missing
// fields, broken mappings, impossible scoring, unsafe scoring and missing
// evidence metadata, version history and rollback, and clinical review gates
// that cannot be bypassed by accident.
//
// The stage machine already exists (`clinicalReview.ts`) and so does the change
// trail (`contentAudit.ts`). This module is the authoring layer on top of them,
// and it deliberately does not re-implement either:
//
//   * a stage only moves through `advance`, which requires the named reviewer
//     with credentials for that stage, so authoring has no path around it;
//   * restoring an old version goes through `recordModification`, so the record
//     drops to draft and the approval is cleared rather than carried over;
//   * publishing is refused while any validation error stands, so content that
//     cannot be scored, or that claims evidence it does not have, never reaches a
//     learner;
//   * every publish writes an immutable version, and a rollback produces a new
//     version at draft — an old version is never rewritten in place.

import type { ClinicalRecord, ClinicalStage, ReviewerRole } from './clinicalReview';
import { advance, isReviewRequired, STAGE_LABELS } from './clinicalReview';
import type { AuditedRecord } from './contentAudit';
import { recordModification } from './contentAudit';

export type AuthorableKind =
  'lesson' | 'question' | 'skill' | 'scenario' | 'case' | 'exam' | 'remediation_path';

export const KIND_LABELS: Record<AuthorableKind, string> = {
  lesson: 'Lesson',
  question: 'Question',
  skill: 'Skill',
  scenario: 'Scenario',
  case: 'Case',
  exam: 'Exam',
  remediation_path: 'Remediation path',
};

export type FieldType = 'text' | 'longtext' | 'number' | 'list' | 'refs' | 'choice';

export interface FieldSpec {
  key: string;
  label: string;
  type: FieldType;
  required: boolean;
  options?: string[];
  min?: number;
  max?: number;
  help?: string;
}

const EVIDENCE_FIELDS: FieldSpec[] = [
  {
    key: 'source',
    label: 'Source',
    type: 'text',
    required: true,
    help: 'Where the clinical facts come from.',
  },
  {
    key: 'reference',
    label: 'Reference',
    type: 'text',
    required: false,
    help: 'Section, page or URL inside that source.',
  },
  {
    key: 'objective',
    label: 'Objective',
    type: 'longtext',
    required: true,
    help: 'What the learner should be able to do afterwards.',
  },
  {
    key: 'competencyIds',
    label: 'Competencies',
    type: 'refs',
    required: true,
    help: 'At least one competency this content counts towards.',
  },
];

/** What each kind of content must carry before it can be published. */
export const AUTHORING_SCHEMA: Record<AuthorableKind, FieldSpec[]> = {
  lesson: [
    { key: 'summary', label: 'Summary', type: 'longtext', required: true },
    {
      key: 'sections',
      label: 'Sections',
      type: 'list',
      required: true,
      help: 'One section per line.',
    },
    { key: 'questionIds', label: 'Question set', type: 'refs', required: true },
    { key: 'estimatedMinutes', label: 'Minutes', type: 'number', required: true, min: 1, max: 240 },
    ...EVIDENCE_FIELDS,
  ],
  question: [
    { key: 'prompt', label: 'Question', type: 'longtext', required: true },
    { key: 'options', label: 'Options', type: 'list', required: true, help: 'At least two.' },
    { key: 'correctIndex', label: 'Correct option', type: 'number', required: true, min: 0 },
    { key: 'points', label: 'Points', type: 'number', required: true, min: 1, max: 100 },
    {
      key: 'difficulty',
      label: 'Difficulty',
      type: 'choice',
      required: true,
      options: ['easy', 'moderate', 'hard'],
    },
    ...EVIDENCE_FIELDS,
  ],
  skill: [
    { key: 'steps', label: 'Steps', type: 'list', required: true },
    { key: 'equipment', label: 'Equipment', type: 'list', required: false },
    {
      key: 'criticalSteps',
      label: 'Critical steps',
      type: 'list',
      required: true,
      help: 'Steps that fail the attempt if missed.',
    },
    { key: 'passScore', label: 'Pass score %', type: 'number', required: true, min: 1, max: 100 },
    ...EVIDENCE_FIELDS,
  ],
  scenario: [
    { key: 'setting', label: 'Setting', type: 'text', required: true },
    { key: 'patientSummary', label: 'Patient', type: 'longtext', required: true },
    { key: 'stages', label: 'Stages', type: 'list', required: true },
    { key: 'decisionPoints', label: 'Decision points', type: 'list', required: true },
    ...EVIDENCE_FIELDS,
  ],
  case: [
    {
      key: 'templateId',
      label: 'Case template',
      type: 'text',
      required: true,
      help: 'The generated-case template this case is built from.',
    },
    {
      key: 'difficulty',
      label: 'Difficulty',
      type: 'choice',
      required: true,
      options: ['easy', 'moderate', 'hard'],
    },
    { key: 'minutes', label: 'Minutes', type: 'number', required: true, min: 1, max: 240 },
    ...EVIDENCE_FIELDS,
  ],
  exam: [
    {
      key: 'questionIds',
      label: 'Questions',
      type: 'refs',
      required: true,
      help: 'At least one question.',
    },
    { key: 'totalPoints', label: 'Total points', type: 'number', required: true, min: 1 },
    { key: 'passMark', label: 'Pass mark', type: 'number', required: true, min: 1 },
    {
      key: 'minutes',
      label: 'Time limit (minutes)',
      type: 'number',
      required: true,
      min: 1,
      max: 480,
    },
    ...EVIDENCE_FIELDS,
  ],
  remediation_path: [
    { key: 'triggerCompetencyId', label: 'Competency', type: 'text', required: true },
    { key: 'threshold', label: 'Below score %', type: 'number', required: true, min: 1, max: 100 },
    {
      key: 'steps',
      label: 'Steps',
      type: 'refs',
      required: true,
      help: 'Ordered content ids: lesson, question, skill, scenario.',
    },
    ...EVIDENCE_FIELDS,
  ],
};

export interface ContentVersion {
  version: string;
  at: string;
  actor: string;
  stage: ClinicalStage;
  /** The authored payload exactly as it was at this version. */
  fields: Record<string, unknown>;
  note?: string;
}

export interface AuthorableContent {
  id: string;
  kind: AuthorableKind;
  title: string;
  fields: Record<string, unknown>;
  record: AuditedRecord;
  versions: ContentVersion[];
}

export type ValidationCode =
  | 'missing_field'
  | 'broken_mapping'
  | 'impossible_scoring'
  | 'unsafe_scoring'
  | 'missing_evidence_metadata';

export interface ValidationIssue {
  code: ValidationCode;
  severity: 'error' | 'warning';
  field?: string;
  message: string;
}

export interface ValidationContext {
  /** Every content id that exists, so a reference to something missing is caught. */
  knownIds: Set<string>;
  /** Question ids mapped to their points, for exam arithmetic. */
  questionPoints?: Record<string, number>;
}

export function asList(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((v) => String(v)).filter((v) => v.trim().length > 0);
  if (typeof value === 'string')
    return value
      .split('\n')
      .map((v) => v.trim())
      .filter(Boolean);
  return [];
}

function asNumber(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() !== '' && Number.isFinite(Number(value)))
    return Number(value);
  return null;
}

const EVIDENCE_KEYS = new Set(['source', 'reference', 'objective', 'competencyIds']);

/** Validate one record. Errors block publication; warnings are shown and do not. */
export function validateContent(
  content: AuthorableContent,
  ctx: ValidationContext,
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const schema = AUTHORING_SCHEMA[content.kind];
  const fields = content.fields;

  if (!content.title.trim()) {
    issues.push({
      code: 'missing_field',
      severity: 'error',
      field: 'title',
      message: 'A title is required.',
    });
  }

  for (const spec of schema) {
    const value = fields[spec.key];
    const empty =
      value === undefined ||
      value === null ||
      (typeof value === 'string' && value.trim() === '') ||
      (Array.isArray(value) && value.length === 0);
    if (empty) {
      if (spec.required) {
        issues.push({
          code: EVIDENCE_KEYS.has(spec.key) ? 'missing_evidence_metadata' : 'missing_field',
          severity: 'error',
          field: spec.key,
          message: `${spec.label} is required.`,
        });
      }
      continue;
    }
    if (spec.type === 'number') {
      const n = asNumber(value);
      if (n === null) {
        issues.push({
          code: 'missing_field',
          severity: 'error',
          field: spec.key,
          message: `${spec.label} must be a number.`,
        });
      } else {
        if (spec.min !== undefined && n < spec.min) {
          issues.push({
            code: 'impossible_scoring',
            severity: 'error',
            field: spec.key,
            message: `${spec.label} cannot be below ${spec.min}.`,
          });
        }
        if (spec.max !== undefined && n > spec.max) {
          issues.push({
            code: 'unsafe_scoring',
            severity: 'error',
            field: spec.key,
            message: `${spec.label} cannot be above ${spec.max}.`,
          });
        }
      }
    }
    if (spec.type === 'choice' && spec.options && !spec.options.includes(String(value))) {
      issues.push({
        code: 'missing_field',
        severity: 'error',
        field: spec.key,
        message: `${spec.label} must be one of: ${spec.options.join(', ')}.`,
      });
    }
  }

  if (content.kind === 'question') {
    const options = asList(fields.options);
    const correct = asNumber(fields.correctIndex);
    if (options.length > 0 && options.length < 2) {
      issues.push({
        code: 'missing_field',
        severity: 'error',
        field: 'options',
        message: 'A question needs at least two options.',
      });
    }
    if (correct !== null && options.length > 0 && (correct < 0 || correct >= options.length)) {
      issues.push({
        code: 'impossible_scoring',
        severity: 'error',
        field: 'correctIndex',
        message: `The correct option (${correct}) is outside the ${options.length} options, so the question can never be answered correctly.`,
      });
    }
    const duplicates = options.filter((o, i) => options.indexOf(o) !== i);
    if (duplicates.length > 0) {
      issues.push({
        code: 'unsafe_scoring',
        severity: 'warning',
        field: 'options',
        message: `Duplicate options: ${duplicates.join(', ')}.`,
      });
    }
  }

  if (content.kind === 'exam') {
    const ids = asList(fields.questionIds);
    const total = asNumber(fields.totalPoints);
    const pass = asNumber(fields.passMark);
    const missing = ids.filter((id) => !ctx.knownIds.has(id));
    if (missing.length > 0) {
      issues.push({
        code: 'broken_mapping',
        severity: 'error',
        field: 'questionIds',
        message: `Questions that do not exist: ${missing.join(', ')}.`,
      });
    }
    if (ctx.questionPoints && ids.length > 0) {
      const sum = ids.reduce((acc, id) => acc + (ctx.questionPoints?.[id] ?? 0), 0);
      if (total !== null && total !== sum) {
        issues.push({
          code: 'impossible_scoring',
          severity: 'error',
          field: 'totalPoints',
          message: `Total points says ${total} but the questions add up to ${sum}.`,
        });
      }
    }
    if (total !== null && pass !== null && pass > total) {
      issues.push({
        code: 'unsafe_scoring',
        severity: 'error',
        field: 'passMark',
        message: `A pass mark of ${pass} above the ${total} available points can never be met.`,
      });
    }
    if (total !== null && pass !== null && total > 0 && pass / total < 0.5) {
      issues.push({
        code: 'unsafe_scoring',
        severity: 'warning',
        field: 'passMark',
        message: `A ${Math.round((pass / total) * 100)}% pass mark is below the 50% floor for a competency exam.`,
      });
    }
  }

  if (content.kind === 'remediation_path') {
    const steps = asList(fields.steps);
    const missing = steps.filter((id) => !ctx.knownIds.has(id));
    if (missing.length > 0) {
      issues.push({
        code: 'broken_mapping',
        severity: 'error',
        field: 'steps',
        message: `Steps that do not exist: ${missing.join(', ')}.`,
      });
    }
  }

  if (content.kind === 'lesson') {
    const missing = asList(fields.questionIds).filter((id) => !ctx.knownIds.has(id));
    if (missing.length > 0) {
      issues.push({
        code: 'broken_mapping',
        severity: 'error',
        field: 'questionIds',
        message: `Questions that do not exist: ${missing.join(', ')}.`,
      });
    }
  }

  if (content.kind === 'skill') {
    const steps = asList(fields.steps);
    const critical = asList(fields.criticalSteps);
    const orphans = critical.filter((c) => !steps.includes(c));
    if (orphans.length > 0) {
      issues.push({
        code: 'broken_mapping',
        severity: 'error',
        field: 'criticalSteps',
        message: `Critical steps that are not in the step list: ${orphans.join(', ')}.`,
      });
    }
  }

  return issues;
}

export function errorCount(issues: ValidationIssue[]): number {
  return issues.filter((i) => i.severity === 'error').length;
}

/** Why publication is refused right now, or null when it may proceed. */
export function publishBlocker(
  content: AuthorableContent,
  issues: ValidationIssue[],
): string | null {
  if (content.record.stage !== 'approved') {
    return `Cannot publish from ${STAGE_LABELS[content.record.stage]}. Content must be approved by a named clinical reviewer first.`;
  }
  if (!content.record.approvedBy || !content.record.approvedByCredentials) {
    return 'Cannot publish: the approval does not name a reviewer with credentials.';
  }
  const errors = issues.filter((i) => i.severity === 'error');
  if (errors.length > 0) {
    return `Cannot publish: ${errors.length} validation ${errors.length === 1 ? 'error' : 'errors'} — ${errors[0].message}`;
  }
  return null;
}

export interface AuthoringStep {
  at: string;
  actor: string;
  role: ReviewerRole;
  stage: ClinicalStage;
  credentials?: string;
  note?: string;
}

/** The stage trail, in the authoring screen's language. */
export function stageTrail(content: AuthorableContent): AuthoringStep[] {
  return content.record.history.map((h) => ({
    at: h.at,
    actor: h.actor,
    role: h.role,
    stage: h.stage,
    credentials: h.credentials,
    note: h.note,
  }));
}

/** A read-only render model for the preview, with the banner a learner would see. */
export interface PreviewModel {
  title: string;
  kind: AuthorableKind;
  banner: string | null;
  blocks: { label: string; value: string }[];
  issues: ValidationIssue[];
}

export function buildPreview(content: AuthorableContent, issues: ValidationIssue[]): PreviewModel {
  const blocks: { label: string; value: string }[] = [];
  for (const spec of AUTHORING_SCHEMA[content.kind]) {
    const raw = content.fields[spec.key];
    if (raw === undefined || raw === null || raw === '') continue;
    const value = Array.isArray(raw) ? raw.join(' · ') : String(raw);
    blocks.push({ label: spec.label, value });
  }
  return {
    title: content.title || '(untitled)',
    kind: content.kind,
    banner: isReviewRequired(content.record)
      ? 'REVIEW REQUIRED — this is a preview of unapproved content'
      : null,
    blocks,
    issues,
  };
}

export interface RollbackInput {
  toVersion: string;
  actor: string;
  at: string;
  reason: string;
}

export interface RollbackResult {
  ok: boolean;
  content?: AuthorableContent;
  error?: string;
}

/**
 * Restore an earlier version. The restored payload becomes a new draft version;
 * the version being replaced stays in the history untouched, and the approval is
 * gone because the content no longer matches what was approved.
 */
export function rollback(content: AuthorableContent, input: RollbackInput): RollbackResult {
  const target = content.versions.find((v) => v.version === input.toVersion);
  if (!target) return { ok: false, error: `Version ${input.toVersion} does not exist.` };
  if (input.toVersion === content.record.version)
    return { ok: false, error: 'That version is already current.' };
  if (!input.reason.trim())
    return { ok: false, error: 'A rollback needs a reason so the trail explains itself.' };

  const fields = { ...target.fields };
  const nextVersion = nextVersionNumber(content.record.version);
  // Restoring an older payload always drops the record back to draft: the text a
  // reviewer approved is not the text that will now be published, so the approval
  // cannot survive the rollback.
  const after: ClinicalRecord = {
    ...content.record,
    version: nextVersion,
    stage: 'draft',
    clinicalReviewer: undefined,
    clinicalReviewDate: undefined,
    safetyReviewer: undefined,
    safetyReviewDate: undefined,
    approvedBy: undefined,
    approvedAt: undefined,
    approvedByCredentials: undefined,
    source: String(fields.source ?? content.record.source ?? ''),
    reference: fields.reference === undefined ? content.record.reference : String(fields.reference),
    objective: fields.objective === undefined ? content.record.objective : String(fields.objective),
    competencyIds:
      fields.competencyIds === undefined
        ? content.record.competencyIds
        : asList(fields.competencyIds),
  };
  const modification = recordModification(content.record, after, {
    actor: input.actor,
    at: input.at,
    note: `Rolled back to ${input.toVersion}: ${input.reason}`,
  });
  if (!modification.ok || !modification.record) {
    return { ok: false, error: modification.reason ?? 'Rollback was refused.' };
  }
  return {
    ok: true,
    content: {
      ...content,
      fields,
      record: modification.record,
      versions: [
        ...content.versions,
        {
          version: nextVersion,
          at: input.at,
          actor: input.actor,
          stage: 'draft',
          fields,
          note: `Rolled back to ${input.toVersion}: ${input.reason}`,
        },
      ],
    },
  };
}

/** "1.3" -> "1.4"; "1" -> "1.1". */
export function nextVersionNumber(current: string): string {
  const parts = current.split('.');
  const minor = Number(parts[1] ?? 0);
  return `${parts[0]}.${(Number.isFinite(minor) ? minor : 0) + 1}`;
}

/** Move a record forward one stage, refusing without the reviewer the stage needs. */
export function authoringAdvance(
  content: AuthorableContent,
  input: { actor: string; role: ReviewerRole; credentials?: string; at: string; note?: string },
): { ok: boolean; content?: AuthorableContent; error?: string } {
  const result = advance(content.record, {
    actor: input.actor,
    role: input.role,
    credentials: input.credentials,
    at: input.at,
    note: input.note,
  });
  if (!result.ok) return { ok: false, error: result.reason ?? 'The stage move was refused.' };
  const record = result.record;
  const versions =
    record.stage === 'published' && !content.versions.some((v) => v.version === record.version)
      ? [
          ...content.versions,
          {
            version: record.version,
            at: input.at,
            actor: input.actor,
            stage: 'published' as ClinicalStage,
            fields: { ...content.fields },
            note: input.note,
          },
        ]
      : content.versions;
  return {
    ok: true,
    content: {
      ...content,
      record: { ...record, changeHistory: content.record.changeHistory },
      versions,
    },
  };
}

/**
 * Apply the server's review rows to a record. The stage is never set by the
 * authoring screen: it is the state the server's decision trail produces, so a
 * client that lies about a stage still reads as draft here.
 */
export function applyDecisions(
  base: ClinicalRecord,
  rows: {
    item_id: string;
    to_stage: ClinicalStage;
    version: string;
    reviewer_name: string;
    reviewer_role: string;
    decided_at: string;
    notes?: string | null;
    reviewer_credentials?: string | null;
  }[],
): ClinicalRecord {
  // Only decisions recorded against the version in hand move that version. A new
  // draft (say 1.1) of content approved at 1.0 is a draft: the 1.0 approval signed
  // 1.0's text and cannot carry over to text nobody reviewed.
  const version = base.version;
  const mine = rows.filter((row) => row.version === version);
  let record: ClinicalRecord = { ...base, history: [...base.history] };
  for (const row of mine) {
    const at = (row.decided_at ?? '').slice(0, 10);
    record = {
      ...record,
      stage: row.to_stage,
      history: [
        ...record.history,
        {
          stage: row.to_stage,
          at,
          actor: row.reviewer_name,
          role: row.reviewer_role as ReviewerRole,
          version: row.version,
          note: row.notes ?? undefined,
          credentials: row.reviewer_credentials ?? undefined,
        },
      ],
    };
    if (row.to_stage === 'clinical_review') {
      record.clinicalReviewer = row.reviewer_name;
      record.clinicalReviewDate = at;
    }
    if (row.to_stage === 'safety_review') {
      record.safetyReviewer = row.reviewer_name;
      record.safetyReviewDate = at;
    }
    if (row.to_stage === 'approved' || row.to_stage === 'published') {
      record.approvedBy = row.reviewer_name;
      record.approvedAt = at;
      record.approvedByCredentials = row.reviewer_credentials ?? undefined;
    }
  }
  return record;
}

export interface ReviseInput {
  actor: string;
  at: string;
  note: string;
}

/**
 * Start a new version of published or approved content. The version that is
 * being replaced is frozen into the history first, the record returns to draft
 * with the approvals cleared, and the new version number is the old one plus
 * one. Editing approved content without this is exactly what the audit trail
 * forbids, so the screen offers no other path.
 */
export function reviseContent(
  content: AuthorableContent,
  input: ReviseInput,
): { ok: boolean; content?: AuthorableContent; error?: string } {
  if (!input.note.trim())
    return { ok: false, error: 'A new version needs a note saying what is changing.' };
  if (!input.actor.trim()) return { ok: false, error: 'A new version needs a named author.' };
  const nextVersion = nextVersionNumber(content.record.version);
  const frozen: ContentVersion[] = content.versions.some(
    (v) => v.version === content.record.version,
  )
    ? content.versions
    : [
        ...content.versions,
        {
          version: content.record.version,
          at: input.at,
          actor: input.actor,
          stage: content.record.stage,
          fields: { ...content.fields },
          note: `Frozen when ${nextVersion} was started: ${input.note}`,
        },
      ];
  return {
    ok: true,
    content: {
      ...content,
      record: {
        ...content.record,
        version: nextVersion,
        stage: 'draft',
        clinicalReviewer: undefined,
        clinicalReviewDate: undefined,
        safetyReviewer: undefined,
        safetyReviewDate: undefined,
        approvedBy: undefined,
        approvedAt: undefined,
        approvedByCredentials: undefined,
      },
      versions: frozen,
    },
  };
}
