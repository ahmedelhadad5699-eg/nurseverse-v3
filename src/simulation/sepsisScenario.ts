/**
 * NurseVerse V3 — Sepsis recognition simulation content (goal 10
 * foundation, second playable scenario beside Code Blue).
 *
 * Educational 2D simulation only: NOT VR/AR, NOT a certification,
 * NOT clinically approved, and not a substitute for local sepsis
 * protocol, prescriber orders, or senior clinical judgement.
 *
 * Conservative protocol model, deliberately dose-free: recognise
 * (ABCDE + vitals) → escalate → oxygen titrated to the local target
 * → blood cultures + lactate before antibiotics when that does not
 * delay them → prescribed broad-spectrum antibiotics per local
 * protocol (allergy/prescription checked, no drug or dose modelled)
 * → prescribed IV fluids with reassessment (no volume modelled) →
 * urine-output/fluid-balance monitoring → identify the likely source
 * → reassess and re-escalate if not improving. The verified reference
 * is surfaced in-app via src/content/referenceRegistry.ts (NICE NG51).
 */
import type { Bilingual } from './scenario';

export const SEPSIS_DISCLAIMER: Bilingual = {
  en: 'Educational simulation only — not VR, not a certification, not clinically approved, and not a substitute for your local sepsis protocol or prescriber orders. Simulated values; real patients vary.',
  ar: 'محاكاة تعليمية فقط — ليست واقعاً افتراضياً، وليست شهادة، وليست معتمدة سريرياً، ولا تغني عن بروتوكول الإنتان المحلي أو أوامر الطبيب المعالج. القيم محاكاة؛ والمرضى الحقيقيون يختلفون.',
};

export const SEPSIS_STEM: Bilingual = {
  en: 'A 72-year-old inpatient was admitted yesterday with a cough and fever. The nurse call bell rings: she is newly confused, breathing fast, with mottled knees and very little urine in the bag. The observation chart is at the bedside. The simulation clock runs 30× real time — the first hour matters.',
  ar: 'مريضة عمرها 72 سنة دخلت المستشفى أمس بسعال وحمى. يرن جرس الاستدعاء: أصبحت مشوشة حديثاً، تتنفس بسرعة، ركبتاها مبرقشتان، والبول في الكيس قليل جداً. جدول العلامات الحيوية بجانب السرير. ساعة المحاكاة أسرع 30 مرة من الوقت الحقيقي — الساعة الأولى مهمة.',
};

export type SepsisActionId =
  | 'assess'
  | 'escalate'
  | 'oxygen'
  | 'culturesLactate'
  | 'antibiotics'
  | 'fluids'
  | 'urineMonitoring'
  | 'identifySource'
  | 'reassess';

export interface SepsisActionDef {
  id: SepsisActionId;
  label: Bilingual;
  hint: Bilingual;
}

export const SEPSIS_ACTIONS: SepsisActionDef[] = [
  {
    id: 'assess',
    label: { en: 'Assess ABCDE + full vitals', ar: 'قيّم ABCDE + العلامات الحيوية كاملة' },
    hint: {
      en: 'Recognise: infection + organ dysfunction signs',
      ar: 'تعرّف: عدوى + علامات خلل في الأعضاء',
    },
  },
  {
    id: 'escalate',
    label: {
      en: 'Escalate to senior / rapid response (SBAR)',
      ar: 'صعّد للأقدم / فريق الاستجابة السريعة (SBAR)',
    },
    hint: { en: 'Say “I suspect sepsis” plainly', ar: 'قل بوضوح: «أشتبه في إنتان»' },
  },
  {
    id: 'oxygen',
    label: {
      en: 'Give oxygen, titrate to local target',
      ar: 'أعطِ الأكسجين وعايره حسب الهدف المحلي',
    },
    hint: { en: 'Reassess breathing and SpO₂', ar: 'أعد تقييم التنفس وتشبع الأكسجين' },
  },
  {
    id: 'culturesLactate',
    label: {
      en: 'Blood cultures + lactate (before antibiotics if no delay)',
      ar: 'مزارع دم + لاكتات (قبل المضادات إن لم يؤخرها)',
    },
    hint: { en: 'Do not let sampling delay antibiotics', ar: 'لا تدع أخذ العينات يؤخر المضادات' },
  },
  {
    id: 'antibiotics',
    label: {
      en: 'Give prescribed antibiotics per local protocol',
      ar: 'أعطِ المضادات الموصوفة حسب البروتوكول المحلي',
    },
    hint: {
      en: 'Check allergy + prescription first; no dose modelled',
      ar: 'تحقق من الحساسية والوصفة أولاً؛ لا جرعة في المحاكاة',
    },
  },
  {
    id: 'fluids',
    label: {
      en: 'Give prescribed IV fluids + reassess',
      ar: 'أعطِ السوائل الوريدية الموصوفة + أعد التقييم',
    },
    hint: {
      en: 'Check contraindications; watch lungs and BP',
      ar: 'تحقق من موانع الاستعمال؛ راقب الرئتين والضغط',
    },
  },
  {
    id: 'urineMonitoring',
    label: { en: 'Monitor urine output + fluid balance', ar: 'راقب كمية البول + توازن السوائل' },
    hint: {
      en: 'Hourly output; catheter only if indicated',
      ar: 'كمية كل ساعة؛ القسطرة عند الحاجة فقط',
    },
  },
  {
    id: 'identifySource',
    label: { en: 'Identify the likely infection source', ar: 'حدّد مصدر العدوى المرجح' },
    hint: {
      en: 'Use the clues in the stem and assessment',
      ar: 'استخدم الأدلة في الحالة والتقييم',
    },
  },
  {
    id: 'reassess',
    label: {
      en: 'Reassess vitals + response, re-escalate if worse',
      ar: 'أعد تقييم العلامات والاستجابة، وصعّد مجدداً إن ساءت',
    },
    hint: {
      en: 'Repeat lactate if it was raised, per protocol',
      ar: 'كرر اللاكتات إن كان مرتفعاً، حسب البروتوكول',
    },
  },
];

