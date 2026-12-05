import type { Governance } from './governance';
// Skills lab — procedure checklists (V4 Phase 5).
//
// Each skill is a checklist a learner can walk in practice mode (with the reason
// behind every step) and then in exam mode (no hints, sequence scored). The
// steps here are the parts of the procedure that every nursing curriculum and
// WHO/facility guidance agree on, kept deliberately free of numbers: no dose, no
// flow rate, no timing that a local policy should set.
//
// New clinical text: every skill carries draft: true and a source note, and the
// app shows it as awaiting clinician review. Nothing here replaces local policy,
// supervision or a validated competency assessment.

export interface SkillStep {
  id: string;
  label: string;
  labelAr: string;
  /** A missed critical step is a safety failure, not just a lower score. */
  critical?: boolean;
  /** Why the step exists (practice mode only). */
  note?: string;
}

export interface Skill {
  id: string;
  title: string;
  titleAr: string;
  category: string;
  purpose: string;
  equipment: string[];
  steps: SkillStep[];
  documentation: string;
  commonMistakes: string[];
  warnings: string[];
  sourceNote: string;
  draft: boolean;
  /** What the learner should be able to do after the run. */
  objectives: string[];
  /** What has to be ready before touching the patient. */
  preparation: string[];
  /** How the patient is identified before the procedure starts. */
  identification: string[];
  /** Safety checks that apply to the whole procedure. */
  safetyChecks: string[];
  /** What to do when the run fails, in the order to do it. */
  remediation: string[];
  /** Where the checklist came from, for the governance record. */
  references: string[];
  /** Content version, bumped when the steps change. */
  version: string;
  governance: Governance;
  /** Competency ids this skill produces evidence for (see engine/competency.ts). */
  competencyIds: string[];
}

