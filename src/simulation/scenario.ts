/**
 * NurseVerse V3 — Code Blue simulation scenario content (goal 10
 * foundation). Educational 2D simulation only: NOT a certification,
 * NOT clinically approved, and not a substitute for BLS/ACLS training
 * or local resuscitation protocol. Protocol sequence follows the
 * standard AHA-style adult cardiac-arrest teaching sequence
 * (recognise → call for help → compressions → rhythm check →
 * defibrillate shockable rhythms → epinephrine 1 mg IV every
 * 3–5 minutes → reversible causes). No other drug doses are modelled.
 */

export interface Bilingual {
  en: string;
  ar: string;
}

export const SIM_DISCLAIMER: Bilingual = {
  en: 'Educational simulation only — not a certification, not clinically approved, and not a substitute for BLS/ACLS training or your local protocol.',
  ar: 'محاكاة تعليمية فقط — ليست شهادة، وليست معتمدة سريرياً، ولا تغني عن تدريب BLS/ACLS أو بروتوكول مكان عملك.',
};

export const SCENARIO_STEM: Bilingual = {
  en: 'You find a 64-year-old inpatient unresponsive in bed. He was admitted with vomiting and is on a diuretic; the latest potassium result on the chart is 2.8 mmol/L. The crash cart and monitor/defibrillator are at the door. The simulation clock runs 3× real time.',
  ar: 'وجدت مريضاً عمره 64 سنة فاقداً للوعي في سريره. دخل المستشفى بسبب القيء ويأخذ مدرّاً للبول، وآخر نتيجة بوتاسيوم في الملف 2.8 مليمول/لتر. عربة الطوارئ وجهاز المراقبة/الصدمات عند الباب. ساعة المحاكاة أسرع 3 مرات من الوقت الحقيقي.',
};

export type ActionId =
  | 'checkResponse'
  | 'callHelp'
  | 'toggleCompressions'
  | 'attachMonitor'
  | 'rhythmCheck'
  | 'shock'
  | 'epinephrine'
  | 'ventilate'
  | 'checkCauses';

export interface ActionDef {
  id: ActionId;
  label: Bilingual;
  hint: Bilingual;
}

export const ACTIONS: ActionDef[] = [
  {
    id: 'checkResponse',
    label: { en: 'Check responsiveness, breathing & pulse', ar: 'افحص الاستجابة والتنفس والنبض' },
    hint: { en: 'No more than 10 seconds', ar: 'لا يزيد عن 10 ثوانٍ' },
  },
  {
    id: 'callHelp',
    label: { en: 'Call for help / activate code team', ar: 'اطلب المساعدة / فعّل فريق الكود' },
    hint: { en: 'Shout, bell, or emergency number', ar: 'نادِ أو استخدم الجرس أو رقم الطوارئ' },
  },
  {
    id: 'toggleCompressions',
    label: { en: 'Start chest compressions', ar: 'ابدأ الضغطات الصدرية' },
    hint: { en: '100–120/min, 5–6 cm, full recoil', ar: '100–120/دقيقة، عمق 5–6 سم، ارتداد كامل' },
  },
  {
    id: 'attachMonitor',
    label: { en: 'Attach monitor / defibrillator pads', ar: 'ركّب المراقبة / أقطاب جهاز الصدمات' },
    hint: { en: 'Identify the rhythm', ar: 'حدّد نظم القلب' },
  },
  {
    id: 'rhythmCheck',
    label: { en: 'Pause: rhythm & pulse check', ar: 'توقف قصير: افحص النظم والنبض' },
    hint: { en: 'Every 2 minutes, pause < 10 s', ar: 'كل دقيقتين، توقف أقل من 10 ثوانٍ' },
  },
  {
    id: 'shock',
    label: { en: 'Deliver shock (defibrillate)', ar: 'أعطِ صدمة كهربائية' },
    hint: {
      en: 'Shockable rhythms only: VF / pulseless VT',
      ar: 'للنظم القابلة للصدمة فقط: VF / VT بلا نبض',
    },
  },
  {
    id: 'epinephrine',
    label: { en: 'Epinephrine 1 mg IV', ar: 'أدرينالين 1 ملغ وريدياً' },
    hint: { en: 'Every 3–5 minutes during arrest', ar: 'كل 3–5 دقائق أثناء التوقف' },
  },
  {
    id: 'ventilate',
    label: { en: 'Ventilate with bag-valve mask + O₂', ar: 'هوِّ بقناع وصمام وكيس + أكسجين' },
    hint: { en: 'Avoid hyperventilation', ar: 'تجنّب فرط التهوية' },
  },
  {
    id: 'checkCauses',
    label: { en: 'Check reversible causes (Hs & Ts)', ar: 'افحص الأسباب القابلة للعلاج (Hs & Ts)' },
    hint: { en: 'Use the clues in the chart', ar: 'استخدم الأدلة في الملف' },
  },
];

