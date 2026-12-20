/**
 * NurseVerse V3 — Acute chest pain / suspected MI simulation content
 * (fifth playable scenario, beside Code Blue, Sepsis, Anaphylaxis
 * and Acute Stroke).
 *
 * Educational 2D simulation only: NOT VR/AR, NOT a certification,
 * NOT clinically approved, and not a substitute for local chest-pain
 * protocol, prescriber orders, or senior clinical judgement. This is
 * a study simulation of recognition and escalation, not a clinical
 * protocol.
 *
 * Conservative teaching model, deliberately dose-free: stop exertion
 * and rest -> ABCDE + focused pain history -> 12-lead ECG promptly
 * (teaching window: within 10 simulation-minutes; local protocol
 * rules) -> escalate to senior / cardiology (SBAR) -> cardiac
 * monitoring with a defibrillator available -> IV access + bloods
 * (including troponin) per protocol without delaying ECG or
 * reperfusion -> check allergy / bleeding risk and give
 * antiplatelet or other medicines only as prescribed / per local
 * protocol -> activate the reperfusion pathway and prepare transfer
 * as directed -> repeat pain score + vitals -> structured handover.
 * Reperfusion decisions and all drug choices/doses belong to the
 * senior / cardiology team; none are modelled here. The verified reference is surfaced in-app via
 * src/content/referenceRegistry.ts; related lessons are real catalog entries.
 */
import type { Bilingual } from './scenario';

export const MI_DISCLAIMER: Bilingual = {
  en: 'Educational study simulation only — not VR, not a certification, not clinically approved, and not a clinical protocol. It does not replace your local chest-pain pathway, prescriber orders, or senior judgement. Simulated values; real patients vary.',
  ar: 'محاكاة دراسية تعليمية فقط — ليست واقعاً افتراضياً، وليست شهادة، وليست معتمدة سريرياً، وليست بروتوكولاً سريرياً. لا تغني عن مسار ألم الصدر المحلي أو أوامر الطبيب أو حكم الأقدم. القيم محاكاة؛ والمرضى الحقيقيون يختلفون.',
};

export const MI_STEM: Bilingual = {
  en: 'A 59-year-old patient arrives clutching the centre of their chest: heavy, crushing pain that started 40 minutes ago at rest, spreading to the left arm and jaw, with sweating, nausea and breathlessness. They look pale and anxious and keep saying it feels like indigestion. The simulation clock runs 10x real time — time is heart muscle, so rest, ECG, escalate and do not delay the reperfusion pathway.',
  ar: 'مريض عمره 59 سنة وصل ممسكاً بمنتصف صدره: ألم ثقيل ساحق بدأ منذ 40 دقيقة أثناء الراحة، ينتشر إلى الذراع اليسرى والفك، مع تعرّق وغثيان وضيق نفس. يبدو شاحباً وقلقاً ويكرر أنه يشبه عسر الهضم. ساعة المحاكاة أسرع 10 مرات من الوقت الحقيقي — الوقت عضلة قلب، فأرح المريض واعمل تخطيط القلب وصعّد ولا تؤخر مسار إعادة التروية.',
};

export type MiActionId =
  | 'assessAbcdePain'
  | 'ecg12'
  | 'escalate'
  | 'cardiacMonitoring'
  | 'ivAccessBloods'
  | 'medsCheck'
  | 'reperfusionPathway'
  | 'reassessPainVitals'
  | 'handover'
  | 'exertionWalk'
  | 'delayEcg'
  | 'unprescribedMeds';

export interface MiActionDef {
  id: MiActionId;
  label: Bilingual;
  hint: Bilingual;
}