export interface SourceOption {
  id: string;
  label: Bilingual;
  correct: boolean;
  feedback: Bilingual;
}

export const SOURCE_OPTIONS: SourceOption[] = [
  {
    id: 'chest',
    label: {
      en: 'Chest infection — cough, fever, fast breathing, low SpO₂',
      ar: 'عدوى صدرية — سعال وحمى وتنفس سريع وتشبع منخفض',
    },
    correct: true,
    feedback: {
      en: 'Correct. The admission story (cough + fever) with tachypnoea and low SpO₂ points to a chest source. Tell the senior — source control and imaging decisions are theirs per local protocol.',
      ar: 'صحيح. قصة الدخول (سعال + حمى) مع سرعة التنفس وانخفاض التشبع تشير إلى مصدر صدري. أبلغ الأقدم — قرارات التحكم في المصدر والتصوير له حسب البروتوكول المحلي.',
    },
  },
  {
    id: 'urinary',
    label: {
      en: 'Urinary infection — confusion and low urine output',
      ar: 'عدوى بولية — تشوش وقلة بول',
    },
    correct: false,
    feedback: {
      en: 'Confusion and low urine output here are signs of organ dysfunction, not proof of a urinary source. The cough, fever and breathing signs point elsewhere — look again.',
      ar: 'التشوش وقلة البول هنا علامتا خلل في الأعضاء، وليسا دليلاً على مصدر بولي. السعال والحمى وعلامات التنفس تشير إلى مكان آخر — انظر مجدداً.',
    },
  },
  {
    id: 'line',
    label: {
      en: 'IV line infection — remove the line now',
      ar: 'عدوى القسطرة الوريدية — أزلها الآن',
    },
    correct: false,
    feedback: {
      en: 'Nothing in the stem describes a red, painful line site or a long-standing line. Do not remove access you need for treatment on a guess — re-read the clues.',
      ar: 'لا شيء في الحالة يصف احمراراً أو ألماً مكان القسطرة أو قسطرة قديمة. لا تزل منفذاً تحتاجه للعلاج بناءً على تخمين — أعد قراءة الأدلة.',
    },
  },
  {
    id: 'wound',
    label: {
      en: 'Wound infection — inspect and dress the wound',
      ar: 'عدوى جرح — افحص الجرح وضمّده',
    },
    correct: false,
    feedback: {
      en: 'No wound or operation is described in this stem. The respiratory clues are the ones to follow.',
      ar: 'لا يوجد جرح أو عملية موصوفة في هذه الحالة. الأدلة التنفسية هي المطلوب تتبعها.',
    },
  },
];

/**
 * Real related lessons, verified in src/data/catalog-index.ts.
 * Titles are read from the catalog at runtime via lessonMeta() —
 * never duplicated here, so a removed lesson simply disappears
 * instead of becoming a dead link.
 */
export const SEPSIS_RELATED_LESSON_IDS = [
  'NV-L04-038', // Recognising and Responding to Sepsis Warning Signs
  'NV-L09-042', // Sepsis: Recognition, Early Management and Nursing Care
  'NV-L14-015', // Septic Shock: Early Recognition and the Sepsis Bundle
  'NV-L14-017', // Sepsis Bundles and Early Goal-Directed Care
  'NV-L18-022', // Integrated Reasoning: Sepsis Recognition and Response
] as const;