export interface CauseOption {
  id: string;
  label: Bilingual;
  correct: boolean;
  feedback: Bilingual;
}

export const CAUSE_OPTIONS: CauseOption[] = [
  {
    id: 'hypokalemia',
    label: {
      en: 'Hypokalemia — flag K⁺ 2.8 to team leader for replacement per local protocol',
      ar: 'نقص البوتاسيوم — أبلغ قائد الفريق بقيمة 2.8 للتعويض حسب البروتوكول المحلي',
    },
    correct: true,
    feedback: {
      en: 'Correct. Vomiting + diuretic + K⁺ 2.8 mmol/L points to hypokalemia, a reversible cause of VF. Replacement is directed by the team leader per local protocol — no dose is modelled here.',
      ar: 'صحيح. القيء + مدرّ البول + بوتاسيوم 2.8 يشير إلى نقص البوتاسيوم، وهو سبب قابل للعلاج للرجفان البطيني. التعويض بتوجيه قائد الفريق حسب البروتوكول المحلي — لا توجد جرعة في هذه المحاكاة.',
    },
  },
  {
    id: 'hypoxia',
    label: {
      en: 'Hypoxia — increase oxygen and check airway',
      ar: 'نقص الأكسجين — زد الأكسجين وافحص مجرى الهواء',
    },
    correct: false,
    feedback: {
      en: 'Oxygenation always matters, but the chart clue here is potassium 2.8 with vomiting and a diuretic. Keep ventilating and look again at the Hs & Ts.',
      ar: 'الأكسجة مهمة دائماً، لكن دليل الملف هنا هو بوتاسيوم 2.8 مع قيء ومدرّ بول. واصل التهوية وراجع الأسباب مرة أخرى.',
    },
  },
  {
    id: 'tamponade',
    label: {
      en: 'Cardiac tamponade — prepare for pericardiocentesis',
      ar: 'اندحاس القلب — جهّز لبزل التامور',
    },
    correct: false,
    feedback: {
      en: 'Nothing in the stem suggests tamponade (no trauma, no recent cardiac procedure). Re-read the chart clues.',
      ar: 'لا شيء في الحالة يشير إلى الاندحاس (لا إصابة ولا إجراء قلبي حديث). أعد قراءة أدلة الملف.',
    },
  },
  {
    id: 'toxins',
    label: {
      en: 'Toxins — ask about overdose and antidotes',
      ar: 'السموم — اسأل عن جرعة زائدة والترياق',
    },
    correct: false,
    feedback: {
      en: 'No overdose history is given. The vomiting, diuretic and K⁺ 2.8 are the clues to follow.',
      ar: 'لا توجد قصة جرعة زائدة. القيء ومدرّ البول والبوتاسيوم 2.8 هي الأدلة المطلوب تتبعها.',
    },
  },
];

/**
 * Real related lessons, verified in src/data/catalog-index.ts
 * (Emergency, Trauma & Critical Care). Titles are read from the
 * catalog at runtime via lessonMeta() — never duplicated here, so a
 * removed lesson simply disappears instead of becoming a dead link.
 */
export const RELATED_LESSON_IDS = [
  'NV-L14-007', // Basic Life Support: High-Quality CPR and AED Use
  'NV-L14-008', // Advanced Life Support: Algorithms and Team Roles
  'NV-L14-009', // Defibrillation: Principles, Safety and Post-Shock Care
  'NV-L14-011', // Cardiac Arrest Rhythms: VF, VT, PEA and Asystole
  'NV-L14-047', // Post-Resuscitation Care
] as const;
