/**
 * Persisted remediation progress: legacy/corrupt payloads sanitize to
 * honest learner marks only, unmarking removes, and an exit snapshot
 * keeps unmeasured inputs absent so exit stays blocked.
 */
import { buildRemediationPlan, evaluateRemediationExit } from './remediation';
import {
  applyRemediationExitSnapshot,
  applyRemediationStepMark,
  markedStepCount,
  sanitizeRemediationProgress,
} from './remediationProgress';

const AT = '2026-12-10T10:00:00.000Z';

describe('sanitizeRemediationProgress', () => {
  it('legacy / missing / non-object fields load as empty', () => {
    expect(sanitizeRemediationProgress(undefined)).toEqual({});
    expect(sanitizeRemediationProgress(null)).toEqual({});
    expect(sanitizeRemediationProgress('junk')).toEqual({});
    expect(sanitizeRemediationProgress([])).toEqual({});
  });

  it('keeps learner marks, drops unknown topics/steps and non-learner sources', () => {
    const cleaned = sanitizeRemediationProgress({
      'medication-safety': {
        steps: {
          relearn: { completedAtISO: AT, source: 'learner-marked' },
          retest: { completedAtISO: AT, source: 'verified' },
          bogus: { completedAtISO: AT, source: 'learner-marked' },
          'guided-questions': { completedAtISO: 'not-a-date', source: 'learner-marked' },
        },
        startedAtISO: AT,
        updatedAtISO: AT,
      },
      'not-a-competency': {
        steps: { relearn: { completedAtISO: AT, source: 'learner-marked' } },
      },
      assessment: { steps: {} },
    });
    expect(Object.keys(cleaned)).toEqual(['medication-safety']);
    expect(Object.keys(cleaned['medication-safety']!.steps)).toEqual(['relearn']);
  });

  it('drops partial/out-of-range exit inputs instead of inventing zeros', () => {
    const cleaned = sanitizeRemediationProgress({
      assessment: {
        steps: {},
        exitSnapshot: {
          recordedAtISO: AT,
          retest: { pct: 90, totalQuestions: 10 }, // no confidentErrors: unknown, not 0
          masteryAfterPct: 140,
          dueReviewRemaining: 2,
          spacedRechecksPassed: -1,
        },
      },
    });
    expect(cleaned.assessment?.exitSnapshot).toEqual({
      recordedAtISO: AT,
      dueReviewRemaining: 2,
    });
  });
});

describe('apply marks and snapshots', () => {
  it('marks, unmarks, and removes the topic when nothing remains', () => {
    const marked = applyRemediationStepMark({}, 'assessment', 'relearn', AT);
    expect(markedStepCount(marked.assessment)).toBe(1);
    expect(marked.assessment?.steps.relearn).toEqual({
      completedAtISO: AT,
      source: 'learner-marked',
    });
    const unmarked = applyRemediationStepMark(marked, 'assessment', 'relearn', AT, false);
    expect(unmarked).toEqual({});
    // Invalid input is a no-op (same reference).
    expect(applyRemediationStepMark(marked, 'assessment', 'relearn', 'junk')).toBe(marked);
  });

  it('an exit snapshot with nothing measured is ignored', () => {
    expect(applyRemediationExitSnapshot({}, 'assessment', {}, AT)).toEqual({});
    const saved = applyRemediationExitSnapshot(
      {},
      'assessment',
      { dueReviewRemaining: 0, masteryAfterPct: 75 },
      AT,
    );
    expect(saved.assessment?.exitSnapshot).toEqual({
      dueReviewRemaining: 0,
      masteryAfterPct: 75,
      recordedAtISO: AT,
    });
  });

  it('restored snapshot still blocks exit on unmeasured criteria', () => {
    const plan = buildRemediationPlan({
      evidence: [
        {
          id: 'e1',
          competencyId: 'assessment',
          source: 'question',
          sourceId: 'set-1',
          atISO: AT,
          score: 0.4,
          weight: 0.8,
          note: 'Practice set',
        },
      ],
      nowISO: AT,
      today: '2026-12-10',
    });
    const topic = plan.topics.find((t) => t.competencyId === 'assessment');
    expect(topic).toBeDefined();
    const saved = applyRemediationExitSnapshot(
      {},
      'assessment',
      { dueReviewRemaining: 0, masteryAfterPct: 75 },
      AT,
    );
    const restored = sanitizeRemediationProgress(JSON.parse(JSON.stringify(saved)));
    const evaluation = evaluateRemediationExit(topic!, restored.assessment!.exitSnapshot!);
    expect(evaluation.met).toBe(false);
    expect(evaluation.unmeasured).toContain('retest-threshold');
    expect(evaluation.satisfied).toEqual(expect.arrayContaining(['no-due-review', 'out-of-weak']));
  });
});
