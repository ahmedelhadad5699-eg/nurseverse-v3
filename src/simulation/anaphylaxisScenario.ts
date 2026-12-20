/**
 * NurseVerse V3 — Anaphylaxis simulation content (goal 10
 * foundation, third playable scenario beside Code Blue and Sepsis).
 *
 * Educational 2D simulation only: NOT VR/AR, NOT a certification,
 * NOT clinically approved, and not a substitute for local
 * anaphylaxis protocol, prescriber orders, or senior clinical
 * judgement.
 *
 * Conservative protocol model, deliberately dose-free (same rule as
 * the Sepsis scenario): recognise (ABCDE) → stop the trigger →
 * call for help → IM adrenaline into the anterolateral thigh FIRST
 * (per local protocol; no dose modelled) → safe positioning (never
 * stand/walk) → oxygen titrated to the local target → IV access +
 * prescribed fluids → repeat IM adrenaline if no improvement after
 * about 5 minutes → adjuncts (antihistamine/steroid) only AFTER
 * adrenaline, never instead of it → reassess, observe for a biphasic
 * reaction, document the allergy and hand over. The verified reference
 * is surfaced in-app via src/content/referenceRegistry.ts (RCUK).
 */
import type { Bilingual } from './scenario';

export const ANAPHYLAXIS_DISCLAIMER: Bilingual = {
  en: 'Educational simulation only — not VR, not a certification, not clinically approved, and not a substitute for your local anaphylaxis protocol or prescriber orders. Simulated values; real patients vary.',
  ar: 'محاكاة تعليمية فقط — ليست واقعاً افتراضياً، وليست شهادة، وليست معتمدة سريرياً، ولا تغني عن بروتوكول التأق المحلي أو أوامر الطبيب المعالج. القيم محاكاة؛ والمرضى الحقيقيون يختلفون.',
};

export const ANAPHYLAXIS_STEM: Bilingual = {
  en: 'A 45-year-old inpatient started an IV antibiotic infusion a few minutes ago. The nurse call bell rings: her lips and tongue are swelling, she is wheezing, covered in an itchy red rash, and says she feels faint. The infusion is still running. The simulation clock runs 6× real time — in anaphylaxis, minutes matter.',
  ar: 'مريضة عمرها 45 سنة بدأت تسريب مضاد حيوي وريدي قبل دقائق. يرن جرس الاستدعاء: شفتاها ولسانها متورمان، تتنفس بصفير، يغطيها طفح أحمر حاك، وتقول إنها تشعر بالإغماء. التسريب ما زال جارياً. ساعة المحاكاة أسرع 6 مرات من الوقت الحقيقي — في التأق، الدقائق مهمة.',
};

export type AnaphylaxisActionId =
  | 'assess'
  | 'stopTrigger'
  | 'callHelp'
  | 'adrenaline'
  | 'position'
  | 'oxygen'
  | 'ivFluids'
  | 'repeatAdrenaline'
  | 'adjuncts'
  | 'reassess';

export interface AnaphylaxisActionDef {
  id: AnaphylaxisActionId;
  label: Bilingual;
  hint: Bilingual;
}

export const ANAPHYLAXIS_ACTIONS: AnaphylaxisActionDef[] = [
  {
    id: 'assess',
    label: { en: 'Assess ABCDE + full vitals', ar: 'قيّم ABCDE + العلامات الحيوية كاملة' },
    hint: {
      en: 'Airway swelling + breathing + circulation signs',
      ar: 'تورم مجرى الهواء + التنفس + علامات الدورة الدموية',
    },
  },
  {
    id: 'stopTrigger',
    label: { en: 'Stop the trigger', ar: 'أوقف المسبب' },
    hint: {
      en: 'What just started? Stop it — keep IV access',
      ar: 'ما الذي بدأ للتو؟ أوقفه — وحافظ على المنفذ الوريدي',
    },
  },
  {
    id: 'callHelp',
    label: {
      en: 'Call for help / emergency team (SBAR)',
      ar: 'اطلب المساعدة / فريق الطوارئ (SBAR)',
    },
    hint: { en: 'Say “anaphylaxis” plainly', ar: 'قل بوضوح: «تأق»' },
  },
  {
    id: 'adrenaline',
    label: {
      en: 'Give IM adrenaline (anterolateral thigh) — first-line',
      ar: 'أعطِ الأدرينالين عضلياً (الجهة الخارجية للفخذ) — الخط الأول',
    },
    hint: {
      en: 'Per local protocol; do not delay for anything else',
      ar: 'حسب البروتوكول المحلي؛ لا تؤخره لأي شيء آخر',
    },
  },
  {
    id: 'position',
    label: {
      en: 'Position safely — lie flat, legs raised',
      ar: 'الوضعية الآمنة — استلقاء مع رفع الساقين',
    },
    hint: {
      en: 'Never stand or walk; sit up only if breathing demands',
      ar: 'لا وقوف ولا مشي أبداً؛ الجلوس فقط إن فرضه التنفس',
    },
  },
  {
    id: 'oxygen',
    label: {
      en: 'Give oxygen, titrate to local target',
      ar: 'أعطِ الأكسجين وعايره حسب الهدف المحلي',
    },
    hint: {
      en: 'Reassess airway, breathing and SpO₂',
      ar: 'أعد تقييم مجرى الهواء والتنفس والتشبع',
    },
  },
  {
    id: 'ivFluids',
    label: { en: 'IV access + prescribed IV fluids', ar: 'منفذ وريدي + سوائل وريدية موصوفة' },
    hint: {
      en: 'Check contraindications; reassess BP and lungs',
      ar: 'تحقق من موانع الاستعمال؛ أعد تقييم الضغط والرئتين',
    },
  },
  {
    id: 'repeatAdrenaline',
    label: {
      en: 'Repeat IM adrenaline if no improvement (~5 min)',
      ar: 'كرر الأدرينالين عضلياً إن لم يحدث تحسن (~5 دقائق)',
    },
    hint: {
      en: 'Reassess first — repeat per local protocol',
      ar: 'أعد التقييم أولاً — كرر حسب البروتوكول المحلي',
    },
  },
  {
    id: 'adjuncts',
    label: {
      en: 'Adjuncts only after adrenaline (antihistamine / steroid)',
      ar: 'العلاجات المساعدة بعد الأدرينالين فقط (مضاد هيستامين / ستيرويد)',
    },
    hint: { en: 'Never instead of adrenaline', ar: 'أبداً بدلاً من الأدرينالين' },
  },
  {
    id: 'reassess',
    label: {
      en: 'Reassess, observe, document allergy + hand over',
      ar: 'أعد التقييم وراقب ووثّق الحساسية وسلّم الحالة',
    },
    hint: { en: 'Watch for a biphasic reaction', ar: 'راقب حدوث تفاعل ثنائي الطور' },
  },
];

