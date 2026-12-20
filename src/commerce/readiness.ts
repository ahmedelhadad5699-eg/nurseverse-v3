/**
 * NurseVerse V3 — commerce / premium readiness (Phase 8).
 *
 * This module completes the data flow UP TO the payment boundary and
 * stops there. It can prepare an order draft from the local cart and
 * record a subscription intent, and it can say exactly which gates
 * still block selling. It cannot take payment, reserve stock, ship
 * anything, or start a subscription.
 *
 * Two independent locks must both open before anything could ever be
 * sold:
 *  1. the owner readiness settings below (Ahmed's decisions, stored
 *     on his device only), and
 *  2. the compile-time feature flags (`suppliesCheckout`,
 *     `courseCheckout`, `premiumCheckout`), which stay false until a
 *     real payment provider, real inventory/fulfilment and legal/tax
 *     setup exist and Ahmed approves a build that enables them.
 * A local switch alone can therefore never turn the reference catalog
 * into a shop, and reference prices are never presented as payable.
 */

export interface OwnerCommerceSettings {
  /** Ahmed has approved selling (supplies/courses/premium). */
  ownerApproved: boolean;
  /** Real inventory exists for the items that would be sold. */
  inventoryReady: boolean;
  /** A real fulfilment/shipping path exists. */
  fulfilmentReady: boolean;
  /** A real payment provider is contracted and configured. */
  paymentProviderReady: boolean;
  /** Legal, tax, refund and consumer-protection setup is done. */
  legalTaxReady: boolean;
}

export const DEFAULT_OWNER_COMMERCE_SETTINGS: OwnerCommerceSettings = {
  ownerApproved: false,
  inventoryReady: false,
  fulfilmentReady: false,
  paymentProviderReady: false,
  legalTaxReady: false,
};

export type CommerceBlockerId =
  'owner-approval' | 'inventory' | 'fulfilment' | 'payment-provider' | 'legal-tax' | 'build-flag';

export interface CommerceBlocker {
  id: CommerceBlockerId;
  labelEn: string;
  labelAr: string;
  /**
   * Phase 21: the exact next action that clears this gate, and whose
   * it is. Readiness without a named next step is why monetization
   * stayed a score instead of a plan; every blocker now carries one.
   * No step here takes payment or invents a price.
   */
  nextStepEn: string;
  nextStepAr: string;
}

const BLOCKERS: Record<CommerceBlockerId, CommerceBlocker> = {
  'owner-approval': {
    id: 'owner-approval',
    labelEn: 'Owner approval to sell has not been given.',
    labelAr: 'لم تتم الموافقة على البيع من المالك بعد.',
    nextStepEn:
      'Ahmed decides what may be sold first (premium, courses, or supplies) and flips this switch; nothing sells before that decision.',
    nextStepAr:
      'أحمد يقرر ما يباع أولاً (بريميوم أو كورسات أو مستلزمات) ويفعّل هذا المفتاح؛ لا بيع قبل هذا القرار.',
  },
  inventory: {
    id: 'inventory',
    labelEn: 'No real inventory is connected.',
    labelAr: 'لا يوجد مخزون حقيقي متصل بعد.',
    nextStepEn:
      'Ahmed (or a licensed supplier partner) provides real stock with real prices; reference catalog prices are never sold from.',
    nextStepAr:
      'أحمد (أو شريك توريد مرخص) يوفر مخزوناً حقيقياً بأسعار حقيقية؛ أسعار الكتالوج المرجعية لا يباع منها أبداً.',
  },
  fulfilment: {
    id: 'fulfilment',
    labelEn: 'No fulfilment or shipping path is connected.',
    labelAr: 'لا توجد وسيلة تنفيذ أو شحن متصلة بعد.',
    nextStepEn:
      'A real packing/shipping/returns path is contracted and tested with a dummy order before any learner can buy.',
    nextStepAr: 'يتعاقد على مسار تعبئة/شحن/مرتجعات حقيقي ويختبر بطلب تجريبي قبل أن يشتري أي متعلم.',
  },
  'payment-provider': {
    id: 'payment-provider',
    labelEn: 'No payment provider is connected, so no payment can be taken.',
    labelAr: 'لا توجد بوابة دفع متصلة، لذلك لا يمكن تحصيل أي مبلغ.',
    nextStepEn:
      'Ahmed chooses and contracts a payment provider in his own name (this costs money, so it needs his explicit approval under the free-only rule); Muse then wires checkout behind the build flag.',
    nextStepAr:
      'أحمد يختار ويتعاقد مع بوابة دفع باسمه (هذا يكلف مالاً فيحتاج موافقته الصريحة تحت قاعدة المجاني فقط)؛ ثم يربط Muse الدفع خلف مفتاح الإصدار.',
  },
  'legal-tax': {
    id: 'legal-tax',
    labelEn: 'Legal, tax and refund setup is not complete.',
    labelAr: 'الإعداد القانوني والضريبي وسياسة الاسترداد غير مكتمل.',
    nextStepEn:
      'Business registration, tax handling, terms, privacy and a refund policy are in place for the country of sale; a lawyer/accountant review is the step for Ahmed, Muse prepares the drafts.',
    nextStepAr:
      'تسجيل النشاط والمعالجة الضريبية والشروط والخصوصية وسياسة الاسترداد جاهزة لبلد البيع؛ مراجعة محامٍ/محاسب خطوة أحمد، وMuse يجهز المسودات.',
  },
  'build-flag': {
    id: 'build-flag',
    labelEn: 'Checkout is disabled in this build.',
    labelAr: 'الدفع معطّل في هذا الإصدار من التطبيق.',
    nextStepEn:
      'Only after every gate above is green does Muse flip the checkout flag in a new build, with approval from Ahmed, and verify a real end-to-end purchase before announcing it.',
    nextStepAr:
      'فقط بعد اخضرار كل البوابات أعلاه يفعّل Muse مفتاح الدفع في إصدار جديد بموافقة أحمد ويتحقق من شراء حقيقي كامل قبل الإعلان.',
  },
};

