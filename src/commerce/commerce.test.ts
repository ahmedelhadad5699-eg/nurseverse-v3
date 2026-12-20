/**
 * Phase 4 commerce/CPD foundations (goals 3/8/12): catalog integrity,
 * premium gating without fake checkout, and CPD hours computed only
 * from real completed lessons / recorded quiz attempts.
 */
import { STORE_CATEGORY_DEFS, STORE_PRODUCTS } from '../data/store';
import { categoryCounts, productsInCategory, searchCatalog, validateCatalog } from './catalog';
import { PREMIUM_FEATURES, canPurchasePremium, premiumGate } from './premium';
import {
  clampAnnualTarget,
  discoverCpdEntries,
  mergeCpdLedger,
  parseCpdLedger,
  summarizeCpd,
} from './cpd';
import { isFeatureEnabled } from '../config/featureFlags';

describe('supplies reference catalog (goal 3)', () => {
  it('is 24 generic product types across 8 categories, 3 each', () => {
    expect(STORE_PRODUCTS).toHaveLength(24);
    expect(STORE_CATEGORY_DEFS).toHaveLength(8);
    const counts = categoryCounts();
    for (const def of STORE_CATEGORY_DEFS) {
      expect(counts[def.name]).toBe(3);
      expect(productsInCategory(def.name)).toHaveLength(3);
    }
  });

  it('passes integrity validation with no fake-commerce fields', () => {
    expect(validateCatalog()).toEqual([]);
    for (const p of STORE_PRODUCTS) {
      expect(p.availability).toBe('not-for-sale');
      expect(p.priceStatus).toBe('reference-not-for-sale');
      expect(p.referencePrice).toBeGreaterThan(0);
      expect(p.nameAr.trim()).not.toBe('');
      expect(p.descriptionAr.trim()).not.toBe('');
      const extra = p as unknown as Record<string, unknown>;
      expect(extra.rating).toBeUndefined();
      expect(extra.reviews).toBeUndefined();
      expect(extra.originalPrice).toBeUndefined();
      expect(extra.brand).toBeUndefined();
    }
  });

  it('keeps original ids p1-p8 stable for on-device carts/libraries', () => {
    const ids = new Set(STORE_PRODUCTS.map((p) => p.id));
    for (const id of ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8']) {
      expect(ids.has(id)).toBe(true);
    }
    expect(ids.size).toBe(24);
  });

  it('searches EN and AR, empty query returns the whole catalog', () => {
    expect(searchCatalog('')).toHaveLength(24);
    expect(searchCatalog('stethoscope').map((p) => p.id)).toEqual(['p3']);
    expect(searchCatalog('سماعة').map((p) => p.id)).toEqual(['p3']);
    expect(searchCatalog('no-such-product-xyz')).toEqual([]);
  });

  it('validation catches a sellable-looking or fake-rated entry', () => {
    const bad = {
      ...STORE_PRODUCTS[0],
      availability: 'in-stock',
      rating: 4.9,
    } as unknown as (typeof STORE_PRODUCTS)[number];
    const problems = validateCatalog([bad, ...STORE_PRODUCTS.slice(1)]);
    expect(problems.some((p) => p.includes('not-for-sale'))).toBe(true);
    expect(problems.some((p) => p.includes('rating'))).toBe(true);
  });
});

describe('premium tier + gating (goal 12)', () => {
  it('everything available today is free; premium is planned only', () => {
    for (const feature of PREMIUM_FEATURES) {
      if (feature.status === 'available') expect(feature.tier).toBe('free');
      if (feature.tier === 'premium') expect(feature.status).toBe('planned');
      expect(feature.titleAr.trim()).not.toBe('');
      expect(feature.descriptionAr.trim()).not.toBe('');
    }
    expect(PREMIUM_FEATURES.filter((f) => f.tier === 'free').length).toBeGreaterThanOrEqual(5);
    expect(PREMIUM_FEATURES.filter((f) => f.tier === 'premium').length).toBeGreaterThanOrEqual(4);
  });

  it('checkout stays off and premium is not purchasable', () => {
    expect(isFeatureEnabled('premiumCheckout')).toBe(false);
    expect(canPurchasePremium()).toBe(false);
  });

  it('free features are always allowed, even with checkout off', () => {
    expect(premiumGate('core-curriculum')).toEqual({
      allowed: true,
      reason: 'free',
      purchasable: false,
    });
    expect(premiumGate('cpd-self-tracking').allowed).toBe(true);
  });

  it('planned premium features are honestly unavailable, never purchasable', () => {
    for (const feature of PREMIUM_FEATURES.filter((f) => f.tier === 'premium')) {
      const gate = premiumGate(feature.id);
      expect(gate.allowed).toBe(false);
      expect(gate.reason).toBe('premium-not-available');
      expect(gate.purchasable).toBe(false);
      // Even a claimed subscription cannot unlock an unbuilt feature.
      expect(premiumGate(feature.id, { checkoutEnabled: true, isPremium: true }).allowed).toBe(
        false,
      );
    }
  });

  it('unknown features fail closed', () => {
    expect(premiumGate('does-not-exist')).toEqual({
      allowed: false,
      reason: 'unknown-feature',
      purchasable: false,
    });
  });
});

