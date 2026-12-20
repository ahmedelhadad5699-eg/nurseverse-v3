import { addEvidence, type EvidenceRecord } from './evidence';
import {
  buildRemediationPlan,
  classifyErrorType,
  evaluateRemediationExit,
  type RemediationContentRef,
  type RemediationRatedAnswer,
} from './remediation';
import type { CompetencyId } from './competency';
import type { ReviewItem } from '../agents/reviewQueue';

const NOW = '2026-12-10T12:00:00.000Z';
const TODAY = '2026-12-10';

function evidence(
  entries: { competencyId: CompetencyId; score: number; source?: EvidenceRecord['source'] }[],
): EvidenceRecord[] {
  return entries.reduce(
    (list, entry, index) =>
      addEvidence(list, {
        competencyId: entry.competencyId,
        source: entry.source ?? 'question',
        sourceId: `set-${index}`,
        score: entry.score,
        atISO: NOW,
      }),
    [] as EvidenceRecord[],
  );
}

const rated = (
  questionId: string,
  competencyId: CompetencyId,
  confidence: RemediationRatedAnswer['confidence'],
  correct: boolean,
): RemediationRatedAnswer => ({ questionId, competencyId, confidence, correct });

const reviewItem = (questionId: string, setId: string, dueDay: string, misses = 1): ReviewItem => ({
  questionId,
  setId,
  misses,
  streak: 0,
  dueDay,
  lastSeenDay: '2026-12-01',
});

describe('classifyErrorType', () => {
  it('separates misconception, knowledge gap and guessing from ratings', () => {
    expect(classifyErrorType([rated('q1', 'assessment', 'sure', false)]).primary).toBe(
      'misconception',
    );
    expect(classifyErrorType([rated('q1', 'assessment', 'unsure', false)]).primary).toBe(
      'knowledge-gap',
    );
    expect(classifyErrorType([rated('q1', 'assessment', 'guessing', false)]).primary).toBe(
      'guessing',
    );
    expect(classifyErrorType([rated('q1', 'assessment', 'guessing', true)]).primary).toBe(
      'guessing',
    );
  });

  it('breaks ties toward the riskier state and counts every bucket', () => {
    const result = classifyErrorType([
      rated('q1', 'assessment', 'sure', false),
      rated('q2', 'assessment', 'unsure', false),
      rated('q3', 'assessment', 'guessing', true),
      rated('q4', 'assessment', 'sure', true),
    ]);
    expect(result.primary).toBe('misconception');
    expect(result.basis).toBe('rated');
    expect(result.breakdown).toMatchObject({
      rated: 4,
      confidentErrors: 1,
      awareGaps: 1,
      fragileCorrect: 1,
      solid: 1,
      confidentErrorQuestionIds: ['q1'],
    });
  });

  it('never claims a misconception without ratings', () => {
    expect(classifyErrorType([], true)).toMatchObject({
      primary: 'knowledge-gap',
      basis: 'unrated-weak-evidence',
    });
    expect(classifyErrorType([], false)).toMatchObject({ primary: null, basis: 'none' });
    expect(classifyErrorType([rated('q1', 'assessment', 'sure', true)], false).primary).toBeNull();
  });
});