export interface TriggerOption {
  id: string;
  label: Bilingual;
  correct: boolean;
  feedback: Bilingual;
}

export const TRIGGER_OPTIONS: TriggerOption[] = [
  {
    id: 'antibiotic-infusion',
    label: {
      en: 'Stop the IV antibiotic infusion (keep the IV access)',
      ar: 'أوقف تسريب المضاد الحيوي الوريدي (حافظ على المنفذ الوريدي)',
    },
    correct: true,
    feedback: {
      en: 'Correct. The infusion that just started is the likely trigger — stop it now, but keep the IV access for fluids and treatment. Note the drug and time for the allergy record.',
      ar: 'صحيح. التسريب الذي بدأ للتو هو المسبب المرجح — أوقفه الآن، لكن حافظ على المنفذ الوريدي للسوائل والعلاج. سجّل الدواء والوقت في سجل الحساسية.',
    },
  },
  {
    id: 'stop-oxygen',
    label: {
      en: 'Stop the oxygen — it may be causing the rash',
      ar: 'أوقف الأكسجين — قد يكون سبب الطفح',
    },
    correct: false,
    feedback: {
      en: 'No. Oxygen is treatment here, not the trigger, and her airway and breathing are already compromised. Look at what was started minutes before the symptoms.',
      ar: 'لا. الأكسجين علاج هنا وليس المسبب، ومجرى هوائها وتنفسها متأثران بالفعل. انظر إلى ما بدأ قبل دقائق من الأعراض.',
    },
  },
  {
    id: 'remove-food',
    label: {
      en: 'Remove the meal tray — likely a food allergy',
      ar: 'أزل صينية الطعام — غالباً حساسية طعام',
    },
    correct: false,
    feedback: {
      en: 'Nothing in the stem mentions food. The symptoms began minutes after a new IV infusion started — that timing is the clue. The trigger is still running.',
      ar: 'لا شيء في الحالة يذكر الطعام. بدأت الأعراض بعد دقائق من بدء تسريب وريدي جديد — هذا التوقيت هو الدليل. المسبب ما زال جارياً.',
    },
  },
  {
    id: 'keep-running',
    label: {
      en: 'Keep the infusion running — she needs the antibiotic',
      ar: 'اترك التسريب جارياً — تحتاج المضاد الحيوي',
    },
    correct: false,
    feedback: {
      en: 'Dangerous. Continuing the likely trigger feeds the reaction. Stop the infusion, keep the access, and let the senior decide on alternative treatment later.',
      ar: 'خطر. استمرار المسبب المرجح يغذي التفاعل. أوقف التسريب، حافظ على المنفذ، ودع الأقدم يقرر العلاج البديل لاحقاً.',
    },
  },
];

/**
 * Real related lessons, verified in src/data/catalog-index.ts.
 * Titles are read from the catalog at runtime via lessonMeta() —
 * never duplicated here, so a removed lesson simply disappears
 * instead of becoming a dead link.
 */
export const ANAPHYLAXIS_RELATED_LESSON_IDS = [
  'NV-L14-016', // Anaphylactic Shock and Anaphylaxis Management
  'NV-L03-033', // Hypersensitivity Reactions: Types One to Four
  'NV-L06-032', // Drug Allergies: Assessment and Prevention
  'NV-L11-037', // Allergic Reactions and Anaphylaxis in Children
  'NV-L14-012', // Shock: Recognition and the Four Categories
] as const;
