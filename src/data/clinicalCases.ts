import { newLevel } from './curriculum/levels';
// NurseVerse V3 — Clinical Cases.
//
// Interactive cases built ONLY from content that already exists in the
// app: the DKA training case (src/data/dka.ts — glucose 486, pH 7.18,
// K+ 5.1, GCS 13) and the 222-disease distinctive presentations
// (src/data/diseases.ts). A case's history and findings restate its
// source entry; no ages, vitals or facts are invented for the
// disease-based cases, so only the DKA case carries numeric vitals —
// those come straight from DKA_PLAN.case. Each question's explanation
// is English first with Arabic underneath, matching the bilingual
// house style. Educational reference only: it does not replace
// physician orders or facility protocols.
import { DKA_PLAN } from './dka';
import { DISEASES } from './diseases';

export interface ClinicalCaseVitals {
  pulsePerMin?: number;
  bloodPressure?: string;
  respiratoryRatePerMin?: number;
  temperatureC?: number;
  spo2Percent?: number;
  glucoseMgDl?: number;
  ph?: number;
  bicarbonateMeqL?: number;
  potassiumMeqL?: number;
  gcs?: number;
  urineOutput?: string;
  ketones?: string;
}

export interface ClinicalCaseQuestion {
  id: string;
  question: string;
  questionAr?: string;
  options: string[];
  optionsAr?: string[];
  correctIndex: number;
  explanation: string;
  explanationAr: string;
}

export interface ClinicalCase {
  id: string;
  title: string;
  titleAr: string;
  /** Level of the linked lesson, when the case links to one. */
  level?: number;
  specialty: string;
  specialtyAr: string;
  summary: string;
  summaryAr: string;
  history: string;
  historyAr: string;
  /** Distinctive findings, quoted from the source disease entry. */
  findings: string[];
  findingsAr: string[];
  /** Numeric vitals — present only when the source gives them (DKA). */
  vitals?: ClinicalCaseVitals;
  questions: ClinicalCaseQuestion[];
  /** Lesson to open from "Review the lesson" (when one teaches it). */
  reviewLessonId?: string;
  /** Disease entry to open from "Review the disease". */
  reviewDiseaseId?: string;
  sourceNote: string;
}

/** The quiz-attempt set id a case run is recorded under in progress. */
export function clinicalCaseSetId(caseId: string): string {
  return `case-${caseId}`;
}

function diseasePresentations(id: string): { presentations: string[]; ar: string } {
  const disease = DISEASES.find((d) => d.id === id);
  if (!disease) return { presentations: [], ar: '' };
  return { presentations: disease.presentations, ar: disease.ar };
}

const STEMI = diseasePresentations('cv-01');
const PE = diseasePresentations('resp-05');
const APPENDICITIS = diseasePresentations('gi-06');
const STROKE = diseasePresentations('neuro-01');
const HYPOGLYCEMIA = diseasePresentations('endo-05');

