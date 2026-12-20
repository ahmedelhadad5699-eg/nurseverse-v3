import {
  advance,
  caseOutcome,
  approvalStatus,
  caseDebrief,
  generateCase,
  initialState,
  publishable,
  resolveDecision,
  validateTemplate,
  type CaseTemplate,
} from './caseFactory';
import { CASE_TEMPLATES, DKA_ADULT } from '../data/caseTemplates';

const clone = (template: CaseTemplate): CaseTemplate => JSON.parse(JSON.stringify(template));

describe('case factory — generation', () => {
  it('rebuilds the identical patient from the same seed', () => {
    const a = generateCase(DKA_ADULT, { difficulty: 'intermediate', seed: 7 });
    const b = generateCase(DKA_ADULT, { difficulty: 'intermediate', seed: 7 });
    expect(a).toEqual(b);
    expect(a.vitals.glucose ?? a.labs.glucose).toBeTruthy();
  });

  it('varies the patient with a different seed, inside the clinical band', () => {
    const values = new Set<number>();
    for (let seed = 1; seed <= 12; seed += 1) {
      const instance = generateCase(DKA_ADULT, { difficulty: 'advanced', seed });
      const glucose = instance.labs.glucose.value;
      expect(glucose).toBeGreaterThanOrEqual(18);
      expect(glucose).toBeLessThanOrEqual(38);
      values.add(glucose);
    }
    expect(values.size).toBeGreaterThan(3);
  });

  it('never leaves a declared band, at any difficulty', () => {
    for (const difficulty of ['foundation', 'intermediate', 'advanced'] as const) {
      for (let seed = 1; seed <= 20; seed += 1) {
        const instance = generateCase(DKA_ADULT, { difficulty, seed });
        for (const field of DKA_ADULT.labs) {
          const value = instance.labs[field.id].value;
          expect(value).toBeGreaterThanOrEqual(field.min);
          expect(value).toBeLessThanOrEqual(field.max);
        }
      }
    }
  });

  it('adds the harder events only at advanced difficulty', () => {
    const advanced = generateCase(DKA_ADULT, { difficulty: 'advanced', seed: 3 });
    const foundation = generateCase(DKA_ADULT, { difficulty: 'foundation', seed: 3 });
    expect(advanced.stages.some((stage) => stage.id === 'second-patient')).toBe(true);
    expect(foundation.stages.some((stage) => stage.id === 'second-patient')).toBe(false);
  });

  it('carries the competency, lesson and objective mapping into the instance', () => {
    const instance = generateCase(DKA_ADULT, { seed: 1 });
    expect(instance.competencyIds).toContain('medication-safety');
    expect(instance.lessonIds).toContain('dka-deep-dive');
    expect(instance.objectives.length).toBeGreaterThan(0);
  });
});

describe('case factory — decision to consequence', () => {
  it('moves the patient state when a decision is taken', () => {
    const instance = generateCase(DKA_ADULT, { seed: 5 });
    const start = initialState(instance);
    const result = resolveDecision(instance, start, 'fluids-first')!;
    expect(result.correct).toBe(true);
    expect(result.state.state).toBe('improving');
    expect(result.state.findings.length).toBeGreaterThan(0);
    expect(result.state.taken).toEqual(['fluids-first']);
  });

  it('fires the escalation that a decision unlocked, and only that one', () => {
    const instance = generateCase(DKA_ADULT, { seed: 5 });
    const start = initialState(instance);
    const bolus = resolveDecision(instance, start, 'insulin-bolus-20')!;
    expect(bolus.state.escalations).toContain('arrhythmia');
    const later = advance(instance, bolus.state, 25);
    expect(later.state).toBe('critical');
    expect(later.events.some((event) => event.includes('ventricular ectopics'))).toBe(true);
    const fluids = resolveDecision(instance, start, 'fluids-first')!;
    expect(fluids.state.escalations).not.toContain('arrhythmia');
  });

  it('never scores an unsafe action as correct, even when the template says correct', () => {
    const instance = generateCase(DKA_ADULT, { seed: 5 });
    const result = resolveDecision(instance, initialState(instance), 'insulin-bolus-20')!;
    expect(result.unsafe).toBe(true);
    expect(result.correct).toBe(false);
  });

  it('lets deterioration continue without a decision', () => {
    const instance = generateCase(DKA_ADULT, { seed: 5 });
    const later = advance(instance, initialState(instance), 90);
    expect(later.atMin).toBe(90);
  });

  it('refuses a decision the case does not contain', () => {
    const instance = generateCase(DKA_ADULT, { seed: 5 });
    expect(resolveDecision(instance, initialState(instance), 'give-paracetamol')).toBeNull();
  });
});