export const MI_ACTIONS: MiActionDef[] = [
  {
    id: 'assessAbcdePain',
    label: {
      en: 'Rest the patient + ABCDE and pain history',
      ar: 'أرح المريض + ABCDE وتاريخ الألم',
    },
    hint: {
      en: 'Stop exertion, sit/lie as comfortable; onset, radiation, sweating, nausea',
      ar: 'أوقف المجهود، أجلسه/أرقده بما يريحه؛ البداية والانتشار والتعرق والغثيان',
    },
  },
  {
    id: 'ecg12',
    label: { en: '12-lead ECG now — do not delay', ar: 'تخطيط قلب 12 قطباً الآن — لا تؤخر' },
    hint: {
      en: 'Teaching window: within 10 minutes of arrival; local protocol rules',
      ar: 'نافذة تعليمية: خلال 10 دقائق من الوصول؛ والبروتوكول المحلي هو الحكم',
    },
  },
  {
    id: 'escalate',
    label: {
      en: 'Escalate to senior / cardiology (SBAR)',
      ar: 'صعّد للأقدم / طبيب القلب (SBAR)',
    },
    hint: {
      en: 'Say "I suspect acute MI" plainly, with the ECG',
      ar: 'قل بوضوح: «أشتبه في جلطة قلبية حادة» مع التخطيط',
    },
  },
  {
    id: 'cardiacMonitoring',
    label: {
      en: 'Cardiac monitoring + defibrillator available',
      ar: 'مراقبة قلب + جهاز صدمات متاح',
    },
    hint: {
      en: 'Arrhythmia risk is highest early — never leave unmonitored',
      ar: 'خطر اضطراب النظم أعلى مبكراً — لا تتركه دون مراقبة أبداً',
    },
  },
  {
    id: 'ivAccessBloods',
    label: {
      en: 'IV access + bloods incl. troponin (per protocol)',
      ar: 'منفذ وريدي + تحاليل تشمل التروبونين (حسب البروتوكول)',
    },
    hint: {
      en: 'Never let bloods delay the ECG or reperfusion',
      ar: 'لا تدع التحاليل تؤخر التخطيط أو إعادة التروية أبداً',
    },
  },
  {
    id: 'medsCheck',
    label: {
      en: 'Allergy / bleeding check; medicines only as prescribed',
      ar: 'فحص الحساسية / النزيف؛ الأدوية كما وُصفت فقط',
    },
    hint: {
      en: 'Antiplatelet etc. per prescriber / local protocol — no doses here',
      ar: 'مضاد الصفائح وغيره بأمر الواصف / البروتوكول المحلي — لا جرعات هنا',
    },
  },
  {
    id: 'reperfusionPathway',
    label: {
      en: 'Activate reperfusion pathway — prepare transfer',
      ar: 'فعّل مسار إعادة التروية — جهّز النقل',
    },
    hint: {
      en: 'Cath-lab / transfer as the senior directs; paperwork must not delay',
      ar: 'قسطرة / نقل كما يوجه الأقدم؛ الأوراق يجب ألا تؤخر',
    },
  },
  {
    id: 'reassessPainVitals',
    label: {
      en: 'Repeat pain score + vitals + rhythm check',
      ar: 'كرر درجة الألم + العلامات + فحص النظم',
    },
    hint: {
      en: 'Report worsening pain, breathlessness or rhythm change at once',
      ar: 'أبلغ فوراً عن ازدياد الألم أو ضيق النفس أو تغير النظم',
    },
  },
  {
    id: 'handover',
    label: {
      en: 'Structured handover to cardiology / transfer team',
      ar: 'تسليم منظم لطبيب القلب / فريق النقل',
    },
    hint: {
      en: 'Pain onset, ECG finding + time, vitals, medicines, allergies',
      ar: 'بداية الألم، نتيجة التخطيط ووقته، العلامات، الأدوية، الحساسية',
    },
  },
  {
    id: 'exertionWalk',
    label: {
      en: 'Walk the patient to the toilet / assessment room',
      ar: 'امشِ بالمريض إلى الحمام / غرفة التقييم',
    },
    hint: {
      en: 'Think: what does exertion do to an ischaemic heart?',
      ar: 'فكّر: ماذا يفعل المجهود بقلب ناقص التروية؟',
    },
  },
  {
    id: 'delayEcg',
    label: {
      en: 'Finish registration and paperwork before the ECG',
      ar: 'أنهِ التسجيل والأوراق قبل تخطيط القلب',
    },
    hint: {
      en: 'Think: what is dying while forms are completed?',
      ar: 'فكّر: ما الذي يموت أثناء إكمال النماذج؟',
    },
  },
  {
    id: 'unprescribedMeds',
    label: {
      en: 'Give GTN / morphine from the trolley without prescription or BP check',
      ar: 'أعطِ نيتروجليسرين / مورفين من العربة دون وصفة أو قياس ضغط',
    },
    hint: {
      en: 'Think: whose decision, and what must be checked first?',
      ar: 'فكّر: قرار من هذا، وما الذي يجب فحصه أولاً؟',
    },
  },
];

/**
 * Real related lessons, verified in src/data/catalog-index.ts.
 * Titles are read from the catalog at runtime via lessonMeta() —
 * never duplicated here, so a removed lesson simply disappears
 * instead of becoming a dead link.
 */
export const MI_RELATED_LESSON_IDS = [
  'NV-L08-002', // Acute Coronary Syndrome: STEMI Care
  'NV-L08-003', // Acute Coronary Syndrome: NSTEMI and Unstable Angina
  'NV-L14-032', // Acute Coronary Syndromes in the Emergency Department
  'NV-L18-020', // Integrated Reasoning: Chest Pain Across the Lifespan
  'cardio-03', // Cardiac Emergencies: Chest Pain & Heart Failure
] as const;
