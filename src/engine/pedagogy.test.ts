import {
  MASTERY_GATE,
  currentMasteryGate,
  interleaveByTopic,
  levelMasteryGates,
  nextReviewForGrade,
  topicCount,
} from './pedagogy';
import type { CardReview } from '../agents/studyCoach';
import { difficultyFromEase, easeFromDifficulty } from './fsrsScheduler';

describe('interleaveByTopic', () => {
  const item = (id: string, topic: string) => ({ id, topic });
  const topicOf = (i: { topic: string }) => i.topic;

  it('alternates topics and preserves within-topic priority order', () => {
    const items = [
      item('a1', 'A'),
      item('a2', 'A'),
      item('a3', 'A'),
      item('b1', 'B'),
      item('b2', 'B'),
      item('c1', 'C'),
    ];
    const out = interleaveByTopic(items, topicOf);
    expect(out.map((i) => i.id)).toEqual(['a1', 'b1', 'c1', 'a2', 'b2', 'a3']);
    for (let i = 1; i < out.length; i += 1) {
      expect(out[i].topic).not.toBe(out[i - 1].topic);
    }
  });

  it('never loses or duplicates items, even when one topic dominates', () => {
    const items = [
      item('a1', 'A'),
      item('a2', 'A'),
      item('a3', 'A'),
      item('a4', 'A'),
      item('b1', 'B'),
    ];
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

describe('nextReviewForGrade (FSRS)', () => {
  const today = '2026-12-07';
  const prev: CardReview = {
    cardId: 'c1',
    ease: 2.5,
    intervalDays: 6,
    repetitions: 2,
    nextReviewDay: '2026-12-07',
    lastReviewedDay: '2026-12-01',
  };

  it('again lapses: due today, repetitions reset, ease drops', () => {
    const next = nextReviewForGrade(prev, 'c1', 'again', today);
    expect(next.intervalDays).toBe(0);
    expect(next.nextReviewDay).toBe(today);
    expect(next.repetitions).toBe(0);
    expect(next.lastReviewedDay).toBe(today);
    expect(next.ease).toBeLessThan(prev.ease);
  });

  it('hard < good < easy intervals, ease follows FSRS difficulty', () => {
    const hard = nextReviewForGrade(prev, 'c1', 'hard', today);
    const good = nextReviewForGrade(prev, 'c1', 'good', today);
    const easy = nextReviewForGrade(prev, 'c1', 'easy', today);
    expect(hard.intervalDays).toBeLessThan(good.intervalDays);
    expect(good.intervalDays).toBeLessThan(easy.intervalDays);
    expect(hard.repetitions).toBe(prev.repetitions + 1);
    expect(good.repetitions).toBe(prev.repetitions + 1);
    expect(easy.repetitions).toBe(prev.repetitions + 1);
    // Difficulty rises on hard, holds on good, falls to the floor on easy;
    // ease is derived from difficulty, so it moves the opposite way.
    expect(hard.ease).toBeLessThan(prev.ease);
    expect(good.ease).toBeCloseTo(prev.ease, 2);
    expect(easy.ease).toBeGreaterThan(prev.ease);
  });

  it('first review: again today, then hard < good < easy', () => {
    const again = nextReviewForGrade(undefined, 'c1', 'again', today);
    expect(again.nextReviewDay).toBe(today);
    expect(again.intervalDays).toBe(0);
    expect(again.repetitions).toBe(0);
    const hard = nextReviewForGrade(undefined, 'c1', 'hard', today);
    const good = nextReviewForGrade(undefined, 'c1', 'good', today);
    const easy = nextReviewForGrade(undefined, 'c1', 'easy', today);
    expect(hard.intervalDays).toBeGreaterThan(0);
    expect(hard.intervalDays).toBeLessThan(good.intervalDays);
    expect(good.intervalDays).toBeLessThan(easy.intervalDays);
    expect(good.repetitions).toBe(1);
  });

  it('a lapsed card relearns with hard < good < easy and keeps its difficulty', () => {
    const lapsed = nextReviewForGrade(prev, 'c1', 'again', today);
    const hard = nextReviewForGrade(lapsed, 'c1', 'hard', today);
    const good = nextReviewForGrade(lapsed, 'c1', 'good', today);
    const easy = nextReviewForGrade(lapsed, 'c1', 'easy', today);
    expect(hard.intervalDays).toBeLessThan(good.intervalDays);
    expect(good.intervalDays).toBeLessThan(easy.intervalDays);
    expect(good.repetitions).toBe(1);
    // The lapse raised difficulty, so relearning ease stays well below
    // the pre-lapse ease instead of resetting to a new card.
    expect(good.ease).toBeLessThan(prev.ease);
  });

  it('clamps ease and caps interval at 180 days', () => {
    const hot: CardReview = { ...prev, ease: 2.8, intervalDays: 170, repetitions: 9 };
    const easy = nextReviewForGrade(hot, 'c1', 'easy', today);
    expect(easy.ease).toBe(2.8);
    expect(easy.intervalDays).toBeLessThanOrEqual(180);
    const cold: CardReview = { ...prev, ease: 1.3 };
    expect(nextReviewForGrade(cold, 'c1', 'again', today).ease).toBeCloseTo(1.3, 2);
  });

  it('is deterministic: same inputs, same schedule (fuzz disabled)', () => {
    for (const grade of ['again', 'hard', 'good', 'easy'] as const) {
      expect(nextReviewForGrade(prev, 'c1', grade, today)).toEqual(
        nextReviewForGrade(prev, 'c1', grade, today),
      );
    }
  });

  it('ease and difficulty are exact inverses across their ranges', () => {
    expect(easeFromDifficulty(1)).toBe(2.8);
    expect(easeFromDifficulty(10)).toBe(1.3);
    expect(difficultyFromEase(2.8)).toBe(1);
    expect(difficultyFromEase(1.3)).toBe(10);
    for (const difficulty of [1, 2.8, 5, 7.5, 10]) {
      expect(difficultyFromEase(easeFromDifficulty(difficulty))).toBeCloseTo(difficulty, 10);
    }
    // Harder card (higher difficulty) always means lower ease.
    expect(easeFromDifficulty(8)).toBeLessThan(easeFromDifficulty(3));
  });
});

describe('levelMasteryGates', () => {
  const lessons = [
    ...Array.from({ length: 10 }, (_, i) => ({
      id: `L1-${i}`,
      level: 1,
      levelName: 'Foundations',
    })),
    ...Array.from({ length: 5 }, (_, i) => ({ id: `L2-${i}`, level: 2, levelName: 'Assessment' })),
  ];
  const quizSets = [
    { id: 'q1', level: 1 },
    { id: 'q2', level: 1 },
    { id: 'q3', level: 1 },
    { id: 'q4', level: 1 },
    { id: 'q5', level: 2 },
    { id: 'legacy' }, // no level: belongs to no gate
  ];
  const base = { lessons, quizSets, today: '2026-12-07' };

  it('reports not-started with honest missing pieces for a new learner', () => {
    const gates = levelMasteryGates({
      ...base,
      completedLessonIds: [],
      quizAttempts: [],
      reviewItems: [],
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
      reviewItems: [
        { setId: 'q1', dueDay: '2026-12-07' },
        { setId: 'q5', dueDay: '2026-12-01' },
      ],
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
      quizAttempts: [
        { setId: 'q1', pct: 40 },
        { setId: 'q2', pct: 60 },
      ],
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

  it('never rounds up over a gate: 79.6% lessons / 79.5 mean stays building', () => {
    const many = Array.from({ length: 250 }, (_, i) => ({
      id: `M-${i}`,
      level: 1,
      levelName: 'Foundations',
    }));
    const gates = levelMasteryGates({
      lessons: many,
      quizSets: [
        { id: 'q1', level: 1 },
        { id: 'q2', level: 1 },
      ],
      today: '2026-12-07',
      completedLessonIds: many.slice(0, 199).map((l) => l.id), // 79.6%
      quizAttempts: [
        { setId: 'q1', pct: 79 },
        { setId: 'q2', pct: 80 }, // mean 79.5
      ],
      reviewItems: [],
    });
    expect(gates[0].lessonCompletionPct).toBe(79);
    expect(gates[0].quizMeanPct).toBe(79);
    expect(gates[0].status).toBe('building');
  });

  it('clamps corrupt pct >100 and dedupes repeated lesson/set ids', () => {
    const gates = levelMasteryGates({
      lessons: [...lessons.slice(0, 10), lessons[0], lessons[0]],
      quizSets: [
        { id: 'q1', level: 1 },
        { id: 'q1', level: 1 },
        { id: 'q2', level: 1 },
      ],
      today: '2026-12-07',
      completedLessonIds: lessons.slice(0, 8).map((l) => l.id),
      quizAttempts: [{ setId: 'q1', pct: 150 }],
      reviewItems: [],
    });
    expect(gates[0].lessonsTotal).toBe(10);
    expect(gates[0].quizSetsTotal).toBe(2);
    expect(gates[0].quizMeanPct).toBe(100);
  });
});
