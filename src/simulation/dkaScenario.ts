/**
 * NurseVerse V3 — Diabetic ketoacidosis (DKA) simulation content
 * (sixth playable scenario, Phase 16, beside Code Blue, Sepsis,
 * Anaphylaxis, Acute Stroke and Chest Pain / MI).
 *
 * Educational 2D simulation only: NOT VR/AR, NOT a certification,
 * NOT clinically approved, and not a substitute for the local DKA
 * protocol, prescriber orders, or senior clinical judgement. This
 * is a study simulation of recognition, safe sequencing and
 * escalation, not a clinical protocol.
 *
 * Conservative teaching model, deliberately dose-free: ABCDE ->
 * capillary glucose AND ketones -> venous blood gas + IV access
 * and bloods -> escalate (SBAR) -> IV fluids as prescribed ->
 * potassium result reviewed BEFORE insulin -> insulin infusion
 * only as prescribed with pump checks -> find the trigger ->
 * hourly glucose/ketones, cardiac monitoring and fluid balance
 * -> structured handover. No fluid volumes, insulin rates,
 * potassium thresholds or bicarbonate decisions are modelled —
 * those belong to the prescriber and the local protocol. The
 * safety lesson is sequence: fluids and potassium knowledge
 * guard the insulin. The verified reference is surfaced in-app via
 * src/content/referenceRegistry.ts; related lessons are real catalog entries.
 */
import type { Bilingual } from './scenario';

export const DKA_DISCLAIMER: Bilingual = {
  en: 'Educational study simulation only — not VR, not a certification, not clinically approved, and not a clinical protocol. It does not replace your local DKA pathway, prescriber orders, or senior judgement. Simulated values; real patients vary.',
  ar: 'محاكاة دراسية تعليمية فقط — ليست واقعاً افتراضياً، وليست شهادة، وليست معتمدة سريرياً، وليست بروتوكولاً سريرياً. لا تغني عن مسار الحماض الكيتوني المحلي أو أوامر الطبيب أو حكم الأقدم. القيم محاكاة؛ والمرضى الحقيقيون يختلفون.',
};

export const DKA_STEM: Bilingual = {
  en: 'A 24-year-old with type 1 diabetes arrives vomiting with abdominal pain after two days of illness and missed insulin. They are thirsty, passing large amounts of urine, breathing deep and fast, with fruity-smelling breath, dry skin and a racing pulse. They are drowsy but rousable. The simulation clock runs 10x real time — recognise DKA, check glucose and ketones, start the safe sequence and escalate.',
  ar: 'مريض عمره 24 سنة مصاب بالسكري من النوع الأول وصل يتقيأ مع ألم بالبطن بعد يومين من المرض وفوات الأنسولين. يشعر بالعطش، يتبول بكميات كبيرة، يتنفس بعمق وسرعة، ونَفَسه برائحة الفاكهة، وجلده جاف ونبضه سريع. نعسان لكنه يستجيب للإيقاظ. ساعة المحاكاة أسرع 10 مرات من الوقت الحقيقي — تعرّف على الحماض الكيتوني، افحص السكر والكيتونات، ابدأ التسلسل الآمن وصعّد.',
};

export type DkaActionId =
  | 'assessAbcde'
  | 'glucoseKetones'
  | 'vbgIvBloods'
  | 'escalate'
  | 'fluidsPrescribed'
  | 'potassiumCheck'
  | 'insulinPrescribed'
  | 'triggerSearch'
  | 'hourlyMonitoring'
  | 'handover'
  | 'insulinBeforePotassium'
  | 'sendHomeOral'
  | 'stopInsulinEarly';

export interface DkaActionDef {
  id: DkaActionId;
  label: Bilingual;
  hint: Bilingual;
}

