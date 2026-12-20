import {
  LEVEL_REQUIREMENTS,
  MASTERY_LEVEL_LABELS,
  attemptValue,
  estimateAllTopics,
  estimateTopicMastery,
  forecastDecay,
  nextBestAction,
  rankNextBestActions,
} from './masteryLoop';
import type { TopicAttempt } from './masteryLoop';
import type { AnswerConfidence } from './confidence';

const NOW = '2026-12-10T12:00:00.000Z';
const TODAY = '2026-12-10';

let seq = 0;
function attempt(
  topicId: string,
  day: string,
  correct: boolean,
  confidence: AnswerConfidence | null = 'sure',
  questionId?: string,
  hour = 9,
): TopicAttempt {
  seq += 1;
  return {
    topicId,
    questionId: questionId ?? `${topicId}-q${seq}`,
    correct,
    confidence,
    atISO: `${day}T${String(hour).padStart(2, '0')}:00:00.000Z`,
    day,
  };
}

/** `perDay` distinct sure-correct answers on each given day. */
function spacedSuccess(
  topicId: string,
  days: string[],
  perDay: number,
  confidence: AnswerConfidence | null = 'sure',
): TopicAttempt[] {
  const out: TopicAttempt[] = [];
  for (const day of days) {
    for (let i = 0; i < perDay; i += 1) out.push(attempt(topicId, day, true, confidence));
  }
  return out;
}

const MASTERED_DAYS = ['2026-12-04', '2026-12-07', '2026-12-10'];

describe('attemptValue', () => {
  it('prices calibration into evidence: guessed correct is fragile, sure wrong is worst', () => {
    expect(attemptValue(true, 'sure')).toBe(1);
    expect(attemptValue(true, 'unsure')).toBeLessThan(1);
    expect(attemptValue(true, 'guessing')).toBeLessThan(attemptValue(true, 'unsure'));
    // Rating is optional and must never block mastery.
    expect(attemptValue(true, null)).toBeGreaterThan(attemptValue(true, 'unsure'));
    expect(attemptValue(false, 'sure')).toBeLessThan(0);
    expect(attemptValue(false, 'unsure')).toBe(0);
    expect(attemptValue(false, null)).toBe(0);
  });
});

