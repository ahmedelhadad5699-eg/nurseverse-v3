/**
 * NurseVerse V3 — real exam-preparation courses (owner-ordered 2026-12-11:
 * «ابنى كورسات حقيقية ل نيجليكس و غيره»).
 *
 * Seven structured courses — NCLEX-RN (NGN), NCLEX-PN, SCFHS/SNLE
 * (Saudi), DHA (Dubai), DOH (Abu Dhabi), MOHAP (UAE federal) and
 * Gulf Prometric (Qatar/Oman/Kuwait) — each a week-by-week curriculum
 * of modules. Every module resolves to REAL NurseVerse lessons and
 * their REAL quiz sets from the light lesson index (no invented
 * content, no dead links; courses.test.ts pins every module to at
 * least 3 real lessons with real quizzes).
 *
 * Honesty rules: preparation guidance only. Not affiliated with NCSBN
 * or any regulator; no pass, licence, immigration or job outcome is
 * promised. Exam formats/fees/dates change — learners are told to
 * check the official regulator. No invented fees, dates or pass rates.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LESSON_INDEX } from '../data/lessonIndex';
import type { LessonLightMeta } from '../data/lessonIndex';

export interface ExamModule {
  id: string;
  title: string;
  titleAr: string;
  weeks: string;
  focus: string;
  focusAr: string;
  objectives: string[];
  objectivesAr: string[];
  /** Curriculum units whose real lessons teach this module. */
  units: string[];
  /** Skip this many matching lessons (avoids repeats across modules). */
  offset: number;
  /** How many real lessons the module assigns. */
  take: number;
  /** Practice-question target for the module checkpoint. */
  practiceTarget: number;
  checkpoint: string;
  checkpointAr: string;
}

export interface ExamCourse {
  id: string;
  name: string;
  nameAr: string;
  region: string;
  regionAr: string;
  weeksTotal: number;
  level: string;
  levelAr: string;
  about: string;
  aboutAr: string;
  format: string;
  formatAr: string;
  modules: ExamModule[];
}

const M = (
  id: string,
  title: string,
  titleAr: string,
  weeks: string,
  focus: string,
  focusAr: string,
  objectives: string[],
  objectivesAr: string[],
  units: string[],
  offset: number,
  take: number,
  practiceTarget: number,
  checkpoint: string,
  checkpointAr: string,
): ExamModule => ({
  id,
  title,
  titleAr,
  weeks,
  focus,
  focusAr,
  objectives,
  objectivesAr,
  units,
  offset,
  take,
  practiceTarget,
  checkpoint,
  checkpointAr,
});

const FUND = ['Fundamentals of Nursing Practice'];
const PHARM = ['Pharmacology & Medication Safety'];
const ADULT1 = ['Adult Health Nursing I'];
const ADULT2 = ['Adult Health Nursing II'];
const MAT = ['Maternal, Newborn & Reproductive Health'];
const PEDS = ['Pediatric & Adolescent Nursing'];
const PSYCH = ['Mental Health & Psychiatric Nursing'];
const COMM = ['Community & Public Health Nursing'];
const CRIT = ['Emergency & Critical Care Nursing'];
const ASSESS = ['Health Assessment & Clinical Reasoning'];
const INFECT = [
  'Infection Prevention & Control',
  'Microbiology & Pathogens',
  'Immunity, Vaccination & Host Defense',
];
const NUTR = ['Nutrition, Hydration & Elimination'];
const LEAD = ['Leadership, Management & Delegation', 'Quality, Patient Safety & Improvement'];
const PERI = [
  'Perioperative Nursing',
  'Oncology, Palliative & End-of-Life Care',
  'Rehabilitation & Chronic Care',
];
const ANAT = ['Anatomy & Physiology I', 'Anatomy & Physiology II'];
const EXAM_PREP = [
  'Comprehensive Exam & OSCE Preparation',
  'Clinical Cases & Integrated Reasoning',
];