describe('buildRemediationPlan', () => {
  it('prescribes nothing when there is no evidence at all', () => {
    const plan = buildRemediationPlan({ evidence: [], nowISO: NOW, today: TODAY });
    expect(plan.status).toBe('no-evidence');
    expect(plan.topics).toEqual([]);
    expect(plan.focus).toBeNull();
    expect(plan.summaryAr.length).toBeGreaterThan(10);
  });

  it('prescribes nothing when evidence is strong and clean', () => {
    const plan = buildRemediationPlan({
      evidence: evidence([{ competencyId: 'assessment', score: 90 }]),
      ratedAnswers: [rated('q1', 'assessment', 'sure', true)],
      nowISO: NOW,
      today: TODAY,
    });
    expect(plan.status).toBe('no-remediation-needed');
    expect(plan.topics).toEqual([]);
  });

  it('a lesson read alone is exposure, not a weak topic', () => {
    const plan = buildRemediationPlan({
      evidence: evidence([{ competencyId: 'assessment', score: 0, source: 'lesson' }]),
      nowISO: NOW,
      today: TODAY,
    });
    expect(plan.status).toBe('no-evidence');
  });

  it('builds the full loop for a weak unrated topic, honestly labelled', () => {
    const refs: RemediationContentRef[] = [
      { kind: 'lesson', id: 'NV-L01-001', label: 'Foundations' },
      { kind: 'question-set', id: 'quiz-NV-L01-001', label: 'Foundations quiz' },
      { kind: 'skill', id: 'skill-1', label: 'Rights check' },
    ];
    const plan = buildRemediationPlan({
      evidence: evidence([
        { competencyId: 'medication-safety', score: 40 },
        { competencyId: 'medication-safety', score: 50 },
      ]),
      contentFor: () => refs,
      nowISO: NOW,
      today: TODAY,
    });
    expect(plan.status).toBe('plan-ready');
    const topic = plan.focus!;
    expect(topic.competencyId).toBe('medication-safety');
    expect(topic.errorType).toBe('knowledge-gap');
    expect(topic.classificationBasis).toBe('unrated-weak-evidence');
    expect(topic.mastery).toBe(45);
    expect(topic.recurring).toBe(true);
    expect(topic.steps.map((step) => step.kind)).toEqual([
      'relearn',
      'guided-questions',
      'retest',
      'spaced-recheck',
    ]);
    expect(topic.steps[0].target?.id).toBe('NV-L01-001');
    expect(topic.steps[1]).toMatchObject({ questionCount: 15, requireConfidenceRating: true });
    expect(topic.steps[1].target?.id).toBe('quiz-NV-L01-001');
    expect(topic.steps[2]).toMatchObject({ questionCount: 10, passThresholdPct: 80 });
    expect(topic.escalationTarget?.id).toBe('skill-1');
    // Spaced schedule reuses the Smart Review ladder and 3-streak rule.
    expect(topic.spacedRechecks.map((r) => r.afterDays)).toEqual([1, 3, 7]);
    expect(topic.spacedRechecks.map((r) => r.dueDay)).toEqual([
      '2026-12-11',
      '2026-12-13',
      '2026-12-17',
    ]);
    expect(topic.exitCriteria.map((c) => c.code)).toEqual([
      'retest-threshold',
      'no-confident-errors',
      'spaced-streak',
      'no-due-review',
      'out-of-weak',
    ]);
    for (const step of topic.steps) {
      expect(step.titleEn.length).toBeGreaterThan(3);
      expect(step.titleAr.length).toBeGreaterThan(3);
      expect(step.instructionAr.length).toBeGreaterThan(10);
    }
  });

  it('leaves target null instead of inventing content when no resolver is given', () => {
    const plan = buildRemediationPlan({
      evidence: evidence([{ competencyId: 'assessment', score: 30 }]),
      nowISO: NOW,
      today: TODAY,
    });
    expect(plan.focus!.steps.every((step) => step.target === null)).toBe(true);
    expect(plan.focus!.escalationTarget).toBeNull();
  });

  it('a confident error prescribes a topic even when mastery looks fine, and outranks a merely weak one', () => {
    const plan = buildRemediationPlan({
      evidence: evidence([
        { competencyId: 'communication', score: 35 },
        { competencyId: 'medication-safety', score: 85 },
      ]),
      ratedAnswers: [
        rated('q-med-1', 'medication-safety', 'sure', false),
        rated('q-med-2', 'medication-safety', 'sure', false),
      ],
      nowISO: NOW,
      today: TODAY,
    });
    expect(plan.topics.map((t) => t.competencyId)).toEqual(['medication-safety', 'communication']);
    expect(plan.focus).toMatchObject({ errorType: 'misconception', mastery: 85 });
    expect(plan.focus!.steps[0].questionIds).toEqual(['q-med-1', 'q-med-2']);
    expect(plan.focus!.steps[1].questionIds.slice(0, 2)).toEqual(['q-med-1', 'q-med-2']);
    expect(plan.focus!.priorityReasonsEn.join(' ')).toContain('confident error');
  });

  it('repeated guessing prescribes retrieval practice; one fragile answer alone does not', () => {
    const guessing = buildRemediationPlan({
      evidence: evidence([{ competencyId: 'assessment', score: 75 }]),
      ratedAnswers: [
        rated('q1', 'assessment', 'guessing', true),
        rated('q2', 'assessment', 'guessing', false),
      ],
      nowISO: NOW,
      today: TODAY,
    });
    expect(guessing.focus).toMatchObject({ competencyId: 'assessment', errorType: 'guessing' });
    expect(guessing.focus!.steps[1].questionCount).toBe(10);

    const single = buildRemediationPlan({
      evidence: evidence([{ competencyId: 'assessment', score: 90 }]),
      ratedAnswers: [rated('q1', 'assessment', 'guessing', true)],
      nowISO: NOW,
      today: TODAY,
    });
    expect(single.status).toBe('no-remediation-needed');
  });

  it('attributes review burden through setCompetency and orders due questions riskiest first', () => {
    const plan = buildRemediationPlan({
      evidence: evidence([{ competencyId: 'infection-control', score: 70 }]),
      reviewItems: {
        q1: reviewItem('q1', 'quiz-a', '2026-12-09', 1),
        q2: reviewItem('q2', 'quiz-a', '2026-12-05', 3),
        q3: reviewItem('q3', 'quiz-a', '2026-12-20', 2),
      },
      setCompetency: { 'quiz-a': 'infection-control' },
      nowISO: NOW,
      today: TODAY,
    });
    const topic = plan.focus!;
    expect(topic.competencyId).toBe('infection-control');
    expect(topic.errorType).toBe('knowledge-gap');
    expect(topic.reviewTracked).toBe(3);
    expect(topic.reviewDue).toBe(2);
    expect(topic.dueReviewQuestionIds).toEqual(['q2', 'q1']);
  });

  it('reports unattributed signals instead of dropping or guessing them', () => {
    const plan = buildRemediationPlan({
      evidence: evidence([{ competencyId: 'assessment', score: 90 }]),
      ratedAnswers: [{ questionId: 'q-orphan', confidence: 'sure', correct: false }],
      reviewItems: [reviewItem('q-due-orphan', 'quiz-unknown', '2026-12-01')],
      nowISO: NOW,
      today: TODAY,
    });
    expect(plan.unattributed.confidentErrorQuestionIds).toEqual(['q-orphan']);
    expect(plan.unattributed.dueReviewQuestionIds).toEqual(['q-due-orphan']);
    expect(plan.topics).toEqual([]);
  });

  it('caps topics and counts the omitted rest', () => {
    const plan = buildRemediationPlan({
      evidence: evidence([
        { competencyId: 'assessment', score: 20 },
        { competencyId: 'communication', score: 30 },
        { competencyId: 'patient-education', score: 40 },
        { competencyId: 'clinical-judgment', score: 50 },
      ]),
      nowISO: NOW,
      today: TODAY,
      options: { maxTopics: 2 },
    });
    expect(plan.topics).toHaveLength(2);
    expect(plan.omittedTopics).toBe(2);
    expect(plan.summaryEn).toContain('2 more topics');
  });

  it('respects custom thresholds and clamps nonsense options', () => {
    const plan = buildRemediationPlan({
      evidence: evidence([{ competencyId: 'assessment', score: 65 }]),
      nowISO: NOW,
      today: TODAY,
      options: { weakThresholdPct: 70, retestThresholdPct: 500, retestMinQuestions: 0 },
    });
    expect(plan.focus!.competencyId).toBe('assessment');
    expect(plan.focus!.steps[2]).toMatchObject({ passThresholdPct: 100, questionCount: 1 });
  });

  it('does not mutate its inputs', () => {
    const records = evidence([{ competencyId: 'assessment', score: 30 }]);
    const answers = [rated('q1', 'assessment', 'sure', false)];
    const snapshot = JSON.stringify({ records, answers });
    buildRemediationPlan({ evidence: records, ratedAnswers: answers, nowISO: NOW, today: TODAY });
    expect(JSON.stringify({ records, answers })).toBe(snapshot);
  });
});