describe('CPD self-tracking (goal 8)', () => {
  const lessonMinutes = new Map([
    ['lesson-a', 30],
    ['lesson-b', 45],
  ]);

  it('accredited CPD stays off; self-tracking is on and labelled', () => {
    expect(isFeatureEnabled('cpdCme')).toBe(false);
    expect(isFeatureEnabled('cpdSelfTracking')).toBe(true);
  });

  it('computes minutes only from real completed lessons and quiz attempts', () => {
    const { entries, unknownLessonIds } = discoverCpdEntries(
      {
        completedLessonIds: ['lesson-a', 'lesson-b', 'ghost-lesson'],
        lessonMinutes,
        quizAttempts: {
          'quiz-1': { total: 12, dateISO: '2026-03-01T10:00:00.000Z' },
          'quiz-empty': { total: 0, dateISO: '2026-03-01T10:00:00.000Z' },
        },
      },
      '2026-03-02T10:00:00.000Z',
    );
    expect(unknownLessonIds).toEqual(['ghost-lesson']);
    expect(entries).toHaveLength(3);
    const byId = new Map(entries.map((e) => [e.id, e]));
    expect(byId.get('lesson:lesson-a')?.minutes).toBe(30);
    expect(byId.get('lesson:lesson-b')?.minutes).toBe(45);
    // 12 questions × 1 labelled minute, real attempt date kept.
    expect(byId.get('quiz:quiz-1')?.minutes).toBe(12);
    expect(byId.get('quiz:quiz-1')?.dateISO).toBe('2026-03-01T10:00:00.000Z');
  });

  it('no activity means zero hours — nothing is invented', () => {
    const { entries } = discoverCpdEntries(
      { completedLessonIds: [], lessonMinutes, quizAttempts: {} },
      '2026-03-02T10:00:00.000Z',
    );
    expect(entries).toEqual([]);
    const summary = summarizeCpd(entries, 30, new Date('2026-06-01T00:00:00Z'));
    expect(summary.totalHours).toBe(0);
    expect(summary.targetPct).toBe(0);
    expect(summary.remainingHours).toBe(30);
  });

  it('ledger merge keeps first-recorded lesson dates and drops undone activity', () => {
    const first = discoverCpdEntries(
      { completedLessonIds: ['lesson-a'], lessonMinutes, quizAttempts: {} },
      '2026-01-10T10:00:00.000Z',
    ).entries;
    const ledger1 = mergeCpdLedger([], first, '2026-01-10T10:00:00.000Z');
    expect(ledger1[0].dateISO).toBe('2026-01-10T10:00:00.000Z');

    const later = discoverCpdEntries(
      {
        completedLessonIds: ['lesson-a', 'lesson-b'],
        lessonMinutes,
        quizAttempts: { 'quiz-1': { total: 10, dateISO: '2026-02-01T10:00:00.000Z' } },
      },
      '2026-02-02T10:00:00.000Z',
    ).entries;
    const ledger2 = mergeCpdLedger(ledger1, later, '2026-02-02T10:00:00.000Z');
    expect(ledger2).toHaveLength(3);
    expect(ledger2.find((e) => e.id === 'lesson:lesson-a')?.dateISO).toBe(
      '2026-01-10T10:00:00.000Z',
    );
    expect(ledger2.find((e) => e.id === 'lesson:lesson-b')?.dateISO).toBe(
      '2026-02-02T10:00:00.000Z',
    );

    // Lesson marked incomplete again -> entry leaves the log.
    const undone = discoverCpdEntries(
      { completedLessonIds: ['lesson-b'], lessonMinutes, quizAttempts: {} },
      '2026-02-03T10:00:00.000Z',
    ).entries;
    expect(mergeCpdLedger(ledger2, undone, '2026-02-03T10:00:00.000Z').map((e) => e.id)).toEqual([
      'lesson:lesson-b',
    ]);
  });

  it('summary splits by kind/year and measures the personal target', () => {
    const entries = [
      {
        id: 'lesson:a',
        kind: 'lesson' as const,
        sourceId: 'a',
        minutes: 600,
        dateISO: '2025-05-01T00:00:00.000Z',
      },
      {
        id: 'lesson:b',
        kind: 'lesson' as const,
        sourceId: 'b',
        minutes: 900,
        dateISO: '2026-05-01T00:00:00.000Z',
      },
      {
        id: 'quiz:q',
        kind: 'quiz' as const,
        sourceId: 'q',
        minutes: 60,
        dateISO: '2026-06-01T00:00:00.000Z',
      },
    ];
    const summary = summarizeCpd(entries, 30, new Date('2026-07-01T00:00:00Z'));
    expect(summary.totalMinutes).toBe(1560);
    expect(summary.totalHours).toBe(26);
    expect(summary.lessonCount).toBe(2);
    expect(summary.quizCount).toBe(1);
    expect(summary.minutesByYear).toEqual({ '2025': 600, '2026': 960 });
    expect(summary.currentYearHours).toBe(16);
    expect(summary.targetPct).toBe(53);
    expect(summary.remainingHours).toBe(14);
  });

  it('target clamps to a sane personal range', () => {
    expect(clampAnnualTarget(0)).toBe(1);
    expect(clampAnnualTarget(9999)).toBe(200);
    expect(clampAnnualTarget(Number.NaN)).toBe(30);
    expect(clampAnnualTarget(35.4)).toBe(35);
  });

  it('persisted ledger parsing rejects malformed entries', () => {
    expect(parseCpdLedger(null)).toBeNull();
    expect(parseCpdLedger('not json')).toBeNull();
    const parsed = parseCpdLedger(
      JSON.stringify({
        annualTargetHours: 40,
        entries: [
          {
            id: 'lesson:a',
            kind: 'lesson',
            sourceId: 'a',
            minutes: 30,
            dateISO: '2026-01-01T00:00:00.000Z',
          },
          { id: 'bad', kind: 'lesson', sourceId: 'b', minutes: -5, dateISO: '2026-01-01' },
          { id: 'bad2', kind: 'magic', sourceId: 'c', minutes: 30, dateISO: '2026-01-01' },
          'junk',
        ],
      }),
    );
    expect(parsed?.annualTargetHours).toBe(40);
    expect(parsed?.entries).toHaveLength(1);
  });
});
