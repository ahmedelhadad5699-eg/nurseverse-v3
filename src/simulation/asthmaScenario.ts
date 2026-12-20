/**
 * NurseVerse V3 — Acute asthma exacerbation simulation content
 * (seventh playable scenario, Phase 17, beside Code Blue, Sepsis,
 * Anaphylaxis, Acute Stroke, Chest Pain / MI and DKA).
 *
 * Educational 2D simulation only: NOT VR/AR, NOT a certification,
 * NOT clinically approved, and not a substitute for the local
 * asthma pathway, prescriber orders, or senior clinical judgement.
 * This is a study simulation of recognition, positioning,
 * prescribed-treatment sequencing, reassessment and escalation,
 * not a clinical protocol.
 *
 * Conservative teaching model, deliberately dose-free: ABCDE +
 * sit upright -> SpO2 and respiratory assessment -> peak flow if
 * able (never delaying treatment) -> prescribed bronchodilator via
 * spacer/nebuliser as prescribed -> reassess response -> escalate
 * (SBAR) for poor response, silent chest or exhaustion ->
 * prescribed steroids as prescribed -> trigger/allergy review ->
 * inhaler technique + action-plan education -> structured
 * handover. No drug doses, oxygen targets or peak-flow thresholds
 * are modelled — those belong to the prescriber and the local
 * protocol. The safety lessons are position, early prescribed
 * bronchodilator, honest reassessment and not delaying escalation.
 * The verified reference is surfaced in-app via
 * src/content/referenceRegistry.ts (SIGN/BTS asthma).
 */
import type { Bilingual } from './scenario';

export const ASTHMA_DISCLAIMER: Bilingual = {
  en: 'Educational study simulation only — not VR, not a certification, not clinically approved, and not a clinical protocol. It does not replace your local asthma pathway, prescriber orders, or senior judgement. Simulated values; real patients vary.',
  ar: 'محاكاة دراسية تعليمية فقط — ليست واقعاً افتراضياً، وليست شهادة، وليست معتمدة سريرياً، وليست بروتوكولاً سريرياً. لا تغني عن مسار الربو المحلي أو أوامر الطبيب أو حكم الأقدم. القيم محاكاة؛ والمرضى الحقيقيون يختلفون.',
};

export const ASTHMA_STEM: Bilingual = {
  en: 'A 19-year-old with known asthma arrives after a night of worsening wheeze and cough following a cold. They are sitting forward, breathing fast, using neck and shoulder muscles, and can speak only in short phrases. Their reliever inhaler at home helped less and less. The simulation clock runs 10x real time — sit them upright, assess breathing and SpO2, give prescribed treatment without delay, reassess honestly and escalate early if the response is poor.',
  ar: 'مريض عمره 19 سنة مصاب بالربو وصل بعد ليلة من تزايد الصفير والسعال عقب نزلة برد. يجلس مائلاً للأمام، يتنفس بسرعة، يستخدم عضلات الرقبة والكتفين، ولا يستطيع الكلام إلا بعبارات قصيرة. بخاخ الإغاثة في البيت أصبح يساعد أقل فأقل. ساعة المحاكاة أسرع 10 مرات من الوقت الحقيقي — أجلسه منتصباً، قيّم التنفس وتشبع الأكسجين، أعطِ العلاج الموصوف دون تأخير، أعد التقييم بصدق وصعّد مبكراً إن كانت الاستجابة ضعيفة.',
};

export type AsthmaActionId =
  | 'assessAbcdeSitUp'
  | 'spo2RespAssess'
  | 'peakFlow'
  | 'bronchodilatorPrescribed'
  | 'reassessResponse'
  | 'escalate'
  | 'steroidsPrescribed'
  | 'triggerAllergyReview'
  | 'inhalerActionPlan'
  | 'handover'
  | 'lieFlatSedate'
  | 'delayEscalation'
  | 'dischargeNoPlan';

export interface AsthmaActionDef {
  id: AsthmaActionId;
  label: Bilingual;
  hint: Bilingual;
}

