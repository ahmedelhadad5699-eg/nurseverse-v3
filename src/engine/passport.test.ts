import { buildPassport, passportSummary } from './passport';
import type { EvidenceRecord } from './evidence';

const now = '2026-12-05T12:00:00.000Z';
let n = 0;
function record(overrides: Partial<EvidenceRecord>): EvidenceRecord {
  n += 1;
  return {
    id: `p-${n}`,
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

describe('competency passport', () => {
  it('claims nothing when there is no evidence', () => {
    const passport = buildPassport('Ahmed', [], now);
    expect(passport.blocks).toEqual([]);
    expect(passport.statement).toContain('makes no claim');
    expect(passport.overall).toBe(0);
  });

  it('says plainly that the learner is not clinically competent when nothing meets the requirement', () => {
    const passport = buildPassport('Ahmed', [record({ score: 0.4 })], now);
    expect(passport.statement).toContain('Not clinically competent');
    expect(passport.met).toEqual([]);
    expect(passport.unmet).toContain('assessment');
  });

  it('counts only the competencies that actually meet the requirement', () => {
    const passport = buildPassport(
      'Ahmed',
      [
        record({ competencyId: 'assessment', score: 0.85, source: 'question' }),
        record({ competencyId: 'assessment', score: 0.85, source: 'skill' }),
        record({ competencyId: 'assessment', score: 0.85, source: 'simulation' }),
        record({ competencyId: 'medication-safety', score: 0.4 }),
      ],
      now,
    );
    expect(passport.met).toEqual(['assessment']);
    expect(passport.unmet).toEqual(['medication-safety']);
    expect(passport.statement).toContain('1 of 2');
  });

  it('carries the evidence trail for each competency', () => {
    const passport = buildPassport(
      'Ahmed',
      [record({ score: 0.72, sourceId: 'dka-deep-dive' })],
      now,
    );
    const block = passport.blocks[0];
    expect(block.recent).toHaveLength(1);
    expect(block.recent[0].sourceId).toBe('dka-deep-dive');
    expect(block.recent[0].score).toBe(72);
  });

  it('names the weakest activity with its own numbers', () => {
    const passport = buildPassport(
      'Ahmed',
      [record({ source: 'question', score: 0.9 }), record({ source: 'simulation', score: 0.3 })],
      now,
    );
    const block = passport.blocks[0];
    expect(block.weakAreas[0].source).toBe('simulation');
    expect(block.weakAreas[0].score).toBe(30);
  });

  it('gives each competency its own next action rather than one shared line', () => {
    const passport = buildPassport(
      'Ahmed',
      [
        record({ competencyId: 'assessment', score: 0.4 }),
        record({ competencyId: 'medication-safety', score: 0.4, source: 'skill' }),
      ],
      now,
    );
    const actions = passport.blocks.map((block) => block.nextAction);
    expect(new Set(actions).size).toBe(actions.length);
    expect(actions.join(' ')).toContain('Patient assessment');
    expect(actions.join(' ')).toContain('Medication safety');
  });

  it('always carries the platform-issued disclaimer', () => {
    const passport = buildPassport('Ahmed', [], now);
    expect(passport.disclaimer).toContain('not a nursing licence');
    expect(passportSummary(passport).join(' ')).toContain('Platform-issued record');
  });

  it('honours a stricter configured requirement', () => {
    const records = [
      record({ score: 0.9 }),
      record({ score: 0.9, source: 'skill' }),
      record({ score: 0.9, source: 'simulation' }),
    ];
    const normal = buildPassport('Ahmed', records, now);
    const strict = buildPassport('Ahmed', records, now, {
      requirement: { minEvidence: 6, minSources: 4, minScore: 90, maxAgeDays: 45, strongScore: 95 },
    });
    expect(normal.met).toContain('assessment');
    expect(strict.met).toEqual([]);
    expect(strict.statement).toContain('Not clinically competent');
  });
});
