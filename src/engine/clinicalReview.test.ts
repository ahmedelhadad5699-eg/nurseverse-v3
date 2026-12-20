import {
  advance,
  advanceBlocker,
  clinicalLabel,
  clinicalLine,
  isReviewRequired,
  nextStage,
  pendingClinicalReview,
  revise,
  stageCounts,
  type ClinicalRecord,
} from './clinicalReview';

const base = (): ClinicalRecord => ({
  id: 'skill-hand-hygiene',
  kind: 'skill',
  version: '1.0.0',
  stage: 'draft',
  source: 'WHO 5 moments',
  reference: 'WHO Guidelines on Hand Hygiene in Health Care, part II',
  objective: 'Perform hand hygiene at the five moments',
  competencyIds: ['infection-control'],
  history: [],
});

const at = '2026-12-05';

describe('clinical review workflow', () => {
  it('moves one stage at a time and never skips', () => {
    let record = base();
    expect(nextStage(record.stage)).toBe('clinical_review');
    record = advance(record, { actor: 'Dr A', role: 'author', at }).record;
    expect(record.stage).toBe('clinical_review');
    record = advance(record, {
      actor: 'Dr B',
      role: 'clinical_reviewer',
      at,
      credentials: 'RN, MSc Critical Care',
    }).record;
    expect(record.stage).toBe('safety_review');
    record = advance(record, {
      actor: 'Dr C',
      role: 'safety_reviewer',
      at,
      credentials: 'RN, PhD Nursing',
    }).record;
    expect(record.stage).toBe('approved');
    expect(record.approvedByCredentials).toBe('RN, PhD Nursing');
    record = advance(record, { actor: 'Dr A', role: 'publisher', at }).record;
    expect(record.stage).toBe('published');
  });

  it('only lets the right role sign each stage', () => {
    const record: ClinicalRecord = { ...base(), stage: 'clinical_review' };
    const wrong = advance(record, { actor: 'Dr B', role: 'author', at });
    expect(wrong.ok).toBe(false);
    expect(wrong.reason).toMatch(/clinical reviewer/);
    const right = advance(record, {
      actor: 'Dr B',
      role: 'clinical_reviewer',
      at,
      credentials: 'RN, MSc',
    });
    expect(right.ok).toBe(true);
    expect(right.record.clinicalReviewer).toBe('Dr B');
    expect(right.record.clinicalReviewDate).toBe(at);
  });

  it('needs a reason to retire content', () => {
    const record: ClinicalRecord = { ...base(), stage: 'published' };
    expect(advance(record, { actor: 'Dr A', role: 'publisher', at }).ok).toBe(false);
    expect(
      advance(record, { actor: 'Dr A', role: 'publisher', at, note: 'replaced by v2' }).ok,
    ).toBe(true);
  });

  it('refuses to advance without a source', () => {
    const record: ClinicalRecord = { ...base(), source: '' };
    expect(advanceBlocker(record)).toMatch(/source/i);
    expect(advance(record, { actor: 'Dr A', role: 'author', at }).ok).toBe(false);
  });

  it('refuses a review with no named person or no date', () => {
    const record = base();
    expect(advance(record, { actor: '  ', role: 'author', at }).ok).toBe(false);
    expect(advance(record, { actor: 'Dr A', role: 'author', at: '' }).ok).toBe(false);
  });

  it('keeps history in order and never mutates the input record', () => {
    const record = base();
    const first = advance(record, { actor: 'Dr A', role: 'author', at, note: 'sent for review' });
    expect(record.stage).toBe('draft');
    expect(record.history).toHaveLength(0);
    expect(first.record.history).toHaveLength(1);
    expect(first.record.history[0].note).toBe('sent for review');
  });

  it('refuses to record a clinician step without credentials', () => {
    const record: ClinicalRecord = { ...base(), stage: 'clinical_review' };
    const noCreds = advance(record, { actor: 'Dr B', role: 'clinical_reviewer', at });
    expect(noCreds.ok).toBe(false);
    expect(noCreds.reason).toMatch(/credentials/i);
    const approvedNoCreds = advance(
      { ...base(), stage: 'safety_review' },
      { actor: 'Dr C', role: 'safety_reviewer', at },
    );
    expect(approvedNoCreds.ok).toBe(false);
    expect(approvedNoCreds.record.stage).toBe('safety_review');
  });

  it('keeps the credentials with the approval entry', () => {
    const record: ClinicalRecord = { ...base(), stage: 'safety_review' };
    const approved = advance(record, {
      actor: 'Dr C',
      role: 'safety_reviewer',
      at,
      credentials: 'RN, MSc Critical Care',
      organisation: 'Alexandria University Hospital',
    });
    expect(approved.ok).toBe(true);
    expect(approved.record.history[0].credentials).toBe('RN, MSc Critical Care');
    expect(approved.record.history[0].organisation).toBe('Alexandria University Hospital');
    expect(clinicalLine(approved.record)).toContain('RN, MSc Critical Care');
  });

  it('marks everything before approval as review required', () => {
    expect(isReviewRequired({ stage: 'draft' })).toBe(true);
    expect(isReviewRequired({ stage: 'clinical_review' })).toBe(true);
    expect(isReviewRequired({ stage: 'safety_review' })).toBe(true);
    expect(isReviewRequired({ stage: 'approved' })).toBe(false);
    expect(isReviewRequired({ stage: 'published' })).toBe(false);
    expect(clinicalLabel({ stage: 'draft', version: '0.1.0' })).toMatch(/REVIEW REQUIRED/);
  });

  it('does not let approved content change silently', () => {
    const approved: ClinicalRecord = {
      ...base(),
      stage: 'approved',
      clinicalReviewer: 'Dr B',
      clinicalReviewDate: at,
      safetyReviewer: 'Dr C',
      safetyReviewDate: at,
    };
    const revised = revise(approved, {
      actor: 'Dr A',
      at,
      version: '1.1.0',
      note: 'corrected the sequence',
    });
    expect(revised.ok).toBe(true);
    expect(revised.record.stage).toBe('draft');
    expect(revised.record.version).toBe('1.1.0');
    expect(revised.record.clinicalReviewer).toBeUndefined();
    expect(revised.record.safetyReviewer).toBeUndefined();
    expect(revised.record.history.at(-1)?.note).toBe('corrected the sequence');
    expect(isReviewRequired(revised.record)).toBe(true);
  });

  it('requires a new version and a note to revise', () => {
    const approved: ClinicalRecord = { ...base(), stage: 'approved' };
    expect(revise(approved, { actor: 'Dr A', at, version: '1.0.0', note: 'x' }).ok).toBe(false);
    expect(revise(approved, { actor: 'Dr A', at, version: '1.1.0', note: '' }).ok).toBe(false);
  });

  it('counts stages and lists what still needs a clinician', () => {
    const records = [
      base(),
      { ...base(), id: 'b', stage: 'approved' as const },
      { ...base(), id: 'c', stage: 'retired' as const },
    ];
    expect(stageCounts(records).draft).toBe(1);
    expect(stageCounts(records).approved).toBe(1);
    expect(pendingClinicalReview(records).map((r) => r.id)).toEqual(['skill-hand-hygiene']);
  });

  it('summarises a record on one line', () => {
    const line = clinicalLine({ ...base(), clinicalReviewer: 'Dr B', clinicalReviewDate: at });
    expect(line).toContain('REVIEW REQUIRED');
    expect(line).toContain('ref: WHO Guidelines');
    expect(line).toContain('clinical: Dr B 2026-12-05');
  });

  it('treats retirement as the end of the line', () => {
    const retired: ClinicalRecord = { ...base(), stage: 'retired' };
    expect(nextStage('retired')).toBeNull();
    expect(advance(retired, { actor: 'Dr A', role: 'author', at }).ok).toBe(false);
  });
});
