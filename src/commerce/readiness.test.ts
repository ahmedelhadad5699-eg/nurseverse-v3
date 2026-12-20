/**
 * Phase 8 commerce/premium readiness: drafts and intents stop at the
 * payment boundary, and a local owner switch can never open checkout
 * while the build flag is off.
 */
import {
  buildOrderDraft,
  buildSubscriptionIntent,
  evaluateCommerceReadiness,
  parseOrderDraft,
  parseOwnerCommerceSettings,
  refreshOrderDraft,
  DEFAULT_OWNER_COMMERCE_SETTINGS,
  type OwnerCommerceSettings,
} from './readiness';

const ALL_OWNER_GATES: OwnerCommerceSettings = {
  ownerApproved: true,
  inventoryReady: true,
  fulfilmentReady: true,
  paymentProviderReady: true,
  legalTaxReady: true,
};

describe('commerce readiness gates', () => {
  it('defaults to every gate closed', () => {
    const readiness = evaluateCommerceReadiness(DEFAULT_OWNER_COMMERCE_SETTINGS, false);
    expect(readiness.ready).toBe(false);
    expect(readiness.blockers.map((b) => b.id)).toEqual([
      'owner-approval',
      'inventory',
      'fulfilment',
      'payment-provider',
      'legal-tax',
      'build-flag',
    ]);
    for (const blocker of readiness.blockers) {
      expect(blocker.labelEn.trim()).not.toBe('');
      expect(blocker.labelAr.trim()).not.toBe('');
    }
  });

  it('owner switches alone cannot open checkout while the build flag is off', () => {
    const readiness = evaluateCommerceReadiness(ALL_OWNER_GATES, false);
    expect(readiness.ready).toBe(false);
    expect(readiness.blockers.map((b) => b.id)).toEqual(['build-flag']);
  });

  it('ready only when owner gates and build flag are all open', () => {
    expect(evaluateCommerceReadiness(ALL_OWNER_GATES, true)).toEqual({
      ready: true,
      blockers: [],
    });
  });

  it('parses owner settings fail-closed', () => {
    expect(parseOwnerCommerceSettings(null)).toEqual(DEFAULT_OWNER_COMMERCE_SETTINGS);
    expect(parseOwnerCommerceSettings({ ownerApproved: 'yes', inventoryReady: true })).toEqual({
      ...DEFAULT_OWNER_COMMERCE_SETTINGS,
      inventoryReady: true,
    });
  });
});

describe('order draft', () => {
  it('prepares a blocked local draft with exact blockers and reference total', () => {
    const draft = buildOrderDraft({
      items: [
        { productId: 'p1', qty: 2 },
        { productId: 'p3', qty: 1 },
        { productId: 'ghost', qty: 0 },
      ],
      referenceTotal: 123.456,
      settings: DEFAULT_OWNER_COMMERCE_SETTINGS,
      buildEnabled: false,
      nowISO: '2026-12-06T12:00:00.000Z',
    });
    expect(draft?.items).toEqual([
      { productId: 'p1', qty: 2 },
      { productId: 'p3', qty: 1 },
    ]);
    expect(draft?.referenceTotal).toBe(123.46);
    expect(draft?.status).toBe('blocked');
    expect(draft?.blockerIds).toContain('payment-provider');
    expect(draft?.blockerIds).toContain('build-flag');
  });

  it('empty cart makes no draft', () => {
    expect(
      buildOrderDraft({
        items: [],
        referenceTotal: 0,
        settings: ALL_OWNER_GATES,
        buildEnabled: true,
        nowISO: '2026-12-06T12:00:00.000Z',
      }),
    ).toBeNull();
  });

  it('refresh re-blocks a draft when a gate closes again', () => {
    const ready = buildOrderDraft({
      items: [{ productId: 'p1', qty: 1 }],
      referenceTotal: 10,
      settings: ALL_OWNER_GATES,
      buildEnabled: true,
      nowISO: '2026-12-06T12:00:00.000Z',
    });
    expect(ready?.status).toBe('ready-for-payment');
    const reblocked = refreshOrderDraft(ready, ALL_OWNER_GATES, false, '2026-12-06T13:00:00.000Z');
    expect(reblocked?.status).toBe('blocked');
    expect(reblocked?.blockerIds).toEqual(['build-flag']);
    expect(reblocked?.createdAtISO).toBe('2026-12-06T12:00:00.000Z');
  });

  it('parses stored drafts and rejects malformed ones', () => {
    expect(parseOrderDraft(null)).toBeNull();
    expect(parseOrderDraft({ items: [] })).toBeNull();
    const parsed = parseOrderDraft({
      id: 'draft-1',
      items: [{ productId: 'p1', qty: 2 }, { productId: 7, qty: 1 }, 'junk'],
      referenceTotal: 20,
      status: 'ready-for-payment',
      blockerIds: ['build-flag', 'nonsense'],
      createdAtISO: '2026-12-06T12:00:00.000Z',
      updatedAtISO: '2026-12-06T12:00:00.000Z',
    });
    expect(parsed?.items).toEqual([{ productId: 'p1', qty: 2 }]);
    expect(parsed?.blockerIds).toEqual(['build-flag']);
  });
});

describe('subscription intent', () => {
  it('interest is blocked before payment by default', () => {
    const intent = buildSubscriptionIntent({
      interested: true,
      settings: DEFAULT_OWNER_COMMERCE_SETTINGS,
      buildEnabled: false,
      nowISO: '2026-12-06T12:00:00.000Z',
    });
    expect(intent.status).toBe('interested-blocked');
    expect(intent.blockerIds).toContain('payment-provider');
  });

  it('withdrawing interest clears the intent', () => {
    expect(
      buildSubscriptionIntent({
        interested: false,
        settings: ALL_OWNER_GATES,
        buildEnabled: true,
        nowISO: '2026-12-06T12:00:00.000Z',
      }),
    ).toEqual({ status: 'none', blockerIds: [], updatedAtISO: null });
  });
});

describe('Phase 21 monetization next steps', () => {
  it('every blocker carries an exact bilingual next step', () => {
    const readiness = evaluateCommerceReadiness(DEFAULT_OWNER_COMMERCE_SETTINGS, false);
    expect(readiness.ready).toBe(false);
    expect(readiness.blockers).toHaveLength(6);
    for (const blocker of readiness.blockers) {
      expect(blocker.nextStepEn.length).toBeGreaterThan(40);
      expect(blocker.nextStepAr.length).toBeGreaterThan(20);
    }
    // The payment step must name the free-only cost decision honestly.
    const payment = readiness.blockers.find((b) => b.id === 'payment-provider');
    expect(payment?.nextStepEn).toMatch(/costs money/);
    expect(payment?.nextStepEn).toMatch(/Ahmed/);
  });
});
