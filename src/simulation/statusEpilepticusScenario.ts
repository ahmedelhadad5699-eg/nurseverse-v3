/**
 * NurseVerse V3 — Status epilepticus simulation content (eleventh
 * playable scenario, Phase 24, beside Code Blue, Sepsis,
 * Anaphylaxis, Acute Stroke, Chest Pain / MI, DKA, Asthma,
 * Hypoglycaemia, Opioid Overdose and Upper GI Bleed).
 *
 * Educational 2D simulation only: NOT VR/AR, NOT a certification,
 * NOT clinically approved, and not a substitute for the local
 * status-epilepticus protocol, prescriber orders, or senior
 * clinical judgement.
 *
 * Conservative teaching model, deliberately dose-free: protect
 * from injury + time the seizure + call for help -> airway care
 * and oxygen to the prescribed target -> capillary glucose check
 * (a reversible cause) -> IV access and bloods as directed ->
 * SBAR escalation -> prescribed emergency anti-seizure medicine
 * exactly as prescribed / per local protocol, watching breathing
 * afterwards -> reassess whether convulsions continue and
 * escalate again if they do -> recovery position and post-ictal
 * monitoring once convulsions stop -> cause / trigger review for
 * the prescriber -> structured handover. No drug name, dose,
 * route or repeat interval is modelled — those belong to the
 * local protocol and prescriber. The only time threshold taught
 * is the definition itself: a seizure reaching five minutes is
 * status epilepticus and is treated as an emergency now.
 */
import type { Bilingual } from './scenario';

export const STATUS_EPILEPTICUS_DISCLAIMER: Bilingual = {
  en: 'Educational study simulation only — not VR, not a certification, not clinically approved, and not a clinical protocol. It does not replace your local status-epilepticus protocol, prescriber orders, or senior judgement. Simulated values; real patients vary.',
  ar: 'محاكاة دراسية تعليمية فقط — ليست واقعاً افتراضياً، وليست شهادة، وليست معتمدة سريرياً، وليست بروتوكولاً سريرياً. لا تغني عن بروتوكول الحالة الصرعية المحلي أو أوامر الطبيب أو حكم الأقدم. القيم محاكاة؛ والمرضى الحقيقيون يختلفون.',
};

export const STATUS_EPILEPTICUS_STEM: Bilingual = {
  en: 'An adult with epilepsy is having a generalised tonic-clonic seizure on the ward: unresponsive, limbs jerking, breathing noisy. The simulation clock runs 10x real time and starts as the seizure starts — protect, time it, call for help, guard the airway, check glucose, escalate, and give the prescribed emergency anti-seizure medicine exactly as prescribed. At five minutes this is status epilepticus: treat now.',
  ar: 'بالغ مصاب بالصرع يتعرض لنوبة توترية رمعية عامة في القسم: غير مستجيب، وأطرافه تنتفض، وتنفسه صاخب. ساعة المحاكاة أسرع 10 مرات من الوقت الحقيقي وتبدأ مع بدء النوبة — احمِه، وسجّل الوقت، واطلب المساعدة، واحرس مجرى الهواء، وافحص السكر، وصعّد، وأعطِ دواء الطوارئ المضاد للنوبات الموصوف كما وُصف بالضبط. عند خمس دقائق هذه حالة صرعية مستمرة: عالج الآن.',
};

export type StatusEpilepticusActionId =
  | 'protectTimeCallHelp'
  | 'airwayOxygen'
  | 'glucoseCheck'
  | 'ivAccessBloods'
  | 'escalate'
  | 'firstLinePrescribed'
  | 'reassessSeizure'
  | 'recoveryPositionMonitor'
  | 'causeReview'
  | 'handover'
  | 'objectInMouth'
  | 'restrainLimbs'
  | 'oralIntakeDuringSeizure';

export interface StatusEpilepticusActionDef {
  id: StatusEpilepticusActionId;
  label: Bilingual;
  hint: Bilingual;
}