export const ASTHMA_ACTIONS: AsthmaActionDef[] = [
  {
    id: 'assessAbcdeSitUp',
    label: {
      en: 'ABCDE + sit upright, loosen tight clothing',
      ar: 'ABCDE + إجلاس منتصب وفك الملابس الضيقة',
    },
    hint: {
      en: 'Upright eases breathing; never force a breathless patient flat',
      ar: 'الجلوس المنتصب يسهّل التنفس؛ لا تجبر مريضاً ضيق النفس على الاستلقاء أبداً',
    },
  },
  {
    id: 'spo2RespAssess',
    label: { en: 'SpO2 + respiratory assessment now', ar: 'تشبع الأكسجين + تقييم تنفسي الآن' },
    hint: {
      en: 'Rate, speech, accessory muscles, wheeze — or a silent chest',
      ar: 'المعدل، الكلام، العضلات المساعدة، الصفير — أو صدر صامت',
    },
  },
  {
    id: 'peakFlow',
    label: {
      en: 'Peak flow if able — never delay treatment for it',
      ar: 'ذروة التدفق إن استطاع — لا تؤخر العلاج لأجلها أبداً',
    },
    hint: {
      en: 'Useful trend if the patient can do it; treatment comes first',
      ar: 'اتجاه مفيد إن استطاع المريض؛ العلاج يأتي أولاً',
    },
  },
  {
    id: 'bronchodilatorPrescribed',
    label: {
      en: 'Prescribed bronchodilator via spacer/nebuliser as prescribed',
      ar: 'موسع الشعب الموصوف عبر فاصل/رذاذ كما وُصف',
    },
    hint: {
      en: 'Without delay; dose and device are prescriber decisions',
      ar: 'دون تأخير؛ الجرعة والجهاز قرارات الواصف',
    },
  },
  {
    id: 'reassessResponse',
    label: {
      en: 'Reassess response: breathing, speech, SpO2, wheeze',
      ar: 'أعد تقييم الاستجابة: التنفس، الكلام، التشبع، الصفير',
    },
    hint: {
      en: 'Better, same, or worse? The answer decides escalation',
      ar: 'أفضل، كما هو، أم أسوأ؟ الإجابة تقرر التصعيد',
    },
  },
  {
    id: 'escalate',
    label: {
      en: 'Escalate to senior / respiratory team (SBAR)',
      ar: 'صعّد للأقدم / فريق التنفس (SBAR)',
    },
    hint: {
      en: 'Poor response, silent chest or exhaustion = escalate now',
      ar: 'استجابة ضعيفة أو صدر صامت أو إرهاق = صعّد الآن',
    },
  },
  {
    id: 'steroidsPrescribed',
    label: {
      en: 'Prescribed steroids as prescribed — do not delay',
      ar: 'الستيرويدات الموصوفة كما وُصفت — لا تؤخر',
    },
    hint: {
      en: 'They calm airway inflammation over hours; dose per prescriber',
      ar: 'تهدئ التهاب مجرى الهواء خلال ساعات؛ الجرعة بأمر الواصف',
    },
  },
  {
    id: 'triggerAllergyReview',
    label: {
      en: 'Trigger + allergy review: infection, smoke, missed preventer',
      ar: 'مراجعة المحفزات والحساسية: عدوى، دخان، فوات الوقائي',
    },
    hint: {
      en: 'What set this off decides what prevents the next attack',
      ar: 'ما أثار هذه النوبة يقرر ما يمنع النوبة التالية',
    },
  },
  {
    id: 'inhalerActionPlan',
    label: {
      en: 'Inhaler technique check + written action plan education',
      ar: 'فحص تقنية البخاخ + تعليم خطة عمل مكتوبة',
    },
    hint: {
      en: 'Watch them use it; agree what to do when symptoms worsen',
      ar: 'شاهدهم يستخدمونه؛ اتفقوا على ما يُفعل عند تفاقم الأعراض',
    },
  },
  {
    id: 'handover',
    label: {
      en: 'Structured handover to senior / respiratory team',
      ar: 'تسليم منظم للأقدم / فريق التنفس',
    },
    hint: {
      en: 'Severity, SpO2 trend, treatment given, response, trigger',
      ar: 'الشدة، اتجاه التشبع، العلاج المعطى، الاستجابة، المحفّز',
    },
  },
  {
    id: 'lieFlatSedate',
    label: {
      en: 'Lie them flat and sedate to calm the breathing',
      ar: 'أرقده مسطحاً وخدّره لتهدئة التنفس',
    },
    hint: {
      en: 'Think: what does sedation do to a tiring airway?',
      ar: 'فكّر: ماذا يفعل التخدير بمجرى هواء مرهق؟',
    },
  },
  {
    id: 'delayEscalation',
    label: {
      en: 'Wait and see — reassure without escalating despite poor response',
      ar: 'انتظر وراقب — طمئن دون تصعيد رغم الاستجابة الضعيفة',
    },
    hint: {
      en: 'Think: what is a silent chest really telling you?',
      ar: 'فكّر: ماذا يخبرك الصدر الصامت فعلاً؟',
    },
  },
  {
    id: 'dischargeNoPlan',
    label: {
      en: 'Discharge home now — no action plan needed',
      ar: 'اخرجه للبيت الآن — لا حاجة لخطة عمل',
    },
    hint: {
      en: 'Think: what happens tonight if symptoms return?',
      ar: 'فكّر: ماذا يحدث الليلة إن عادت الأعراض؟',
    },
  },
];

/**
 * Real related lessons, verified in src/data/catalog-index.ts.
 * Titles are read from the catalog at runtime via lessonMeta() —
 * never duplicated here, so a removed lesson simply disappears
 * instead of becoming a dead link.
 */
export const ASTHMA_RELATED_LESSON_IDS = [
  'NV-L08-013', // Asthma: Assessment and Acute Exacerbation Care
  'NV-L14-026', // Acute Respiratory Distress: Assessment and Oxygen Therapy
  'NV-L06-018', // Respiratory Drugs: Bronchodilators and Inhaled Steroids
  'NV-L04-011', // Respiratory Assessment
  'NV-L08-020', // Respiratory Failure: Recognition and Nursing Care
] as const;