export const EXAM_COURSES: ExamCourse[] = [
  {
    id: 'nclex-rn',
    name: 'NCLEX-RN Course (NGN)',
    nameAr: 'كورس NCLEX-RN بنظام NGN',
    region: 'USA & Canada',
    regionAr: 'أمريكا وكندا',
    weeksTotal: 12,
    level: 'Registered Nurse',
    levelAr: 'ممرض مسجل',
    about:
      'A 12-week clinical-judgment course built on the Next Generation NCLEX model: recognise cues, analyse, prioritise hypotheses, generate solutions, take action and evaluate — practised in every module with real lessons and questions.',
    aboutAr:
      'كورس 12 أسبوعاً في الحكم السريري على نموذج NCLEX الجديد: التعرف على العلامات، التحليل، ترتيب الفرضيات، توليد الحلول، التنفيذ والتقييم — يتدرب في كل وحدة بدروس وأسئلة حقيقية.',
    format:
      'Computer-adaptive exam with NGN case studies and standalone clinical-judgment items. Always confirm the current format with NCSBN / your board of nursing.',
    formatAr:
      'امتحان تكيفي بالكمبيوتر مع دراسات حالة NGN وأسئلة حكم سريري مستقلة. تأكد دائماً من الشكل الحالي من NCSBN أو مجلس التمريض المختص.',
    modules: [
      M(
        'rn-01',
        'Clinical Judgment & Test Strategy',
        'الحكم السريري واستراتيجية الامتحان',
        'Week 1',
        'The NGN six-step model, prioritisation frameworks (ABC, Maslow, acute vs chronic) and how to read a stem.',
        'نموذج NGN من ست خطوات، أطر الأولويات (ABC وماسلو والحاد مقابل المزمن) وكيف تقرأ السؤال.',
        [
          'Apply the six clinical-judgment steps to any case',
          'Prioritise four clients safely',
          'Eliminate distractors with a reason, not a guess',
        ],
        [
          'طبّق خطوات الحكم السريري الست على أي حالة',
          'رتّب أولوية أربعة مرضى بأمان',
          'استبعد البدائل الخاطئة بسبب لا بتخمين',
        ],
        EXAM_PREP,
        0,
        6,
        60,
        'Score at least 70% on the module quizzes before moving on.',
        'حقق 70% على الأقل في اختبارات الوحدة قبل الانتقال.',
      ),
      M(
        'rn-02',
        'Safe & Effective Care: Infection & Safety',
        'الرعاية الآمنة: العدوى والسلامة',
        'Week 2',
        'Standard and transmission-based precautions, isolation, falls, restraints and safe delegation.',
        'الاحتياطات القياسية وحسب الانتقال، العزل، السقوط، التقييد والتفويض الآمن.',
        [
          'Choose the correct precaution for each pathogen',
          'Delegate only within scope',
          'Prevent falls without restraints first',
        ],
        [
          'اختر الاحتياط الصحيح لكل ميكروب',
          'فوّض فقط داخل نطاق الاختصاص',
          'امنع السقوط دون تقييد أولاً',
        ],
        INFECT,
        0,
        8,
        80,
        'Zero precaution-type errors in the checkpoint set.',
        'صفر أخطاء في نوع الاحتياطات في مجموعة الفحص.',
      ),
      M(
        'rn-03',
        'Pharmacology I: High-Alert Medicines',
        'الأدوية 1: الأدوية عالية الخطورة',
        'Week 3',
        'Insulin, anticoagulants, opioids and electrolytes — the medicines NCLEX tests hardest.',
        'الأنسولين ومضادات التجلط والأفيونات والإلكتروليتات — الأدوية الأكثر اختباراً.',
        [
          'Match insulin types to peak-risk times',
          'Recognise bleeding and antidotes',
          'Check labs before high-alert doses',
        ],
        [
          'طابق أنواع الأنسولين مع أوقات ذروة الخطر',
          'تعرف على النزيف والترياقات',
          'راجع التحاليل قبل الجرعات عالية الخطورة',
        ],
        PHARM,
        0,
        8,
        100,
        'Explain every wrong option in writing (Arabic is fine).',
        'اشرح كل بديل خاطئ كتابة (بالعربي عادي).',
      ),
      M(
        'rn-04',
        'Pharmacology II: Systems & Calculations',
        'الأدوية 2: الأجهزة والحسابات',
        'Week 4',
        'Cardiac, respiratory, GI and endocrine drugs plus dosage calculation drills.',
        'أدوية القلب والتنفس والجهاز الهضمي والغدد مع تدريبات حساب الجرعات.',
        [
          'Calculate doses and drip rates accurately',
          'Spot the lethal interaction in a list',
          'Teach the patient the one danger sign',
        ],
        [
          'احسب الجرعات ومعدلات التنقيط بدقة',
          'اكتشف التفاعل القاتل في قائمة',
          'علّم المريض علامة الخطر الواحدة',
        ],
        PHARM,
        8,
        8,
        100,
        'Ten calculation questions in a row correct.',
        'عشر أسئلة حسابات صحيحة متتالية.',
      ),
      M(
        'rn-05',
        'Adult Health I: Cardiac & Respiratory',
        'صحة البالغين 1: القلب والتنفس',
        'Weeks 5–6',
        'Heart failure, MI, COPD, asthma and pneumonia — cues, priorities and evaluation.',
        'فشل القلب والجلطة والانسداد الرئوي والربو والالتهاب الرئوي — العلامات والأولويات والتقييم.',
        [
          'Recognise decompensation early',
          'Act first on airway and breathing cues',
          'Evaluate whether the intervention worked',
        ],
        ['تعرف على التدهور مبكراً', 'تصرّف أولاً في علامات مجرى الهواء والتنفس', 'قيّم هل نجح التدخل'],
        ADULT1,
        0,
        10,
        120,
        'Timed set: 40 questions, review every rationale.',
        'مجموعة موقوتة: 40 سؤالاً، راجع كل شرح.',
      ),
      M(
        'rn-06',
        'Adult Health II: Neuro, Renal, Endocrine',
        'صحة البالغين 2: الأعصاب والكلى والغدد',
        'Weeks 7–8',
        'Stroke, seizures, AKI/CKD, diabetes and thyroid — deterioration patterns NCLEX loves.',
        'السكتة والتشنجات والفشل الكلوي والسكري والغدة الدرقية — أنماط التدهور المفضلة في الامتحان.',
        [
          'Use FAST and NIHSS thinking',
          'Protect the airway in seizures',
          'Separate DKA from HHS by cues',
        ],
        ['استخدم تفكير FAST وNIHSS', 'احمِ مجرى الهواء في التشنجات', 'فرّق بين DKA وHHS بالعلامات'],
        ADULT2,
        0,
        10,
        120,
        'Case set with no confident-wrong answers left unreviewed.',
        'مجموعة حالات دون أي إجابة واثقة خاطئة بلا مراجعة.',
      ),
      M(
        'rn-07',
        'Maternal & Newborn',
        'الأمومة وحديثي الولادة',
        'Week 9',
        'Labour, pre-eclampsia, haemorrhage, newborn transition and breastfeeding safety.',
        'الولادة وتسمم الحمل والنزيف وتأقلم حديث الولادة وسلامة الرضاعة.',
        [
          'Read fetal monitoring categories',
          'Act on postpartum haemorrhage first',
          'Spot newborn danger signs',
        ],
        [
          'اقرأ فئات مراقبة الجنين',
          'تصرّف أولاً في نزيف ما بعد الولادة',
          'اكتشف علامات خطر حديث الولادة',
        ],
        MAT,
        0,
        8,
        80,
        'Module quizzes at 75% or repeat the weak lessons.',
        'اختبارات الوحدة 75% أو كرر الدروس الضعيفة.',
      ),
      M(
        'rn-08',
        'Pediatrics & Growth',
        'الأطفال والنمو',
        'Week 10',
        'Developmental milestones, weight-based safety, respiratory illness in children and family teaching.',
        'مراحل النمو والسلامة حسب الوزن وأمراض التنفس عند الأطفال وتعليم الأسرة.',
        [
          'Judge milestones by age',
          'Double-check every paediatric dose',
          'Teach parents red-flag signs',
        ],
        ['قيّم مراحل النمو حسب العمر', 'راجع كل جرعة أطفال مرتين', 'علّم الأهل علامات الخطر'],
        PEDS,
        0,
        8,
        80,
        'No dose-calculation errors in the checkpoint.',
        'صفر أخطاء حساب جرعات في الفحص.',
      ),
      M(
        'rn-09',
        'Psychosocial & Mental Health',
        'الصحة النفسية والاجتماعية',
        'Week 11',
        'Therapeutic communication, suicide risk, psychosis, dementia and crisis de-escalation.',
        'التواصل العلاجي وخطر الانتحار والذهان والخرف وتهدئة الأزمات.',
        ['Choose the therapeutic response', 'Assess suicide risk directly', 'Keep the milieu safe'],
        ['اختر الرد العلاجي', 'قيّم خطر الانتحار مباشرة', 'حافظ على أمان البيئة العلاجية'],
        PSYCH,
        0,
        8,
        80,
        'Explain why each non-therapeutic option fails.',
        'اشرح لماذا يفشل كل بديل غير علاجي.',
      ),
      M(
        'rn-10',
        'Leadership, Delegation & Quality',
        'القيادة والتفويض والجودة',
        'Week 11',
        'Assignment, supervision, incident reporting, ethics and legal scope of the RN.',
        'التكليف والإشراف وتقارير الحوادث والأخلاقيات والنطاق القانوني للممرض المسجل.',
        [
          'Assign by stability and scope',
          'Report errors the safe way',
          'Refuse an unsafe assignment correctly',
        ],
        [
          'كلّف حسب الاستقرار والاختصاص',
          'بلّغ عن الأخطاء بالطريقة الآمنة',
          'ارفض التكليف غير الآمن بشكل صحيح',
        ],
        LEAD,
        0,
        8,
        60,
        'Delegation set at 80% or repeat.',
        'مجموعة التفويض 80% أو كرر.',
      ),
      M(
        'rn-11',
        'Critical Care & Emergency Cues',
        'العناية الحرجة وعلامات الطوارئ',
        'Week 12',
        'Shock, sepsis, code priorities and rapid-response triggers in NCLEX style.',
        'الصدمة والإنتان وأولويات الإنعاش ومحفزات الاستجابة السريعة بأسلوب NCLEX.',
        [
          'Recognise shock before pressure falls',
          'Start the sepsis bundle in order',
          'Call for help at the right cue',
        ],
        [
          'تعرف على الصدمة قبل هبوط الضغط',
          'ابدأ حزمة الإنتان بالترتيب',
          'اطلب المساعدة عند العلامة الصحيحة',
        ],
        CRIT,
        0,
        8,
        80,
        'Full timed simulation in the Exam Centre.',
        'محاكاة موقوتة كاملة في مركز الامتحانات.',
      ),
      M(
        'rn-12',
        'Final Readiness & Exam Week',
        'الجاهزية النهائية وأسبوع الامتحان',
        'Week 12',
        'Mixed NGN cases, weakness repair from your diagnostic, and exam-day routine.',
        'حالات NGN مختلطة وإصلاح نقاط الضعف من تشخيصك وروتين يوم الامتحان.',
        [
          'Hold 75%+ across mixed sets',
          'Repair your two weakest categories',
          'Plan sleep, food and timing for exam day',
        ],
        [
          'حافظ على 75%+ في المجموعات المختلطة',
          'أصلح أضعف فئتين عندك',
          'خطط النوم والأكل والتوقيت ليوم الامتحان',
        ],
        EXAM_PREP,
        6,
        6,
        150,
        'Re-take the NCLEX diagnostic and compare categories.',
        'أعد الاختبار التشخيصي وقارن الفئات.',
      ),
    ],
  },
  {
    id: 'nclex-pn',
    name: 'NCLEX-PN Course',
    nameAr: 'كورس NCLEX-PN',
    region: 'USA & Canada',
    regionAr: 'أمريكا وكندا',
    weeksTotal: 8,
    level: 'Practical / Vocational Nurse',
    levelAr: 'ممرض عملي',
    about:
      'An 8-week course for the practical-nurse scope: safe basic care, medication administration under supervision, and recognising when to escalate to the RN.',
    aboutAr:
      'كورس 8 أسابيع لنطاق الممرض العملي: الرعاية الأساسية الآمنة وإعطاء الأدوية تحت الإشراف ومعرفة متى تصعّد للممرض المسجل.',
    format:
      'Computer-adaptive exam focused on safe, effective basic care. Confirm current details with NCSBN / your board.',
    formatAr:
      'امتحان تكيفي بالكمبيوتر يركز على الرعاية الأساسية الآمنة. تأكد من التفاصيل الحالية من NCSBN أو مجلسك.',
    modules: [
      M(
        'pn-01',
        'Fundamentals & Basic Care',
        'الأساسيات والرعاية الأساسية',
        'Weeks 1–2',
        'Vital signs, hygiene, mobility, nutrition and elimination — flawless basics.',
        'العلامات الحيوية والنظافة والحركة والتغذية والإخراج — أساسيات بلا أخطاء.',
        ['Take and interpret vital signs', 'Move patients safely', 'Prevent pressure injuries'],
        ['قِس العلامات الحيوية وفسّرها', 'حرّك المرضى بأمان', 'امنع قرح الفراش'],
        FUND,
        0,
        10,
        80,
        'Basics set at 80%.',
        'مجموعة الأساسيات 80%.',
      ),
      M(
        'pn-02',
        'Infection Control & Safety',
        'مكافحة العدوى والسلامة',
        'Week 3',
        'Precautions, asepsis, falls and safe environment checks.',
        'الاحتياطات والتعقيم والسقوط وفحوصات البيئة الآمنة.',
        [
          'Apply the right precautions',
          'Keep a sterile field sterile',
          'Report hazards immediately',
        ],
        ['طبّق الاحتياطات الصحيحة', 'حافظ على تعقيم المجال المعقم', 'بلّغ عن المخاطر فوراً'],
        INFECT,
        8,
        6,
        60,
        'Zero precaution errors.',
        'صفر أخطاء احتياطات.',
      ),
      M(
        'pn-03',
        'Medications for the PN Scope',
        'الأدوية في نطاق الممرض العملي',
        'Week 4',
        'Oral, topical and inhaled medicines, the rights of administration and escalation.',
        'الأدوية الفموية والموضعية والاستنشاقية وحقوق إعطاء الدواء والتصعيد.',
        [
          'Verify the rights every time',
          'Know what you must not give',
          'Escalate abnormal findings fast',
        ],
        ['تحقق من الحقوق كل مرة', 'اعرف ما لا يجوز أن تعطيه', 'صعّد النتائج غير الطبيعية بسرعة'],
        PHARM,
        16,
        8,
        80,
        'Rights-of-administration drill perfect.',
        'تدريب حقوق الإعطاء كامل بلا خطأ.',
      ),
      M(
        'pn-04',
        'Adult Health Essentials',
        'أساسيات صحة البالغين',
        'Weeks 5–6',
        'Common chronic conditions, post-operative care and recognising deterioration.',
        'الحالات المزمنة الشائعة ورعاية ما بعد الجراحة والتعرف على التدهور.',
        [
          'Spot post-op complications',
          'Support chronic-disease routines',
          'Escalate deterioration early',
        ],
        ['اكتشف مضاعفات ما بعد الجراحة', 'ادعم روتين الأمراض المزمنة', 'صعّد التدهور مبكراً'],
        ADULT1,
        10,
        8,
        80,
        'Mixed adult set at 75%.',
        'مجموعة بالغين مختلطة 75%.',
      ),
      M(
        'pn-05',
        'Mother, Baby & Children Basics',
        'أساسيات الأم والطفل',
        'Week 7',
        'Postpartum support, newborn care and child safety teaching.',
        'دعم ما بعد الولادة ورعاية حديث الولادة وتعليم سلامة الأطفال.',
        ['Support breastfeeding safely', 'Check newborn danger signs', 'Teach injury prevention'],
        ['ادعم الرضاعة بأمان', 'افحص علامات خطر حديث الولادة', 'علّم الوقاية من الإصابات'],
        MAT,
        8,
        6,
        60,
        'Module quizzes at 75%.',
        'اختبارات الوحدة 75%.',
      ),
      M(
        'pn-06',
        'Mental Health & Communication',
        'الصحة النفسية والتواصل',
        'Week 7',
        'Therapeutic communication, dementia care and safe observation.',
        'التواصل العلاجي ورعاية الخرف والملاحظة الآمنة.',
        ['Use therapeutic responses', 'Keep confused patients safe', 'Observe and report changes'],
        ['استخدم ردوداً علاجية', 'حافظ على أمان المرضى المشوشين', 'لاحظ وبلّغ عن التغيرات'],
        PSYCH,
        8,
        6,
        60,
        'Communication set at 80%.',
        'مجموعة التواصل 80%.',
      ),
      M(
        'pn-07',
        'Nutrition, Fluids & Elimination',
        'التغذية والسوائل والإخراج',
        'Week 8',
        'Therapeutic diets, intake/output, tubes and drains within PN scope.',
        'الحميات العلاجية والمدخلات والمخرجات والأنابيب والدرنقات داخل النطاق.',
        ['Match diet to condition', 'Measure I&O accurately', 'Care for tubes safely'],
        ['طابق الحمية مع الحالة', 'قِس المدخلات والمخرجات بدقة', 'اعتنِ بالأنابيب بأمان'],
        NUTR,
        0,
        8,
        60,
        'Diet-matching drill perfect.',
        'تدريب مطابقة الحميات كامل.',
      ),
      M(
        'pn-08',
        'Final Mixed Practice',
        'تدريب مختلط نهائي',
        'Week 8',
        'Timed mixed sets and weakness repair before exam day.',
        'مجموعات مختلطة موقوتة وإصلاح الضعف قبل يوم الامتحان.',
        ['Hold 75%+ timed', 'Repair weakest topic', 'Exam-day routine ready'],
        ['حافظ على 75%+ موقوتاً', 'أصلح أضعف موضوع', 'روتين يوم الامتحان جاهز'],
        EXAM_PREP,
        12,
        5,
        100,
        'Full timed run in the Exam Centre.',
        'تشغيل موقوت كامل في مركز الامتحانات.',
      ),
    ],
  },
];