describe('estimateTopicMastery — honest evidence', () => {
  it('claims nothing for an unseen topic', () => {
    const state = estimateTopicMastery('sepsis', [], NOW);
    expect(state.level).toBe('unseen');
    expect(state.attempts).toBe(0);
    expect(state.accuracyPct).toBeNull();
    expect(state.calibrationScorePct).toBeNull();
    expect(state.decay.reviewDueDay).toBeNull();
    expect(nextBestAction(state, NOW).kind).toBe('start-topic');
  });

  it('shrinks a single correct answer toward chance instead of claiming 100%', () => {
    const state = estimateTopicMastery('sepsis', [attempt('sepsis', TODAY, true)], NOW);
    expect(state.level).toBe('novice');
    expect(state.estimatePct).toBeLessThan(50);
    expect(state.evidenceConfidence).toBe('low');
  });

  it('excludes invalid, future-dated, and other-topic attempts, without mutating input', () => {
    const attempts: TopicAttempt[] = [
      attempt('sepsis', TODAY, true),
      { topicId: 'sepsis', correct: true, atISO: 'not-a-date' },
      attempt('sepsis', '2026-12-11', true), // future
      attempt('ecg', TODAY, true),
    ];
    const snapshot = attempts.map((a) => a.atISO);
    const state = estimateTopicMastery('sepsis', attempts, NOW);
    expect(state.attempts).toBe(1);
    expect(state.excludedAttempts).toBe(3);
    expect(attempts.map((a) => a.atISO)).toEqual(snapshot);
  });

  it('caps same-day cramming at developing however high the estimate', () => {
    const crammed = spacedSuccess('sepsis', [TODAY], 20);
    const state = estimateTopicMastery('sepsis', crammed, NOW);
    expect(state.estimatePct).toBeGreaterThanOrEqual(80);
    expect(state.spacedSuccessDays).toBe(1);
    expect(state.level).toBe('developing');
    expect(state.nextLevel).toBe('proficient');
    expect(state.missingForNextLevel.join(' ')).toContain('separate day');
    expect(state.missingForNextLevelAr.length).toBeGreaterThan(0);
    // The honest next step is spacing, not more questions today.
    const action = nextBestAction(state, NOW);
    expect(action.kind).toBe('return-tomorrow');
    expect(action.dueDay).toBe('2026-12-11');
  });

  it('awards mastered only for spaced, varied, confident success', () => {
    const state = estimateTopicMastery('sepsis', spacedSuccess('sepsis', MASTERED_DAYS, 5), NOW);
    expect(state.level).toBe('mastered');
    expect(state.attempts).toBe(15);
    expect(state.spacedSuccessDays).toBe(3);
    expect(state.distinctQuestions).toBe(15);
    expect(state.evidenceConfidence).toBe('high');
    expect(state.nextLevel).toBeNull();
    expect(state.missingForNextLevel).toEqual([]);
    // Spacing lengthened the retention half-life beyond the base.
    expect(state.decay.halfLifeDays).toBe(28);
    const action = nextBestAction(state, NOW);
    expect(action.kind).toBe('maintain');
    expect(action.dueDay).toBe(state.decay.reviewDueDay);
    expect(action.dueDay > TODAY).toBe(true);
  });

  it('does not master guessed-correct answers, and scores their calibration low', () => {
    const guessed = spacedSuccess('sepsis', MASTERED_DAYS, 4, 'guessing');
    const state = estimateTopicMastery('sepsis', guessed, NOW);
    expect(state.level).not.toBe('mastered');
    expect(state.level).not.toBe('proficient');
    // A day of pure guesses is not a spaced-success day.
    expect(state.spacedSuccessDays).toBe(0);
    expect(state.calibration.fragileCorrect).toBe(12);
    expect(state.calibrationScorePct).toBe(40);
  });

  it('lets unsure-but-correct reach proficient, and unrated reach mastered', () => {
    const unsure = estimateTopicMastery(
      'sepsis',
      spacedSuccess('sepsis', MASTERED_DAYS, 4, 'unsure'),
      NOW,
    );
    expect(unsure.level).toBe('proficient');

    const unrated = estimateTopicMastery(
      'sepsis',
      spacedSuccess('sepsis', MASTERED_DAYS, 5, null),
      NOW,
    );
    expect(unrated.level).toBe('mastered');
    expect(unrated.calibrationScorePct).toBeNull(); // nothing rated, nothing invented
  });

  it('blocks proficient/mastered on an unresolved confident error until corrected', () => {
    const base = spacedSuccess('sepsis', MASTERED_DAYS, 5);
    const withError = [...base, attempt('sepsis', TODAY, false, 'sure', 'sepsis-trap', 11)];
    const blocked = estimateTopicMastery('sepsis', withError, NOW);
    expect(blocked.unresolvedConfidentError).toBe(true);
    expect(blocked.level).toBe('developing');
    expect(nextBestAction(blocked, NOW).kind).toBe('fix-misconception');

    const corrected = [...withError, attempt('sepsis', TODAY, true, 'sure', 'sepsis-trap-2', 11)];
    // Same hour as the error: a solid answer at/after it resolves it only
    // when strictly later, so use a later timestamp explicitly.
    corrected[corrected.length - 1] = {
      ...corrected[corrected.length - 1],
      atISO: '2026-12-10T11:30:00.000Z',
    };
    const resolved = estimateTopicMastery('sepsis', corrected, NOW);
    expect(resolved.unresolvedConfidentError).toBe(false);
    expect(['proficient', 'mastered']).toContain(resolved.level);
  });

  it('discounts repeats of the same question and refuses variety credit for them', () => {
    const repeats: TopicAttempt[] = [];
    for (const day of MASTERED_DAYS) {
      for (let i = 0; i < 5; i += 1) {
        repeats.push(attempt('sepsis', day, true, 'sure', 'sepsis-only-question'));
      }
    }
    const state = estimateTopicMastery('sepsis', repeats, NOW);
    expect(state.attempts).toBe(15);
    expect(state.distinctQuestions).toBe(1);
    expect(state.level).toBe('novice');
    expect(state.estimatePct).toBeLessThan(
      estimateTopicMastery('sepsis', spacedSuccess('sepsis', MASTERED_DAYS, 5), NOW).estimatePct,
    );
  });

  it('counts a spaced-success day only when the day was mostly right', () => {
    const attempts = [
      attempt('sepsis', '2026-12-08', true),
      attempt('sepsis', '2026-12-08', false, 'unsure'),
      attempt('sepsis', '2026-12-08', false, 'unsure'), // 33% day: no credit
      attempt('sepsis', '2026-12-09', true),
      attempt('sepsis', '2026-12-09', true),
      attempt('sepsis', '2026-12-09', false, 'unsure'), // 66% day: credit
    ];
    const state = estimateTopicMastery('sepsis', attempts, NOW);
    expect(state.activeDays).toBe(2);
    expect(state.spacedSuccessDays).toBe(1);
  });

  it('weights a recent miss more than an old miss (recency)', () => {
    const correctOldMissRecent = [
      ...spacedSuccess('sepsis', ['2026-11-20'], 9),
      attempt('sepsis', TODAY, false, 'unsure'),
    ];
    const missOldCorrectRecent = [
      attempt('sepsis', '2026-11-20', false, 'unsure'),
      ...spacedSuccess('sepsis', [TODAY], 9),
    ];
    const a = estimateTopicMastery('sepsis', correctOldMissRecent, NOW);
    const b = estimateTopicMastery('sepsis', missOldCorrectRecent, NOW);
    expect(a.accuracyPct).toBe(b.accuracyPct); // same raw record…
    expect(a.estimate).toBeLessThan(b.estimate); // …different recency
    expect(a.weightedAccuracyPct!).toBeLessThan(b.weightedAccuracyPct!);
  });

  it('floors percentages and keeps bilingual labels/reasons', () => {
    const state = estimateTopicMastery(
      'sepsis',
      [
        attempt('sepsis', TODAY, true),
        attempt('sepsis', TODAY, true),
        attempt('sepsis', TODAY, false, 'unsure'),
      ],
      NOW,
    );
    expect(state.accuracyPct).toBe(66); // 2/3 floored, never 67
    expect(state.reasons.length).toBeGreaterThan(0);
    expect(state.reasonsAr.length).toBe(state.reasons.length);
    for (const label of Object.values(MASTERY_LEVEL_LABELS)) {
      expect(label.en.length).toBeGreaterThan(0);
      expect(label.ar.length).toBeGreaterThan(0);
    }
    expect(LEVEL_REQUIREMENTS.mastered.minSpacedSuccessDays).toBeGreaterThanOrEqual(3);
  });
});