const RAW_CASES: ClinicalCase[] = [
  {
    id: 'dka',
    title: 'Diabetic Ketoacidosis — Moderate DKA',
    titleAr: 'الحماض الكيتوني السكري — DKA متوسط الشدة',
    level: 14,
    specialty: 'Endocrine & Metabolic',
    specialtyAr: 'الغدد الصماء والأيض',
    summary:
      'A 24-year-old man, type 1 diabetes for 10 years, with vomiting, abdominal pain and increasing drowsiness. What is the priority?',
    summaryAr:
      'مريض 24 عامًا، سكري نوع أول منذ 10 سنوات، مع قيء وألم بطن وخمول متزايد. ما الأولوية؟',
    history: DKA_PLAN.case.history,
    historyAr: DKA_PLAN.case.historyAr,
    findings: [
      'Severe dehydration, deep rapid (Kussmaul) breathing, acetone breath odor, diffuse abdominal pain.',
      `Blood glucose ${DKA_PLAN.case.glucoseMgDl} mg/dL, venous pH ${DKA_PLAN.case.ph}, bicarbonate ${DKA_PLAN.case.bicarbonateMeqL} mEq/L, potassium ${DKA_PLAN.case.potassiumMeqL} mEq/L, GCS ${DKA_PLAN.case.gcs}.`,
      'Ketones high in blood and urine; urine output less than 0.5 mL/kg/hour.',
    ],
    findingsAr: [
      'جفاف شديد، تنفس كوسماول عميق وسريع، رائحة أسيتون، ألم بطن منتشر.',
      `سكر الدم ${DKA_PLAN.case.glucoseMgDl} ملغ/ديسيلتر، pH وريدي ${DKA_PLAN.case.ph}، بيكربونات ${DKA_PLAN.case.bicarbonateMeqL}، بوتاسيوم ${DKA_PLAN.case.potassiumMeqL}، GCS ${DKA_PLAN.case.gcs}.`,
      'كيتونات مرتفعة في الدم والبول؛ إخراج بول أقل من 0.5 مل/كغ/ساعة.',
    ],
    vitals: {
      pulsePerMin: DKA_PLAN.case.pulsePerMin,
      bloodPressure: DKA_PLAN.case.bloodPressure,
      respiratoryRatePerMin: DKA_PLAN.case.respiratoryRatePerMin,
      temperatureC: DKA_PLAN.case.temperatureC,
      spo2Percent: DKA_PLAN.case.spo2Percent,
      glucoseMgDl: DKA_PLAN.case.glucoseMgDl,
      ph: DKA_PLAN.case.ph,
      bicarbonateMeqL: DKA_PLAN.case.bicarbonateMeqL,
      potassiumMeqL: DKA_PLAN.case.potassiumMeqL,
      gcs: DKA_PLAN.case.gcs,
      urineOutput: DKA_PLAN.case.urineOutput,
      ketones: DKA_PLAN.case.ketones,
    },
    questions: [
      {
        id: 'dka-case-q01',
        question:
          'Blood glucose 486 mg/dL, venous pH 7.18, bicarbonate 10 mEq/L and GCS 13. How is the severity of DKA classified in the training case?',
        questionAr:
          'سكر 486 ملغ/ديسيلتر، pH وريدي 7.18، بيكربونات 10، GCS 13. ما تصنيف شدة الـ DKA في مثال الحالة التدريبية؟',
        options: ['Mild', 'Moderate', 'Severe', 'Cannot be classified from these values'],
        optionsAr: ['خفيفة', 'متوسطة', 'شديدة', 'لا يمكن تصنيفها من هذه القيم'],
        correctIndex: 1,
        explanation:
          'pH 7.18 falls in the 7.00–7.24 range and bicarbonate 10 in the moderate range; the DKA plan describes this case in SBAR as moderate DKA.',
        explanationAr:
          'pH 7.18 يقع في نطاق 7.00–7.24، والبيكربونات 10 في نطاق المتوسطة، وملف الـ DKA يصف المثال في SBAR بأنه DKA متوسط الشدة.',
      },
      {
        id: 'dka-case-q02',
        question: 'What is the top-priority nursing diagnosis in the DKA care plan?',
        questionAr: 'ما التشخيص التمريضي صاحب الأولوية القصوى الأولى في خطة الـ DKA؟',
        options: [
          'Acute pain and nausea',
          'Deficient Fluid Volume',
          'Deficient knowledge and Sick Day Rules',
          'Ineffective Breathing Pattern',
        ],
        optionsAr: [
          'ألم حاد وغثيان',
          'نقص حجم السوائل Deficient Fluid Volume',
          'نقص المعرفة وقواعد أيام المرض',
          'نمط تنفس غير فعال',
        ],
        correctIndex: 1,
        explanation:
          'The order follows life-threatening severity: fluids and circulation first, then breathing and the acid state. The goal is perfusion improving within 4–6 hours: pulse below 100, systolic pressure above 100, urine at least 0.5 mL/kg/hour.',
        explanationAr:
          'الترتيب يتبع خطورة تهديد الحياة: السوائل والدورة الدموية أولًا، ثم التنفس والحماض. والهدف تحسن التروية خلال 4–6 ساعات: نبض أقل من 100، ضغط انقباضي أعلى من 100، بول 0.5 مل/كغ/ساعة على الأقل.',
      },
      {
        id: 'dka-case-q03',
        question:
          'Why does the plan state: "Do not start the insulin infusion before knowing the potassium"?',
        questionAr:
          'لماذا تنص الخطة على: «لا يبدأ تسريب الإنسولين قبل معرفة البوتاسيوم»؟',
        options: [
          'Because insulin raises blood potassium',
          'Because insulin drives potassium into the cells, so it falls suddenly and may cause a life-threatening arrhythmia',
          'Because insulin only works when potassium is high',
          'Because measuring potassium removes the need for insulin',
        ],
        optionsAr: [
          'لأن الإنسولين يرفع البوتاسيوم في الدم',
          'لأن الإنسولين يدفع البوتاسيوم داخل الخلايا فينخفض فجأة وقد يسبب اضطراب نظم مهددًا للحياة',
          'لأن الإنسولين لا يعمل إلا مع بوتاسيوم مرتفع',
          'لأن قياس البوتاسيوم يلغي الحاجة للإنسولين',
        ],
        correctIndex: 1,
        explanation:
          'Potassium 5.1 mEq/L on admission looks normal or high, but total body potassium is depleted — it falls rapidly once insulin and fluids start, and a sudden fall may cause a life-threatening arrhythmia.',
        explanationAr:
          'بوتاسيوم 5.1 عند الدخول يبدو طبيعيًا أو مرتفعًا، لكن إجمالي بوتاسيوم الجسم مستنفد — فينخفض بسرعة مع بدء الإنسولين والسوائل، وقد يسبب اضطراب نظم مهددًا للحياة.',
      },
      {
        id: 'dka-case-q04',
        question:
          'When do we say the DKA has resolved? Which of the following is one of the improvement criteria in the plan?',
        questionAr:
          'متى نقول إن الـ DKA زالت؟ أي مما يلي من معايير التحسن حسب الخطة؟',
        options: [
          'Glucose falling to normal on its own',
          'pH above 7.30 + bicarbonate 15 or more + gradual closure of the anion gap and falling ketones',
          'Vomiting stopping only',
          'Appetite returning',
        ],
        optionsAr: [
          'نزول السكر وحده إلى الطبيعي',
          'pH أعلى من 7.30 + بيكربونات 15 أو أكثر + إغلاق الفجوة الأنيونية تدريجيًا وانخفاض الكيتونات',
          'توقف القيء فقط',
          'عودة الشهية للأكل',
        ],
        correctIndex: 1,
        explanation:
          'The plan states explicitly: a fall in glucose alone is not proof of recovery — monitoring continues until the acidosis and ketones clear.',
        explanationAr:
          'الخطة تنص صراحة: نزول السكر وحده ليس دليلًا على الشفاء — يستمر الرصد حتى يزول الحماض والكيتون.',
      },
    ],
    reviewLessonId: 'crit-02',
    reviewDiseaseId: 'endo-03',
    sourceNote:
      'Source: DKA nursing care plan training case (glucose 486, pH 7.18, K+ 5.1, GCS 13) and disease endo-03.',
  },
  {
    id: 'stemi',
    title: 'Acute Myocardial Infarction (STEMI)',
    titleAr: 'احتشاء عضلة القلب الحاد — STEMI',
    level: 4,
    specialty: 'Cardiovascular',
    specialtyAr: 'القلب والأوعية',
    summary:
      'A patient with crushing chest pain radiating to the jaw and left arm, with profuse sweating and nausea. What is the next best action?',
    summaryAr:
      'مريض بألم صدر ساحق ينتشر للفك والذراع اليسرى مع تعرق غزير وغثيان. ما أفضل خطوة تالية؟',
    history:
      'A patient presents with crushing chest pain radiating to the jaw and left arm, with profuse sweating and nausea.',
    historyAr:
      'مريض يحضر بألم صدر ساحق ينتشر للفك والذراع اليسرى مع تعرق غزير وغثيان.',
    findings: STEMI.presentations,
    findingsAr: [STEMI.ar],
    questions: [
      {
        id: 'stemi-case-q01',
        question:
          'Crushing chest pain radiating to the jaw and left arm, with profuse sweating and nausea, and ST elevation on ECG. What is the diagnosis?',
        questionAr:
          'ألم صدر ساحق ينتشر للفك والذراع اليسرى مع تعرق غزير وغثيان، وارتفاع ST في رسم القلب. ما التشخيص؟',
        options: [
          'Stable angina',
          'Myocardial Infarction (STEMI)',
          'Pericarditis',
          'Aortic dissection',
        ],
        optionsAr: [
          'ذبحة مستقرة',
          'احتشاء عضلة القلب STEMI',
          'التهاب التامور',
          'تسلخ الأورطي',
        ],
        correctIndex: 1,
        explanation:
          'Crushing chest pain radiating to the jaw and left arm with sweating and nausea, plus ST elevation on ECG, is the distinctive presentation of myocardial infarction (STEMI) in the disease file.',
        explanationAr:
          'ألم صدر ساحق ينتشر للفك والذراع اليسرى مع تعرق وغثيان، مع ارتفاع ST في رسم القلب، هو العرض المميز لاحتشاء عضلة القلب STEMI في ملف الأمراض.',
      },
      {
        id: 'stemi-case-q02',
        question:
          'Which disease causes chest pain on exertion only, relieved within minutes by rest or nitroglycerin?',
        questionAr:
          'أي مرض يسبب ألم صدر مع المجهود فقط، يزول خلال دقائق بالراحة أو النيتروجلسرين؟',
        options: [
          'Myocardial Infarction (STEMI)',
          'Pericarditis',
          'Stable Angina',
          'Cardiac Tamponade',
        ],
        optionsAr: [
          'احتشاء عضلة القلب STEMI',
          'التهاب التامور',
          'الذبحة المستقرة',
          'الدكاك القلبي',
        ],
        correctIndex: 2,
        explanation:
          'Stable angina is chest pain on exertion only, relieved within minutes by rest or nitroglycerin — unlike STEMI pain, which is crushing, prolonged and occurs with sweating and nausea.',
        explanationAr:
          'الذبحة المستقرة ألم صدر مع المجهود فقط يزول خلال دقائق بالراحة أو النيتروجلسرين — على عكس ألم STEMI الساحق والمطوّل المصحوب بتعرق وغثيان.',
      },
      {
        id: 'stemi-case-q03',
        question:
          'Which disease causes sharp chest pain that is worse when lying flat and better sitting up and leaning forward, with a pericardial friction rub?',
        questionAr:
          'أي مرض يسبب ألم صدر حاد يزيد مع الاستلقاء ويتحسن عند الجلوس والانحناء للأمام، مع صوت احتكاك التامور؟',
        options: [
          'Stable Angina',
          'Pericarditis',
          'Myocardial Infarction (STEMI)',
          'Aortic Dissection',
        ],
        optionsAr: [
          'ذبحة مستقرة',
          'التهاب التامور',
          'احتشاء عضلة القلب STEMI',
          'تسلخ الأورطي',
        ],
        correctIndex: 1,
        explanation:
          'Sharp chest pain worse lying flat and better sitting up and leaning forward, with a pericardial friction rub, is the distinctive presentation of pericarditis.',
        explanationAr:
          'ألم صدر حاد يزيد مع الاستلقاء ويتحسن عند الجلوس والانحناء للأمام مع صوت احتكاك التامور هو العرض المميز لالتهاب التامور.',
      },
    ],
    reviewLessonId: 'cardio-03',
    reviewDiseaseId: 'cv-01',
    sourceNote: 'Source: diseases cv-01, cv-03, cv-06.',
  },
  {
    id: 'pulmonary-embolism',
    title: 'Pulmonary Embolism',
    titleAr: 'الانصمام الرئوي',
    level: 2,
    specialty: 'Respiratory',
    specialtyAr: 'الجهاز التنفسي',
    summary:
      'A patient with sudden dyspnea, pleuritic chest pain and hemoptysis after surgery. What does the presentation point to?',
    summaryAr:
      'مريض بضيق نفس مفاجئ وألم صدري جنبي ونفث دم بعد جراحة. إلى ماذا يشير العرض؟',
    history:
      'A patient presents with sudden dyspnea with pleuritic chest pain, hemoptysis and tachycardia, often after surgery or a leg thrombosis.',
    historyAr:
      'مريض يحضر بضيق نفس مفاجئ مع ألم صدري جنبي ونفث دم وتسارع قلب، غالبًا بعد جراحة أو جلطة ساق.',
    findings: PE.presentations,
    findingsAr: [PE.ar],
    questions: [
      {
        id: 'pe-case-q01',
        question:
          'Sudden dyspnea with pleuritic chest pain, hemoptysis and tachycardia, often after surgery or a leg thrombosis. What is the diagnosis?',
        questionAr:
          'ضيق نفس مفاجئ مع ألم صدري جنبي ونفث دم وتسارع قلب، غالبًا بعد جراحة أو جلطة ساق. ما التشخيص؟',
        options: [
          'Bacterial Pneumonia',
          'Pulmonary Embolism',
          'Spontaneous Pneumothorax',
          'Asthma',
        ],
        optionsAr: [
          'التهاب رئوي بكتيري',
          'الانصمام الرئوي',
          'الاسترواح الصدري العفوي',
          'الربو الشعبي',
        ],
        correctIndex: 1,
        explanation:
          'Sudden dyspnea with pleuritic chest pain, hemoptysis and tachycardia after surgery or a leg thrombosis is the distinctive presentation of pulmonary embolism.',
        explanationAr:
          'ضيق نفس مفاجئ مع ألم صدري جنبي ونفث دم وتسارع قلب بعد جراحة أو جلطة ساق هو العرض المميز للانصمام الرئوي.',
      },
      {
        id: 'pe-case-q02',
        question:
          'Which disease causes sudden chest pain and dyspnea in a tall, thin young man, with absent breath sounds and hyperresonance on one side?',
        questionAr:
          'أي مرض يسبب ألم صدر وضيق مفاجئ عند شاب طويل نحيف، مع غياب أصوات التنفس وفرط رنين بالقرع في جهة واحدة؟',
        options: [
          'Pulmonary Embolism',
          'Tension Pneumothorax',
          'Spontaneous Pneumothorax',
          'Pleural Effusion',
        ],
        optionsAr: [
          'الانصمام الرئوي',
          'الاسترواح الصدري الضاغط',
          'الاسترواح الصدري العفوي',
          'الانصباب الجنبي',
        ],
        correctIndex: 2,
        explanation:
          'Sudden chest pain and dyspnea in a tall, thin young man with absent breath sounds and hyperresonance on one side is spontaneous pneumothorax — a different cause of sudden chest pain and dyspnea from pulmonary embolism.',
        explanationAr:
          'ألم صدر وضيق مفاجئ عند شاب طويل نحيف مع غياب أصوات التنفس وفرط رنين في جهة واحدة هو الاسترواح الصدري العفوي — سبب مختلف لضيق وألم الصدر المفاجئ عن الانصمام الرئوي.',
      },
      {
        id: 'pe-case-q03',
        question:
          'Hypotension + tracheal deviation to the healthy side + raised jugular venous pressure and absent breathing on the affected side. What is this?',
        questionAr:
          'هبوط ضغط + انحراف القصبة الهوائية للجهة السليمة + احتقان أوردة الرقبة وغياب التنفس بجهة الإصابة. ما هذا؟',
        options: [
          'Spontaneous Pneumothorax',
          'Pulmonary Embolism',
          'Tension Pneumothorax',
          'ARDS',
        ],
        optionsAr: [
          'الاسترواح الصدري العفوي',
          'الانصمام الرئوي',
          'الاسترواح الصدري الضاغط',
          'متلازمة الضائقة التنفسية ARDS',
        ],
        correctIndex: 2,
        explanation:
          'Hypotension with tracheal deviation to the healthy side, raised jugular venous pressure and absent breathing on the affected side is the distinctive presentation of tension pneumothorax.',
        explanationAr:
          'هبوط الضغط مع انحراف القصبة للجهة السليمة واحتقان أوردة الرقبة وغياب التنفس بجهة الإصابة هو العرض المميز للاسترواح الصدري الضاغط.',
      },
    ],
    reviewLessonId: 'anat-02',
    reviewDiseaseId: 'resp-05',
    sourceNote: 'Source: diseases resp-05, resp-06, resp-07.',
  },
  {
    id: 'appendicitis',
    title: 'Appendicitis',
    titleAr: 'التهاب الزائدة الدودية',
    specialty: 'Gastrointestinal & Liver',
    specialtyAr: 'الجهاز الهضمي والكبد',
    summary:
      'A patient with pain starting around the umbilicus then moving to the right lower quadrant. What is the diagnosis?',
    summaryAr:
      'مريض بألم يبدأ حول السرة ثم ينتقل للربع السفلي الأيمن. ما التشخيص؟',
    history:
      'A patient presents with pain starting around the umbilicus then moving to McBurney point in the right lower quadrant, with Rovsing and psoas signs.',
    historyAr:
      'مريض يحضر بألم يبدأ حول السرة ثم ينتقل لنقطة ماكبرني في الربع السفلي الأيمن، مع علامة Rovsing وPsoas.',
    findings: APPENDICITIS.presentations,
    findingsAr: [APPENDICITIS.ar],
    questions: [
      {
        id: 'app-case-q01',
        question:
          'Pain starting around the umbilicus then moving to McBurney point in the right lower quadrant, with Rovsing and psoas signs. What is the diagnosis?',
        questionAr:
          'ألم يبدأ حول السرة ثم ينتقل لنقطة ماكبرني في الربع السفلي الأيمن، مع علامة Rovsing وPsoas. ما التشخيص؟',
        options: [
          'Acute Cholecystitis',
          'Acute Pancreatitis',
          'Appendicitis',
          'Gastric Ulcer',
        ],
        optionsAr: [
          'التهاب المرارة الحاد',
          'التهاب البنكرياس الحاد',
          'التهاب الزائدة الدودية',
          'قرحة المعدة',
        ],
        correctIndex: 2,
        explanation:
          'Pain migrating from around the umbilicus to McBurney point in the right lower quadrant, with Rovsing and psoas signs, is the distinctive presentation of appendicitis.',
        explanationAr:
          'ألم ينتقل من حول السرة إلى نقطة ماكبرني في الربع السفلي الأيمن مع علامة Rovsing وPsoas هو العرض المميز لالتهاب الزائدة الدودية.',
      },
      {
        id: 'app-case-q02',
        question:
          'Which disease causes right upper quadrant pain after fatty food, radiating to the right shoulder, with a positive Murphy sign?',
        questionAr:
          'أي مرض يسبب ألم ربع علوي أيمن بعد أكل دهني ينتشر للكتف الأيمن، مع علامة مورفي الإيجابية؟',
        options: [
          'Appendicitis',
          'Acute Pancreatitis',
          'Acute Cholecystitis',
          'Liver Cirrhosis',
        ],
        optionsAr: [
          'التهاب الزائدة الدودية',
          'التهاب البنكرياس الحاد',
          'التهاب المرارة الحاد',
          'تليف الكبد',
        ],
        correctIndex: 2,
        explanation:
          'Right upper quadrant pain after fatty food, radiating to the right shoulder, with a positive Murphy sign (inspiration stops on palpation) is acute cholecystitis — upper abdominal pain, not the migrating right-lower pain of appendicitis.',
        explanationAr:
          'ألم ربع علوي أيمن بعد أكل دهني ينتشر للكتف الأيمن مع علامة مورفي الإيجابية هو التهاب المرارة الحاد — ألم بطني علوي وليس الألم المنتقل للربع السفلي الأيمن كالتهاب الزائدة.',
      },
      {
        id: 'app-case-q03',
        question:
          'Which disease causes severe epigastric pain boring through to the back, better when leaning forward, with raised amylase and lipase?',
        questionAr:
          'أي مرض يسبب ألم شرسوفي شديد يخترق إلى الظهر ويتحسن بالانحناء للأمام، مع ارتفاع الأميليز والليبيز؟',
        options: [
          'Acute Cholecystitis',
          'Appendicitis',
          'Acute Pancreatitis',
          'GERD',
        ],
        optionsAr: [
          'التهاب المرارة الحاد',
          'التهاب الزائدة الدودية',
          'التهاب البنكرياس الحاد',
          'ارتجاع المريء GERD',
        ],
        correctIndex: 2,
        explanation:
          'Severe epigastric pain boring through to the back, better when leaning forward, with raised amylase and lipase is acute pancreatitis.',
        explanationAr:
          'ألم شرسوفي شديد يخترق إلى الظهر ويتحسن بالانحناء للأمام مع ارتفاع الأميليز والليبيز هو التهاب البنكرياس الحاد.',
      },
    ],
    reviewDiseaseId: 'gi-06',
    sourceNote: 'Source: diseases gi-06, gi-07, gi-10. No lesson teaches this case, so review opens the disease entry.',
  },
  {
    id: 'stroke',
    title: 'Stroke Assessment — Ischemic Stroke',
    titleAr: 'تقييم السكتة — السكتة الإقفارية',
    level: 14,
    specialty: 'Neurology',
    specialtyAr: 'الأعصاب',
    summary:
      'A patient with sudden face and arm weakness and speech disturbance. How would you assess and manage this patient?',
    summaryAr:
      'مريض بضعف مفاجئ في الوجه والذراع واضطراب كلام. كيف تقيّم هذا المريض وتدير حالته؟',
    history:
      'A patient presents with a sudden focal neurological deficit: face and arm weakness with speech disturbance (FAST), with onset within minutes.',
    historyAr:
      'مريض يحضر بعجز عصبي بؤري مفاجئ: ضعف وجه وذراع واضطراب كلام (FAST)، وبداية خلال دقائق.',
    findings: STROKE.presentations,
    findingsAr: [STROKE.ar],
    questions: [
      {
        id: 'stroke-case-q01',
        question:
          'Sudden focal neurological deficit: face and arm weakness with speech disturbance (FAST), onset within minutes. What is the diagnosis?',
        questionAr:
          'عجز عصبي بؤري مفاجئ: ضعف وجه وذراع واضطراب كلام (FAST)، وبداية خلال دقائق. ما التشخيص؟',
        options: [
          'Transient Ischemic Attack',
          'Hemorrhagic Stroke',
          'Ischemic Stroke',
          'Subarachnoid Hemorrhage',
        ],
        optionsAr: [
          'النوبة الإقفارية العابرة TIA',
          'السكتة النزفية',
          'السكتة الإقفارية',
          'النزيف تحت العنكبوتية',
        ],
        correctIndex: 2,
        explanation:
          'A sudden focal deficit — face and arm weakness with speech disturbance (FAST), onset within minutes — is the distinctive presentation of ischemic stroke.',
        explanationAr:
          'عجز بؤري مفاجئ — ضعف وجه وذراع واضطراب كلام (FAST) وبداية خلال دقائق — هو العرض المميز للسكتة الإقفارية.',
      },
      {
        id: 'stroke-case-q02',
        question:
          'Full stroke symptoms that resolve completely within less than 24 hours (usually less than 1 hour) without permanent infarction. What is this?',
        questionAr:
          'أعراض سكتة كاملة تزول تمامًا خلال أقل من 24 ساعة (غالبًا أقل من ساعة) بدون احتشاء دائم. ما هذا؟',
        options: [
          'Ischemic Stroke',
          'Hemorrhagic Stroke',
          'Transient Ischemic Attack',
          'Subarachnoid Hemorrhage',
        ],
        optionsAr: [
          'السكتة الإقفارية',
          'السكتة النزفية',
          'النوبة الإقفارية العابرة TIA',
          'النزيف تحت العنكبوتية',
        ],
        correctIndex: 2,
        explanation:
          'Full stroke symptoms resolving completely within less than 24 hours (usually less than 1 hour) without permanent infarction is a transient ischemic attack (TIA) — the symptoms resolve, unlike a completed ischemic stroke.',
        explanationAr:
          'أعراض سكتة كاملة تزول تمامًا خلال أقل من 24 ساعة (غالبًا أقل من ساعة) بدون احتشاء دائم هي النوبة الإقفارية العابرة TIA — الأعراض تزول على عكس السكتة الإقفارية المكتملة.',
      },
      {
        id: 'stroke-case-q03',
        question:
          'Sudden severe headache, vomiting and deteriorating consciousness in a hypertensive patient, with bleeding visible immediately on CT. What is this?',
        questionAr:
          'صداع شديد مفاجئ وقيء وتدهور وعي عند مريض ضغط، ونزيف ظاهر فورًا في الأشعة المقطعية. ما هذا؟',
        options: [
          'Ischemic Stroke',
          'Transient Ischemic Attack',
          'Hemorrhagic Stroke',
          'Migraine',
        ],
        optionsAr: [
          'السكتة الإقفارية',
          'النوبة الإقفارية العابرة TIA',
          'السكتة النزفية',
          'الصداع النصفي',
        ],
        correctIndex: 2,
        explanation:
          'Sudden severe headache, vomiting and deteriorating consciousness in a hypertensive patient, with bleeding visible immediately on CT, is hemorrhagic stroke.',
        explanationAr:
          'صداع شديد مفاجئ وقيء وتدهور وعي عند مريض ضغط، ونزيف ظاهر فورًا في الأشعة المقطعية، هو السكتة النزفية.',
      },
    ],
    reviewLessonId: 'icu-01',
    reviewDiseaseId: 'neuro-01',
    sourceNote: 'Source: diseases neuro-01, neuro-02, neuro-03; ABCDE lesson icu-01.',
  },
  {
    id: 'hypoglycemia',
    title: 'Hypoglycemia — Whipple’s Triad',
    titleAr: 'نقص سكر الدم — ثالوث ويبل',
    level: 14,
    specialty: 'Endocrine & Metabolic',
    specialtyAr: 'الغدد الصماء والأيض',
    summary:
      'A diabetic patient with tremor, sweating, palpitations and hunger. What confirms hypoglycemia?',
    summaryAr:
      'مريض سكري برعشة وعرق وخفقان وجوع. ما الذي يؤكد نقص سكر الدم؟',
    history:
      'A diabetic patient presents with tremor, sweating, palpitations and hunger — symptoms that improve immediately with glucose.',
    historyAr:
      'مريض سكري يحضر برعشة وعرق وخفقان وجوع — أعراض تتحسن فورًا بالجلوكوز.',
    findings: HYPOGLYCEMIA.presentations,
    findingsAr: [HYPOGLYCEMIA.ar],
    questions: [
      {
        id: 'hypo-case-q01',
        question:
          'What is Whipple’s triad in hypoglycemia?',
        questionAr: 'ما ثالوث ويبل في نقص سكر الدم؟',
        options: [
          'Tremor, sweating, palpitations and hunger + documented low glucose + immediate relief with glucose',
          'Kussmaul breathing + acetone breath + abdominal pain',
          'Polyuria, polydipsia and weight loss',
          'Confusion, fever and hypotension',
        ],
        optionsAr: [
          'رعشة وعرق وخفقان وجوع + سكر منخفض موثق + تحسن فوري بالجلوكوز',
          'تنفس كوسماول + رائحة أسيتون + ألم بطن',
          'كثرة تبول وعطش ونقص وزن',
          'تشوش وحمى وهبوط ضغط',
        ],
        correctIndex: 0,
        explanation:
          'Whipple’s triad is: symptoms (tremor, sweating, palpitations, hunger) + documented low glucose + immediate relief with glucose.',
        explanationAr:
          'ثالوث ويبل هو: أعراض (رعشة، عرق، خفقان، جوع) + سكر منخفض موثق + تحسن فوري بالجلوكوز.',
      },
      {
        id: 'hypo-case-q02',
        question:
          'Kussmaul breathing (deep and rapid) + acetone (fruity) breath odor + abdominal pain, dehydration and very high glucose. What is this?',
        questionAr:
          'تنفس كوسماول العميق السريع + رائحة أسيتون (فاكهة) في النفس + ألم بطن وجفاف وسكر مرتفع جدًا. ما هذا؟',
        options: [
          'Hypoglycemia',
          'Diabetic Ketoacidosis',
          'Hyperosmolar Hyperglycemic State',
          'Thyroid Storm',
        ],
        optionsAr: [
          'نقص سكر الدم',
          'الحماض الكيتوني السكري DKA',
          'متلازمة فرط الأسمولية HHS',
          'العاصفة الدرقية',
        ],
        correctIndex: 1,
        explanation:
          'Kussmaul breathing with acetone breath odor, abdominal pain, dehydration and very high glucose is diabetic ketoacidosis — the opposite glucose extreme from hypoglycemia, and the DKA training case has glucose 486 mg/dL with pH 7.18.',
        explanationAr:
          'تنفس كوسماول مع رائحة أسيتون وألم بطن وجفاف وسكر مرتفع جدًا هو الحماض الكيتوني السكري — الطرف المعاكس لنقص السكر، ومثال الحالة التدريبية في DKA سكره 486 وpH ‏7.18.',
      },
      {
        id: 'hypo-case-q03',
        question:
          'In the DKA care plan, how often is capillary blood glucose checked, and what fall must be reported?',
        questionAr:
          'في خطة رعاية DKA، كل كم يُقاس سكر الدم الشعيري، وأي نزول يجب الإبلاغ عنه؟',
        options: [
          'Every 4 hours; report below 200',
          'Every hour; report a fall faster than 50–70 mg/dL per hour, or below 100, or below 70',
          'Once a day; report below 70 only',
          'Every 15 minutes; report any fall at all',
        ],
        optionsAr: [
          'كل 4 ساعات؛ أبلغ عن أقل من 200',
          'كل ساعة؛ أبلغ عن نزول أسرع من 50–70 ملغ/ديسيلتر في الساعة، أو أقل من 100، أو أقل من 70',
          'مرة يوميًا؛ أبلغ عن أقل من 70 فقط',
          'كل 15 دقيقة؛ أبلغ عن أي نزول',
        ],
        correctIndex: 1,
        explanation:
          'The DKA monitoring table checks capillary glucose every hour and reports a fall faster than 50–70 mg/dL per hour, or below 100, or below 70 — treated as hypoglycemia by protocol.',
        explanationAr:
          'جدول رصد DKA يقيس السكر الشعيري كل ساعة ويُبلَّغ عن نزول أسرع من 50–70 ملغ/ديسيلتر في الساعة، أو أقل من 100، أو أقل من 70 — ويُعالج كهبوط سكر حسب البروتوكول.',
      },
    ],
    reviewLessonId: 'crit-02',
    reviewDiseaseId: 'endo-05',
    sourceNote: 'Source: diseases endo-05, endo-03; DKA monitoring table (glucose every hour).',
  },
];

/** Cases carry their original level; show them under the new teaching-order number. */
export const CLINICAL_CASES: ClinicalCase[] = RAW_CASES.map((c) => (c.level === undefined ? c : { ...c, level: newLevel(c.level) }));

export function getClinicalCaseById(id: string): ClinicalCase | undefined {
  return CLINICAL_CASES.find((c) => c.id === id);
}

export function clinicalCaseSpecialties(): string[] {
  return Array.from(new Set(CLINICAL_CASES.map((c) => c.specialty)));
}

export function totalCaseQuestions(): number {
  return CLINICAL_CASES.reduce((sum, c) => sum + c.questions.length, 0);
}