export const SKILLS: Skill[] = [
  {
    id: 'skill-hand-hygiene',
    title: 'Hand hygiene (WHO 5 moments)',
    titleAr: 'نظافة اليدين (اللحظات الخمس)',
    category: 'Infection prevention',
    purpose:
      'Break the chain of transmission at the five moments that matter: before touching a patient, before a clean procedure, after body-fluid exposure risk, after touching a patient, and after touching their surroundings.',
    equipment: ['Alcohol-based hand rub or soap and water', 'Paper towels', 'Lotion for skin care'],
    steps: [
      { id: 'hh-1', label: 'Check hands for cuts, breaks or heavy soiling', labelAr: 'افحص اليدين من الجروح أو التلوث الشديد', critical: true, note: 'Soiled hands need soap and water, not rub.' },
      { id: 'hh-2', label: 'Remove wrist and hand jewellery, roll sleeves up', labelAr: 'أزل الحلي وارفع الأكمام', note: 'Jewellery hides skin and defeats the technique.' },
      { id: 'hh-3', label: 'Apply the product to cover all surfaces', labelAr: 'ضع الكمية لتغطية كل الأسطح', note: 'Not enough product means patches of skin are missed.' },
      { id: 'hh-4', label: 'Rub palms, backs of hands and between fingers', labelAr: 'افرك الراحتين وظهر اليدين وبين الأصابع', critical: true },
      { id: 'hh-5', label: 'Rub thumbs, fingertips and nails', labelAr: 'افرك الإبهام وأطراف الأصابع والأظافر', note: 'Fingertips and thumbs are the most-missed areas.' },
      { id: 'hh-6', label: 'Let hands dry fully before touching anything', labelAr: 'اترك اليدين تجف تمامًا قبل اللمس', critical: true, note: 'Wet hands transfer organisms more readily.' },
      { id: 'hh-7', label: 'Perform at the right moment for the task', labelAr: 'نفّذها في اللحظة الصحيحة للمهمة', critical: true, note: 'The five moments decide when, not only how.' },
      { id: 'hh-8', label: 'Use lotion to protect skin at the end of the shift', labelAr: 'استخدم مرطبًا لحماية الجلد', note: 'Broken skin is a colonisation risk for the nurse too.' },
    ],
    version: '0.1.0',
    objectives: ['Perform hand hygiene at the right moment, with the right technique', 'Explain why each step matters to a patient or a colleague'],
    preparation: ['Nails short, no polish, no wrist or hand jewellery', 'Alcohol-based rub or soap and water within reach'],
    identification: ['No patient identification is needed for the act itself; say who you are and why you are cleaning your hands'],
    safetyChecks: ['Alcohol rub is not enough when hands are visibly soiled or after spore-forming organisms', 'Skin breaks need cover before patient contact'],
    remediation: ['Re-read the five moments and repeat the run in practice mode', 'Repeat in exam mode with no hints, all critical steps in order'],
    references: ['WHO hand hygiene technique and the five moments for hand hygiene'],
    governance: {
      source: 'WHO hand hygiene technique and the five moments for hand hygiene',
      reviewStatus: 'draft',
      version: '0.1.0',
      note: 'Checklist written for V4; needs a clinician to confirm step order and critical flags.',
    },
    documentation: 'Hand hygiene is audited by observation and compliance records, not by a note per episode.',
    commonMistakes: [
      'Rubbing only the palms',
      'Touching a door handle or phone with wet hands',
      'Missing the moment before a clean or aseptic procedure',
      'Wearing the same gloves for two different patients',
    ],
    warnings: ['Alcohol rub is not enough when hands are visibly soiled or after exposure to spore-forming organisms.'],
    sourceNote: 'WHO hand hygiene technique and the five moments for hand hygiene.',
    draft: true,
    competencyIds: ['infection-control'],
  },
  {
    id: 'skill-medication-rights',
    title: 'Medication administration — the rights',
    titleAr: 'إعطاء الأدوية — الحقوق',
    category: 'Medication safety',
    purpose:
      'Give the right medicine, to the right patient, in the right dose, by the right route, at the right time, with the right documentation — and stop when anything does not match.',
    equipment: ['Medication chart or eMAR', 'Prescribed medicine', 'Two patient identifiers', 'Administration device'],
    steps: [
      { id: 'med-1', label: 'Confirm the prescription is complete, legible and in date', labelAr: 'تأكد أن الوصفة كاملة ومقروءة وسارية', critical: true },
      { id: 'med-2', label: 'Identify the patient with two identifiers', labelAr: 'تحقق من هوية المريض بمعرّفين', critical: true, note: 'Bed number and diagnosis are not identifiers.' },
      { id: 'med-3', label: 'Check allergies and the patient record before giving', labelAr: 'تحقق من الحساسية والسجل قبل الإعطاء', critical: true },
      { id: 'med-4', label: 'Compare the medicine label with the prescription', labelAr: 'قارن ملصق الدواء بالوصفة', critical: true },
      { id: 'med-5', label: 'Calculate and confirm the dose against the prescription', labelAr: 'احسب الجرعة وطابقها مع الوصفة', critical: true, note: 'A calculation you cannot show a second person is a calculation you do not give.' },
      { id: 'med-6', label: 'Prepare in a clean, undisturbed area', labelAr: 'حضّر في مكان نظيف دون تشتيت', note: 'Interruptions are the most common cause of error.' },
      { id: 'med-7', label: 'Explain the medicine to the patient and check consent', labelAr: 'اشرح الدواء للمريض وتحقق من الموافقة' },
      { id: 'med-8', label: 'Administer by the prescribed route', labelAr: 'أعطِ الدواء بالطريق الموصوف', critical: true },
      { id: 'med-9', label: 'Document immediately after giving', labelAr: 'وثّق فور الإعطاء', critical: true, note: 'A medicine given but not recorded is treated as not given.' },
      { id: 'med-10', label: 'Monitor for the expected effect and adverse reactions', labelAr: 'راقب التأثير المتوقع والأعراض الجانبية' },
    ],
    version: '0.1.0',
    objectives: ['Check every right before a medicine reaches the patient', 'Know which checks are critical and cannot be skipped under pressure'],
    preparation: ['Prescription, chart and medicine chart available', 'Calculations done and double-checked for high-risk medicines'],
    identification: ['Two identifiers before giving anything', 'Allergies confirmed and recorded'],
    safetyChecks: ['High-risk medicines need an independent second check', 'Look-alike sound-alike names are read back, not assumed'],
    remediation: ['Repeat the rights in practice mode with the reasons visible', 'Ask for a supervised check on the next real administration'],
    references: ['NurseVerse medication safety lessons and the local medicines policy'],
    governance: {
      source: 'NurseVerse medication safety lessons and the local medicines policy',
      reviewStatus: 'draft',
      version: '0.1.0',
      note: 'Checklist written for V4; needs a clinician to confirm step order and critical flags.',
    },
    documentation: 'Record the time, dose, route and any omission with the reason, then report a suspected error.',
    commonMistakes: [
      'Using the bed number as the patient identifier',
      'Preparing two medicines at once and losing track of which is which',
      'Signing for a medicine before it is given',
      'Silently working around a prescription that looks wrong',
    ],
    warnings: [
      'When anything does not match, stop and query the prescriber: a delay is safer than an error.',
      'High-alert medicines follow the local independent double-check policy.',
    ],
    sourceNote: 'Standard rights of medication administration and local double-check policy for high-alert medicines.',
    draft: true,
    competencyIds: ['medication-safety', 'patient-safety'],
  },
  {
    id: 'skill-ppe',
    title: 'PPE — donning and doffing',
    titleAr: 'معدات الحماية الشخصية — الارتداء والخلع',
    category: 'Infection prevention',
    purpose:
      'Put protection on in the order that keeps it effective, and take it off in the order that keeps the wearer uncontaminated.',
    equipment: ['Gloves', 'Gown', 'Mask or respirator per policy', 'Eye protection', 'Waste bin at the door'],
    steps: [
      { id: 'ppe-1', label: 'Check the risk assessment and the PPE the task needs', labelAr: 'راجع تقييم الخطر ومعدات الحماية المطلوبة', critical: true },
      { id: 'ppe-2', label: 'Perform hand hygiene before donning', labelAr: 'نظافة اليدين قبل الارتداء', critical: true },
      { id: 'ppe-3', label: 'Put on the gown and tie it securely', labelAr: 'ارتدِ العباءة واربطها جيدًا' },
      { id: 'ppe-4', label: 'Fit the mask or respirator and check the seal', labelAr: 'ثبّت الكمامة وتحقق من الإحكام', critical: true },
      { id: 'ppe-5', label: 'Put on eye protection', labelAr: 'ارتدِ واقي العين' },
      { id: 'ppe-6', label: 'Put on gloves over the gown cuffs', labelAr: 'ارتدِ القفازات فوق أكمام العباءة', critical: true },
      { id: 'ppe-7', label: 'Doff gloves and gown first, then hand hygiene', labelAr: 'اخلع القفازات والعباءة أولًا ثم نظّف اليدين', critical: true, note: 'The outside of the PPE is the contaminated surface.' },
      { id: 'ppe-8', label: 'Remove eye protection and mask by the straps', labelAr: 'أزل واقي العين والكمامة من الأشرطة', critical: true, note: 'Touching the front of the mask contaminates your hands.' },
      { id: 'ppe-9', label: 'Perform hand hygiene after doffing', labelAr: 'نظافة اليدين بعد الخلع', critical: true },
      { id: 'ppe-10', label: 'Dispose of PPE in the correct waste stream', labelAr: 'تخلّص من المعدات في المسار الصحيح' },
    ],
    version: '0.1.0',
    objectives: ['Don and doff PPE in the order that keeps contamination off you', 'Explain the contamination points of each item'],
    preparation: ['PPE size checked and stock at the door', 'Plan the doffing space before entering'],
    identification: ['Patient and isolation status confirmed before choosing PPE'],
    safetyChecks: ['Doffing order matters more than donning order', 'Hand hygiene before and after the whole sequence'],
    remediation: ['Repeat the doffing sequence in practice mode', 'Repeat in exam mode and name the contaminated surface at each step'],
    references: ['WHO PPE donning and doffing sequence'],
    governance: {
      source: 'WHO PPE donning and doffing sequence',
      reviewStatus: 'draft',
      version: '0.1.0',
      note: 'Checklist written for V4; needs a clinician to confirm step order and critical flags.',
    },
    documentation: 'PPE use is recorded where the isolation precaution requires it; a breach is reported.',
    commonMistakes: [
      'Doffing gloves last',
      'Touching the front of the mask or goggles',
      'Reusing single-use PPE between patients',
      'Wearing the same gloves for a clean and a dirty task',
    ],
    warnings: ['A respirator needs a fit check each time it is worn; a loose seal gives false reassurance.'],
    sourceNote: 'Standard PPE donning and doffing sequence used in infection prevention guidance.',
    draft: true,
    competencyIds: ['infection-control', 'patient-safety'],
  },
  {
    id: 'skill-oxygen',
    title: 'Oxygen therapy — set up and safety',
    titleAr: 'العلاج بالأكسجين — التركيب والسلامة',
    category: 'Respiratory care',
    purpose:
      'Deliver the prescribed oxygen safely, monitor the patient’s response, and remove the fire risk that oxygen adds to the bed space.',
    equipment: ['Prescription with the target range', 'Flow meter and tubing', 'Delivery device per prescription', 'Humidifier if policy requires', 'Pulse oximeter'],
    steps: [
      { id: 'ox-1', label: 'Confirm the prescription and the target saturation range', labelAr: 'تحقق من الوصفة ونطاق التشبع المستهدف', critical: true, note: 'The target range is prescribed; some patients need a lower range.' },
      { id: 'ox-2', label: 'Assess the patient: effort, rate, saturation, chest sounds', labelAr: 'قيّم المريض: الجهد ومعدل التنفس والتشبع والصدر', critical: true },
      { id: 'ox-3', label: 'Check the cylinder or wall supply and the flow meter', labelAr: 'افحص مصدر الأكسجين ومقياس التدفق', critical: true },
      { id: 'ox-4', label: 'Set the prescribed flow before putting the device on', labelAr: 'اضبط التدفق الموصوف قبل تركيب الجهاز' },
      { id: 'ox-5', label: 'Apply the device and check it fits without pressure damage', labelAr: 'ركّب الجهاز وتأكد من ملاءمته دون ضغط على الجلد' },
      { id: 'ox-6', label: 'Recheck saturation and the patient’s work of breathing', labelAr: 'أعد قياس التشبع وجهد التنفس', critical: true },
      { id: 'ox-7', label: 'Remove or secure ignition sources and put up the no-smoking sign', labelAr: 'أبعد مصادر الاشتعال وضع لافتة منع التدخين', critical: true },
      { id: 'ox-8', label: 'Document the device, flow, target range and response', labelAr: 'وثّق الجهاز والتدفق والنطاق المستهدف والاستجابة', critical: true },
      { id: 'ox-9', label: 'Check skin under the device and tubing patency each round', labelAr: 'افحص الجلد تحت الجهاز وسلامة الأنبوبة كل جولة' },
    ],
    version: '0.1.0',
    objectives: ['Set up oxygen safely and confirm the delivery device suits the target range', 'Recognise the safety risks of oxygen in use'],
    preparation: ['Prescription and target saturation range confirmed', 'Equipment checked: flowmeter, tubing, humidifier if needed, mask or cannula'],
    identification: ['Patient identity and prescription matched before starting'],
    safetyChecks: ['No smoking or naked flame near oxygen', 'Tubing and mask fit checked, skin under the mask inspected'],
    remediation: ['Repeat the set-up in practice mode', 'Repeat in exam mode and explain the target range back'],
    references: ['NurseVerse oxygen therapy lessons and local oxygen policy'],
    governance: {
      source: 'NurseVerse oxygen therapy lessons and local oxygen policy',
      reviewStatus: 'draft',
      version: '0.1.0',
      note: 'Checklist written for V4; needs a clinician to confirm step order and critical flags.',
    },
    documentation: 'Record device, flow, target range, saturation before and after, and any change in the patient’s breathing.',
    commonMistakes: [
      'Leaving the flow above or below the prescribed target range',
      'Not checking the saturation after starting oxygen',
      'Ignoring a rising respiratory rate because the saturation looks acceptable',
      'Keeping oxygen running on a patient who no longer needs it, without review',
    ],
    warnings: [
      'Oxygen is a medicine with a prescribed target; more is not automatically better.',
      'Escalate a patient whose work of breathing is increasing even if the saturation is acceptable.',
    ],
    sourceNote: 'Standard oxygen administration and safety practice; target ranges are prescribed by the treating team.',
    draft: true,
    competencyIds: ['assessment', 'patient-safety', 'emergency-response'],
  },
];

export function skillById(id: string | undefined): Skill | undefined {
  return SKILLS.find((skill) => skill.id === id);
}
