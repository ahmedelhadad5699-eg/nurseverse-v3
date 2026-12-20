import {
  AUTHORING_SCHEMA,
  authoringAdvance,
  buildPreview,
  errorCount,
  nextVersionNumber,
  publishBlocker,
  reviseContent,
  rollback,
  validateContent,
  applyDecisions,
  type AuthorableContent,
} from './authoring';
import type { AuditedRecord } from './contentAudit';
import type { ClinicalRecord } from './clinicalReview';

const record = (over: Partial<ClinicalRecord> = {}): AuditedRecord => ({
  id: 'q1',
  kind: 'question',
  version: '1.0',
  stage: 'draft',
  source: 'Lewis, Medical-Surgical Nursing, 12e',
  objective: 'Recognise early hypovolaemic shock',
  competencyIds: ['patient-assessment'],
  history: [],
  changeHistory: [],
  ...over,
});

const question = (
  fields: Record<string, unknown> = {},
  over: Partial<AuthorableContent> = {},
): AuthorableContent => ({
  id: 'q1',
  kind: 'question',
  title: 'Early shock',
  fields: {
    prompt: 'Which finding is earliest?',
    options: ['Rising respiratory rate', 'Falling blood pressure'],
    correctIndex: 0,
    points: 2,
    difficulty: 'moderate',
    source: 'Lewis, Medical-Surgical Nursing, 12e',
    objective: 'Recognise early hypovolaemic shock',
    competencyIds: ['patient-assessment'],
    ...fields,
  },
  record: record(),
  versions: [],
  ...over,
});

const ctx = { knownIds: new Set(['q1', 'q2', 'lesson-1', 'skill-1']) };

describe('authoring schema', () => {
  it('covers every authorable kind and requires evidence metadata on each', () => {
    for (const kind of Object.keys(AUTHORING_SCHEMA) as (keyof typeof AUTHORING_SCHEMA)[]) {
      const keys = AUTHORING_SCHEMA[kind].map((f) => f.key);
      expect(keys).toEqual(expect.arrayContaining(['source', 'objective', 'competencyIds']));
    }
  });
});

describe('validation', () => {
  it('passes a complete question', () => {
    expect(errorCount(validateContent(question(), ctx))).toBe(0);
  });

  it('blocks a question whose correct option is outside the option list', () => {
    const issues = validateContent(question({ correctIndex: 5 }), ctx);
    expect(issues.some((i) => i.code === 'impossible_scoring' && i.field === 'correctIndex')).toBe(
      true,
    );
  });

  it('flags missing evidence metadata separately from missing fields', () => {
    const issues = validateContent(question({ source: '', competencyIds: [] }), ctx);
    const codes = issues.filter((i) => i.severity === 'error').map((i) => i.code);
    expect(codes.filter((c) => c === 'missing_evidence_metadata')).toHaveLength(2);
    expect(codes).not.toContain('missing_field');
  });

  it('reports a broken question mapping on a lesson', () => {
    const lesson: AuthorableContent = {
      id: 'lesson-1',
      kind: 'lesson',
      title: 'Shock',
      fields: {
        summary: 'Shock basics',
        sections: ['Definition', 'Signs'],
        questionIds: ['q1', 'q-missing'],
        estimatedMinutes: 12,
        source: 'Lewis',
        objective: 'Explain shock',
        competencyIds: ['patient-assessment'],
      },
      record: record({ id: 'lesson-1', kind: 'lesson' }),
      versions: [],
    };
    const issues = validateContent(lesson, ctx);
    expect(issues.some((i) => i.code === 'broken_mapping' && i.message.includes('q-missing'))).toBe(
      true,
    );
  });

  it('catches exam arithmetic that cannot be satisfied', () => {
    const exam: AuthorableContent = {
      id: 'exam-1',
      kind: 'exam',
      title: 'Midterm',
      fields: {
        questionIds: ['q1', 'q2'],
        totalPoints: 10,
        passMark: 12,
        minutes: 30,
        source: 'Lewis',
        objective: 'Assess shock recognition',
        competencyIds: ['patient-assessment'],
      },
      record: record({ id: 'exam-1', kind: 'exam' }),
      versions: [],
    };
    const issues = validateContent(exam, {
      knownIds: ctx.knownIds,
      questionPoints: { q1: 2, q2: 3 },
    });
    expect(issues.some((i) => i.code === 'impossible_scoring' && i.field === 'totalPoints')).toBe(
      true,
    );
    expect(issues.some((i) => i.code === 'unsafe_scoring' && i.field === 'passMark')).toBe(true);
  });

  it('warns but does not block on a pass mark under half the paper', () => {
    const exam: AuthorableContent = {
      id: 'exam-2',
      kind: 'exam',
      title: 'Quiz',
      fields: {
        questionIds: ['q1'],
        totalPoints: 10,
        passMark: 3,
        minutes: 10,
        source: 'Lewis',
        objective: 'Check',
        competencyIds: ['patient-assessment'],
      },
      record: record({ id: 'exam-2', kind: 'exam' }),
      versions: [],
    };
    const issues = validateContent(exam, { knownIds: ctx.knownIds, questionPoints: { q1: 10 } });
    expect(issues.some((i) => i.code === 'unsafe_scoring' && i.severity === 'warning')).toBe(true);
    expect(errorCount(issues)).toBe(0);
  });

  it('catches a critical step that is not in the skill steps', () => {
    const skill: AuthorableContent = {
      id: 'skill-1',
      kind: 'skill',
      title: 'Hand hygiene',
      fields: {
        steps: ['Wet hands', 'Apply soap', 'Rub 20 seconds'],
        criticalSteps: ['Rub 20 seconds', 'Dry hands'],
        passScore: 80,
        source: 'WHO hand hygiene',
        objective: 'Perform hand hygiene',
        competencyIds: ['infection-control'],
      },
      record: record({ id: 'skill-1', kind: 'skill' }),
      versions: [],
    };
    expect(validateContent(skill, ctx).some((i) => i.code === 'broken_mapping')).toBe(true);
  });

  it('catches a remediation step that points at nothing', () => {
    const path: AuthorableContent = {
      id: 'rp-1',
      kind: 'remediation_path',
      title: 'Shock remediation',
      fields: {
        triggerCompetencyId: 'patient-assessment',
        threshold: 70,
        steps: ['lesson-1', 'ghost-lesson'],
        source: 'Faculty plan',
        objective: 'Close the gap',
        competencyIds: ['patient-assessment'],
      },
      record: record({ id: 'rp-1', kind: 'remediation_path' }),
      versions: [],
    };
    expect(validateContent(path, ctx).some((i) => i.message.includes('ghost-lesson'))).toBe(true);
  });
});

