import {
  MASTERY_GATE,
  currentMasteryGate,
  interleaveByTopic,
  levelMasteryGates,
  nextReviewForGrade,
  topicCount,
} from './pedagogy';
import type { CardReview } from '../agents/studyCoach';

describe('interleaveByTopic', () => {
  const item = (id: string, topic: string) => ({ id, topic });
  const topicOf = (i: { topic: string }) => i.topic;

  it('alternates topics and preserves within-topic priority order', () => {
    const items = [
      item('a1', 'A'), item('a2', 'A'), item('a3', 'A'),
      item('b1', 'B'), item('b2', 'B'),
      item('c1', 'C'),
    ];
    const out = interleaveByTopic(items, topicOf);
    expect(out.map((i) => i.id)).toEqual(['a1', 'b1', 'c1', 'a2', 'b2', 'a3']);
    for (let i = 1; i < out.length; i += 1) {
      expect(out[i].topic).not.toBe(out[i - 1].topic);
    }
  });

  it('never loses or duplicates items, even when one topic dominates', () => {
    const items = [item('a1', 'A'), item('a2', 'A'), item('a3', 'A'), item('a4', 'A'), item('b1', 'B')];
    const out = interleaveByTopic(items, topicOf);
    expect(out.map((i) => i.id).sort()).toEqual(['a1', 'a2', 'a3', 'a4', 'b1']);
    // The single B is used to break up the A block as early as possible.
    expect(out[1].id).toBe('b1');
  });

  it('handles empty and single-topic input', () => {
    expect(interleaveByTopic([], topicOf)).toEqual([]);
    const one = [item('a1', 'A'), item('a2', 'A')];
    expect(interleaveByTopic(one, topicOf).map((i) => i.id)).toEqual(['a1', 'a2']);
    expect(topicCount(one, topicOf)).toBe(1);
  });
});

describe('nextReviewForGrade (graded SM-2)', () => {
  const today = '2026-12-07';
  const prev: CardReview = {
    cardId: 'c1', ease: 2.5, intervalDays: 6, repetitions: 2,
    nextReviewDay: '2026-12-07', lastReviewedDay: '2026-12-01',
  };

  it('again lapses: due today, repetitions reset, ease drops', () => {
    const next = nextReviewForGrade(prev, 'c1', 'again', today);
    expect(next.intervalDays).toBe(0);
    expect(next.nextReviewDay).toBe(today);
    expect(next.repetitions).toBe(0);
    expect(next.ease).toBeCloseTo(2.3);
  });

  it('hard grows slowly, good by ease, easy fastest', () => {
    const hard = nextReviewForGrade(prev, 'c1', 'hard', today);
    const good = nextReviewForGrade(prev, 'c1', 'good', today);
    const easy = nextReviewForGrade(prev, 'c1', 'easy', today);
    expect(hard.intervalDays).toBe(7); // round(6 × 1.2)
    expect(good.intervalDays).toBe(15); // round(6 × 2.5)
    expect(easy.intervalDays).toBeGreaterThan(good.intervalDays);
    expect(hard.ease).toBeLessThan(prev.ease);
    expect(good.ease).toBe(prev.ease);
    expect(easy.ease).toBeGreaterThan(prev.ease);
    expect(good.nextReviewDay).toBe('2026-12-22');
  });

  it('first review: hard/good come back tomorrow, easy in 4 days, again today', () => {
    expect(nextReviewForGrade(undefined, 'c1', 'hard', today).intervalDays).toBe(1);
    expect(nextReviewForGrade(undefined, 'c1', 'good', today).intervalDays).toBe(1);
    expect(nextReviewForGrade(undefined, 'c1', 'easy', today).intervalDays).toBe(4);
    expect(nextReviewForGrade(undefined, 'c1', 'again', today).nextReviewDay).toBe(today);
  });

  it('clamps ease and caps interval', () => {
    const hot: CardReview = { ...prev, ease: 2.8, intervalDays: 170, repetitions: 9 };
    const easy = nextReviewForGrade(hot, 'c1', 'easy', today);
    expect(easy.ease).toBe(2.8);
    expect(easy.intervalDays).toBeLessThanOrEqual(180);
    const cold: CardReview = { ...prev, ease: 1.3 };
    expect(nextReviewForGrade(cold, 'c1', 'again', today).ease).toBe(1.3);
  });
});

describe('levelMasteryGates', () => {
  const lessons = [
    ...Array.from({ length: 10 }, (_, i) => ({ id: `L1-${i}`, level: 1, levelName: 'Foundations' })),
    ...Array.from({ length: 5 }, (_, i) => ({ id: `L2-${i}`, level: 2, levelName: 'Assessment' })),
  ];
  const quizSets = [
    { id: 'q1', level: 1 }, { id: 'q2', level: 1 }, { id: 'q3', level: 1 }, { id: 'q4', level: 1 },
    { id: 'q5', level: 2 },
    { id: 'legacy' }, // no level: belongs to no gate
  ];
  const base = { lessons, quizSets, today: '2026-12-07' };

  it('reports not-started with honest missing pieces for a new learner', () => {
    const gates = levelMasteryGates({
      ...base, completedLessonIds: [], quizAttempts: [], reviewItems: [],
    });
    expect(gates).toHaveLength(2);
    expect(gates[0].status).toBe('not-started');
    expect(gates[0].quizMeanPct).toBeNull();
    expect(gates[0].missing.length).toBeGreaterThan(0);
    expect(currentMasteryGate(gates)?.level).toBe(1);
  });

  it('marks a level ready only when lessons, coverage and mean all pass', () => {
    const gates = levelMasteryGates({
      ...base,
      completedLessonIds: lessons.slice(0, 8).map((l) => l.id), // 80%
      quizAttempts: [
        { setId: 'q1', pct: 90 },
        { setId: 'q2', pct: 70 }, // coverage 50%, mean 80%
      ],
      reviewItems: [{ setId: 'q1', dueDay: '2026-12-07' }, { setId: 'q5', dueDay: '2026-12-01' }],
    });
    expect(gates[0].status).toBe('ready');
    expect(gates[0].missing).toEqual([]);
    expect(gates[0].dueReviewCount).toBe(1);
    expect(gates[1].dueReviewCount).toBe(1);
    expect(currentMasteryGate(gates)?.level).toBe(2);
  });

  it('a low quiz mean keeps the gate building even with lessons done', () => {
    const gates = levelMasteryGates({
      ...base,
      completedLessonIds: lessons.slice(0, 10).map((l) => l.id),
      quizAttempts: [{ setId: 'q1', pct: 40 }, { setId: 'q2', pct: 60 }],
      reviewItems: [],
    });
    expect(gates[0].status).toBe('building');
    expect(gates[0].quizMeanPct).toBe(50);
    expect(gates[0].missing.join(' ')).toContain(`${MASTERY_GATE.quizMeanPct}%`);
  });

  it('future review items are not counted as due', () => {
    const gates = levelMasteryGates({
      ...base,
      completedLessonIds: [],
      quizAttempts: [],
      reviewItems: [{ setId: 'q1', dueDay: '2026-12-20' }],
    });
    expect(gates[0].dueReviewCount).toBe(0);
  });
});
