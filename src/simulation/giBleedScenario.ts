/**
 * NurseVerse V3 — Upper GI bleed simulation content (tenth playable
 * scenario, Phase 23, beside Code Blue, Sepsis, Anaphylaxis, Acute
 * Stroke, Chest Pain / MI, DKA, Asthma, Hypoglycaemia and Opioid
 * Overdose).
 *
 * Educational 2D simulation only: NOT VR/AR, NOT a certification,
 * NOT clinically approved, and not a substitute for the local
 * upper-GI-bleed protocol, prescriber orders, or senior clinical
 * judgement.
 *
 * Conservative teaching model, deliberately dose-free: recognise
 * (haematemesis + melaena + tachycardia / falling BP) + ABCDE +
 * call for help -> two large-bore IV cannulae and bloods including
 * group-and-crossmatch -> SBAR escalation to senior / endoscopy
 * pathway -> IV fluids and blood products only as prescribed, with
 * transfusion checks -> nil by mouth + airway watch -> oxygen to
 * the prescribed target + monitoring and urine-output chart ->
 * flag NSAIDs / anticoagulants / antiplatelets to the prescriber
 * and give prescribed medicines exactly as prescribed ->
 * reassess for ongoing bleeding and shock -> prepare for endoscopy
 * -> structured handover. No drug, fluid or transfusion dose,
 * volume, rate or threshold is modelled — those belong to the
 * local protocol and prescriber.
 */
import type { Bilingual } from './scenario';

export const GI_BLEED_DISCLAIMER: Bilingual = {
  en: 'Educational study simulation only — not VR, not a certification, not clinically approved, and not a clinical protocol. It does not replace your local GI-bleed protocol, prescriber orders, or senior judgement. Simulated values; real patients vary.',
  ar: 'محاكاة دراسية تعليمية فقط — ليست واقعاً افتراضياً، وليست شهادة، وليست معتمدة سريرياً، وليست بروتوكولاً سريرياً. لا تغني عن بروتوكول نزيف الجهاز الهضمي المحلي أو أوامر الطبيب أو حكم الأقدم. القيم محاكاة؛ والمرضى الحقيقيون يختلفون.',
};

export const GI_BLEED_STEM: Bilingual = {
  en: 'A 67-year-old who takes an NSAID for knee pain vomits blood, passes black tarry stool (melaena), and feels dizzy standing. Pulse is fast, blood pressure is falling, skin is pale and clammy. The simulation clock runs 10x real time — ABCDE, call for help, large-bore access and bloods, escalate early, fluids/blood only as prescribed, keep nil by mouth, and prepare for the endoscopy pathway.',
  ar: 'مريض عمره 67 سنة يأخذ مضاد التهاب غير ستيرويدي لألم الركبة يتقيأ دماً، ويمرر برازاً أسود قطرانياً (ميلينا)، ويشعر بدوخة عند الوقوف. النبض سريع، وضغط الدم ينخفض، والجلد شاحب ورطب. ساعة المحاكاة أسرع 10 مرات من الوقت الحقيقي — ABCDE، اطلب المساعدة، كانيولات واسعة وعينات دم، صعّد مبكراً، سوائل/دم بوصفة فقط، أبقِه صائماً، وجهّز لمسار المنظار.',
};

export type GiBleedActionId =
  | 'assessCallHelp'
  | 'largeBoreAccessBloods'
  | 'escalate'
  | 'fluidsBloodPrescribed'
  | 'npoAirwayWatch'
  | 'oxygenMonitor'
  | 'medsReviewPrescribed'
  | 'reassessBleeding'
  | 'prepareEndoscopy'
  | 'handover'
  | 'giveOralIntake'
  | 'giveNsaid'
  | 'dischargeHome';

export interface GiBleedActionDef {
  id: GiBleedActionId;
  label: Bilingual;
  hint: Bilingual;
}

