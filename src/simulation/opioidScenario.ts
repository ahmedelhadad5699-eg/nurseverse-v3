/**
 * NurseVerse V3 — Opioid overdose simulation content (ninth playable
 * scenario, Phase 20, beside Code Blue, Sepsis, Anaphylaxis, Acute
 * Stroke, Chest Pain / MI, DKA, Asthma and Hypoglycaemia).
 *
 * Educational 2D simulation only: NOT VR/AR, NOT a certification,
 * NOT clinically approved, and not a substitute for the local
 * overdose protocol, prescriber orders, or senior clinical
 * judgement.
 *
 * Conservative teaching model, deliberately dose-free: recognise
 * (pinpoint pupils, slow/shallow breathing, reduced consciousness)
 * + ABCDE + call for help -> open/position the airway, suction if
 * needed -> ventilate with bag-valve mask + oxygen -> naloxone
 * exactly as local protocol/prescription directs, titrated to
 * adequate breathing (not full wakefulness) -> reassess breathing
 * and consciousness -> SBAR escalation -> continued observation /
 * monitoring because naloxone can wear off before the opioid ->
 * cause review, harm-reduction education and treatment referral ->
 * structured handover. No naloxone dose, route or repeat interval
 * is modelled — those belong to the local protocol and prescriber.
 */
import type { Bilingual } from './scenario';

export const OPIOID_DISCLAIMER: Bilingual = {
  en: 'Educational study simulation only — not VR, not a certification, not clinically approved, and not a clinical protocol. It does not replace your local overdose protocol, prescriber orders, or senior judgement. Simulated values; real patients vary.',
  ar: 'محاكاة دراسية تعليمية فقط — ليست واقعاً افتراضياً، وليست شهادة، وليست معتمدة سريرياً، وليست بروتوكولاً سريرياً. لا تغني عن بروتوكول الجرعة الزائدة المحلي أو أوامر الطبيب أو حكم الأقدم. القيم محاكاة؛ والمرضى الحقيقيون يختلفون.',
};

export const OPIOID_STEM: Bilingual = {
  en: 'A 58-year-old receiving opioid analgesia after surgery is found drowsy and hard to rouse, breathing slowly and shallowly with pinpoint pupils. The simulation clock runs 10x real time — call for help, open the airway, ventilate with oxygen, give naloxone exactly as your local protocol directs, then keep observing: naloxone can wear off before the opioid does.',
  ar: 'مريض عمره 58 سنة يتلقى مسكناً أفيونياً بعد عملية وُجد نعساناً يصعب إيقاظه، يتنفس ببطء وسطحية وحدقاته دبوسية. ساعة المحاكاة أسرع 10 مرات من الوقت الحقيقي — اطلب المساعدة، افتح مجرى الهواء، هوِّ بالأكسجين، أعطِ النالوكسون كما يوجه بروتوكولك المحلي بالضبط، ثم واصل المراقبة: قد يزول النالوكسون قبل الأفيون.',
};

export type OpioidActionId =
  | 'assessCallHelp'
  | 'airwayPositionSuction'
  | 'ventilateOxygen'
  | 'naloxoneProtocol'
  | 'reassessBreathing'
  | 'escalate'
  | 'observeMonitor'
  | 'causeReferral'
  | 'handover'
  | 'giveSedative'
  | 'leaveToSleep'
  | 'dischargeImmediately';

export interface OpioidActionDef {
  id: OpioidActionId;
  label: Bilingual;
  hint: Bilingual;
}