describe('publication gate', () => {
  it('refuses to publish a draft even when the content is valid', () => {
    const blocker = publishBlocker(question(), validateContent(question(), ctx));
    expect(blocker).toMatch(/must be approved/i);
  });

  it('refuses to publish approved content with validation errors', () => {
    const approved = question(
      {},
      {
        record: record({
          stage: 'approved',
          approvedBy: 'A. Reviewer',
          approvedByCredentials: 'RN, MSc',
        }),
      },
    );
    const blocker = publishBlocker(approved, validateContent(question({ correctIndex: 9 }), ctx));
    expect(blocker).toMatch(/validation error/i);
  });

  it('refuses to publish when the approval does not carry credentials', () => {
    const approved = question(
      {},
      { record: record({ stage: 'approved', approvedBy: 'A. Reviewer' }) },
    );
    expect(publishBlocker(approved, validateContent(approved, ctx))).toMatch(/credentials/i);
  });

  it('allows publication when approved, credentialed and valid', () => {
    const approved = question(
      {},
      {
        record: record({
          stage: 'approved',
          approvedBy: 'A. Reviewer',
          approvedByCredentials: 'RN, MSc',
        }),
      },
    );
    expect(publishBlocker(approved, validateContent(approved, ctx))).toBeNull();
  });
});

describe('stage moves', () => {
  it('will not advance without the role the stage needs', () => {
    const result = authoringAdvance(question(), {
      actor: 'Editor',
      role: 'author',
      at: '2026-12-05',
    });
    expect(result.ok).toBe(true);
    expect(result.content?.record.stage).toBe('clinical_review');
    const second = authoringAdvance(result.content!, {
      actor: 'Editor',
      role: 'author',
      at: '2026-12-05',
    });
    expect(second.ok).toBe(false);
    expect(second.error).toMatch(/clinical reviewer/i);
  });

  it('will not approve without credentials', () => {
    const inSafety = question({}, { record: record({ stage: 'safety_review' }) });
    const result = authoringAdvance(inSafety, {
      actor: 'A. Reviewer',
      role: 'safety_reviewer',
      at: '2026-12-05',
    });
    expect(result.ok).toBe(false);
    expect(result.error).toMatch(/credentials/i);
  });

  it('records a published version once', () => {
    const approved = question(
      {},
      {
        record: record({
          stage: 'approved',
          approvedBy: 'A. Reviewer',
          approvedByCredentials: 'RN, MSc',
        }),
      },
    );
    const first = authoringAdvance(approved, {
      actor: 'Publisher',
      role: 'publisher',
      at: '2026-12-05',
    });
    expect(first.ok).toBe(true);
    expect(first.content?.versions).toHaveLength(1);
    expect(first.content?.versions[0].stage).toBe('published');
  });
});

describe('preview', () => {
  it('carries the review banner while the content is unapproved', () => {
    const model = buildPreview(question(), validateContent(question(), ctx));
    expect(model.banner).toMatch(/REVIEW REQUIRED/);
    expect(model.blocks.map((b) => b.label)).toContain('Question');
  });

  it('drops the banner once approved', () => {
    const approved = question(
      {},
      { record: record({ stage: 'approved', approvedBy: 'A', approvedByCredentials: 'RN' }) },
    );
    expect(buildPreview(approved, []).banner).toBeNull();
  });
});

