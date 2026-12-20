// Clinical validation workflow — Phase 6.5.
//
// Clinical content moves through a fixed set of stages and never skips one:
//
//   draft → clinical_review → safety_review → approved → published → retired
//
// Every move records who did it, when, and why, and the record keeps the whole
// history. Nothing here decides whether clinical content is correct: it records
// that a named person reviewed it and refuses to let content look approved when
// that has not happened. Content whose stage is not `approved` or `published`
// carries REVIEW REQUIRED wherever the app shows it.
//
// Approved content is immutable. Changing the clinical facts means `revise`,
// which starts a new version back at `draft` and leaves the approval history in
// place, so a change can never be published silently.

export type ClinicalStage =
  'draft' | 'clinical_review' | 'safety_review' | 'approved' | 'published' | 'retired';

export type ClinicalKind =
  | 'skill'
  | 'scenario'
  | 'lesson'
  | 'question'
  | 'simulation_event'
  | 'case'
  | 'exam'
  | 'remediation_path';

export type ReviewerRole = 'author' | 'clinical_reviewer' | 'safety_reviewer' | 'publisher';

export interface ReviewEntry {
  /** The stage the record moved into. */
  stage: ClinicalStage;
  /** ISO date of the move. */
  at: string;
  actor: string;
  role: ReviewerRole;
  version: string;
  note?: string;
  /** The reviewer's professional credentials, e.g. "RN, MSc Critical Care". */
  credentials?: string;
  /** Where the reviewer practises, when recorded. */
  organisation?: string;
}

export interface ClinicalRecord {
  id: string;
  kind: ClinicalKind;
  version: string;
  stage: ClinicalStage;
  /** Where the clinical facts come from (lesson id, guideline, textbook). */
  source: string;
  /** Exact reference inside that source when there is one (section, page, URL). */
  reference?: string;
  /** What the learner should be able to do after this content. */
  objective?: string;
  competencyIds: string[];
  clinicalReviewer?: string;
  clinicalReviewDate?: string;
  safetyReviewer?: string;
  safetyReviewDate?: string;
  approvedBy?: string;
  approvedAt?: string;
  /** Credentials held by the person who approved the content. */
  approvedByCredentials?: string;
  notes?: string;
  history: ReviewEntry[];
}

export const STAGE_LABELS: Record<ClinicalStage, string> = {
  draft: 'Draft',
  clinical_review: 'In clinical review',
  safety_review: 'In safety review',
  approved: 'Approved',
  published: 'Published',
  retired: 'Retired',
};

export const STAGE_ORDER: ClinicalStage[] = [
  'draft',
  'clinical_review',
  'safety_review',
  'approved',
  'published',
  'retired',
];

export const REVIEW_REQUIRED_LABEL = 'REVIEW REQUIRED — not clinically validated';

/** The stage that follows `stage`, or null at the end of the line. */
export function nextStage(stage: ClinicalStage): ClinicalStage | null {
  const index = STAGE_ORDER.indexOf(stage);
  if (index < 0 || index === STAGE_ORDER.length - 1) return null;
  return STAGE_ORDER[index + 1];
}

/** True when the content may not be presented as validated guidance. */
export function isReviewRequired(record: Pick<ClinicalRecord, 'stage'>): boolean {
  return record.stage !== 'approved' && record.stage !== 'published' && record.stage !== 'retired';
}

/** Badge text for a card or a queue row. */
export function clinicalLabel(record: Pick<ClinicalRecord, 'stage' | 'version'>): string {
  if (isReviewRequired(record))
    return `${REVIEW_REQUIRED_LABEL} · ${STAGE_LABELS[record.stage]} v${record.version}`;
  return `${STAGE_LABELS[record.stage]} v${record.version}`;
}

export interface AdvanceInput {
  actor: string;
  role: ReviewerRole;
  /** ISO date of the review or approval. */
  at: string;
  note?: string;
  /**
   * The reviewer's professional credentials. Required for the two steps a
   * clinician signs (clinical review and approval): a name on its own is not a
   * clinical review record, and content may not be presented as validated on
   * the strength of one.
   */
  credentials?: string;
  organisation?: string;
}

/** Stages whose move records a named clinician's judgement. */
const CLINICIAN_STAGES: ClinicalStage[] = ['safety_review', 'approved'];

export interface AdvanceResult {
  ok: boolean;
  record: ClinicalRecord;
  reason?: string;
}

const has = (value: string | undefined): boolean => Boolean(value && value.trim().length > 0);

/** The role a person must hold to sign the record into a stage. */
export const ROLE_FOR_STAGE: Record<ClinicalStage, ReviewerRole | null> = {
  draft: null,
  clinical_review: 'author',
  safety_review: 'clinical_reviewer',
  approved: 'safety_reviewer',
  published: 'publisher',
  retired: 'publisher',
};