describe('decay forecast', () => {
  it('forecasts a mastered topic fading through the levels with no practice', () => {
    const attempts = spacedSuccess('sepsis', MASTERED_DAYS, 5);
    const forecast = forecastDecay('sepsis', attempts, NOW, [60, 7, 7, -1, 30]);
    expect(forecast.points.map((p) => p.daysFromNow)).toEqual([7, 30, 60]);
    const pcts = forecast.points.map((p) => p.estimatePct);
    expect(pcts[0]).toBeGreaterThan(pcts[1]);
    expect(pcts[1]).toBeGreaterThan(pcts[2]);
    expect(forecast.points[0].level).toBe('mastered');
    expect(forecast.points[2].level).not.toBe('mastered');
    expect(forecast.reviewDueDay).not.toBeNull();
    expect(forecast.daysUntilReview!).toBeGreaterThan(7);
    expect(forecast.daysUntilReview!).toBeLessThanOrEqual(30);
  });

  it('already-decayed evidence reads lower than the same evidence fresh', () => {
    const fresh = estimateTopicMastery('sepsis', spacedSuccess('sepsis', MASTERED_DAYS, 5), NOW);
    const stale = estimateTopicMastery(
      'sepsis',
      spacedSuccess('sepsis', ['2026-11-10', '2026-11-13', '2026-11-16'], 5),
      NOW,
    );
    expect(stale.level).not.toBe('mastered');
    expect(stale.estimate).toBeLessThan(fresh.estimate);
    expect(stale.decay.estimateIn30DaysPct).toBeLessThan(stale.estimatePct);
    expect(stale.daysSinceLastAttempt).toBe(24);
  });

  it('asks for spaced review when proven knowledge is about to fade', () => {
    const ageing = spacedSuccess('sepsis', ['2026-11-19', '2026-11-22', '2026-11-25'], 5);
    const state = estimateTopicMastery('sepsis', ageing, NOW);
    expect(state.level).toBe('mastered');
    expect(state.decay.daysUntilReview!).toBeLessThanOrEqual(7);
    expect(nextBestAction(state, NOW).kind).toBe('spaced-review');
  });
});

