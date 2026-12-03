// NurseVerse V3 — Simulation Lab data + scoring.
//
// Three local interactive simulations. Every correct answer is computed
// by the real calculators in src/utils/calculators.ts or taken from the
// DKA plan (src/data/dka.ts) — no invented medicine:
//  - IV drip: the correct drip rate and mL/hr are ivDripRate /
//    ivDripRateMlPerHr of the stated prescription, and the daily
//    maintenance volume is maintenanceFluids(70 kg).
//  - GCS: the user scores Eye / Verbal / Motor for a patient whose
//    total is 13 — the same total as the DKA training case
//    (GCS 13, drowsy) — and gcs() grades the total and severity.
//    Component meanings are the standard GCS scale the calculator
//    encodes (Eye 1–4, Verbal 1–5, Motor 1–6).
//  - DKA fluids: the step order is the DKA plan's own order — fluids
//    first (flashcard deck-dka: "Fluids first, then potassium, then
//    insulin"), potassium known before insulin (safety warning), and
//    hourly glucose monitoring (monitoring table).
import { gcs, ivDripRate, ivDripRateMlPerHr, maintenanceFluids } from '../utils/calculators';

export type SimulationKind = 'iv-drip' | 'gcs' | 'dka-order';

export interface SimulationStep {
  id: string;
  prompt: string;
  promptAr: string;
  options: string[];
  optionsAr?: string[];
  correctIndex: number;
  explanation: string;
  explanationAr: string;
}

export interface Simulation {
  id: string;
  title: string;
  titleAr: string;
  category: string;
  categoryAr: string;
  description: string;
  descriptionAr: string;
  kind: SimulationKind;
  /** The prescription / patient facts the steps are computed from. */
  scenario: string;
  scenarioAr: string;
  steps: SimulationStep[];
  sourceNote: string;
}

/** The quiz-attempt set id a simulation run is recorded under. */
export function simulationSetId(simId: string): string {
  return `sim-${simId}`;
}

/** Score a run: number correct, total and percentage (0–100). */
export function scoreSimulation(
  sim: Simulation,
  answers: number[],
): { correct: number; total: number; pct: number } {
  const total = sim.steps.length;
  let correct = 0;
  sim.steps.forEach((step, i) => {
    if (answers[i] === step.correctIndex) correct += 1;
  });
  return { correct, total, pct: total === 0 ? 0 : Math.round((correct / total) * 100) };
}

// --- IV drip numbers, computed by the real calculator (not typed in) ---
const IV_VOLUME_ML = 1000;
const IV_TIME_MIN = 480; // 8 hours
const IV_DROP_FACTOR = 20;
const IV_RATE = ivDripRate(IV_VOLUME_ML, IV_TIME_MIN, IV_DROP_FACTOR) ?? 0; // 41.7 gtt/min
const IV_ML_PER_HR = ivDripRateMlPerHr(IV_VOLUME_ML, IV_TIME_MIN / 60) ?? 0; // 125 mL/hr
const MAINTENANCE_70KG = maintenanceFluids(70) ?? 0; // 2640 mL/day

// --- GCS numbers, graded by the real calculator ---
const GCS_EYE = 3; // opens eyes to speech
const GCS_VERBAL = 4; // confused conversation
const GCS_MOTOR = 6; // obeys commands
const GCS_RESULT = gcs(GCS_EYE, GCS_VERBAL, GCS_MOTOR); // total 13, Mild (13–15)

