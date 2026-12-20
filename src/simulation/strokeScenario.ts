/**
 * NurseVerse V3 — Acute stroke recognition & escalation simulation
 * content (fourth playable scenario, beside Code Blue, Sepsis and
 * Anaphylaxis).
 *
 * Educational 2D simulation only: NOT VR/AR, NOT a certification,
 * NOT clinically approved, and not a substitute for local stroke
 * protocol, prescriber orders, or senior clinical judgement. This
 * is a study simulation of recognition and escalation, not a
 * clinical protocol.
 *
 * Conservative teaching model, deliberately dose- and
 * threshold-free: recognise with BE-FAST -> establish
 * last-known-well -> escalate to senior / stroke team -> capillary
 * glucose check (a stroke mimic check that must not delay imaging)
 * -> keep nil by mouth with aspiration caution -> do not delay
 * urgent brain imaging / transfer -> measure and report blood
 * pressure without rapidly lowering it on your own (senior /
 * local-protocol direction only) -> repeat neuro observations ->
 * structured handover. Treatment decisions after imaging belong
 * to the stroke team; no drug, dose, eligibility window or BP
 * target is modelled. The verified reference is surfaced in-app via
 * src/content/referenceRegistry.ts; related lessons are real catalog entries.
 */
import type { Bilingual } from './scenario';

export const STROKE_DISCLAIMER: Bilingual = {
  en: 'Educational study simulation only — not VR, not a certification, not clinically approved, and not a clinical protocol. It does not replace your local stroke pathway, prescriber orders, or senior judgement. Simulated values; real patients vary.',
  ar: 'محاكاة دراسية تعليمية فقط — ليست واقعاً افتراضياً، وليست شهادة، وليست معتمدة سريرياً، وليست بروتوكولاً سريرياً. لا تغني عن مسار السكتة الدماغية المحلي أو أوامر الطبيب أو حكم الأقدم. القيم محاكاة؛ والمرضى الحقيقيون يختلفون.',
};

export const STROKE_STEM: Bilingual = {
  en: 'A 68-year-old patient is brought in by their spouse, who noticed at breakfast that one side of the face was drooping, the right arm was weak and speech was slurred. The spouse is at the bedside and can tell you when the patient was last seen completely normal. The simulation clock runs 10x real time — minutes matter, so recognise, escalate and do not delay imaging.',
  ar: 'مريض عمره 68 سنة أحضره شريكه الذي لاحظ أثناء الإفطار تدلي أحد جانبي الوجه وضعف الذراع اليمنى وثقل الكلام. الشريك بجانب السرير ويستطيع إخبارك متى شوهد المريض طبيعياً تماماً آخر مرة. ساعة المحاكاة أسرع 10 مرات من الوقت الحقيقي — الدقائق مهمة، فتعرّف وصعّد ولا تؤخر التصوير.',
};

export type StrokeActionId =
  | 'assessBeFast'
  | 'lastKnownWell'
  | 'escalate'
  | 'glucoseCheck'
  | 'nilByMouth'
  | 'urgentImaging'
  | 'bpCaution'
  | 'neuroReassess'
  | 'handover'
  | 'oralIntake'
  | 'antithromboticEarly'
  | 'rapidBpLowering';

export interface StrokeActionDef {
  id: StrokeActionId;
  label: Bilingual;
  hint: Bilingual;
}