const gulfCourse = (
  id: string,
  name: string,
  nameAr: string,
  region: string,
  regionAr: string,
  about: string,
  aboutAr: string,
  seed: number,
): ExamCourse => ({
  id,
  name,
  nameAr,
  region,
  regionAr,
  weeksTotal: 8,
  level: 'Registered Nurse licensure',
  levelAr: 'ترخيص ممرض مسجل',
  about,
  aboutAr,
  format:
    'Computer-based multiple-choice licensure exam on core nursing competence. Requirements, fees and dates change — always check the official regulator before applying or paying.',
  formatAr:
    'امتحان ترخيص إلكتروني اختيار من متعدد في كفاءة التمريض الأساسية. المتطلبات والرسوم والمواعيد تتغير — تحقق دائماً من الجهة الرسمية قبل التقديم أو الدفع.',
  modules: [
    M(
      `${id}-01`,
      'Core Nursing & Patient Safety',
      'التمريض الأساسي وسلامة المريض',
      'Weeks 1–2',
      'Fundamentals, vital signs, infection control and safe basic care — the largest shared core of Gulf exams.',
      'الأساسيات والعلامات الحيوية ومكافحة العدوى والرعاية الأساسية الآمنة — أكبر قلب مشترك لامتحانات الخليج.',
      [
        'Master fundamentals without gaps',
        'Apply precautions correctly',
        'Prevent falls and pressure injuries',
      ],
      ['أتقن الأساسيات دون ثغرات', 'طبّق الاحتياطات بشكل صحيح', 'امنع السقوط وقرح الفراش'],
      FUND,
      seed,
      8,
      80,
      'Fundamentals set at 80%.',
      'مجموعة الأساسيات 80%.',
    ),
    M(
      `${id}-02`,
      'Pharmacology & Medication Safety',
      'الأدوية وسلامة الدواء',
      'Week 3',
      'High-alert medicines, calculations and the checks Gulf exams repeat every cycle.',
      'الأدوية عالية الخطورة والحسابات والفحوصات التي تكررها امتحانات الخليج كل دورة.',
      [
        'Calculate doses accurately',
        'Check labs before high-alert drugs',
        'Know antidotes and danger signs',
      ],
      [
        'احسب الجرعات بدقة',
        'راجع التحاليل قبل الأدوية عالية الخطورة',
        'اعرف الترياقات وعلامات الخطر',
      ],
      PHARM,
      seed + 4,
      8,
      100,
      'Ten calculations in a row correct.',
      'عشر حسابات صحيحة متتالية.',
    ),
    M(
      `${id}-03`,
      'Medical-Surgical I',
      'التمريض الطبي الجراحي 1',
      'Week 4',
      'Cardiac, respiratory and GI nursing with deterioration recognition.',
      'تمريض القلب والتنفس والجهاز الهضمي مع التعرف على التدهور.',
      [
        'Recognise deterioration early',
        'Prioritise airway and breathing',
        'Evaluate interventions',
      ],
      ['تعرف على التدهور مبكراً', 'قدّم مجرى الهواء والتنفس', 'قيّم التدخلات'],
      ADULT1,
      seed + 6,
      8,
      100,
      'Timed 40-question set reviewed fully.',
      'مجموعة 40 سؤالاً موقوتة مراجعة بالكامل.',
    ),
    M(
      `${id}-04`,
      'Medical-Surgical II & Perioperative',
      'الطبي الجراحي 2 وحول الجراحة',
      'Week 5',
      'Neuro, renal, endocrine and perioperative care.',
      'الأعصاب والكلى والغدد ورعاية حول الجراحة.',
      ['Protect airway in seizures', 'Spot post-op complications', 'Separate DKA from HHS'],
      ['احمِ مجرى الهواء في التشنجات', 'اكتشف مضاعفات ما بعد الجراحة', 'فرّق بين DKA وHHS'],
      ADULT2,
      seed + 6,
      8,
      100,
      'Module quizzes at 75%.',
      'اختبارات الوحدة 75%.',
    ),
    M(
      `${id}-05`,
      'Maternal, Newborn & Pediatrics',
      'الأمومة وحديثو الولادة والأطفال',
      'Week 6',
      'Obstetric emergencies, newborn care, child development and family teaching.',
      'طوارئ الولادة ورعاية حديث الولادة ونمو الطفل وتعليم الأسرة.',
      ['Act on obstetric haemorrhage', 'Spot newborn danger signs', 'Judge milestones by age'],
      ['تصرّف في نزيف الولادة', 'اكتشف علامات خطر حديث الولادة', 'قيّم النمو حسب العمر'],
      MAT,
      seed + 2,
      6,
      80,
      'No paediatric dose errors.',
      'صفر أخطاء جرعات أطفال.',
    ),
    M(
      `${id}-06`,
      'Mental Health & Community',
      'الصحة النفسية والمجتمع',
      'Week 7',
      'Therapeutic communication, crisis care, prevention and health promotion.',
      'التواصل العلاجي ورعاية الأزمات والوقاية وتعزيز الصحة.',
      ['Choose therapeutic responses', 'Assess risk directly', 'Teach prevention clearly'],
      ['اختر الردود العلاجية', 'قيّم الخطر مباشرة', 'علّم الوقاية بوضوح'],
      PSYCH,
      seed + 4,
      6,
      60,
      'Communication set at 80%.',
      'مجموعة التواصل 80%.',
    ),
    M(
      `${id}-07`,
      'Emergency & Critical Care Basics',
      'أساسيات الطوارئ والعناية الحرجة',
      'Week 7',
      'Shock, sepsis, triage thinking and rapid escalation.',
      'الصدمة والإنتان وتفكير الفرز والتصعيد السريع.',
      ['Recognise shock early', 'Start sepsis actions in order', 'Triage by threat to life'],
      ['تعرف على الصدمة مبكراً', 'ابدأ إجراءات الإنتان بالترتيب', 'افرز حسب تهديد الحياة'],
      CRIT,
      seed + 4,
      6,
      80,
      'Emergency set at 75%.',
      'مجموعة الطوارئ 75%.',
    ),
    M(
      `${id}-08`,
      'Final Mixed Practice & Readiness',
      'تدريب مختلط نهائي وجاهزية',
      'Week 8',
      'Full mixed timed sets, weakness repair and official-application checklist (verify with the regulator).',
      'مجموعات مختلطة موقوتة كاملة وإصلاح الضعف وقائمة التقديم الرسمي (تحقق من الجهة).',
      [
        'Hold 75%+ across mixed sets',
        'Repair two weakest topics',
        'Verify official requirements yourself',
      ],
      ['حافظ على 75%+ في المختلط', 'أصلح أضعف موضوعين', 'تحقق من المتطلبات الرسمية بنفسك'],
      EXAM_PREP,
      seed + 2,
      5,
      120,
      'Full timed run in the Exam Centre.',
      'تشغيل موقوت كامل في مركز الامتحانات.',
    ),
  ],
});