/** What a record still lacks before it can move on, for the queue UI. */
export function advanceBlocker(record: ClinicalRecord): string | null {
  if (record.stage === 'retired') return 'Retired content cannot move forward.';
  if (!has(record.source)) return 'Record the source before the content leaves draft.';
  const target = nextStage(record.stage);
  if (!target) return 'Nothing follows this stage.';
  const role = ROLE_FOR_STAGE[target];
  return role ? `The next step needs a ${role.replace('_', ' ')}.` : null;
}

/**
 * Move a record one stage forward. The record is never mutated: a new object is
 * returned with the history appended, so a queue rendered from the old value
 * cannot silently show a new state.
 */
export function advance(record: ClinicalRecord, input: AdvanceInput): AdvanceResult {
  const target = nextStage(record.stage);
  if (!target) return { ok: false, record, reason: 'The record is retired.' };
  if (!has(record.source))
    return { ok: false, record, reason: 'Record the source before the content leaves draft.' };
  if (!has(input.actor)) return { ok: false, record, reason: 'A review needs a named person.' };
  if (!has(input.at)) return { ok: false, record, reason: 'A review needs a date.' };
  const required = ROLE_FOR_STAGE[target];
  if (required && input.role !== required) {
    return {
      ok: false,
      record,
      reason: `Only a ${required.replace('_', ' ')} can move this to ${target}.`,
    };
  }
  if (CLINICIAN_STAGES.includes(target) && !has(input.credentials)) {
    return {
      ok: false,
      record,
      reason: `Moving this to ${target} needs the reviewer's credentials (for example "RN, MSc Critical Care"). A name alone is not a clinical review record.`,
    };
  }
  if (target === 'retired' && !has(input.note)) {
    return { ok: false, record, reason: 'Retiring content needs a note saying why.' };
  }

  const next: ClinicalRecord = { ...record, stage: target };
  if (target === 'safety_review') {
    next.clinicalReviewer = input.actor;
    next.clinicalReviewDate = input.at;
    if (input.note) next.notes = input.note;
  }
  if (target === 'approved') {
    next.safetyReviewer = input.actor;
    next.safetyReviewDate = input.at;
    next.approvedByCredentials = input.credentials;
  }
  if (target === 'published') {
    next.approvedBy = input.actor;
    next.approvedAt = input.at;
  }
  next.history = [
    ...record.history,
    {
      stage: target,
      at: input.at,
      actor: input.actor,
      role: input.role,
      version: record.version,
      note: input.note,
      credentials: input.credentials,
      organisation: input.organisation,
    },
  ];
  return { ok: true, record: next };
}

export interface ReviseInput {
  actor: string;
  at: string;
  version: string;
  note: string;
}

/**
 * Start a new version of approved or published content. The stage drops back to
 * draft, the approvals are cleared, and the earlier approvals stay in history.
 */
export function revise(record: ClinicalRecord, input: ReviseInput): AdvanceResult {
  if (!has(input.version) || input.version === record.version) {
    return { ok: false, record, reason: 'A revision needs a new version number.' };
  }
  if (!has(input.note))
    return { ok: false, record, reason: 'A revision needs a note saying what changed.' };
  const next: ClinicalRecord = {
    ...record,
    version: input.version,
    stage: 'draft',
    clinicalReviewer: undefined,
    clinicalReviewDate: undefined,
    safetyReviewer: undefined,
    safetyReviewDate: undefined,
    approvedBy: undefined,
    approvedAt: undefined,
    approvedByCredentials: undefined,
    notes: input.note,
    history: [
      ...record.history,
      {
        stage: 'draft',
        at: input.at,
        actor: input.actor,
        role: 'author',
        version: input.version,
        note: input.note,
      },
    ],
  };
  return { ok: true, record: next };
}

/** Records that still need a clinician. */
export function pendingClinicalReview(records: ClinicalRecord[]): ClinicalRecord[] {
  return records.filter(isReviewRequired);
}

/** How many records sit in each stage, for the dashboard. */
export function stageCounts(records: ClinicalRecord[]): Record<ClinicalStage, number> {
  const counts = Object.fromEntries(STAGE_ORDER.map((stage) => [stage, 0])) as Record<
    ClinicalStage,
    number
  >;
  for (const record of records) counts[record.stage] += 1;
  return counts;
}

/** One line summarising where a record stands, for a queue row. */
export function clinicalLine(record: ClinicalRecord): string {
  const parts = [clinicalLabel(record), `source: ${record.source || 'not recorded'}`];
  if (record.reference) parts.push(`ref: ${record.reference}`);
  if (record.clinicalReviewer)
    parts.push(`clinical: ${record.clinicalReviewer} ${record.clinicalReviewDate ?? ''}`.trim());
  if (record.safetyReviewer)
    parts.push(`safety: ${record.safetyReviewer} ${record.safetyReviewDate ?? ''}`.trim());
  if (record.approvedByCredentials) parts.push(`credentials: ${record.approvedByCredentials}`);
  return parts.join(' · ');
}