describe('case factory — validation and the review gate', () => {
  it('passes every shipped template', () => {
    for (const template of CASE_TEMPLATES) {
      expect(validateTemplate(template).map((issue) => issue.code)).toEqual([]);
    }
  });

  it('refuses a template that marks an unsafe action correct', () => {
    const broken = clone(DKA_ADULT);
    broken.decisions[1].correct = true;
    const issues = validateTemplate(broken);
    expect(issues.map((issue) => issue.code)).toContain('unsafe-scored-correct');
  });

  it('refuses a number that can vary outside its own band', () => {
    const broken = clone(DKA_ADULT);
    broken.labs[0].variation = 40;
    expect(validateTemplate(broken).map((issue) => issue.code)).toContain('variation-exceeds-band');
  });

  it('refuses an escalation with no stage behind it', () => {
    const broken = clone(DKA_ADULT);
    broken.decisions[1].escalation = 'nowhere';
    expect(validateTemplate(broken).map((issue) => issue.code)).toContain('broken-escalation');
  });

  it('keeps an unreviewed template at draft even when it claims approval', () => {
    const claimed = clone(DKA_ADULT);
    claimed.source.reviewStatus = 'approved';
    expect(approvalStatus(claimed.source)).toBe('draft');
    expect(publishable(claimed).ok).toBe(false);
    expect(validateTemplate(claimed).map((issue) => issue.code)).toContain(
      'approval-without-reviewer',
    );
  });

  it('approves only with a named reviewer who has credentials', () => {
    const reviewed = clone(DKA_ADULT);
    reviewed.source.reviewStatus = 'approved';
    reviewed.source.reviewer = 'Dr A. Reviewer';
    reviewed.source.reviewerCredentials = 'RN, MSc Critical Care, licence 12345';
    expect(approvalStatus(reviewed.source)).toBe('approved');
    expect(publishable(reviewed)).toEqual({ ok: true, issues: [], status: 'approved' });
  });
});

describe('case factory — debrief', () => {
  it('answers the five questions from the record', () => {
    const instance = generateCase(DKA_ADULT, { seed: 2 });
    const result = resolveDecision(instance, initialState(instance), 'insulin-bolus-20')!;
    const debrief = caseDebrief(instance, result.state);
    expect(debrief.whatHappened).toContain('1 decisions');
    expect(debrief.riskCreated).toContain('Hypokalaemia');
    expect(debrief.improve).toContain('insulin IV bolus');
    expect(debrief.practiseNext).toContain('advanced difficulty');
  });

  it('does not invent a problem after a correct decision', () => {
    const instance = generateCase(DKA_ADULT, { seed: 2 });
    const result = resolveDecision(instance, initialState(instance), 'fluids-first')!;
    const debrief = caseDebrief(instance, result.state);
    expect(debrief.riskCreated).toBe('No avoidable risk was created.');
    expect(debrief.improve).toContain('right ones');
  });
});

describe('case factory — outcome scoring', () => {
  it('scores the safe path out of the safe decisions the case contains', () => {
    const instance = generateCase(DKA_ADULT, { seed: 4 });
    const result = resolveDecision(instance, initialState(instance), 'fluids-first')!;
    const outcome = caseOutcome(instance, result.state);
    expect(outcome.score).toBe(100);
    expect(outcome.correct).toBe(1);
    expect(outcome.unsafe).toBe(0);
  });

  it('never lets an unsafe action lift the score', () => {
    const instance = generateCase(DKA_ADULT, { seed: 4 });
    const start = initialState(instance);
    const bolus = resolveDecision(instance, start, 'insulin-bolus-20')!;
    const outcome = caseOutcome(instance, bolus.state);
    expect(outcome.unsafe).toBe(1);
    expect(outcome.score).toBe(0);
  });
});
