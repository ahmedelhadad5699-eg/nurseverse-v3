import {
  attemptRows,
  dayRows,
  lessonRows,
  mergeActivityDays,
  mergeLessonIds,
  mergeQuizAttempts,
  mergeReviewItems,
  mergeSnapshots,
  progressFingerprint,
  reviewRows,
} from './progressSync';
import type { QuizAttemptSnapshot, ReviewItemSnapshot } from './progressSync';

describe('lessonRows', () => {
  it('drops blanks and duplicates and keeps the order', () => {
    const rows = lessonRows('user-1', ['L1', ' L2 ', 'L1', '', '  ']);
    expect(rows).toEqual([
      { user_id: 'user-1', lesson_id: 'L1', completed_at: null },
      { user_id: 'user-1', lesson_id: 'L2', completed_at: null },
    ]);
  });

  it('stamps a completion time when one is given', () => {
    const rows = lessonRows('user-1', ['L1'], '2026-12-04T08:00:00.000Z');
    expect(rows[0].completed_at).toBe('2026-12-04T08:00:00.000Z');
  });
});

describe('dayRows', () => {
  it('accepts only YYYY-MM-DD days and carries the lesson count', () => {
    const rows = dayRows('user-1', ['2026-12-04', '2026-12-04', '4 Dec', ''], { '2026-12-04': 3 });
    expect(rows).toEqual([{ user_id: 'user-1', day: '2026-12-04', lessons: 3, minutes: 0 }]);
  });
});

describe('mergeLessonIds', () => {
  it('keeps everything finished on either side', () => {
    expect(mergeLessonIds(['L1', 'L2'], ['L2', 'L3'])).toEqual(['L1', 'L2', 'L3']);
  });

  it('never un-finishes a lesson when the account has none', () => {
    expect(mergeLessonIds(['L1'], [])).toEqual(['L1']);
  });

  it('keeps the account progress on a fresh device', () => {
    expect(mergeLessonIds([], ['L9'])).toEqual(['L9']);
  });
});

describe('mergeActivityDays', () => {
  it('unions and sorts the days', () => {
    expect(mergeActivityDays(['2026-12-02'], ['2026-12-01'])).toEqual(['2026-12-01', '2026-12-02']);
  });
});

describe('attemptRows', () => {
  const attempt: QuizAttemptSnapshot = {
    setId: 'dka-distinctive-presentations',
    score: 9,
    total: 12,
    dateISO: '2026-12-04T08:00:00.000Z',
    wrongQuestionIds: ['dka-q03'],
  };

  it('maps one attempt to one row', () => {
    expect(attemptRows('user-1', [attempt])).toEqual([
      {
        user_id: 'user-1',
        quiz_id: 'dka-distinctive-presentations',
        score: 9,
        total: 12,
        answers: { wrongQuestionIds: ['dka-q03'] },
        created_at: '2026-12-04T08:00:00.000Z',
      },
    ]);
  });

  it('drops blank, duplicate and impossible attempts', () => {
    const rows = attemptRows('user-1', [
      { ...attempt, setId: '  ' },
      { ...attempt, dateISO: '' },
      { ...attempt, total: 0 },
      attempt,
      { ...attempt, score: 5 },
    ]);
    expect(rows).toHaveLength(1);
    expect(rows[0].score).toBe(9);
  });

  it('clamps a score above the total', () => {
    const rows = attemptRows('user-1', [{ ...attempt, score: 99 }]);
    expect(rows[0].score).toBe(12);
  });
});

describe('reviewRows', () => {
  const item: ReviewItemSnapshot = {
    questionId: 'dka-q03',
    setId: 'dka-distinctive-presentations',
    misses: 2,
    streak: 1,
    dueDay: '2026-12-05',
    lastSeenDay: '2026-12-04',
  };

  it('maps one tracked question to one row', () => {
    expect(reviewRows('user-1', [item])).toEqual([
      {
        user_id: 'user-1',
        question_id: 'dka-q03',
        set_id: 'dka-distinctive-presentations',
        misses: 2,
        streak: 1,
        due_day: '2026-12-05',
        last_seen_day: '2026-12-04',
      },
    ]);
  });

  it('drops rows with no id, no set or a malformed day', () => {
    expect(
      reviewRows('user-1', [
        { ...item, questionId: '' },
        { ...item, setId: '' },
        { ...item, dueDay: '5 Dec' },
      ]),
    ).toEqual([]);
  });
});