EXAM_COURSES.push(
  gulfCourse(
    'scfhs',
    'SCFHS / SNLE Course — Saudi Arabia',
    'كورس SCFHS / SNLE — السعودية',
    'Saudi Arabia',
    'السعودية',
    'An 8-week preparation course for the Saudi Nursing Licensure Examination, mapped to core nursing competence and practised with real NurseVerse lessons and questions. Registration/classification runs through Mumaris Plus — verify current steps officially.',
    'كورس تحضير 8 أسابيع لامتحان الترخيص السعودي للتمريض، مربوط بكفاءة التمريض الأساسية ومتدرب بدروس وأسئلة NurseVerse الحقيقية. التسجيل والتصنيف عبر ممارس بلس — تحقق من الخطوات الحالية رسمياً.',
    0,
  ),
  gulfCourse(
    'dha',
    'DHA Course — Dubai',
    'كورس DHA — دبي',
    'Dubai, UAE',
    'دبي، الإمارات',
    'An 8-week preparation course for Dubai Health Authority nursing licensure, built on the shared Gulf core with timed mixed practice. Verify eligibility and current steps with DHA/Sheryan officially.',
    'كورس تحضير 8 أسابيع لترخيص تمريض هيئة الصحة بدبي، مبني على قلب الخليج المشترك مع تدريب مختلط موقوت. تحقق من الأهلية والخطوات الحالية من DHA/شريان رسمياً.',
    4,
  ),
  gulfCourse(
    'doh',
    'DOH Course — Abu Dhabi',
    'كورس DOH — أبوظبي',
    'Abu Dhabi, UAE',
    'أبوظبي، الإمارات',
    'An 8-week preparation course for Department of Health Abu Dhabi nursing licensure, with the same real lessons, questions and checkpoints. Verify current requirements with DOH/TAMM officially.',
    'كورس تحضير 8 أسابيع لترخيص تمريض دائرة الصحة أبوظبي، بنفس الدروس والأسئلة ونقاط الفحص الحقيقية. تحقق من المتطلبات الحالية من DOH/تم رسمياً.',
    8,
  ),
  gulfCourse(
    'mohap',
    'MOHAP Course — UAE Federal',
    'كورس MOHAP — الإمارات الاتحادي',
    'UAE (federal)',
    'الإمارات (اتحادي)',
    'An 8-week preparation course for UAE Ministry of Health and Prevention nursing licensure for the northern emirates. Verify current requirements with MOHAP officially.',
    'كورس تحضير 8 أسابيع لترخيص تمريض وزارة الصحة ووقاية المجتمع للإمارات الشمالية. تحقق من المتطلبات الحالية من الوزارة رسمياً.',
    12,
  ),
  gulfCourse(
    'gulf-prometric',
    'Gulf Prometric Course — Qatar · Oman · Kuwait',
    'كورس برومترك الخليج — قطر · عمان · الكويت',
    'Qatar, Oman, Kuwait',
    'قطر وعمان والكويت',
    'An 8-week shared-core preparation course for Prometric-based nursing licensure in Qatar (QCHP), Oman (OMSB) and Kuwait. Each regulator sets its own eligibility — verify yours officially before applying.',
    'كورس تحضير 8 أسابيع بالقلب المشترك لترخيص التمريض عبر برومترك في قطر وعمان والكويت. كل جهة تحدد أهليتها — تحقق من جهتك رسمياً قبل التقديم.',
    16,
  ),
);