export const STATUS_EPILEPTICUS_ACTIONS: StatusEpilepticusActionDef[] = [
  {
    id: 'protectTimeCallHelp',
    label: {
      en: 'Protect from injury, cushion the head, time the seizure, call for help, stay',
      ar: 'احمِه من الإصابة، ضع وسادة تحت الرأس، سجّل وقت النوبة، اطلب المساعدة وابقَ',
    },
    hint: {
      en: 'Duration decides treatment — a seizure reaching five minutes is status epilepticus',
      ar: 'المدة تقرر العلاج — نوبة تبلغ خمس دقائق هي حالة صرعية مستمرة',
    },
  },
  {
    id: 'airwayOxygen',
    label: {
      en: 'Airway care + oxygen to the prescribed target, suction ready, monitor SpO₂',
      ar: 'رعاية مجرى الهواء + أكسجين للهدف الموصوف، وشفط جاهز، ومراقبة تشبع الأكسجين',
    },
    hint: {
      en: 'Convulsions threaten the airway and breathing — guard both without forcing anything in',
      ar: 'التشنجات تهدد مجرى الهواء والتنفس — احرسهما دون إدخال أي شيء بالقوة',
    },
  },
  {
    id: 'glucoseCheck',
    label: {
      en: 'Capillary glucose check — look for a reversible cause',
      ar: 'فحص سكر الدم الشعيري — ابحث عن سبب قابل للعكس',
    },
    hint: {
      en: 'Low glucose can cause or prolong seizures and is quick to find',
      ar: 'انخفاض السكر قد يسبب النوبات أو يطيلها واكتشافه سريع',
    },
  },
  {
    id: 'ivAccessBloods',
    label: { en: 'IV access + bloods as directed', ar: 'منفذ وريدي + عينات دم كما هو موجه' },
    hint: {
      en: 'Access ready before the prescribed emergency medicine is needed',
      ar: 'منفذ جاهز قبل الحاجة إلى دواء الطوارئ الموصوف',
    },
  },
  {
    id: 'escalate',
    label: {
      en: 'Notify / escalate to senior and critical-care pathway (SBAR)',
      ar: 'أبلغ / صعّد للأقدم ومسار العناية الحرجة (SBAR)',
    },
    hint: {
      en: 'A seizure that will not stop needs senior help early, not after it fails to stop',
      ar: 'نوبة لا تتوقف تحتاج مساعدة الأقدم مبكراً، لا بعد فشل توقفها',
    },
  },
  {
    id: 'firstLinePrescribed',
    label: {
      en: 'Prescribed emergency anti-seizure medicine exactly as prescribed / per local protocol; watch breathing after',
      ar: 'دواء الطوارئ المضاد للنوبات الموصوف كما وُصف بالضبط / حسب البروتوكول المحلي؛ وراقب التنفس بعده',
    },
    hint: {
      en: 'Every extra minute of convulsions risks the brain — and the medicine can slow breathing',
      ar: 'كل دقيقة تشنج إضافية تهدد الدماغ — والدواء قد يبطئ التنفس',
    },
  },
  {
    id: 'reassessSeizure',
    label: {
      en: 'Reassess: still convulsing? breathing, vitals, timing — escalate again if it continues',
      ar: 'أعد التقييم: ما زال يتشنج؟ التنفس والعلامات الحيوية والوقت — صعّد مجدداً إن استمر',
    },
    hint: {
      en: 'Continuing convulsions after treatment are the next emergency, not a reason to wait',
      ar: 'استمرار التشنجات بعد العلاج هو الطارئ التالي، لا سبب للانتظار',
    },
  },
  {
    id: 'recoveryPositionMonitor',
    label: {
      en: 'When convulsions stop: recovery position, airway watch, post-ictal and neuro monitoring',
      ar: 'عند توقف التشنجات: وضعية الإفاقة، ومراقبة مجرى الهواء، ومراقبة ما بعد النوبة والأعصاب',
    },
    hint: {
      en: 'Post-ictal patients are drowsy and can obstruct or seize again — keep watching',
      ar: 'مرضى ما بعد النوبة خاملون وقد ينسد مجرى هوائهم أو تتكرر النوبة — واصل المراقبة',
    },
  },
  {
    id: 'causeReview',
    label: {
      en: 'Flag possible causes for the prescriber: missed anti-seizure medicines, illness, triggers, witness account',
      ar: 'نبّه الواصف للأسباب المحتملة: أدوية مضادة للنوبات فائتة، مرض، محفزات، وصف الشاهد',
    },
    hint: {
      en: 'Treating the cause prevents the next seizure — your history is part of the treatment',
      ar: 'علاج السبب يمنع النوبة التالية — تاريخك المرضي جزء من العلاج',
    },
  },
  {
    id: 'handover',
    label: {
      en: 'Structured handover: seizure duration, glucose, medicine given, vitals trend, response, plan',
      ar: 'تسليم منظم: مدة النوبة، السكر، الدواء المعطى، اتجاه العلامات، الاستجابة، الخطة',
    },
    hint: {
      en: 'How long it lasted and what was given decide the next step — hand both over',
      ar: 'كم دامت وماذا أُعطي يقرران الخطوة التالية — سلّم كليهما',
    },
  },
  {
    id: 'objectInMouth',
    label: {
      en: 'Put a spoon or airway in the mouth to stop the tongue being swallowed',
      ar: 'ضع ملعقة أو مجرى هواء في الفم لمنع ابتلاع اللسان',
    },
    hint: {
      en: 'Think: what does forcing an object between clenched teeth injure?',
      ar: 'فكّر: ماذا يؤذي إدخال جسم بالقوة بين أسنان مطبقة؟',
    },
  },
  {
    id: 'restrainLimbs',
    label: {
      en: 'Hold the limbs down firmly to stop the jerking',
      ar: 'أمسك الأطراف بقوة لإيقاف الانتفاض',
    },
    hint: {
      en: 'Think: can restraint stop a seizure — and what can it break?',
      ar: 'فكّر: هل يمكن للتقييد أن يوقف نوبة — وماذا يمكن أن يكسر؟',
    },
  },
  {
    id: 'oralIntakeDuringSeizure',
    label: {
      en: 'Give water and the usual oral anti-seizure tablets during the seizure',
      ar: 'أعطِ ماء وأقراص مضادات النوبات الفموية المعتادة أثناء النوبة',
    },
    hint: {
      en: 'Think: where does oral intake go in a patient who cannot swallow or protect the airway?',
      ar: 'فكّر: أين يذهب الأكل والشرب عند مريض لا يستطيع البلع أو حماية مجرى الهواء؟',
    },
  },
];

/**
 * Real related lessons, verified in src/data/catalog-index.ts.
 * Titles are read from the catalog at runtime via lessonMeta().
 */
export const STATUS_EPILEPTICUS_RELATED_LESSON_IDS = [
  'NV-L14-035', // Status Epilepticus: Emergency Assessment and Management
  'NV-L08-026', // Status Epilepticus: Emergency Recognition and Care
  'NV-L08-025', // Seizures and Epilepsy: Assessment and Nursing Care
  'NV-L14-005', // Airway Management: Assessment, Positioning and Adjuncts
  'NV-L14-004', // The Primary Survey: The ABCDE Approach
] as const;