describe('versions and rollback', () => {
  const published: AuthorableContent = question(
    { points: 5 },
    {
      record: record({
        stage: 'published',
        version: '1.1',
        approvedBy: 'A',
        approvedByCredentials: 'RN',
        approvedAt: '2026-11-01',
      }),
      versions: [
        {
          version: '1.0',
          at: '2026-10-01',
          actor: 'Author',
          stage: 'published',
          fields: { ...question().fields, points: 2 },
        },
        {
          version: '1.1',
          at: '2026-11-01',
          actor: 'Author',
          stage: 'published',
          fields: { ...question().fields, points: 5 },
        },
      ],
    },
  );

  it('numbers versions forward', () => {
    expect(nextVersionNumber('1.1')).toBe('1.2');
    expect(nextVersionNumber('2')).toBe('2.1');
  });

  it('rolls back to an old payload as a new draft and clears the approval', () => {
    const result = rollback(published, {
      toVersion: '1.0',
      actor: 'Editor',
      at: '2026-12-05',
      reason: 'Points were inflated',
    });
    expect(result.ok).toBe(true);
    expect(result.content?.fields.points).toBe(2);
    expect(result.content?.record.version).toBe('1.2');
    expect(result.content?.record.stage).toBe('draft');
    expect(result.content?.record.approvedBy).toBeUndefined();
    expect(result.content?.versions).toHaveLength(3);
    expect(result.content?.versions[1].version).toBe('1.1');
  });

  it('refuses a rollback with no reason', () => {
    expect(
      rollback(published, { toVersion: '1.0', actor: 'Editor', at: '2026-12-05', reason: ' ' }).ok,
    ).toBe(false);
  });

  it('refuses to roll back to a version that does not exist', () => {
    expect(
      rollback(published, { toVersion: '9.9', actor: 'Editor', at: '2026-12-05', reason: 'x' }).ok,
    ).toBe(false);
  });

  it('refuses to roll back to the current version', () => {
    expect(
      rollback(published, { toVersion: '1.1', actor: 'Editor', at: '2026-12-05', reason: 'x' }).ok,
    ).toBe(false);
  });
});

describe('revising published content', () => {
  const published: AuthorableContent = question(
    {},
    {
      record: record({
        stage: 'published',
        version: '1.0',
        approvedBy: 'A',
        approvedByCredentials: 'RN',
        approvedAt: '2026-11-01',
      }),
      versions: [],
    },
  );

  it('freezes the published version and starts a draft one number up', () => {
    const result = reviseContent(published, {
      actor: 'Author',
      at: '2026-12-05',
      note: 'Points were wrong',
    });
    expect(result.ok).toBe(true);
    expect(result.content?.record.version).toBe('1.1');
    expect(result.content?.record.stage).toBe('draft');
    expect(result.content?.record.approvedBy).toBeUndefined();
    expect(result.content?.versions.map((v) => v.version)).toEqual(['1.0']);
  });

  it('refuses a revision with no note', () => {
    expect(reviseContent(published, { actor: 'Author', at: '2026-12-05', note: '  ' }).ok).toBe(
      false,
    );
  });

  it('lets a published 1.0 be rolled back after 1.1 exists', () => {
    const revised = reviseContent(published, {
      actor: 'Author',
      at: '2026-12-05',
      note: 'Points were wrong',
    });
    const back = rollback(revised.content!, {
      toVersion: '1.0',
      actor: 'Editor',
      at: '2026-12-06',
      reason: 'Revision was wrong',
    });
    expect(back.ok).toBe(true);
    expect(back.content?.record.version).toBe('1.2');
    expect(back.content?.record.stage).toBe('draft');
  });
});

describe('server decisions and versions', () => {
  const published: AuthorableContent = question(
    {},
    {
      record: record({
        stage: 'published',
        version: '1.0',
        approvedBy: 'A',
        approvedByCredentials: 'RN',
        approvedAt: '2026-11-01',
      }),
      versions: [],
    },
  );

  const row = (version: string, to_stage: 'approved', name = 'A. Reviewer') => ({
    item_id: 'q-demo-shock',
    to_stage,
    version,
    reviewer_name: name,
    reviewer_role: 'safety_reviewer',
    decided_at: '2026-12-05',
    reviewer_credentials: 'RN, MSc Nursing Education',
  });

  it('applies a decision recorded against the version in hand', () => {
    const base = { ...published.record, version: '1.0', stage: 'draft' as const };
    const record = applyDecisions(base, [row('1.0', 'approved')]);
    expect(record.stage).toBe('approved');
    expect(record.approvedBy).toBe('A. Reviewer');
  });

  it('does not carry an approval from 1.0 onto a 1.1 draft', () => {
    const revised = reviseContent(published, {
      actor: 'Author',
      at: '2026-12-05',
      note: 'Correct option index was wrong',
    });
    const record = applyDecisions(revised.content!.record, [row('1.0', 'approved')]);
    expect(record.stage).toBe('draft');
    expect(record.version).toBe('1.1');
    expect(record.approvedBy).toBeUndefined();
    expect(record.history.some((entry) => entry.version === '1.1')).toBe(false);
  });
});