export const GI_BLEED_ACTIONS: GiBleedActionDef[] = [
  {
    id: 'assessCallHelp',
    label: {
      en: 'ABCDE + call for help, stay with the patient',
      ar: 'ABCDE + اطلب المساعدة وابقَ مع المريض',
    },
    hint: {
      en: 'Haematemesis + melaena + fast pulse / falling BP = bleeding with shock until proven otherwise',
      ar: 'قيء دم + ميلينا + نبض سريع / ضغط ينخفض = نزيف مع صدمة حتى يثبت العكس',
    },
  },
  {
    id: 'largeBoreAccessBloods',
    label: {
      en: 'Two large-bore IV cannulae + bloods incl. group-and-crossmatch',
      ar: 'كانيولتان وريديتان واسعتان + عينات دم تشمل فصيلة وتوافق',
    },
    hint: {
      en: 'Access before the pressure falls further — bloods guide transfusion decisions',
      ar: 'منفذ وريدي قبل أن ينخفض الضغط أكثر — العينات توجه قرارات نقل الدم',
    },
  },
  {
    id: 'escalate',
    label: {
      en: 'Notify / escalate to senior and endoscopy pathway (SBAR)',
      ar: 'أبلغ / صعّد للأقدم ومسار المنظار (SBAR)',
    },
    hint: {
      en: 'Resuscitation buys time; finding and treating the source stops the bleed',
      ar: 'الإنعاش يكسب وقتاً؛ وإيجاد المصدر وعلاجه يوقف النزيف',
    },
  },
  {
    id: 'fluidsBloodPrescribed',
    label: {
      en: 'IV fluids / blood products only as prescribed, with transfusion checks',
      ar: 'سوائل وريدية / منتجات دم بوصفة فقط، مع فحوصات نقل الدم',
    },
    hint: {
      en: 'Restore circulation as directed — identity and compatibility checks are never skipped',
      ar: 'استعد الدورة الدموية كما هو موجه — فحوصات الهوية والتوافق لا تُتخطى أبداً',
    },
  },
  {
    id: 'npoAirwayWatch',
    label: {
      en: 'Nil by mouth + airway watch, suction ready if vomiting',
      ar: 'صيام تام + مراقبة مجرى الهواء، وشفط جاهز عند القيء',
    },
    hint: {
      en: 'Protects the airway and keeps the stomach clear for endoscopy',
      ar: 'يحمي مجرى الهواء ويبقي المعدة خالية للمنظار',
    },
  },
  {
    id: 'oxygenMonitor',
    label: {
      en: 'Oxygen to the prescribed target + monitoring and urine-output chart',
      ar: 'أكسجين للهدف الموصوف + مراقبة وجدول إخراج البول',
    },
    hint: {
      en: 'Urine output and trends show whether perfusion is recovering',
      ar: 'إخراج البول والاتجاهات يظهران ما إذا كان الإرواء يتعافى',
    },
  },
  {
    id: 'medsReviewPrescribed',
    label: {
      en: 'Flag NSAID / anticoagulant / antiplatelet use; prescribed medicines exactly as prescribed',
      ar: 'نبّه لاستخدام مضادات الالتهاب / مضادات التجلط / مضادات الصفائح؛ والأدوية الموصوفة كما وُصفت بالضبط',
    },
    hint: {
      en: 'Stopping or continuing these is a prescriber decision — your job is to surface them early',
      ar: 'إيقاف هذه أو استمرارها قرار الواصف — مهمتك إظهارها مبكراً',
    },
  },
  {
    id: 'reassessBleeding',
    label: {
      en: 'Reassess vitals, ongoing bleeding and shock signs',
      ar: 'أعد تقييم العلامات الحيوية والنزيف المستمر وعلامات الصدمة',
    },
    hint: {
      en: 'More haematemesis, rising pulse or falling urine output = escalate again',
      ar: 'قيء دم أكثر أو نبض يرتفع أو بول ينخفض = صعّد مجدداً',
    },
  },
  {
    id: 'prepareEndoscopy',
    label: {
      en: 'Prepare for endoscopy: consent check, NPO confirmed, access patent, monitored transfer',
      ar: 'جهّز للمنظار: فحص الموافقة، تأكيد الصيام، منفذ سالك، نقل مراقب',
    },
    hint: {
      en: 'A monitored, consented, fasted patient with working access transfers safely',
      ar: 'مريض مراقب وموافق وصائم بمنفذ يعمل يُنقل بأمان',
    },
  },
  {
    id: 'handover',
    label: {
      en: 'Structured handover: blood loss, vitals trend, access, bloods, fluids/blood given, plan',
      ar: 'تسليم منظم: فقد الدم، اتجاه العلامات، المنفذ، العينات، السوائل/الدم المعطى، الخطة',
    },
    hint: {
      en: 'Estimated loss, trend and what is already running are the handover',
      ar: 'الفقد التقديري والاتجاه وما يعمل أصلاً هي جوهر التسليم',
    },
  },
  {
    id: 'giveOralIntake',
    label: {
      en: 'Give food, drink and oral medicines to settle the stomach',
      ar: 'أعطِ طعاماً وشراباً وأدوية فموية لتهدئة المعدة',
    },
    hint: {
      en: 'Think: what does oral intake do to aspiration risk and the endoscopy view?',
      ar: 'فكّر: ماذا يفعل الأكل والشرب بخطر الشفط ورؤية المنظار؟',
    },
  },
  {
    id: 'giveNsaid',
    label: {
      en: 'Give an NSAID painkiller for the knee and stomach pain',
      ar: 'أعطِ مسكناً مضاداً للالتهاب لألم الركبة والمعدة',
    },
    hint: {
      en: 'Think: what do NSAIDs do to the stomach lining and platelet function?',
      ar: 'فكّر: ماذا تفعل مضادات الالتهاب ببطانة المعدة ووظيفة الصفائح؟',
    },
  },
  {
    id: 'dischargeHome',
    label: {
      en: 'Send home — the vomiting has stopped, so the bleeding has stopped',
      ar: 'أرسله للبيت — توقف القيء، إذن توقف النزيف',
    },
    hint: {
      en: 'Think: can an upper GI bleed restart hours later without warning?',
      ar: 'فكّر: هل يمكن أن يعود نزيف الجهاز الهضمي العلوي بعد ساعات دون إنذار؟',
    },
  },
];

/**
 * Real related lessons, verified in src/data/catalog-index.ts.
 * Titles are read from the catalog at runtime via lessonMeta().
 */
export const GI_BLEED_RELATED_LESSON_IDS = [
  'NV-L09-002', // Upper Gastrointestinal Bleeding: Recognition and Emergency Care
  'NV-L09-003', // Lower Gastrointestinal Bleeding: Assessment and Nursing Care
  'NV-L09-001', // Peptic Ulcer Disease: Assessment and Nursing Care
  'NV-L14-013', // Hypovolaemic Shock: Causes, Assessment and Resuscitation
  'NV-L14-040', // Blood Transfusion in Emergency and Critical Care
] as const;