export const EXAM_COURSES_DISCLAIMER = {
  en: 'Preparation guidance only. NurseVerse is not affiliated with NCSBN or any Gulf regulator and does not guarantee any exam, licensing, immigration or employment outcome. Always check the official regulator for current requirements, fees and dates.',
  ar: 'إرشاد تحضيري فقط. NurseVerse غير تابعة لـNCSBN أو أي جهة خليجية ولا تضمن أي نتيجة امتحان أو ترخيص أو هجرة أو توظيف. تحقق دائماً من الجهة الرسمية للمتطلبات والرسوم والمواعيد الحالية.',
};

/** Real lessons assigned to a module (guaranteed by courses.test.ts). */
export function moduleLessons(module: ExamModule): LessonLightMeta[] {
  const pool = LESSON_INDEX.filter((lesson) => module.units.includes(lesson.unit));
  const start = pool.length === 0 ? 0 : module.offset % pool.length;
  const rotated = [...pool.slice(start), ...pool.slice(0, start)];
  return rotated.slice(0, module.take);
}

export function uniqueCourseLessons(course: ExamCourse): LessonLightMeta[] {
  const seen = new Map<string, LessonLightMeta>();
  for (const m of course.modules) for (const l of moduleLessons(m)) seen.set(l.id, l);
  return [...seen.values()];
}