describe('nextBestAction', () => {
  it('sends low recent accuracy back to the lesson before more quizzing', () => {
    const attempts = [
      attempt('sepsis', TODAY, true, 'unsure'),
      attempt('sepsis', TODAY, true, 'unsure'),
      attempt('sepsis', TODAY, false, 'unsure'),
      attempt('sepsis', TODAY, false, 'unsure'),
      attempt('sepsis', TODAY, false, 'guessing'),
      attempt('sepsis', TODAY, false, 'guessing'),
    ];
    const state = estimateTopicMastery('sepsis', attempts, NOW);
    expect(nextBestAction(state, NOW).kind).toBe('relearn');
  });

  it('prioritises retrieval practice when correct answers are mostly guesses', () => {
    const attempts = [
      attempt('sepsis', TODAY, true, 'guessing'),
      attempt('sepsis', TODAY, true, 'guessing'),
      attempt('sepsis', TODAY, true, 'guessing'),
      attempt('sepsis', TODAY, true, 'sure'),
      attempt('sepsis', TODAY, true, 'sure'),
      attempt('sepsis', TODAY, false, 'unsure'),
    ];
    const state = estimateTopicMastery('sepsis', attempts, NOW);
    expect(nextBestAction(state, NOW).kind).toBe('retrieval-practice');
  });

  it('asks for different questions when only variety is missing', () => {
    const attempts: TopicAttempt[] = [];
    for (const day of ['2026-12-09', TODAY]) {
      for (let i = 0; i < 4; i += 1) {
        attempts.push(attempt('sepsis', day, true, 'sure', `sepsis-variety-${i}`));
      }
    }
    const state = estimateTopicMastery('sepsis', attempts, NOW);
    expect(state.distinctQuestions).toBe(4);
    const action = nextBestAction(state, NOW);
    expect(action.kind).toBe('new-questions');
    expect(action.targetQuestions).toBe(1);
  });

  it('asks for more practice when attempt count is the gap, in both languages', () => {
    const state = estimateTopicMastery(
      'sepsis',
      [attempt('sepsis', TODAY, true), attempt('sepsis', TODAY, true)],
      NOW,
    );
    const action = nextBestAction(state, NOW);
    expect(action.kind).toBe('practice-more');
    expect(action.reasonEn.length).toBeGreaterThan(10);
    expect(action.reasonAr.length).toBeGreaterThan(10);
  });
});

describe('estimateAllTopics / rankNextBestActions', () => {
  it('includes requested unseen topics first, then attempted topics', () => {
    const attempts = spacedSuccess('ecg', MASTERED_DAYS, 5);
    const states = estimateAllTopics(attempts, NOW, ['sepsis', 'ecg']);
    expect(states.map((s) => s.topicId)).toEqual(['sepsis', 'ecg']);
    expect(states[0].level).toBe('unseen');
    expect(states[1].level).toBe('mastered');
  });

  it('ranks a confident error first and maintenance last, deterministically', () => {
    const attempts = [
      ...spacedSuccess('mastered-topic', MASTERED_DAYS, 5),
      ...spacedSuccess('trap-topic', MASTERED_DAYS, 5),
      attempt('trap-topic', TODAY, false, 'sure', 'trap-q', 11),
    ];
    const states = estimateAllTopics(attempts, NOW, ['new-topic']);
    const ranked = rankNextBestActions(states, NOW);
    expect(ranked.map((a) => a.kind)).toEqual(['fix-misconception', 'start-topic', 'maintain']);
    expect(rankNextBestActions(states, NOW, { limit: 1 })).toHaveLength(1);
    expect(rankNextBestActions(states, NOW)).toEqual(ranked);
  });

  it('honours option overrides without letting them bypass level gates', () => {
    // No shrinkage: one correct answer estimates 100%…
    const state = estimateTopicMastery('sepsis', [attempt('sepsis', TODAY, true)], NOW, {
      priorStrength: 0,
    });
    expect(state.estimatePct).toBe(100);
    // …but the level still refuses to call that mastery.
    expect(state.level).toBe('novice');
  });
});
