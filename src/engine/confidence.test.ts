import {
  calibrationSummary,
  classifyConfidence,
  confidenceFeedback,
  confidentErrorIds,
  fragileQuestionIds,
} from './confidence';
import type { RatedAnswer } from './confidence';

const rated = (
  questionId: string,
  confidence: RatedAnswer['confidence'],
  correct: boolean,
): RatedAnswer => ({ questionId, confidence, correct });

describe('classifyConfidence', () => {
  it('names the two hidden states a score alone cannot show', () => {
    expect(classifyConfidence('sure', false)).toBe('confident-error');
    expect(classifyConfidence('guessing', true)).toBe('fragile-correct');
    expect(classifyConfidence('unsure', false)).toBe('aware-gap');
    expect(classifyConfidence('guessing', false)).toBe('aware-gap');
    expect(classifyConfidence('unsure', true)).toBe('building');
    expect(classifyConfidence('sure', true)).toBe('solid');
  });
});

describe('confidenceFeedback', () => {
  it('is bilingual for every outcome and only sends gaps to review', () => {
    for (const confidence of ['guessing', 'unsure', 'sure'] as const) {
      for (const correct of [true, false]) {
        const feedback = confidenceFeedback(confidence, correct);
        expect(feedback.en.length).toBeGreaterThan(10);
        expect(feedback.ar.length).toBeGreaterThan(10);
        expect(feedback.needsReview).toBe(!correct || confidence === 'guessing');
      }
    }
  });
});

describe('calibrationSummary', () => {
  it('shows nothing invented when the learner rated nothing', () => {
    const summary = calibrationSummary([]);
    expect(summary.rated).toBe(0);
    expect(summary.sureAccuracyPct).toBeNull();
    expect(summary.guessingAccuracyPct).toBeNull();
    expect(summary.guidanceEn).toBeNull();
    expect(summary.guidanceAr).toBeNull();
  });

  it('counts real rated answers and floors accuracy percentages', () => {
    const summary = calibrationSummary([
      rated('q1', 'sure', false), // confident error
      rated('q2', 'sure', true),
      rated('q3', 'sure', true), // sure accuracy 2/3 = 66, not 67
      rated('q4', 'guessing', true), // fragile
      rated('q5', 'unsure', false), // aware gap
      rated('q6', 'unsure', true), // building
    ]);
    expect(summary).toMatchObject({
      rated: 6,
      confidentErrors: 1,
      fragileCorrect: 1,
      awareGaps: 1,
      building: 1,
      solid: 2,
      sureAccuracyPct: 66,
      guessingAccuracyPct: 100,
    });
    // Confident errors outrank every other next step.
    expect(summary.guidanceEn).toContain('confident error');
    expect(summary.guidanceAr).toBeTruthy();
  });

  it('prioritises fragile-correct guidance when there are no confident errors', () => {
    const summary = calibrationSummary([rated('q1', 'guessing', true), rated('q2', 'sure', true)]);
    expect(summary.guidanceEn).toContain('guess');
    expect(summary.sureAccuracyPct).toBe(100);
  });
});

describe('question id selectors', () => {
  it('selects exactly the fragile and confident-error questions', () => {
    const answers = [
      rated('a', 'guessing', true),
      rated('b', 'sure', false),
      rated('c', 'sure', true),
      rated('d', 'guessing', false),
    ];
    expect(fragileQuestionIds(answers)).toEqual(['a']);
    expect(confidentErrorIds(answers)).toEqual(['b']);
  });
});