export function courseLessonCount(course: ExamCourse): number {
  return uniqueCourseLessons(course).length;
}

/** Real study load: unique lesson minutes + ~1 min per practice question. */
export function courseStudyHours(course: ExamCourse): number {
  const lessonMin = uniqueCourseLessons(course).reduce((sum, l) => sum + (l.durationMin || 0), 0);
  return Math.round((lessonMin + coursePracticeTarget(course)) / 60);
}

export function nextModule(course: ExamCourse, progress: ExamCourseProgress): ExamModule | null {
  return course.modules.find((m) => !progress.completedModuleIds.includes(m.id)) ?? null;
}

export function moduleLessonProgress(
  module: ExamModule,
  completedLessonIds: ReadonlySet<string>,
): { done: number; total: number } {
  const lessons = moduleLessons(module);
  return {
    done: lessons.filter((l) => completedLessonIds.has(l.id)).length,
    total: lessons.length,
  };
}

/**
 * Honest readiness from real learner state only: half module completion
 * (self-reported) + half actual completed assigned lessons. Never a
 * pass prediction.
 */
export function courseReadinessPct(
  course: ExamCourse,
  progress: ExamCourseProgress,
  completedLessonIds: ReadonlySet<string>,
): number {
  const lessons = uniqueCourseLessons(course);
  const lessonPct =
    lessons.length === 0
      ? 0
      : (lessons.filter((l) => completedLessonIds.has(l.id)).length / lessons.length) * 100;
  return Math.round(courseProgressPct(course, progress) / 2 + lessonPct / 2);
}