describe('mergeQuizAttempts', () => {
  const older: QuizAttemptSnapshot = {
    setId: 'set-a',
    score: 5,
    total: 10,
    dateISO: '2026-12-01T08:00:00.000Z',
    wrongQuestionIds: [],
  };
  const newer: QuizAttemptSnapshot = { ...older, score: 9, dateISO: '2026-12-04T08:00:00.000Z' };

  it('keeps the newer attempt per set', () => {
    expect(mergeQuizAttempts([older], [newer])[0].score).toBe(9);
    expect(mergeQuizAttempts([newer], [older])[0].score).toBe(9);
  });

  it('keeps attempts that exist on only one side', () => {
    const other = { ...older, setId: 'set-b' };
    expect(mergeQuizAttempts([older], [other])).toHaveLength(2);
  });
});

describe('mergeReviewItems', () => {
  const base: ReviewItemSnapshot = {
    questionId: 'q1',
    setId: 'set-a',
    misses: 3,
    streak: 0,
    dueDay: '2026-12-04',
    lastSeenDay: '2026-12-03',
  };

  it('keeps the schedule from the most recent answer', () => {
    const local = { ...base, streak: 2, dueDay: '2026-12-08', lastSeenDay: '2026-12-05' };
    const merged = mergeReviewItems([base], [local]);
    expect(merged).toHaveLength(1);
    expect(merged[0].streak).toBe(2);
    expect(merged[0].dueDay).toBe('2026-12-08');
  });

  it('prefers the further-along schedule when both saw it the same day', () => {
    const local = { ...base, streak: 2, dueDay: '2026-12-08' };
    const remote = { ...base, streak: 1, dueDay: '2026-12-05' };
    expect(mergeReviewItems([local], [remote])[0].streak).toBe(2);
  });

  it('keeps questions that exist on only one side', () => {
    const other = { ...base, questionId: 'q2' };
    expect(mergeReviewItems([base], [other])).toHaveLength(2);
  });
});

describe('mergeSnapshots', () => {
  it('merges every part of progress, not only lessons', () => {
    const merged = mergeSnapshots(
      {
        completedLessonIds: ['L1'],
        activityDays: ['2026-12-01'],
        quizAttempts: [
          {
            setId: 's1',
            score: 4,
            total: 10,
            dateISO: '2026-12-01T08:00:00.000Z',
            wrongQuestionIds: ['q1'],
          },
        ],
        reviewItems: [
          {
            questionId: 'q1',
            setId: 's1',
            misses: 2,
            streak: 0,
            dueDay: '2026-12-01',
            lastSeenDay: '2026-12-01',
          },
        ],
      },
      {
        completedLessonIds: ['L2'],
        activityDays: ['2026-12-02'],
        quizAttempts: [
          {
            setId: 's1',
            score: 9,
            total: 10,
            dateISO: '2026-12-04T08:00:00.000Z',
            wrongQuestionIds: [],
          },
        ],
        reviewItems: [
          {
            questionId: 'q1',
            setId: 's1',
            misses: 2,
            streak: 1,
            dueDay: '2026-12-07',
            lastSeenDay: '2026-12-04',
          },
        ],
      },
    );
    expect(merged.completedLessonIds).toEqual(['L1', 'L2']);
    expect(merged.activityDays).toEqual(['2026-12-01', '2026-12-02']);
    expect(merged.quizAttempts?.[0].score).toBe(9);
    expect(merged.reviewItems?.[0].dueDay).toBe('2026-12-07');
  });

  it('keeps local progress when the account has none', () => {
    const local = {
      completedLessonIds: ['L1'],
      activityDays: ['2026-12-01'],
      quizAttempts: [
        {
          setId: 's1',
          score: 4,
          total: 10,
          dateISO: '2026-12-01T08:00:00.000Z',
          wrongQuestionIds: [],
        },
      ],
      reviewItems: [
        {
          questionId: 'q1',
          setId: 's1',
          misses: 1,
          streak: 0,
          dueDay: '2026-12-01',
          lastSeenDay: '2026-12-01',
        },
      ],
    };
    const merged = mergeSnapshots(local, { completedLessonIds: [], activityDays: [] });
    expect(merged.quizAttempts).toHaveLength(1);
    expect(merged.reviewItems).toHaveLength(1);
  });
});

describe('progressFingerprint', () => {
  it('is order-insensitive and changes with progress', () => {
    const a = { completedLessonIds: ['L2', 'L1'], activityDays: ['2026-12-02', '2026-12-01'] };
    const b = { completedLessonIds: ['L1', 'L2'], activityDays: ['2026-12-01', '2026-12-02'] };
    expect(progressFingerprint(a)).toBe(progressFingerprint(b));
    expect(progressFingerprint({ ...b, completedLessonIds: ['L1'] })).not.toBe(
      progressFingerprint(b),
    );
  });
});