export const STROKE_ACTIONS: StrokeActionDef[] = [
  {
    id: 'assessBeFast',
    label: { en: 'Assess BE-FAST + ABCDE vitals', ar: 'قيّم BE-FAST + علامات ABCDE' },
    hint: {
      en: 'Balance, Eyes, Face, Arm, Speech, Time',
      ar: 'التوازن، العينان، الوجه، الذراع، الكلام، الوقت',
    },
  },
  {
    id: 'lastKnownWell',
    label: {
      en: 'Establish last-known-well + key history',
      ar: 'حدّد آخر وقت كان فيه طبيعياً + التاريخ المهم',
    },
    hint: {
      en: 'Ask the witness; medicines incl. blood thinners, allergies',
      ar: 'اسأل الشاهد؛ الأدوية بما فيها مسيلات الدم، والحساسية',
    },
  },
  {
    id: 'escalate',
    label: {
      en: 'Escalate to senior / stroke team (SBAR)',
      ar: 'صعّد للأقدم / فريق السكتة الدماغية (SBAR)',
    },
    hint: {
      en: 'Say "I suspect acute stroke" plainly',
      ar: 'قل بوضوح: «أشتبه في سكتة دماغية حادة»',
    },
  },
  {
    id: 'glucoseCheck',
    label: { en: 'Capillary glucose check', ar: 'فحص سكر الدم الشعيري' },
    hint: {
      en: 'Low glucose can mimic stroke — never let it delay imaging',
      ar: 'انخفاض السكر قد يحاكي السكتة — لا تدعه يؤخر التصوير أبداً',
    },
  },
  {
    id: 'nilByMouth',
    label: {
      en: 'Keep nil by mouth — aspiration caution',
      ar: 'أبقِه صائماً عن الفم — احذر الاستنشاق',
    },
    hint: {
      en: 'No food, drink or oral medicines until swallow is assessed per protocol',
      ar: 'لا طعام ولا شراب ولا أدوية بالفم حتى يُقيَّم البلع حسب البروتوكول',
    },
  },
  {
    id: 'urgentImaging',
    label: {
      en: 'Urgent brain imaging — transfer now, do not delay',
      ar: 'تصوير دماغ عاجل — انقل الآن ولا تؤخر',
    },
    hint: {
      en: 'Monitor, IV access and paperwork must not hold up the scanner',
      ar: 'المراقبة والمنفذ الوريدي والأوراق يجب ألا تعطل جهاز التصوير',
    },
  },
  {
    id: 'bpCaution',
    label: {
      en: 'Measure + report BP; do not rapidly lower it yourself',
      ar: 'قِس الضغط وأبلغ عنه؛ لا تخفضه بسرعة بنفسك',
    },
    hint: {
      en: 'BP management is senior / local-protocol directed only',
      ar: 'التعامل مع الضغط بتوجيه الأقدم / البروتوكول المحلي فقط',
    },
  },
  {
    id: 'neuroReassess',
    label: {
      en: 'Repeat neuro observations + vitals',
      ar: 'كرر ملاحظات الأعصاب + العلامات الحيوية',
    },
    hint: {
      en: 'Consciousness, speech, limb power — report any worsening at once',
      ar: 'الوعي والكلام وقوة الأطراف — أبلغ عن أي تدهور فوراً',
    },
  },
  {
    id: 'handover',
    label: {
      en: 'Structured handover to stroke team / imaging',
      ar: 'تسليم منظم لفريق السكتة / التصوير',
    },
    hint: {
      en: 'BE-FAST findings, last-known-well, glucose, NPO, medicines',
      ar: 'نتائج BE-FAST، آخر وقت طبيعي، السكر، الصيام، الأدوية',
    },
  },
  {
    id: 'oralIntake',
    label: {
      en: 'Offer a drink and oral medicines now',
      ar: 'قدّم شراباً وأدوية بالفم الآن',
    },
    hint: { en: 'Think: is swallowing safe yet?', ar: 'فكّر: هل البلع آمن بعد؟' },
  },
  {
    id: 'antithromboticEarly',
    label: {
      en: 'Give aspirin / blood thinner before imaging',
      ar: 'أعطِ أسبرين / مسيل دم قبل التصوير',
    },
    hint: { en: 'Think: has bleeding been excluded yet?', ar: 'فكّر: هل استُبعد النزيف بعد؟' },
  },
  {
    id: 'rapidBpLowering',
    label: {
      en: 'Rapidly lower the BP on your own initiative',
      ar: 'اخفض الضغط بسرعة بمبادرة منك',
    },
    hint: {
      en: 'Think: whose decision is BP management here?',
      ar: 'فكّر: قرار التعامل مع الضغط لمن هنا؟',
    },
  },
];

/**
 * Real related lessons, verified in src/data/catalog-index.ts.
 * Titles are read from the catalog at runtime via lessonMeta() —
 * never duplicated here, so a removed lesson simply disappears
 * instead of becoming a dead link.
 */
export const STROKE_RELATED_LESSON_IDS = [
  'NV-L14-033', // Acute Stroke: Recognition, Thrombolysis and Emergency Care
  'NV-L08-022', // Ischemic Stroke: Assessment and Nursing Care
  'NV-L08-023', // Hemorrhagic Stroke: Assessment and Nursing Care
  'NV-L08-024', // Transient Ischemic Attack and Stroke Prevention
  'NV-L18-024', // Integrated Reasoning: Altered Consciousness and Stroke
] as const;