export interface CommerceReadiness {
  /** True only when every owner gate AND the build flag are open. */
  ready: boolean;
  blockers: CommerceBlocker[];
}

export function parseOwnerCommerceSettings(raw: unknown): OwnerCommerceSettings {
  if (typeof raw !== 'object' || raw === null) {
    return { ...DEFAULT_OWNER_COMMERCE_SETTINGS };
  }
  const p = raw as Partial<OwnerCommerceSettings>;
  return {
    ownerApproved: p.ownerApproved === true,
    inventoryReady: p.inventoryReady === true,
    fulfilmentReady: p.fulfilmentReady === true,
    paymentProviderReady: p.paymentProviderReady === true,
    legalTaxReady: p.legalTaxReady === true,
  };
}

/**
 * The single readiness decision for supplies, courses and premium.
 * `buildEnabled` is the relevant compile-time feature flag; callers
 * pass it explicitly so tests can prove a local switch is not enough.
 */
export function evaluateCommerceReadiness(
  settings: OwnerCommerceSettings,
  buildEnabled: boolean,
): CommerceReadiness {
  const blockers: CommerceBlocker[] = [];
  if (!settings.ownerApproved) blockers.push(BLOCKERS['owner-approval']);
  if (!settings.inventoryReady) blockers.push(BLOCKERS.inventory);
  if (!settings.fulfilmentReady) blockers.push(BLOCKERS.fulfilment);
  if (!settings.paymentProviderReady) blockers.push(BLOCKERS['payment-provider']);
  if (!settings.legalTaxReady) blockers.push(BLOCKERS['legal-tax']);
  if (!buildEnabled) blockers.push(BLOCKERS['build-flag']);
  return { ready: blockers.length === 0, blockers };
}

export interface OrderDraftItem {
  productId: string;
  qty: number;
}

export type OrderDraftStatus = 'blocked' | 'ready-for-payment';

export interface OrderDraft {
  id: string;
  items: OrderDraftItem[];
  /** Sum of reference prices. Planning figure only — never charged. */
  referenceTotal: number;
  status: OrderDraftStatus;
  blockerIds: CommerceBlockerId[];
  createdAtISO: string;
  updatedAtISO: string;
}

function statusFor(readiness: CommerceReadiness): OrderDraftStatus {
  return readiness.ready ? 'ready-for-payment' : 'blocked';
}

/**
 * Prepare (or refresh) an order draft from cart items. The draft is a
 * local record of intent: no stock is reserved, no order is sent, and
 * while any gate is closed its status stays `blocked` with the exact
 * reasons attached.
 */