export interface StudyPlanWeek {
  week: number;
  startsOn: string;
  moduleTitles: string[];
}

/** Dated week-by-week plan from the enrolment date (real calendar dates). */
export function studyPlanWeeks(course: ExamCourse, enrolledAtIso: string): StudyPlanWeek[] {
  const start = new Date(enrolledAtIso);
  if (Number.isNaN(start.getTime())) return [];
  const weeks: StudyPlanWeek[] = [];
  for (let w = 1; w <= course.weeksTotal; w += 1) {
    const date = new Date(start);
    date.setDate(date.getDate() + (w - 1) * 7);
    weeks.push({
      week: w,
      startsOn: date.toISOString().slice(0, 10),
      moduleTitles: course.modules
        .filter((m) => m.weeks.includes(`Week ${w}`) || m.weeks.includes(`Weeks ${w}`))
        .map((m) => m.title),
    });
  }
  return weeks;
}

/* ---- per-regulator application pathways (verify officially; no fees/dates) ---- */

export interface CoursePathway {
  steps: string[];
  stepsAr: string[];
}

export const COURSE_PATHWAYS: Record<string, CoursePathway> = {
  'nclex-rn': {
    steps: [
      'Confirm eligibility with your board of nursing (education evaluation if trained abroad)',
      'Register and pay through the official exam vendor only after board approval',
      'Book your test centre/date and prepare ID exactly as registered',
      'After passing, complete licensure steps with your board',
    ],
    stepsAr: [
      'تأكد من الأهلية من مجلس التمريض (تقييم تعليم لو درست خارج البلد)',
      'سجّل وادفع عبر الجهة الرسمية فقط بعد موافقة المجلس',
      'احجز المركز والموعد وجهّز بطاقة مطابقة للتسجيل',
      'بعد النجاح أكمل خطوات الترخيص مع مجلسك',
    ],
  },
  'nclex-pn': {
    steps: [
      'Confirm practical-nurse eligibility with your board',
      'Register through the official vendor after approval',
      'Book and sit the adaptive exam with matching ID',
      'Complete licensure with your board after passing',
    ],
    stepsAr: [
      'تأكد من أهلية الممرض العملي من مجلسك',
      'سجّل عبر الجهة الرسمية بعد الموافقة',
      'احجز وادخل الامتحان التكيفي ببطاقة مطابقة',
      'أكمل الترخيص مع مجلسك بعد النجاح',
    ],
  },
  scfhs: {
    steps: [
      'Create your Mumaris Plus account and request professional classification',
      'Upload degree, transcript, licence and experience documents for verification',
      'Book the SNLE through the official channel once approved',
      'After passing, complete registration and activate your classification',
    ],
    stepsAr: [
      'اعمل حساب ممارس بلس واطلب التصنيف المهني',
      'ارفع الشهادة وكشف الدرجات والترخيص والخبرة للتحقق',
      'احجز امتحان SNLE عبر القناة الرسمية بعد الموافقة',
      'بعد النجاح أكمل التسجيل وفعّل التصنيف',
    ],
  },
  dha: {
    steps: [
      'Register on Sheryan and check DHA eligibility for your category',
      'Complete primary-source verification of documents',
      'Book the DHA assessment through the official channel',
      'After passing, an employer activates your licence',
    ],
    stepsAr: [
      'سجّل في شريان وتحقق من أهلية DHA لفئتك',
      'أكمل التحقق من المصدر الأساسي للمستندات',
      'احجز تقييم DHA عبر القناة الرسمية',
      'بعد النجاح تفعّل جهة العمل ترخيصك',
    ],
  },
  doh: {
    steps: [
      'Check DOH eligibility and register through the official portal (TAMM)',
      'Complete document verification (DataFlow or equivalent)',
      'Book the DOH assessment officially',
      'After passing, complete licensing with your employer',
    ],
    stepsAr: [
      'تحقق من أهلية DOH وسجّل عبر البوابة الرسمية (تم)',
      'أكمل التحقق من المستندات',
      'احجز تقييم DOH رسمياً',
      'بعد النجاح أكمل الترخيص مع جهة عملك',
    ],
  },
  mohap: {
    steps: [
      'Check MOHAP eligibility for the northern emirates',
      'Complete document verification',
      'Book the MOHAP assessment through the official channel',
      'After passing, complete licensing with your employer',
    ],
    stepsAr: [
      'تحقق من أهلية وزارة الصحة للإمارات الشمالية',
      'أكمل التحقق من المستندات',
      'احجز تقييم الوزارة عبر القناة الرسمية',
      'بعد النجاح أكمل الترخيص مع جهة عملك',
    ],
  },
  'gulf-prometric': {
    steps: [
      'Identify your regulator: QCHP (Qatar), OMSB (Oman) or Kuwait MOH',
      'Check that regulator’s eligibility and document verification',
      'Book Prometric only through the official eligibility route',
      'After passing, complete licensing with that regulator/employer',
    ],
    stepsAr: [
      'حدد جهتك: قطر أو عمان أو وزارة الصحة الكويتية',
      'تحقق من أهلية الجهة والتحقق من المستندات',
      'احجز برومترك عبر مسار الأهلية الرسمي فقط',
      'بعد النجاح أكمل الترخيص مع الجهة أو جهة العمل',
    ],
  },
};

