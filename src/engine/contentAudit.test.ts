import {
  approvalInvalidatedSince,
  auditLines,
  diffRecords,
  newAuditedRecord,
  recordLifecycle,
  recordModification,
  type AuditedRecord,
} from './contentAudit';
import type { ClinicalRecord } from './clinicalReview';

const at = '2026-12-05';

function base(overrides: Partial<ClinicalRecord> = {}): ClinicalRecord {
  return {
    id: 'skill-hand-hygiene',
    kind: 'skill',
    version: '1.0.0',
    stage: 'draft',
    source: 'WHO Guidelines on Hand Hygiene in Health Care',
    reference: 'part II',
    objective: 'Perform hand hygiene at the five moments',
    competencyIds: ['infection-control'],
    history: [],
    ...overrides,
  };
}

function audited(overrides: Partial<ClinicalRecord> = {}): AuditedRecord {
  return newAuditedRecord(base(overrides), { actor: 'Dr A', at });
}

describe('content audit trail', () => {
  it('starts every record with a create entry', () => {
    const record = audited();
    expect(record.changeHistory).toHaveLength(1);
    expect(record.changeHistory[0].action).toBe('create');
    expect(auditLines(record)[0]).toContain('Dr A');
  });

  it('lists exactly the fields that changed', () => {
    const before = base();
    const after = {
      ...base(),
      objective: 'Perform hand hygiene correctly at the five moments',
      version: '1.0.1',
    };
    const changes = diffRecords(before, after);
    expect(changes.map((change) => change.field).sort()).toEqual(['objective', 'version']);
    expect(changes.find((change) => change.field === 'objective')?.to).toContain('correctly');
  });

  it('refuses a modification with no change, no actor or no note', () => {
    const record = audited();
    expect(recordModification(record, base(), { actor: 'Dr A', at, note: 'x' }).ok).toBe(false);
    const edited = { ...base(), objective: 'Changed objective' };
    expect(recordModification(record, edited, { actor: ' ', at, note: 'x' }).reason).toMatch(
      /named person/,
    );
    expect(recordModification(record, edited, { actor: 'Dr A', at, note: '  ' }).reason).toMatch(
      /note/,
    );
  });

  it('appends every modification with who, when and what', () => {
    const record = audited();
    const edited = { ...base(), reference: 'part III', version: '1.0.1' };
    const result = recordModification(record, edited, {
      actor: 'Dr B',
      at,
      note: 'WHO renumbered the sections',
    });
    expect(result.ok).toBe(true);
    expect(result.record.changeHistory).toHaveLength(3);
    const entry = result.record.changeHistory.find((item) => item.field === 'reference');
    expect(entry).toMatchObject({
      actor: 'Dr B',
      from: 'part II',
      to: 'part III',
      action: 'modify',
    });
    expect(auditLines(result.record).join(' ')).toContain('WHO renumbered the sections');
  });

  it('clears an approval when the clinical content changes underneath it', () => {
    const approved = audited({
      stage: 'approved',
      clinicalReviewer: 'Dr B',
      clinicalReviewDate: at,
      safetyReviewer: 'Dr C',
      safetyReviewDate: at,
      approvedBy: 'Dr C',
      approvedAt: at,
      approvedByCredentials: 'RN, MSc',
    });
    const edited = { ...base(), stage: 'approved' as const, source: 'A different guideline' };
    const result = recordModification(approved, edited, {
      actor: 'Dr B',
      at,
      note: 'source corrected',
    });

    expect(result.ok).toBe(true);
    expect(result.record.stage).toBe('draft');
    expect(result.record.approvedBy).toBeUndefined();
    expect(result.record.approvedByCredentials).toBeUndefined();
    expect(result.record.safetyReviewer).toBeUndefined();
    expect(approvalInvalidatedSince(result.record)).toBe(true);
    expect(auditLines(result.record).join(' ')).toContain('approval cleared');
  });

  it('leaves an approval alone when only the note changes', () => {
    const approved = audited({ stage: 'published', approvedBy: 'Dr C', approvedAt: at });
    const edited = { ...base(), stage: 'published' as const, notes: 'typo in the summary' };
    const result = recordModification(approved, edited, { actor: 'Dr A', at, note: 'copy edit' });
    expect(result.ok).toBe(true);
    expect(result.record.stage).toBe('published');
    expect(approvalInvalidatedSince(result.record)).toBe(false);
  });

  it('records lifecycle moves in the same trail', () => {
    const record = audited();
    const moved = recordLifecycle(
      record,
      { ...base(), stage: 'clinical_review' },
      {
        actor: 'Dr A',
        at,
        action: 'advance',
        note: 'sent for clinical review',
      },
    );
    expect(moved.changeHistory).toHaveLength(2);
    expect(moved.changeHistory[1]).toMatchObject({
      action: 'advance',
      from: 'draft',
      to: 'clinical_review',
    });
  });
});
