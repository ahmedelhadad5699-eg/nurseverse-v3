/**
 * FSRS scheduler corrupt-state hardening: stored progress can contain
 * NaN ease/repetitions or impossible days (half-written payload, clock
 * skew, hand-edited storage). Scheduling must recover to finite,
 * persistable values instead of propagating NaN forever or throwing.
 */
import { difficultyFromEase, easeFromDifficulty, nextReviewWithFsrs } from './fsrsScheduler';
import type { CardReview } from '../agents/studyCoach';

const today = '2026-12-09';
const base: CardReview = {
  cardId: 'c1',
  ease: 2.5,
  intervalDays: 6,
  repetitions: 2,
  nextReviewDay: '2026-12-09',
  lastReviewedDay: '2026-12-03',
};

describe('fsrsScheduler corrupt stored state', () => {
  it('NaN/Infinity ease and difficulty fall back instead of propagating', () => {
    expect(Number.isFinite(difficultyFromEase(Number.NaN))).toBe(true);
    expect(Number.isFinite(easeFromDifficulty(Number.POSITIVE_INFINITY))).toBe(true);
    const next = nextReviewWithFsrs({ ...base, ease: Number.NaN }, 'c1', 'good', today);
    expect(Number.isFinite(next.ease)).toBe(true);
    expect(next.ease).toBeGreaterThanOrEqual(1.3);
    expect(next.ease).toBeLessThanOrEqual(2.8);
    expect(next.intervalDays).toBeGreaterThan(0);
  });

  it('corrupt repetitions/interval do not persist forward', () => {
    const next = nextReviewWithFsrs(
      { ...base, repetitions: Number.NaN, intervalDays: -4 },
      'c1',
      'good',
      today,
    );
    expect(next.repetitions).toBe(1);
    expect(Number.isFinite(next.intervalDays)).toBe(true);
    const fractional = nextReviewWithFsrs({ ...base, repetitions: 2.6 }, 'c1', 'good', today);
    expect(fractional.repetitions).toBe(4);
  });

  it('impossible stored days (2026-02-31) are treated as absent, not rolled forward', () => {
    const next = nextReviewWithFsrs(
      { ...base, lastReviewedDay: '2026-02-31', nextReviewDay: 'not-a-day' },
      'c1',
      'good',
      today,
    );
    expect(next.lastReviewedDay).toBe(today);
    expect(next.nextReviewDay > today).toBe(true);
  });

  it('a corrupt today falls back to the real UTC day instead of throwing', () => {
    const realToday = new Date().toISOString().slice(0, 10);
    for (const grade of ['again', 'good'] as const) {
      const next = nextReviewWithFsrs(base, 'c1', grade, '2026-13-40');
      expect(next.lastReviewedDay).toBe(realToday);
      expect(/^\d{4}-\d{2}-\d{2}$/.test(next.nextReviewDay)).toBe(true);
    }
  });
});