/** Qualitative blueprint focus (no invented percentages). */
export const COURSE_BLUEPRINTS: Record<
  string,
  { area: string; areaAr: string; weight: 'High' | 'Medium' }[]
> = {
  'nclex-rn': [
    { area: 'Safe & Effective Care Environment', areaAr: 'بيئة رعاية آمنة وفعالة', weight: 'High' },
    { area: 'Physiological Adaptation', areaAr: 'التكيف الفسيولوجي', weight: 'High' },
    { area: 'Pharmacological Therapies', areaAr: 'العلاجات الدوائية', weight: 'High' },
    {
      area: 'Health Promotion & Maintenance',
      areaAr: 'تعزيز الصحة والحفاظ عليها',
      weight: 'Medium',
    },
    { area: 'Psychosocial Integrity', areaAr: 'السلامة النفسية الاجتماعية', weight: 'Medium' },
  ],
  'nclex-pn': [
    {
      area: 'Safe basic care & infection control',
      areaAr: 'الرعاية الأساسية الآمنة ومكافحة العدوى',
      weight: 'High',
    },
    {
      area: 'Medication administration within scope',
      areaAr: 'إعطاء الأدوية داخل النطاق',
      weight: 'High',
    },
    {
      area: 'Recognising deterioration & escalating',
      areaAr: 'التعرف على التدهور والتصعيد',
      weight: 'High',
    },
    {
      area: 'Health promotion & family teaching',
      areaAr: 'تعزيز الصحة وتعليم الأسرة',
      weight: 'Medium',
    },
  ],
};
const GULF_BLUEPRINT = [
  { area: 'Medical-surgical nursing', areaAr: 'التمريض الطبي الجراحي', weight: 'High' as const },
  {
    area: 'Fundamentals & patient safety',
    areaAr: 'الأساسيات وسلامة المريض',
    weight: 'High' as const,
  },
  { area: 'Pharmacology & calculations', areaAr: 'الأدوية والحسابات', weight: 'High' as const },
  {
    area: 'Maternal, newborn & pediatrics',
    areaAr: 'الأمومة وحديثو الولادة والأطفال',
    weight: 'Medium' as const,
  },
  {
    area: 'Mental health & community',
    areaAr: 'الصحة النفسية والمجتمع',
    weight: 'Medium' as const,
  },
];
for (const id of ['scfhs', 'dha', 'doh', 'mohap', 'gulf-prometric'])
  COURSE_BLUEPRINTS[id] = GULF_BLUEPRINT;

export function coursePracticeTarget(course: ExamCourse): number {
  return course.modules.reduce((sum, m) => sum + m.practiceTarget, 0);
}

/* ---- on-device progress (real learner state, nothing invented) ---- */

export const EXAM_COURSES_STORAGE_KEY = '@nurseverse/exam-courses/v1';

export interface ExamCourseProgress {
  enrolledCourseId: string | null;
  completedModuleIds: string[];
  /** ISO date the learner enrolled — drives the dated study plan. */
  enrolledAt?: string | null;
}

const EMPTY: ExamCourseProgress = { enrolledCourseId: null, completedModuleIds: [] };

export async function loadExamCourseProgress(): Promise<ExamCourseProgress> {
  try {
    const raw = await AsyncStorage.getItem(EXAM_COURSES_STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<ExamCourseProgress>;
    return {
      enrolledCourseId:
        typeof parsed.enrolledCourseId === 'string' ? parsed.enrolledCourseId : null,
      enrolledAt: typeof parsed.enrolledAt === 'string' ? parsed.enrolledAt : null,
      completedModuleIds: Array.isArray(parsed.completedModuleIds)
        ? parsed.completedModuleIds.filter((id): id is string => typeof id === 'string')
        : [],
    };
  } catch {
    return EMPTY;
  }
}

export async function saveExamCourseProgress(progress: ExamCourseProgress): Promise<void> {
  try {
    await AsyncStorage.setItem(EXAM_COURSES_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // On-device only; a failed save must never crash the course screen.
  }
}

export function courseProgressPct(course: ExamCourse, progress: ExamCourseProgress): number {
  if (course.modules.length === 0) return 0;
  const done = course.modules.filter((m) => progress.completedModuleIds.includes(m.id)).length;
  return Math.round((done / course.modules.length) * 100);
}
