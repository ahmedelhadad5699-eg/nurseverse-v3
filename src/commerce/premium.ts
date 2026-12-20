/**
 * NurseVerse V3 — premium tier definition + gating (goal 12, Phase 4).
 *
 * What premium WOULD include, from the 14-goal roadmap, with an honest
 * status per feature. Binding rules (guardrails §12):
 * - Everything a learner can open today stays FREE. Premium never
 *   retroactively paywalls existing learning content.
 * - There is no subscription to buy: `premiumCheckout` stays false
 *   until real payment exists and Ahmed approves selling. No buy
 *   button, no price, no fake paywall anywhere.
 * - Premium features below are `planned` until they are really built;
 *   gating answers "not available yet", never a dead checkout.
 */
import { isFeatureEnabled } from '../config/featureFlags';

export type PremiumTier = 'free' | 'premium';
export type PremiumFeatureStatus = 'available' | 'planned';

export interface PremiumFeature {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  tier: PremiumTier;
  status: PremiumFeatureStatus;
  /** Roadmap goal number this feature belongs to. */
  goal: number;
}

export const PREMIUM_FEATURES: PremiumFeature[] = [
  // --- Free today, and stays free ---
  {
    id: 'core-curriculum',
    title: 'Full curriculum (18 levels · 718 lessons + 33 specialty = 751 openable)',
    titleAr: 'المنهج الكامل (18 مستوى · 718 درساً + 33 تخصصياً = 751 قابلاً للفتح)',
    description: 'Every lesson, English first with Arabic underneath.',
    descriptionAr: 'كل الدروس، بالإنجليزية أولاً والعربية تحتها.',
    tier: 'free',
    status: 'available',
    goal: 4,
  },
  {
    id: 'quizzes-flashcards',
    title: 'Quizzes, flashcards & Smart Review',
    titleAr: 'الاختبارات والبطاقات والمراجعة الذكية',
    description: 'Practice questions with rationales and spaced review.',
    descriptionAr: 'أسئلة تدريبية مع تعليلات ومراجعة متباعدة.',
    tier: 'free',
    status: 'available',
    goal: 1,
  },
  {
    id: 'nclex-diagnostic',
    title: 'NCLEX readiness diagnostic',
    titleAr: 'اختبار جاهزية NCLEX',
    description: '30 questions, weakness breakdown and a study plan.',
    descriptionAr: '30 سؤالاً وتحليل نقاط الضعف وخطة مذاكرة.',
    tier: 'free',
    status: 'available',
    goal: 7,
  },
  {
    id: 'community-competitions',
    title: 'Community & university competitions',
    titleAr: 'المجتمع ومسابقات الجامعات',
    description: 'Specialty groups and timed team rounds on this device.',
    descriptionAr: 'مجموعات تخصصية وجولات فرق مؤقتة على هذا الجهاز.',
    tier: 'free',
    status: 'available',
    goal: 5,
  },
  {
    id: 'cpd-self-tracking',
    title: 'CPD self-tracking log',
    titleAr: 'سجل تتبع ساعات التطوير المهني',
    description:
      'Your learning hours from real completed lessons and quizzes. Self-tracked, not accredited.',
    descriptionAr: 'ساعات تعلمك من دروس واختبارات حقيقية أكملتها. تتبع ذاتي وليس معتمداً.',
    tier: 'free',
    status: 'available',
    goal: 8,
  },
  {
    id: 'supplies-reference-catalog',
    title: 'Supplies reference catalog',
    titleAr: 'كتالوج المستلزمات المرجعي',
    description: 'Generic product types with reference prices. Nothing is for sale yet.',
    descriptionAr: 'أنواع منتجات عامة بأسعار مرجعية. لا شيء للبيع بعد.',
    tier: 'free',
    status: 'available',
    goal: 3,
  },
  // --- Premium, planned only — not built, not sellable ---
  {
    id: 'advanced-exam-simulations',
    title: 'Advanced exam simulations',
    titleAr: 'محاكاة امتحانات متقدمة',
    description: 'Longer timed exam runs with detailed performance reports.',
    descriptionAr: 'جولات امتحان أطول بتوقيت وتقارير أداء مفصلة.',
    tier: 'premium',
    status: 'planned',
    goal: 4,
  },
  {
    id: 'accredited-cpd-hours',
    title: 'Accredited CPD/CME hours',
    titleAr: 'ساعات تطوير مهني معتمدة',
    description:
      'Accredited hours through a licensed partner. Needs a partner before it can exist.',
    descriptionAr: 'ساعات معتمدة عبر شريك مرخص. تحتاج شريكاً قبل أن توجد.',
    tier: 'premium',
    status: 'planned',
    goal: 8,
  },
  {
    id: 'live-workshops',
    title: 'Live workshops',
    titleAr: 'ورش مباشرة',
    description: 'Scheduled live training sessions with instructors.',
    descriptionAr: 'جلسات تدريب مباشرة مجدولة مع مدربين.',
    tier: 'premium',
    status: 'planned',
    goal: 13,
  },
  {
    id: 'premium-course-bundles',
    title: 'Premium course bundles',
    titleAr: 'حزم كورسات مميزة',
    description: 'Specialty course bundles beyond the free curriculum.',
    descriptionAr: 'حزم كورسات تخصصية إضافية فوق المنهج المجاني.',
    tier: 'premium',
    status: 'planned',
    goal: 4,
  },
  {
    id: 'supplies-partner-discounts',
    title: 'Supplies partner offers',
    titleAr: 'عروض شركاء المستلزمات',
    description: 'Real offers only when supply partnerships are signed.',
    descriptionAr: 'عروض حقيقية فقط عند توقيع شراكات توريد.',
    tier: 'premium',
    status: 'planned',
    goal: 3,
  },
];

export function premiumFeature(featureId: string): PremiumFeature | undefined {
  return PREMIUM_FEATURES.find((f) => f.id === featureId);
}

export type PremiumGateReason =
  'free' | 'premium-active' | 'premium-not-available' | 'premium-required' | 'unknown-feature';

export interface PremiumGate {
  allowed: boolean;
  reason: PremiumGateReason;
  /** True only when a real checkout exists to buy premium. */
  purchasable: boolean;
}

export interface PremiumGateOptions {
  /** Defaults to the premiumCheckout feature flag (false today). */
  checkoutEnabled?: boolean;
  /** Whether this learner holds an active premium subscription. */
  isPremium?: boolean;
}

/**
 * Single gating decision for any premium-labelled feature.
 * Free features are always allowed. Planned premium features are
 * never allowed and never purchasable while checkout is off — the UI
 * shows an honest "not yet available" state instead of a buy button.
 */
export function premiumGate(featureId: string, options: PremiumGateOptions = {}): PremiumGate {
  const checkoutEnabled = options.checkoutEnabled ?? isFeatureEnabled('premiumCheckout');
  const feature = premiumFeature(featureId);
  if (!feature) return { allowed: false, reason: 'unknown-feature', purchasable: false };
  if (feature.tier === 'free') return { allowed: true, reason: 'free', purchasable: false };
  if (feature.status !== 'available' || !checkoutEnabled) {
    return { allowed: false, reason: 'premium-not-available', purchasable: false };
  }
  if (options.isPremium) return { allowed: true, reason: 'premium-active', purchasable: false };
  return { allowed: false, reason: 'premium-required', purchasable: true };
}

/** Premium can be bought only when the checkout flag is really on. */
export function canPurchasePremium(checkoutEnabled?: boolean): boolean {
  return checkoutEnabled ?? isFeatureEnabled('premiumCheckout');
}