export const OPIOID_ACTIONS: OpioidActionDef[] = [
  {
    id: 'assessCallHelp',
    label: {
      en: 'ABCDE + call for help, stay with the patient',
      ar: 'ABCDE + اطلب المساعدة وابقَ مع المريض',
    },
    hint: {
      en: 'Pinpoint pupils + slow breathing + reduced consciousness = opioid toxicity until proven otherwise',
      ar: 'حدقات دبوسية + تنفس بطيء + انخفاض وعي = سمية أفيون حتى يثبت العكس',
    },
  },
  {
    id: 'airwayPositionSuction',
    label: {
      en: 'Open/position the airway, suction secretions if needed',
      ar: 'افتح/ضع مجرى الهواء، واشفط الإفرازات عند الحاجة',
    },
    hint: {
      en: 'Snoring/gurgling means obstruction — nothing by mouth',
      ar: 'الشخير/الغرغرة يعني انسداداً — لا شيء بالفم',
    },
  },
  {
    id: 'ventilateOxygen',
    label: { en: 'Ventilate with bag-valve mask + oxygen', ar: 'هوِّ بقناع وكيس + أكسجين' },
    hint: {
      en: 'Oxygenation first — naloxone takes time to prepare and act',
      ar: 'الأكسجة أولاً — النالوكسون يحتاج وقتاً للتحضير والمفعول',
    },
  },
  {
    id: 'naloxoneProtocol',
    label: {
      en: 'Naloxone exactly as local protocol directs, titrated to adequate breathing',
      ar: 'نالوكسون كما يوجه البروتوكول المحلي بالضبط، معايراً لتنفس كافٍ',
    },
    hint: {
      en: 'Endpoint is breathing, not full wakefulness — avoid precipitated withdrawal',
      ar: 'نقطة النهاية التنفس، لا اليقظة الكاملة — تجنب الانسحاب المفاجئ',
    },
  },
  {
    id: 'reassessBreathing',
    label: {
      en: 'Reassess breathing, SpO2 and consciousness',
      ar: 'أعد تقييم التنفس والتشبع والوعي',
    },
    hint: {
      en: 'Responding or not? Reassessment decides repeat treatment and escalation',
      ar: 'يستجيب أم لا؟ إعادة التقييم تقرر تكرار العلاج والتصعيد',
    },
  },
  {
    id: 'escalate',
    label: {
      en: 'Notify / escalate to senior or prescriber (SBAR)',
      ar: 'أبلغ / صعّد للأقدم أو الواصف (SBAR)',
    },
    hint: {
      en: 'Not responding, mixed overdose suspected, or worsening = escalate urgently',
      ar: 'لا يستجيب أو اشتباه جرعة مختلطة أو يسوء = صعّد عاجلاً',
    },
  },
  {
    id: 'observeMonitor',
    label: {
      en: 'Continued observation + monitoring for recurrence',
      ar: 'مراقبة مستمرة + رصد للتكرار',
    },
    hint: {
      en: 'Naloxone can wear off before the opioid — breathing can slow again',
      ar: 'قد يزول النالوكسون قبل الأفيون — قد يبطؤ التنفس مجدداً',
    },
  },
  {
    id: 'causeReferral',
    label: {
      en: 'Cause review + harm-reduction education and treatment referral',
      ar: 'مراجعة السبب + تعليم تقليل الضرر وإحالة للعلاج',
    },
    hint: {
      en: 'Dose, other sedatives, kidney function — and take-home naloxone training where available',
      ar: 'الجرعة والمهدئات الأخرى ووظائف الكلى — وتدريب النالوكسون المنزلي حيث يتوفر',
    },
  },
  {
    id: 'handover',
    label: {
      en: 'Structured handover: findings, treatment, response, observation plan',
      ar: 'تسليم منظم: النتائج، العلاج، الاستجابة، خطة المراقبة',
    },
    hint: {
      en: 'Times, response and the observation window are the handover',
      ar: 'الأوقات والاستجابة وفترة المراقبة هي جوهر التسليم',
    },
  },
  {
    id: 'giveSedative',
    label: {
      en: 'Give a sedative so they sleep it off quietly',
      ar: 'أعطِ مهدئاً لينام ويتعافى بهدوء',
    },
    hint: {
      en: 'Think: what do sedatives do to an already slow respiratory drive?',
      ar: 'فكّر: ماذا تفعل المهدئات بدافع تنفسي بطيء أصلاً؟',
    },
  },
  {
    id: 'leaveToSleep',
    label: {
      en: 'Leave them alone to sleep and recheck later',
      ar: 'اتركه وحده لينام وأعد الفحص لاحقاً',
    },
    hint: {
      en: 'Think: who notices if breathing stops while alone?',
      ar: 'فكّر: من يلاحظ إن توقف التنفس وهو وحده؟',
    },
  },
  {
    id: 'dischargeImmediately',
    label: {
      en: 'Discharge immediately once awake — no observation needed',
      ar: 'خروج فوري بمجرد الاستيقاظ — لا حاجة لمراقبة',
    },
    hint: {
      en: 'Think: which wears off first, naloxone or the opioid?',
      ar: 'فكّر: أيهما يزول أولاً، النالوكسون أم الأفيون؟',
    },
  },
];

/**
 * Real related lessons, verified in src/data/catalog-index.ts.
 * Titles are read from the catalog at runtime via lessonMeta().
 */
export const OPIOID_RELATED_LESSON_IDS = [
  'NV-L14-025', // Opioid Overdose
  'NV-L14-024', // Poisoning and Overdose
  'NV-L14-005', // Airway Management (catalog-index)
  'NV-L14-026', // Acute Respiratory Distress
  'NV-L06-012', // Opioid Analgesics and Safe Pain Management
] as const;