export const DKA_ACTIONS: DkaActionDef[] = [
  {
    id: 'assessAbcde',
    label: { en: 'ABCDE + dehydration and consciousness check', ar: 'ABCDE + فحص الجفاف والوعي' },
    hint: {
      en: 'Airway, Kussmaul breathing, pulse, BP, capillary refill, AVPU',
      ar: 'مجرى الهواء، تنفس كوسماول، النبض، الضغط، امتلاء الشعيرات، AVPU',
    },
  },
  {
    id: 'glucoseKetones',
    label: { en: 'Capillary glucose AND ketones now', ar: 'سكر وكيتونات شعيرية الآن' },
    hint: {
      en: 'High glucose alone is not DKA — ketones complete the picture',
      ar: 'ارتفاع السكر وحده ليس حماضاً كيتونياً — الكيتونات تكمل الصورة',
    },
  },
  {
    id: 'vbgIvBloods',
    label: {
      en: 'Venous blood gas + IV access and bloods (per protocol)',
      ar: 'غازات دم وريدية + منفذ وريدي وتحاليل (حسب البروتوكول)',
    },
    hint: {
      en: 'pH, bicarbonate and potassium guide every next step',
      ar: 'الأس الهيدروجيني والبيكربونات والبوتاسيوم توجه كل خطوة تالية',
    },
  },
  {
    id: 'escalate',
    label: {
      en: 'Escalate to senior / diabetes team (SBAR)',
      ar: 'صعّد للأقدم / فريق السكري (SBAR)',
    },
    hint: {
      en: 'Say "I suspect DKA" plainly, with glucose, ketones and pH',
      ar: 'قل بوضوح: «أشتبه في حماض كيتوني» مع السكر والكيتونات والأس الهيدروجيني',
    },
  },
  {
    id: 'fluidsPrescribed',
    label: {
      en: 'IV fluids as prescribed — start without delay',
      ar: 'سوائل وريدية كما وُصفت — ابدأ دون تأخير',
    },
    hint: {
      en: 'Fluids restore circulation first; volume/rate per prescriber',
      ar: 'السوائل تستعيد الدورة الدموية أولاً؛ الحجم والمعدل بأمر الواصف',
    },
  },
  {
    id: 'potassiumCheck',
    label: {
      en: 'Review potassium result BEFORE insulin',
      ar: 'راجع نتيجة البوتاسيوم قبل الأنسولين',
    },
    hint: {
      en: 'Insulin drives potassium into cells — know the level first',
      ar: 'الأنسولين يدفع البوتاسيوم داخل الخلايا — اعرف المستوى أولاً',
    },
  },
  {
    id: 'insulinPrescribed',
    label: {
      en: 'Insulin infusion only as prescribed + pump check',
      ar: 'تسريب الأنسولين كما وُصف فقط + فحص المضخة',
    },
    hint: {
      en: 'Rate and route are prescriber decisions — no doses here',
      ar: 'المعدل والطريق قرارات الواصف — لا جرعات هنا',
    },
  },
  {
    id: 'triggerSearch',
    label: {
      en: 'Find the trigger: infection, missed insulin, new illness',
      ar: 'ابحث عن المحفّز: عدوى، فوات أنسولين، مرض جديد',
    },
    hint: {
      en: 'DKA rarely happens without a reason — treating it prevents recurrence',
      ar: 'نادراً ما يحدث الحماض الكيتوني دون سبب — علاجه يمنع التكرار',
    },
  },
  {
    id: 'hourlyMonitoring',
    label: {
      en: 'Hourly glucose/ketones + cardiac monitoring + fluid balance',
      ar: 'سكر/كيتونات كل ساعة + مراقبة قلب + توازن سوائل',
    },
    hint: {
      en: 'Trend matters more than one value; watch potassium shifts',
      ar: 'الاتجاه أهم من قيمة واحدة؛ راقب تحركات البوتاسيوم',
    },
  },
  {
    id: 'handover',
    label: {
      en: 'Structured handover to senior / diabetes / critical care',
      ar: 'تسليم منظم للأقدم / فريق السكري / الرعاية الحرجة',
    },
    hint: {
      en: 'Glucose, ketones, pH, potassium, fluids, insulin, trigger',
      ar: 'السكر، الكيتونات، الأس الهيدروجيني، البوتاسيوم، السوائل، الأنسولين، المحفّز',
    },
  },
  {
    id: 'insulinBeforePotassium',
    label: {
      en: 'Give insulin now — potassium result can catch up later',
      ar: 'أعطِ الأنسولين الآن — نتيجة البوتاسيوم تلحق لاحقاً',
    },
    hint: {
      en: 'Think: where does insulin push potassium?',
      ar: 'فكّر: إلى أين يدفع الأنسولين البوتاسيوم؟',
    },
  },
  {
    id: 'sendHomeOral',
    label: {
      en: 'Send home with oral fluids and sick-day advice',
      ar: 'أرسله للبيت بسوائل فموية ونصائح أيام المرض',
    },
    hint: {
      en: 'Think: can a vomiting, acidotic patient rehydrate by mouth?',
      ar: 'فكّر: هل يستطيع مريض يتقيأ ولديه حماض أن يعوّض السوائل بالفم؟',
    },
  },
  {
    id: 'stopInsulinEarly',
    label: {
      en: 'Stop the insulin infusion once glucose looks normal',
      ar: 'أوقف تسريب الأنسولين بمجرد أن يبدو السكر طبيعياً',
    },
    hint: {
      en: 'Think: is glucose the disease, or the ketones and acidosis?',
      ar: 'فكّر: هل المرض هو السكر، أم الكيتونات والحماض؟',
    },
  },
];

/**
 * Real related lessons, verified in src/data/catalog-index.ts.
 * Titles are read from the catalog at runtime via lessonMeta() —
 * never duplicated here, so a removed lesson simply disappears
 * instead of becoming a dead link.
 */
export const DKA_RELATED_LESSON_IDS = [
  'NV-L08-036', // Diabetic Ketoacidosis: Recognition and Nursing Care
  'NV-L14-034', // Diabetic Emergencies: DKA and Hypoglycaemia in Acute Care
  'crit-02', // DKA: Diabetic Ketoacidosis
  'NV-L08-034', // Diabetes Mellitus Type 1: Assessment and Management
  'NV-L06-016', // Insulin: Types, Action and Administration
] as const;