export const SIMULATIONS: Simulation[] = [
  {
    id: 'iv-drip',
    title: 'IV Drip Rate — Fluids on Time',
    titleAr: 'معدل التسريب الوريدي — سوائل في وقتها',
    category: 'Critical Care',
    categoryAr: 'العناية المركزة',
    description:
      'A patient is prescribed 1000 mL of IV fluids over 8 hours with a 20 gtt/mL set. Set the drip rate and check the infusion.',
    descriptionAr:
      'مريض موصوف له 1000 مل سوائل وريدية خلال 8 ساعات بمجموعة 20 نقطة/مل. اضبط معدل التسريب وراجع التسريب.',
    kind: 'iv-drip',
    scenario: `Prescription: ${IV_VOLUME_ML} mL IV fluids over 8 hours (${IV_TIME_MIN} min), drop factor ${IV_DROP_FACTOR} gtt/mL. Formula: (volume mL × drop factor) ÷ time (min).`,
    scenarioAr: `الوصفة: ${IV_VOLUME_ML} مل سوائل وريدية خلال 8 ساعات (${IV_TIME_MIN} دقيقة)، عامل التنقيط ${IV_DROP_FACTOR} نقطة/مل. المعادلة: (الحجم × عامل التنقيط) ÷ الوقت بالدقائق.`,
    steps: [
      {
        id: 'iv-drip-q01',
        prompt: `What drip rate delivers ${IV_VOLUME_ML} mL in ${IV_TIME_MIN} minutes with a ${IV_DROP_FACTOR} gtt/mL set?`,
        promptAr: `ما معدل التسريب الذي يوصل ${IV_VOLUME_ML} مل خلال ${IV_TIME_MIN} دقيقة بمجموعة ${IV_DROP_FACTOR} نقطة/مل؟`,
        options: ['20 gtt/min', `${IV_RATE} gtt/min`, '62.5 gtt/min', '125 gtt/min'],
        optionsAr: ['20 نقطة/دقيقة', `${IV_RATE} نقطة/دقيقة`, '62.5 نقطة/دقيقة', '125 نقطة/دقيقة'],
        correctIndex: 1,
        explanation: `(1000 mL × 20 gtt/mL) ÷ 480 min = ${IV_RATE} gtt/min. That is the IV drip calculator's answer for this prescription.`,
        explanationAr: `(1000 مل × 20 نقطة/مل) ÷ 480 دقيقة = ${IV_RATE} نقطة/دقيقة. هذه إجابة حاسبة التسريب الوريدي لهذه الوصفة.`,
      },
      {
        id: 'iv-drip-q02',
        prompt: `At that rate, how many mL per hour is the patient receiving?`,
        promptAr: 'بهذا المعدل، كم مل في الساعة يتلقى المريض؟',
        options: ['41.7 mL/hr', '62.5 mL/hr', `${IV_ML_PER_HR} mL/hr`, '250 mL/hr'],
        optionsAr: ['41.7 مل/ساعة', '62.5 مل/ساعة', `${IV_ML_PER_HR} مل/ساعة`, '250 مل/ساعة'],
        correctIndex: 2,
        explanation: `1000 mL ÷ 8 hours = ${IV_ML_PER_HR} mL/hr. The drip rate in gtt/min (${IV_RATE}) and the rate in mL/hr (${IV_ML_PER_HR}) describe the same infusion.`,
        explanationAr: `1000 مل ÷ 8 ساعات = ${IV_ML_PER_HR} مل/ساعة. معدل التنقيط (${IV_RATE} نقطة/دقيقة) ومعدل المل/ساعة (${IV_ML_PER_HR}) يصفان نفس التسريب.`,
      },
      {
        id: 'iv-drip-q03',
        prompt:
          'By the 4-2-1 rule, what is the daily maintenance fluid volume for a 70 kg adult?',
        promptAr:
          'بقاعدة 4-2-1، ما حجم سوائل الصيانة اليومي لبالغ وزنه 70 كغ؟',
        options: ['1500 mL/day', '2000 mL/day', `${MAINTENANCE_70KG} mL/day`, '3500 mL/day'],
        optionsAr: ['1500 مل/يوم', '2000 مل/يوم', `${MAINTENANCE_70KG} مل/يوم`, '3500 مل/يوم'],
        correctIndex: 2,
        explanation: `4-2-1 rule: 4 mL/kg for the first 10 kg + 2 mL/kg for the next 10 kg + 1 mL/kg above 20 kg = 110 mL/hr × 24 = ${MAINTENANCE_70KG} mL/day for 70 kg.`,
        explanationAr: `قاعدة 4-2-1: 4 مل/كغ لأول 10 كغ + 2 مل/كغ للـ 10 التالية + 1 مل/كغ فوق 20 كغ = 110 مل/ساعة × 24 = ${MAINTENANCE_70KG} مل/يوم لوزن 70 كغ.`,
      },
    ],
    sourceNote:
      'Source: IV drip + maintenance fluids calculators (src/utils/calculators.ts).',
  },
  {
    id: 'gcs-assessment',
    title: 'GCS Assessment — How Awake Is the Patient?',
    titleAr: 'تقييم GCS — ما درجة وعي المريض؟',
    category: 'Neurology',
    categoryAr: 'الأعصاب',
    description:
      'Score Eye, Verbal and Motor responses for a drowsy patient — the same GCS total (13) as the DKA training case.',
    descriptionAr:
      'قيّم استجابات العين والكلام والحركة لمريض خامل — نفس مجموع GCS ‏(13)‏ كمثال حالة DKA التدريبية.',
    kind: 'gcs',
    scenario:
      'A drowsy patient: opens eyes when you speak to him, answers in confused conversation, and obeys simple commands such as "squeeze my hand". Score each response (Eye 1–4, Verbal 1–5, Motor 1–6).',
    scenarioAr:
      'مريض خامل: يفتح عينيه عند الكلام معه، ويجيب بكلام مشوش، وينفذ أوامر بسيطة مثل «اضغط على يدي». قيّم كل استجابة (العين 1–4، الكلام 1–5، الحركة 1–6).',
    steps: [
      {
        id: 'gcs-q01',
        prompt: 'Eye response: the patient opens his eyes when you speak to him. What is the Eye score (1–4)?',
        promptAr: 'استجابة العين: المريض يفتح عينيه عند الكلام معه. ما درجة العين (1–4)؟',
        options: ['1 — no eye opening', '2 — opens to pain', '3 — opens to speech', '4 — opens spontaneously'],
        optionsAr: ['1 — لا يفتح عينيه', '2 — يفتح مع الألم', '3 — يفتح مع الكلام', '4 — يفتح تلقائيًا'],
        correctIndex: 2,
        explanation:
          'Eye opening to speech scores 3. Spontaneous opening is 4, opening to pain is 2, and no opening is 1.',
        explanationAr:
          'فتح العين مع الكلام = 3. الفتح التلقائي 4، والفتح مع الألم 2، وعدم الفتح 1.',
      },
      {
        id: 'gcs-q02',
        prompt: 'Verbal response: the patient answers, but the conversation is confused. What is the Verbal score (1–5)?',
        promptAr: 'استجابة الكلام: المريض يجيب لكن الكلام مشوش. ما درجة الكلام (1–5)؟',
        options: [
          '2 — incomprehensible sounds',
          '3 — inappropriate words',
          '4 — confused conversation',
          '5 — oriented conversation',
        ],
        optionsAr: [
          '2 — أصوات غير مفهومة',
          '3 — كلمات غير مناسبة',
          '4 — كلام مشوش',
          '5 — كلام موجَّه',
        ],
        correctIndex: 2,
        explanation:
          'Confused conversation scores 4. Oriented conversation is 5, inappropriate words 3, incomprehensible sounds 2, and no verbal response 1.',
        explanationAr:
          'الكلام المشوش = 4. الكلام الموجَّه 5، والكلمات غير المناسبة 3، والأصوات غير المفهومة 2، وعدم الاستجابة الكلامية 1.',
      },
      {
        id: 'gcs-q03',
        prompt: 'Motor response: the patient obeys the command "squeeze my hand". What is the Motor score (1–6)?',
        promptAr: 'استجابة الحركة: المريض ينفذ أمر «اضغط على يدي». ما درجة الحركة (1–6)؟',
        options: [
          '4 — withdraws from pain',
          '5 — localizes pain',
          '6 — obeys commands',
          '3 — abnormal flexion',
        ],
        optionsAr: [
          '4 — يسحب يده من الألم',
          '5 — يحدد موضع الألم',
          '6 — ينفذ الأوامر',
          '3 — انثناء غير طبيعي',
        ],
        correctIndex: 2,
        explanation:
          'Obeying commands scores 6 — the highest motor score. Localizing pain is 5, withdrawing from pain is 4, abnormal flexion is 3.',
        explanationAr:
          'تنفيذ الأوامر = 6 — أعلى درجة حركة. تحديد موضع الألم 5، وسحب اليد من الألم 4، والانثناء غير الطبيعي 3.',
      },
      {
        id: 'gcs-q04',
        prompt: `Eye ${GCS_EYE} + Verbal ${GCS_VERBAL} + Motor ${GCS_MOTOR}. What is the GCS total and severity?`,
        promptAr: `العين ${GCS_EYE} + الكلام ${GCS_VERBAL} + الحركة ${GCS_MOTOR}. ما مجموع GCS وشدته؟`,
        options: [
          '9 / 15 — Moderate (9–12)',
          `13 / 15 — Mild (13–15)`,
          '15 / 15 — Normal',
          '7 / 15 — Severe (3–8)',
        ],
        optionsAr: [
          '9 / 15 — متوسطة (9–12)',
          '13 / 15 — خفيفة (13–15)',
          '15 / 15 — طبيعي',
          '7 / 15 — شديدة (3–8)',
        ],
        correctIndex: 1,
        explanation: `${GCS_EYE} + ${GCS_VERBAL} + ${GCS_MOTOR} = ${GCS_RESULT?.total ?? 13} / 15 — ${GCS_RESULT?.severity ?? 'Mild (13–15)'}. That is the same total as the DKA training case (GCS 13, drowsy and confused).`,
        explanationAr: `${GCS_EYE} + ${GCS_VERBAL} + ${GCS_MOTOR} = ${GCS_RESULT?.total ?? 13} / 15 — ${GCS_RESULT?.severity ?? 'خفيفة (13–15)'}. وهو نفس مجموع مثال حالة DKA التدريبية (GCS 13، خمول وتشوش).`,
      },
    ],
    sourceNote:
      'Source: GCS calculator (gcs: Eye 1–4 + Verbal 1–5 + Motor 1–6) and DKA training case GCS 13.',
  },
  {
    id: 'dka-fluids',
    title: 'DKA Fluids — The Right Order',
    titleAr: 'سوائل DKA — الترتيب الصحيح',
    category: 'Critical Care',
    categoryAr: 'العناية المركزة',
    description:
      'The DKA training case (glucose 486, pH 7.18, K+ 5.1, GCS 13) needs fluids, potassium checks and insulin — in the right order.',
    descriptionAr:
      'مثال حالة DKA التدريبية (سكر 486، pH ‏7.18‏، بوتاسيوم 5.1، GCS ‏13‏) يحتاج سوائل وفحص بوتاسيوم وإنسولين — بالترتيب الصحيح.',
    kind: 'dka-order',
    scenario:
      'A 24-year-old man, type 1 diabetes for 10 years: glucose 486 mg/dL, pH 7.18, bicarbonate 10 mEq/L, potassium 5.1 mEq/L, GCS 13, pulse 128, BP 92/58 mmHg. Choose the steps in the order the DKA plan gives them.',
    scenarioAr:
      'مريض 24 عامًا، سكري نوع أول منذ 10 سنوات: سكر 486، pH ‏7.18‏، بيكربونات 10، بوتاسيوم 5.1، GCS ‏13‏، نبض 128، ضغط 92/58. اختر الخطوات بترتيب خطة DKA.',
    steps: [
      {
        id: 'dka-sim-q01',
        prompt: 'First step: what comes first in DKA treatment?',
        promptAr: 'الخطوة الأولى: ما الذي يأتي أولًا في علاج DKA؟',
        options: [
          'Start the insulin infusion',
          'Start IV fluids (0.9% NaCl) by physician order',
          'Give IV potassium as a rapid bolus',
          'Wait for the next round of observations',
        ],
        optionsAr: [
          'بدء تسريب الإنسولين',
          'بدء سوائل وريدية (0.9% NaCl) حسب أمر الطبيب',
          'إعطاء بوتاسيوم وريدي دفعة سريعة',
          'انتظار الجولة التالية من الملاحظات',
        ],
        correctIndex: 1,
        explanation:
          'Fluids first: the DKA flashcard states "Fluids first (IV 0.9% NaCl), then potassium replacement if needed, then insulin" — and fluids are the first cornerstone for restoring perfusion.',
        explanationAr:
          'السوائل أولًا: بطاقة DKA تنص «السوائل الوريدية أولًا، ثم البوتاسيوم، ثم الإنسولين» — والسوائل هي حجر الأساس الأول لاستعادة التروية.',
      },
      {
        id: 'dka-sim-q02',
        prompt: 'Before insulin: what must be known first?',
        promptAr: 'قبل الإنسولين: ما الذي يجب معرفته أولًا؟',
        options: [
          'The patient’s favourite food',
          'The potassium level',
          'The exact time of the last meal only',
          'Nothing — insulin can start at once',
        ],
        optionsAr: [
          'الطعام المفضل للمريض',
          'مستوى البوتاسيوم',
          'وقت آخر وجبة فقط',
          'لا شيء — يمكن بدء الإنسولين فورًا',
        ],
        correctIndex: 1,
        explanation:
          'Do not start the insulin infusion before knowing the potassium. Insulin drives potassium into the cells, so it can fall suddenly and cause a life-threatening arrhythmia — even though the first value (5.1) looks normal or high.',
        explanationAr:
          'لا يبدأ تسريب الإنسولين قبل معرفة البوتاسيوم. الإنسولين يدفع البوتاسيوم داخل الخلايا فينخفض فجأة وقد يسبب اضطراب نظم مهددًا للحياة — رغم أن القياس الأول (5.1) يبدو طبيعيًا أو مرتفعًا.',
      },
      {
        id: 'dka-sim-q03',
        prompt: 'During treatment: how often is capillary blood glucose checked?',
        promptAr: 'أثناء العلاج: كل كم يُقاس سكر الدم الشعيري؟',
        options: [
          'Once a day',
          'Every 4 hours',
          'Every hour',
          'Only when the patient feels unwell',
        ],
        optionsAr: ['مرة يوميًا', 'كل 4 ساعات', 'كل ساعة', 'فقط عند شعور المريض بتعب'],
        correctIndex: 2,
        explanation:
          'Capillary glucose is checked every hour. Report a fall faster than 50–70 mg/dL per hour, or below 100, or below 70 — treated as hypoglycemia by protocol.',
        explanationAr:
          'سكر الدم الشعيري يُقاس كل ساعة. ويُبلَّغ عن نزول أسرع من 50–70 ملغ/ديسيلتر في الساعة، أو أقل من 100، أو أقل من 70 — ويُعالج كهبوط سكر حسب البروتوكول.',
      },
      {
        id: 'dka-sim-q04',
        prompt: 'Potassium replacement: which statement matches the plan?',
        promptAr: 'تعويض البوتاسيوم: أي عبارة تطابق الخطة؟',
        options: [
          'Push IV potassium as a rapid bolus',
          'Confirm urine output exists before giving IV potassium, and use an infusion pump at the protocol rate',
          'Give potassium only after the patient is discharged',
          'Potassium never needs monitoring in DKA',
        ],
        optionsAr: [
          'دفع البوتاسيوم الوريدي دفعة سريعة',
          'التأكد من وجود إخراج بول قبل إعطاء البوتاسيوم الوريدي، واستخدام مضخة تسريب بالمعدل حسب البروتوكول',
          'إعطاء البوتاسيوم بعد خروج المريض فقط',
          'البوتاسيوم لا يحتاج مراقبة في DKA أبدًا',
        ],
        correctIndex: 1,
        explanation:
          'Confirm urine output exists before giving IV potassium, never push it as a rapid bolus, and use an infusion pump at only the concentration and rate in the protocol.',
        explanationAr:
          'تأكد من وجود إخراج بول قبل إعطاء بوتاسيوم وريدي، ولا تدفعه دفعة سريعة أبدًا، واستخدم مضخة تسريب وتركيزًا ومعدلًا حسب البروتوكول فقط.',
      },
    ],
    sourceNote:
      'Source: DKA plan — fluids-first order, potassium/insulin safety warning, hourly glucose monitoring.',
  },
];

export function getSimulationById(id: string): Simulation | undefined {
  return SIMULATIONS.find((s) => s.id === id);
}

export function simulationsByCategory(category: string): Simulation[] {
  return SIMULATIONS.filter((s) => s.category === category);
}

/** The five category tiles shown on the Simulation Lab screen (reference layout). */
export const SIMULATION_CATEGORIES: { name: string; nameAr: string }[] = [
  { name: 'Critical Care', nameAr: 'العناية المركزة' },
  { name: 'Respiratory', nameAr: 'الجهاز التنفسي' },
  { name: 'Cardiovascular', nameAr: 'القلب والأوعية' },
  { name: 'Pediatrics', nameAr: 'طب الأطفال' },
  { name: 'Neurology', nameAr: 'الأعصاب' },
];