describe('evaluateRemediationExit', () => {
  const plan = buildRemediationPlan({
    evidence: evidence([{ competencyId: 'medication-safety', score: 40 }]),
    contentFor: () => [{ kind: 'scenario', id: 'case-1', label: 'Medication round case' }],
    nowISO: NOW,
    today: TODAY,
  });
  const topic = plan.focus!;

  it('exits only when every criterion is measured and met', () => {
    const result = evaluateRemediationExit(topic, {
      retest: { pct: 85, totalQuestions: 12, confidentErrors: 0 },
      spacedRechecksPassed: 3,
      dueReviewRemaining: 0,
      masteryAfterPct: 72,
    });
    expect(result).toMatchObject({ met: true, nextAction: 'exit', unmet: [], unmeasured: [] });
  });

  it('unmeasured criteria block exit', () => {
    const result = evaluateRemediationExit(topic, {
      retest: { pct: 90, totalQuestions: 10, confidentErrors: 0 },
    });
    expect(result.met).toBe(false);
    expect(result.unmeasured).toEqual(['spaced-streak', 'no-due-review', 'out-of-weak']);
    expect(result.nextAction).toBe('continue-spaced');
  });

  it('a passing score with a confident error still fails the loop', () => {
    const result = evaluateRemediationExit(topic, {
      retest: { pct: 90, totalQuestions: 10, confidentErrors: 1 },
      failedRetests: 1,
    });
    expect(result.unmet).toContain('no-confident-errors');
    expect(result.nextAction).toBe('repeat-guided');
  });

  it('too few retest questions do not clear the bar', () => {
    const result = evaluateRemediationExit(topic, {
      retest: { pct: 100, totalQuestions: 4, confidentErrors: 0 },
    });
    expect(result.unmet).toContain('retest-threshold');
  });

  it('repeated retest failure escalates modality instead of looping forever', () => {
    const result = evaluateRemediationExit(topic, {
      retest: { pct: 55, totalQuestions: 10, confidentErrors: 0 },
      failedRetests: 2,
    });
    expect(result.nextAction).toBe('escalate-modality');
    expect(result.en).toContain('Medication round case');
    expect(topic.escalationTarget?.id).toBe('case-1');
  });

  it('no retest yet means take the retest, not exit', () => {
    const result = evaluateRemediationExit(topic, {});
    expect(result).toMatchObject({ met: false, nextAction: 'take-retest' });
    expect(result.unmeasured).toHaveLength(5);
  });
});
