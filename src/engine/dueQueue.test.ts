import { buildDueQueue, DUE_KIND_LABELS } from './dueQueue';
import type { DueQueueInput } from './dueQueue';

const TODAY = '2026-12-10';

const input = (): DueQueueInput => ({
  reviewItems: {
    'q-confident': {
      questionId: 'q-confident',
      setId: 'set-1',
      misses: 1,
      streak: 0,
      dueDay: '2026-12-10',
      lastSeenDay: '2026-12-09',
    },
    'q-overdue': {
      questionId: 'q-overdue',
      setId: 'set-1',
      misses: 3,
      streak: 0,
      dueDay: '2026-11-20',
      lastSeenDay: '2026-11-19',
    },
    'q-future': {
      questionId: 'q-future',
      setId: 'set-1',
      misses: 1,
      streak: 1,
      dueDay: '2026-12-17',
      lastSeenDay: '2026-12-10',
    },
    'q-fragile': {
      questionId: 'q-fragile',
      setId: 'set-2',
      misses: 0,
      streak: 0,
      dueDay: '2026-12-10',
      lastSeenDay: '2026-12-09',
    },
  },
  ratedAnswers: [
    { questionId: 'q-confident', confidence: 'sure', correct: false },
    { questionId: 'q-fragile', confidence: 'guessing', correct: true },
  ],
  cardReviews: {
    'card-1': {
      cardId: 'card-1',
      ease: 2.3,
      intervalDays: 0,
      repetitions: 0,
      nextReviewDay: '2026-12-08',
      lastReviewedDay: '2026-12-08',
    },
  },
  flashcards: [
    {
      cardId: 'card-1',
      deckId: 'deck-1',
      titleEn: 'Normal potassium range',
      titleAr: 'المعدل الطبيعي للبوتاسيوم',
    },
    { cardId: 'card-new', deckId: 'deck-1', titleEn: 'Never reviewed card' },
  ],
  simulationProgress: {
    sepsis: {
      attempts: 1,
      bestScore: 40,
      bestMaxScore: 100,
      lastScore: 40,
      lastMaxScore: 100,
      lastOutcome: 'deteriorating',
      lastCompletedAtISO: '2026-12-01T10:00:00.000Z',
      lastDurationSeconds: 300,
    },
  },
  lessons: [
    {
      lessonId: 'NV-L01-001',
      titleEn: 'Hand hygiene',
      titleAr: 'نظافة اليدين',
      lastSeenDay: '2026-10-01',
      intervalDays: 30,
    },
    { lessonId: 'NV-L01-002', titleEn: 'Undated lesson' },
  ],
});