export function buildOrderDraft(input: {
  items: OrderDraftItem[];
  referenceTotal: number;
  settings: OwnerCommerceSettings;
  buildEnabled: boolean;
  nowISO: string;
  existing?: OrderDraft | null;
}): OrderDraft | null {
  const items = input.items
    .filter((item) => item.productId && Math.floor(item.qty) > 0)
    .map((item) => ({ productId: item.productId, qty: Math.floor(item.qty) }));
  if (items.length === 0) return null;
  const readiness = evaluateCommerceReadiness(input.settings, input.buildEnabled);
  return {
    id: input.existing?.id ?? `draft-${input.nowISO}`,
    items,
    referenceTotal: Math.round(input.referenceTotal * 100) / 100,
    status: statusFor(readiness),
    blockerIds: readiness.blockers.map((b) => b.id),
    createdAtISO: input.existing?.createdAtISO ?? input.nowISO,
    updatedAtISO: input.nowISO,
  };
}

/** Re-evaluate a stored draft after owner settings or flags change. */
export function refreshOrderDraft(
  draft: OrderDraft | null,
  settings: OwnerCommerceSettings,
  buildEnabled: boolean,
  nowISO: string,
): OrderDraft | null {
  if (!draft) return null;
  return buildOrderDraft({
    items: draft.items,
    referenceTotal: draft.referenceTotal,
    settings,
    buildEnabled,
    nowISO,
    existing: draft,
  });
}

export function parseOrderDraft(raw: unknown): OrderDraft | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const p = raw as Partial<OrderDraft>;
  if (!Array.isArray(p.items)) return null;
  const items = p.items
    .filter(
      (item): item is OrderDraftItem =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as OrderDraftItem).productId === 'string' &&
        Number.isFinite((item as OrderDraftItem).qty) &&
        Math.floor((item as OrderDraftItem).qty) > 0,
    )
    .map((item) => ({ productId: item.productId, qty: Math.floor(item.qty) }));
  if (items.length === 0) return null;
  const blockerIds = Array.isArray(p.blockerIds)
    ? p.blockerIds.filter((id): id is CommerceBlockerId => id in BLOCKERS)
    : [];
  return {
    id: typeof p.id === 'string' && p.id ? p.id : 'draft-restored',
    items,
    referenceTotal:
      typeof p.referenceTotal === 'number' && Number.isFinite(p.referenceTotal)
        ? Math.round(p.referenceTotal * 100) / 100
        : 0,
    status: p.status === 'ready-for-payment' ? 'ready-for-payment' : 'blocked',
    blockerIds,
    createdAtISO: typeof p.createdAtISO === 'string' ? p.createdAtISO : new Date(0).toISOString(),
    updatedAtISO: typeof p.updatedAtISO === 'string' ? p.updatedAtISO : new Date(0).toISOString(),
  };
}

export type SubscriptionIntentStatus = 'none' | 'interested-blocked' | 'ready-for-payment';

export interface SubscriptionIntent {
  status: SubscriptionIntentStatus;
  blockerIds: CommerceBlockerId[];
  updatedAtISO: string | null;
}

export const NO_SUBSCRIPTION_INTENT: SubscriptionIntent = {
  status: 'none',
  blockerIds: [],
  updatedAtISO: null,
};

/**
 * Record premium interest as an intent that stops at the payment
 * boundary. Interest never starts a subscription, reserves a price,
 * or leaves the device.
 */
export function buildSubscriptionIntent(input: {
  interested: boolean;
  settings: OwnerCommerceSettings;
  buildEnabled: boolean;
  nowISO: string;
}): SubscriptionIntent {
  if (!input.interested) return { ...NO_SUBSCRIPTION_INTENT };
  const readiness = evaluateCommerceReadiness(input.settings, input.buildEnabled);
  return {
    status: readiness.ready ? 'ready-for-payment' : 'interested-blocked',
    blockerIds: readiness.blockers.map((b) => b.id),
    updatedAtISO: input.nowISO,
  };
}

export function parseSubscriptionIntent(raw: unknown): SubscriptionIntent {
  if (typeof raw !== 'object' || raw === null) return { ...NO_SUBSCRIPTION_INTENT };
  const p = raw as Partial<SubscriptionIntent>;
  if (p.status !== 'interested-blocked' && p.status !== 'ready-for-payment') {
    return { ...NO_SUBSCRIPTION_INTENT };
  }
  return {
    status: p.status,
    blockerIds: Array.isArray(p.blockerIds)
      ? p.blockerIds.filter((id): id is CommerceBlockerId => id in BLOCKERS)
      : [],
    updatedAtISO: typeof p.updatedAtISO === 'string' ? p.updatedAtISO : null,
  };
}

export function blockerLabel(id: CommerceBlockerId): CommerceBlocker {
  return BLOCKERS[id];
}
