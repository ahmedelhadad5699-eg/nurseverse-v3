import {
  DEFAULT_REQUIREMENT,
  compareReassessment,
  competencyView,
  competencyViews,
  explainCompetency,
  recommendNext,
} from './curriculum';
import type { EvidenceRecord } from './evidence';

const now = '2026-12-05T12:00:00.000Z';
let counter = 0;

function record(overrides: Partial<EvidenceRecord> & { atISO?: string }): EvidenceRecord {
  counter += 1;
  return {
    id: `ev-${counter}`,
    competencyId: 'assessment',
    source: 'question',
    sourceId: 'set-1',
    atISO: now,
    score: 0.8,
    weight: 1,
    note: '',
    ...overrides,
  };
}

describe('adaptive curriculum — mastery needs evidence', () => {
  it('says not-started with no evidence and names what is missing', () => {
    const view = competencyView('assessment', [], now);
    expect(view.state).toBe('not-started');
    expect(view.missing.join(' ')).toContain('3 more recorded results');
  });

  it('refuses competence from one easy quiz, however good the score', () => {
    const view = competencyView('assessment', [record({ score: 1, source: 'question' })], now);
    expect(view.state).toBe('developing');
    expect(view.missing.join(' ')).toContain('more kind');
  });

  it('reaches competent only when count, variety and score are all satisfied', () => {
    const records = [
      record({ score: 0.8, source: 'question' }),
      record({ score: 0.75, source: 'simulation' }),
      record({ score: 0.9, source: 'skill' }),
    ];
    const view = competencyView('assessment', records, now);
    expect(view.state).toBe('competent');
    expect(view.missing).toEqual([]);
  });

  it('does not let old evidence hold a competency up', () => {
    const old = record({ score: 0.95, atISO: '2026-06-01T00:00:00.000Z' });
    const view = competencyView('assessment', [old], now);
    expect(view.evidenceCount).toBe(0);
    expect(view.state).toBe('not-started');
  });

  it('separates competent from strong using score and confidence', () => {
    const competent = competencyView(
      'assessment',
      [
        record({ score: 0.72 }),
        record({ score: 0.74, source: 'skill' }),
        record({ score: 0.7, source: 'simulation' }),
      ],
      now,
    );
    const strong = competencyView(
      'assessment',
      [
        record({ score: 0.95 }),
        record({ score: 0.94, source: 'skill' }),
        record({ score: 0.96, source: 'simulation' }),
        record({ score: 0.93, source: 'hospital' }),
      ],
      now,
    );
    expect(competent.state).toBe('competent');
    expect(strong.state).toBe('strong');
    expect(strong.confidence).toBeGreaterThan(competent.confidence);
  });

  it('reports the trend from the evidence order', () => {
    const improving = competencyView(
      'assessment',
      [
        record({ score: 0.4, atISO: '2026-11-20T00:00:00.000Z' }),
        record({ score: 0.5, atISO: '2026-11-25T00:00:00.000Z' }),
        record({ score: 0.85, atISO: '2026-12-01T00:00:00.000Z' }),
        record({ score: 0.9, atISO: '2026-12-04T00:00:00.000Z' }),
      ],
      now,
    );
    expect(improving.trend).toBe('improving');
    const declining = competencyView(
      'assessment',
      [
        record({ score: 0.9, atISO: '2026-11-20T00:00:00.000Z' }),
        record({ score: 0.88, atISO: '2026-11-25T00:00:00.000Z' }),
        record({ score: 0.45, atISO: '2026-12-01T00:00:00.000Z' }),
        record({ score: 0.4, atISO: '2026-12-04T00:00:00.000Z' }),
      ],
      now,
    );
    expect(declining.trend).toBe('declining');
  });

  it('orders competencies weakest first', () => {
    const views = competencyViews(
      [
        record({ competencyId: 'assessment', score: 0.9 }),
        record({ competencyId: 'medication-safety', score: 0.3 }),
      ],
      now,
    );
    expect(views[0].competencyId).toBe('medication-safety');
  });
});

describe('adaptive curriculum — explainability', () => {
  it('shows the evidence behind the number, newest first', () => {
    const records = [
      record({ score: 0.9, atISO: '2026-11-01T00:00:00.000Z', sourceId: 'older-set' }),
      record({ score: 0.5, atISO: '2026-12-04T00:00:00.000Z', sourceId: 'newer-set' }),
    ];
    const explained = explainCompetency(records, 'assessment', now);
    expect(explained.rows).toHaveLength(2);
    expect(explained.rows[0].sourceId).toBe('newer-set');
    expect(explained.rows[0].weight).toBeGreaterThan(explained.rows[1].weight);
    expect(explained.summary).toContain('2 results');
  });

  it('says plainly when there is nothing to explain', () => {
    const explained = explainCompetency([], 'assessment', now);
    expect(explained.rows).toEqual([]);
    expect(explained.summary).toContain('no current evidence');
  });
});

describe('adaptive curriculum — recommendations and reassessment', () => {
  const path = (id: string) => [
    { kind: 'lesson', id: `${id}-lesson`, label: 'Lesson', action: 'Read the lesson' },
    { kind: 'question-set', id: `${id}-set`, label: 'Questions', action: 'Practise' },
  ];

  it('recommends the weakest competency with its evidence ids and a real path', () => {
    const records = [
      record({ competencyId: 'assessment', score: 0.85, source: 'skill' }),
      record({ competencyId: 'medication-safety', score: 0.3 }),
      record({ competencyId: 'medication-safety', score: 0.35 }),
    ];
    const [first] = recommendNext(records, now, path);
    expect(first.competencyId).toBe('medication-safety');
    expect(first.evidenceIds).toHaveLength(2);
    expect(first.steps[0].id).toBe('medication-safety-lesson');
    expect(first.reason).toContain('%');
    expect(first.reason).toContain('question set');
    expect(first.reason).not.toContain('unknown');
    expect(first.reason).toContain('Medication safety');
  });

  it('does not recommend a competency that is already strong', () => {
    const records = [
      record({ competencyId: 'assessment', score: 0.95, source: 'question' }),
      record({ competencyId: 'assessment', score: 0.95, source: 'skill' }),
      record({ competencyId: 'assessment', score: 0.95, source: 'simulation' }),
    ];
    expect(recommendNext(records, now, path)).toEqual([]);
  });

  it('compares before and after a remediation block', () => {
    const before = [record({ competencyId: 'medication-safety', score: 0.4 })];
    const after = [
      ...before,
      record({ competencyId: 'medication-safety', score: 0.85, source: 'skill' }),
    ];
    const compared = compareReassessment(before, after, 'medication-safety', now);
    expect(compared.verdict).toBe('improved');
    expect(compared.delta).toBeGreaterThan(5);
    expect(compared.summary).toContain('before');
  });

  it('says no change when the reassessment does not move', () => {
    const before = [record({ competencyId: 'assessment', score: 0.7 })];
    const after = [...before, record({ competencyId: 'assessment', score: 0.7, source: 'skill' })];
    expect(compareReassessment(before, after, 'assessment', now).verdict).toBe('no change');
  });

  it('uses the default requirement unless one is configured', () => {
    const strict = { ...DEFAULT_REQUIREMENT, minEvidence: 5 };
    const records = [
      record({ score: 0.9, source: 'question' }),
      record({ score: 0.9, source: 'skill' }),
      record({ score: 0.9, source: 'simulation' }),
    ];
    expect(competencyView('assessment', records, now).state).not.toBe('developing');
    expect(competencyView('assessment', records, now, strict).state).toBe('developing');
  });
});