describe('buildDueQueue', () => {
  it('unifies all four kinds from real progress only', () => {
    const q = buildDueQueue(input(), { today: TODAY });
    expect(q.summary.byKind).toEqual({ question: 3, flashcard: 1, simulation: 1, lesson: 1 });
    expect(q.summary.total).toBe(6);
    // Future question excluded but reported; undated lesson + new card absent.
    expect(q.summary.nextDueDay).toBe('2026-12-17');
    expect(q.items.map((i) => i.sourceId)).not.toContain('card-new');
    expect(q.items.map((i) => i.sourceId)).not.toContain('NV-L01-002');
    expect(q.summary.skippedInvalid).toBe(1); // the undated lesson
  });

  it('ranks a confident error first, ahead of a long-overdue question', () => {
    const q = buildDueQueue(input(), { today: TODAY });
    expect(q.items[0].sourceId).toBe('q-confident');
    expect(q.items[0].reasons[0].code).toBe('confident-error');
    expect(q.summary.confidentErrors).toBe(1);
    const overdue = q.items.find((i) => i.sourceId === 'q-overdue')!;
    expect(overdue.overdueDays).toBe(20);
    expect(overdue.reasons.map((r) => r.code)).toContain('repeated-misses');
    const fragile = q.items.find((i) => i.sourceId === 'q-fragile')!;
    expect(fragile.scoreParts.fragile).toBeGreaterThan(0);
  });

  it('is deterministic regardless of input order', () => {
    const a = buildDueQueue(input(), { today: TODAY });
    const shuffled = input();
    shuffled.reviewItems = Object.fromEntries(Object.entries(shuffled.reviewItems!).reverse());
    shuffled.lessons = [...shuffled.lessons!].reverse();
    const b = buildDueQueue(shuffled, { today: TODAY });
    expect(b.items.map((i) => i.id)).toEqual(a.items.map((i) => i.id));
    expect(b.items.map((i) => i.priority)).toEqual(a.items.map((i) => i.priority));
  });

  it('labels are bilingual, English first, with no invented Arabic titles', () => {
    const q = buildDueQueue(input(), { today: TODAY });
    for (const item of q.items) {
      expect(item.label.en.length).toBeGreaterThan(0);
      expect(item.label.ar.length).toBeGreaterThan(0);
      expect(item.kindLabel).toEqual(DUE_KIND_LABELS[item.kind]);
      for (const r of item.reasons) {
        expect(r.en.length).toBeGreaterThan(0);
        expect(r.ar.length).toBeGreaterThan(0);
      }
    }
    expect(q.items.find((i) => i.sourceId === 'card-1')!.label.ar).toBe(
      'المعدل الطبيعي للبوتاسيوم',
    );
    // Question without a supplied title falls back to the kind label.
    expect(q.items.find((i) => i.sourceId === 'q-overdue')!.label.ar).toBe(
      DUE_KIND_LABELS.question.ar,
    );
  });

  it('decay grows with time past the item interval', () => {
    const mk = (lastSeenDay: string) =>
      buildDueQueue(
        { lessons: [{ lessonId: 'L1', titleEn: 'L', lastSeenDay, intervalDays: 10 }] },
        { today: TODAY },
      ).items[0];
    const justDue = mk('2026-11-30'); // due today
    const longGone = mk('2026-10-01'); // ~7 intervals elapsed
    expect(justDue.scoreParts.decay).toBe(0);
    expect(longGone.scoreParts.decay).toBe(20);
    expect(longGone.reasons.map((r) => r.code)).toContain('decayed');
    expect(longGone.priority).toBeGreaterThan(justDue.priority);
  });

  it('weak simulation score adds weakness; strong score does not', () => {
    const weak = buildDueQueue(input(), { today: TODAY }).items.find(
      (i) => i.kind === 'simulation',
    )!;
    expect(weak.scoreParts.weakness).toBeGreaterThan(0);
    expect(weak.reasons.map((r) => r.code)).toContain('weak-last-score');
    const strong = buildDueQueue(
      {
        simulationProgress: {
          sepsis: {
            attempts: 1,
            bestScore: 95,
            bestMaxScore: 100,
            lastScore: 95,
            lastMaxScore: 100,
            lastOutcome: 'stable',
            lastCompletedAtISO: '2026-11-01T10:00:00.000Z',
            lastDurationSeconds: 300,
          },
        },
      },
      { today: TODAY },
    ).items[0];
    expect(strong.scoreParts.weakness).toBe(0);
  });

  it('empty progress yields an honest empty queue (no fake items)', () => {
    const q = buildDueQueue({}, { today: TODAY });
    expect(q.items).toEqual([]);
    expect(q.summary).toMatchObject({ total: 0, nextDueDay: null, skippedInvalid: 0 });
  });

  it('honours limit, kind filter, upcoming horizon and new-card opt-in', () => {
    expect(buildDueQueue(input(), { today: TODAY, limit: 2 }).items).toHaveLength(2);
    expect(buildDueQueue(input(), { today: TODAY, limit: 2 }).summary.total).toBe(6);
    const questionsOnly = buildDueQueue(input(), { today: TODAY, kinds: ['question'] });
    expect(questionsOnly.items.every((i) => i.kind === 'question')).toBe(true);
    const upcoming = buildDueQueue(input(), { today: TODAY, includeUpcomingWithinDays: 7 });
    expect(upcoming.items.map((i) => i.sourceId)).toContain('q-future');
    const withNew = buildDueQueue(input(), { today: TODAY, includeNewFlashcards: true });
    expect(withNew.items.map((i) => i.sourceId)).toContain('card-new');
  });

  it('skips malformed entries and counts them instead of crashing', () => {
    const q = buildDueQueue(
      {
        reviewItems: {
          bad: {
            questionId: 'bad',
            setId: 's',
            misses: 1,
            streak: 0,
            dueDay: 'not-a-day',
            lastSeenDay: '2026-12-01',
          },
        },
        lessons: [{ lessonId: '', titleEn: 'x', dueDay: '2026-12-01' }],
      },
      { today: TODAY },
    );
    expect(q.items).toEqual([]);
    expect(q.summary.skippedInvalid).toBe(2);
    expect(buildDueQueue(input(), { today: 'junk' }).items).toEqual([]);
  });

  it('evidence recency adds decay only from scored records', () => {
    const base: DueQueueInput = {
      lessons: [{ lessonId: 'NV-L02-001', titleEn: 'Vitals', dueDay: TODAY, lastSeenDay: TODAY }],
    };
    const fresh = buildDueQueue(base, { today: TODAY }).items[0];
    const faded = buildDueQueue(
      {
        ...base,
        evidence: [
          {
            id: 'e1',
            competencyId: 'assessment',
            source: 'question',
            sourceId: 'NV-L02-001',
            atISO: '2026-09-11T00:00:00.000Z',
            score: 0.9,
            weight: 0.8,
            note: '',
          },
          {
            id: 'e2',
            competencyId: 'assessment',
            source: 'lesson',
            sourceId: 'NV-L02-001',
            atISO: '2026-01-01T00:00:00.000Z',
            score: 1,
            weight: 0,
            note: '',
          },
        ],
      },
      { today: TODAY },
    ).items[0];
    expect(fresh.scoreParts.decay).toBe(0);
    expect(faded.scoreParts.decay).toBeGreaterThan(10); // ~90 days = 3 half-lives
  });
});
