/**
 * NurseVerse V3 — Hypoglycaemia simulation content (eighth playable
 * scenario, Phase 19, beside Code Blue, Sepsis, Anaphylaxis, Acute
 * Stroke, Chest Pain / MI, DKA and Asthma).
 *
 * Educational 2D simulation only: NOT VR/AR, NOT a certification,
 * NOT clinically approved, and not a substitute for the local
 * hypoglycaemia protocol, prescriber orders, or senior clinical
 * judgement. This is a study simulation of recognition, glucose
 * checking, protocol treatment sequencing, rechecking, cause
 * review and escalation, not a clinical protocol.
 *
 * Conservative teaching model, deliberately dose-free: ABCDE +
 * stay with the patient -> capillary glucose now -> fast-acting
 * carbohydrate exactly as the local protocol/prescription directs
 * (only if awake and able to swallow safely) -> recheck glucose
 * and symptoms -> escalate (SBAR) if not recovering, unable to
 * swallow, or worsening -> longer-acting carbohydrate/meal once
 * recovered, as protocol directs -> cause review (insulin or
 * glucose-lowering medicines, missed meal, exercise, alcohol,
 * illness) -> safety education (recognition, carrying treatment,
 * driving rules per local guidance) -> structured handover.
 * No carbohydrate amounts, glucagon or IV glucose doses, and no
 * glucose thresholds are modelled — those belong to the local
 * protocol and prescriber. The simulated glucose reading is a
 * teaching value for this fictional patient, shown in mmol/L with
 * the mg/dL conversion, and is hidden until measured.
 */
import type { Bilingual } from './scenario';

export const HYPOGLYCEMIA_DISCLAIMER: Bilingual = {
  en: 'Educational study simulation only — not VR, not a certification, not clinically approved, and not a clinical protocol. It does not replace your local hypoglycaemia protocol, prescriber orders, or senior judgement. Simulated values; real patients vary.',
  ar: 'محاكاة دراسية تعليمية فقط — ليست واقعاً افتراضياً، وليست شهادة، وليست معتمدة سريرياً، وليست بروتوكولاً سريرياً. لا تغني عن بروتوكول هبوط السكر المحلي أو أوامر الطبيب أو حكم الأقدم. القيم محاكاة؛ والمرضى الحقيقيون يختلفون.',
};

export const HYPOGLYCEMIA_STEM: Bilingual = {
  en: 'A 46-year-old who uses insulin is found sweaty, shaky, pale and irritable after missing lunch on a busy ward round. They are awake, answering slowly, and can swallow safely. The simulation clock runs 10x real time — stay with them, check capillary glucose now, treat exactly as your local protocol directs, recheck, and find the cause before it happens again.',
  ar: 'مريض عمره 46 سنة يستخدم الإنسولين وُجد متعرقاً ومرتجفاً وشاحباً وعصبياً بعد فوات الغداء في جولة مزدحمة. مستيقظ، يجيب ببطء، ويستطيع البلع بأمان. ساعة المحاكاة أسرع 10 مرات من الوقت الحقيقي — ابقَ معه، قِس سكر الدم الشعري الآن، عالج كما يوجه بروتوكولك المحلي بالضبط، أعد القياس، وابحث عن السبب قبل أن يتكرر.',
};

export type HypoglycemiaActionId =
  | 'assessAbcdeStay'
  | 'glucoseCheck'
  | 'fastCarbProtocol'
  | 'recheckGlucose'
  | 'escalate'
  | 'longCarbMeal'
  | 'causeReview'
  | 'safetyEducation'
  | 'handover'
  | 'giveInsulin'
  | 'leaveToSleep'
  | 'dischargeNoReview';

export interface HypoglycemiaActionDef {
  id: HypoglycemiaActionId;
  label: Bilingual;
  hint: Bilingual;
}

export const HYPOGLYCEMIA_ACTIONS: HypoglycemiaActionDef[] = [
  {
    id: 'assessAbcdeStay',
    label: {
      en: 'ABCDE + stay with the patient, do not leave them alone',
      ar: 'ABCDE + ابقَ مع المريض ولا تتركه وحده',
    },
    hint: {
      en: 'Sweaty, shaky, irritable on insulin = hypoglycaemia until proven otherwise',
      ar: 'تعرق وارتجاف وعصبية مع الإنسولين = هبوط سكر حتى يثبت العكس',
    },
  },
  {
    id: 'glucoseCheck',
    label: { en: 'Capillary glucose check now', ar: 'قياس سكر الدم الشعري الآن' },
    hint: {
      en: 'Confirm it, record it with the time and the symptoms',
      ar: 'أكّده وسجّله مع الوقت والأعراض',
    },
  },
  {
    id: 'fastCarbProtocol',
    label: {
      en: 'Fast-acting carbohydrate as local protocol directs (awake, swallowing safely)',
      ar: 'كربوهيدرات سريعة كما يوجه البروتوكول المحلي (مستيقظ ويبلع بأمان)',
    },
    hint: {
      en: 'Amount and form are protocol decisions — never by mouth if unable to swallow',
      ar: 'الكمية والشكل قرارات البروتوكول — لا شيء بالفم أبداً إن عجز عن البلع',
    },
  },
  {
    id: 'recheckGlucose',
    label: {
      en: 'Recheck glucose + symptoms after treatment',
      ar: 'أعد قياس السكر + الأعراض بعد العلاج',
    },
    hint: {
      en: 'Recovering or not? The recheck decides repeat treatment and escalation',
      ar: 'يتحسن أم لا؟ إعادة القياس تقرر تكرار العلاج والتصعيد',
    },
  },
  {
    id: 'escalate',
    label: {
      en: 'Notify / escalate to senior or prescriber (SBAR)',
      ar: 'أبلغ / صعّد للأقدم أو الواصف (SBAR)',
    },
    hint: {
      en: 'Not recovering, unable to swallow, or worsening = escalate urgently',
      ar: 'لا يتحسن أو عاجز عن البلع أو يسوء = صعّد عاجلاً',
    },
  },
  {
    id: 'longCarbMeal',
    label: {
      en: 'Longer-acting carbohydrate / meal once recovered, per protocol',
      ar: 'كربوهيدرات أطول مفعولاً / وجبة بعد التعافي، حسب البروتوكول',
    },
    hint: {
      en: 'Fast treatment alone can wear off while insulin is still acting',
      ar: 'العلاج السريع وحده قد ينتهي بينما الإنسولين ما زال يعمل',
    },
  },
  {
    id: 'causeReview',
    label: {
      en: 'Cause review: insulin/medicines, missed meal, exercise, alcohol, illness',
      ar: 'مراجعة السبب: الإنسولين/الأدوية، فوات وجبة، مجهود، كحول، مرض',
    },
    hint: {
      en: 'Treating the episode without its cause invites the next one',
      ar: 'علاج النوبة دون سببها يدعو النوبة التالية',
    },
  },
  {
    id: 'safetyEducation',
    label: {
      en: 'Safety education: early signs, carry treatment, driving guidance',
      ar: 'تعليم السلامة: العلامات المبكرة، حمل العلاج، إرشادات القيادة',
    },
    hint: {
      en: 'Teach-back: what will they do at the first shaky, sweaty feeling?',
      ar: 'التعليم بالإعادة: ماذا سيفعل عند أول شعور بالارتجاف والتعرق؟',
    },
  },
  {
    id: 'handover',
    label: {
      en: 'Structured handover: reading, treatment, recheck, cause',
      ar: 'تسليم منظم: القراءة، العلاج، إعادة القياس، السبب',
    },
    hint: {
      en: 'Times and readings are the handover in hypoglycaemia',
      ar: 'الأوقات والقراءات هي جوهر التسليم في هبوط السكر',
    },
  },
  {
    id: 'giveInsulin',
    label: {
      en: 'Give insulin now to correct the symptoms',
      ar: 'أعطِ الإنسولين الآن لتصحيح الأعراض',
    },
    hint: {
      en: 'Think: which direction is the glucose already going?',
      ar: 'فكّر: في أي اتجاه يتحرك السكر أصلاً؟',
    },
  },
  {
    id: 'leaveToSleep',
    label: {
      en: 'Leave them alone to sleep it off and recheck later',
      ar: 'اتركه وحده لينام ويتعافى وأعد القياس لاحقاً',
    },
    hint: {
      en: 'Think: what happens if consciousness falls while alone?',
      ar: 'فكّر: ماذا يحدث إن انخفض الوعي وهو وحده؟',
    },
  },
  {
    id: 'dischargeNoReview',
    label: {
      en: 'Send them home now — no cause review or follow-up needed',
      ar: 'أرسله للبيت الآن — لا حاجة لمراجعة سبب أو متابعة',
    },
    hint: {
      en: 'Think: what caused this, and is that insulin still acting?',
      ar: 'فكّر: ما سبب هذا، وهل ما زال ذلك الإنسولين يعمل؟',
    },
  },
];

/**
 * Real related lessons, verified in src/data/catalog-index.ts.
 * Titles are read from the catalog at runtime via lessonMeta() —
 * never duplicated here, so a removed lesson simply disappears
 * instead of becoming a dead link.
 */
export const HYPOGLYCEMIA_RELATED_LESSON_IDS = [
  'NV-L06-016', // Insulin: Types, Action and Administration
  'NV-L08-034', // Diabetes Mellitus Type 1: Assessment and Management
  'NV-L08-035', // Diabetes Mellitus Type 2: Assessment and Management
  'NV-L06-017', // Oral Hypoglycaemic Drugs
  'NV-L02-027', // The Pancreas, Blood Glucose and Diabetes Physiology
] as const;
