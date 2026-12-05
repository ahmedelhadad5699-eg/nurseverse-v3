// Scenario registry — Phase 6 (B). The DKA case is the validated first scenario;
// the three that follow are built only from numbers and thresholds their source
// lessons state, and every one is marked draft until a clinician reviews it.
//
// Adding a scenario is data, not code: append an entry to SCENARIOS. The engine
// reads actions, effects, rules, timed events, objectives, competency mappings
// and governance from the object.
import { happenedBefore } from '../engine/simulation';
import type { Scenario, TraceStep } from '../engine/simulation';
import { COMPETENCY_IDS, type CompetencyId } from '../engine/competency';
import { DKA_VIRTUAL_PATIENT } from './virtualPatients';

const done = (id: string) => (trace: TraceStep[]) => trace.some((step) => step.actionId === id);
const before = (first: string, second: string) => (trace: TraceStep[]) => happenedBefore(trace, first, second);
const within = (id: string, maxMin: number) => (trace: TraceStep[]) => {
  const step = trace.find((item) => item.actionId === id);
  return !!step && step.atMin <= maxMin;
};
const startsWith = (id: string) => (trace: TraceStep[]) => trace.length > 0 && trace[0].actionId === id;
const notFirst = (id: string) => (trace: TraceStep[]) => !(trace.length > 0 && trace[0].actionId === id);

/** Hypoglycaemia in a conscious adult. Source: NV-L08-037 (glucose below 4 mmol/L,
 *  15-20 g fast carbohydrate, recheck at 15 minutes, long-acting snack after). */
const HYPOGLYCAEMIA: Scenario = {
  id: 'vp-hypoglycaemia',
  title: 'Hypoglycaemia — the conscious patient',
  titleAr: 'نقص سكر الدم — المريض الواعي',
  summary:
    'A man with type 2 diabetes on insulin is sweating, shaky and confused an hour after his morning dose. He ate little at breakfast. He is awake and can swallow.',
  summaryAr:
    'رجل مصاب بالسكري النوع الثاني على الإنسولين، يتعرق ويرتجف ومشوش بعد ساعة من جرعة الصباح، وأكل قليلًا في الفطور. واعٍ وقادر على البلع.',
  sourceNote:
    'Lesson NV-L08-037 Hypoglycemia: Recognition and Emergency Management (glucose below 4 mmol/L, 15-20 g fast carbohydrate, recheck after 15 minutes, longer-acting snack once above 4 mmol/L).',
  sourceLessonIds: ['NV-L08-037'],
  draft: true,
  timeLimitMin: 40,
  governance: {
    source: 'NV-L08-037 Hypoglycemia: Recognition and Emergency Management',
    reviewStatus: 'draft',
    version: '0.1.0',
    note: 'Scenario built from the lesson thresholds; the exact glucose value is not stated and is shown as a finding.',
  },
  objectives: [
    'Recognise hypoglycaemia from adrenergic and neuroglycopenic signs',
    'Treat a conscious patient with fast carbohydrate and recheck at 15 minutes',
    'Find and correct the cause before the next dose',
  ],
  competencyIds: ['assessment', 'clinical-judgment', 'patient-education', 'medication-safety'],
  history: ['Type 2 diabetes on insulin', 'Ate little at breakfast', 'Symptoms started about an hour after the morning dose'],
  symptoms: ['Sweating', 'Tremor', 'Confusion', 'Slurred speech'],
  labs: [{ label: 'Capillary glucose', value: 'below 4 mmol/L (source threshold)' }],
  medications: [{ name: 'Insulin (morning dose)', note: 'Taken as usual; intake was poor afterwards' }],
  initial: {
    timeMin: 0,
    numbers: {},
    findings: ['sweating and tremor', 'confusion and slurred speech', 'capillary glucose below 4 mmol/L'],
    status: 'deteriorating',
  },
  actions: [
    { id: 'check-glucose', label: 'Check capillary glucose now', labelAr: 'سكر شعيري الآن', category: 'monitoring', minutes: 2, note: 'The number decides everything that follows.' },
    { id: 'give-fast-carb', label: 'Give 15-20 g fast-acting carbohydrate', labelAr: 'إعطاء 15-20 جم سكريات سريعة', category: 'intervention', minutes: 3, note: 'Juice 150-200 mL, glucose tablets or gel.' },
    { id: 'give-chocolate', label: 'Give chocolate as the first treatment', labelAr: 'إعطاء شوكولاتة كأول علاج', category: 'intervention', minutes: 2, note: 'Fat slows absorption, so it is not the first treatment.' },
    { id: 'recheck-glucose', label: 'Recheck glucose after 15 minutes', labelAr: 'إعادة قياس السكر بعد 15 دقيقة', category: 'monitoring', minutes: 15, note: 'Repeat carbohydrate if still below 4 mmol/L.' },
    { id: 'give-long-acting', label: 'Longer-acting carbohydrate once above 4 mmol/L', labelAr: 'كربوهيدرات بطيئة بعد الارتفاع', category: 'intervention', minutes: 3, note: 'Unless a meal is due, a snack prevents the next drop.' },
    { id: 'review-cause', label: 'Review dose, meals and renal function', labelAr: 'مراجعة الجرعة والأكل ووظائف الكلى', category: 'assessment', minutes: 5, note: 'Recurrent hypos are a dose or intake problem until proven otherwise.' },
    { id: 'escalate', label: 'Escalate if glucose stays below 4 mmol/L', labelAr: 'التصعيد لو السكر فضل أقل من 4', category: 'escalation', minutes: 3, note: 'Persistent hypoglycaemia needs IV glucose or glucagon as prescribed.' },
    { id: 'document', label: 'Document values, treatment and response', labelAr: 'تسجيل القياسات والعلاج والاستجابة', category: 'documentation', minutes: 3, note: 'The next clinician needs the trend, not just the last number.' },
    { id: 'teach', label: 'Teach warning signs and carrying carbohydrate', labelAr: 'تعليم أعراض الإنذار وحمل السكريات', category: 'communication', minutes: 5, note: 'Prevention is the point of the encounter.' },
  ],
  effects: {
    'check-glucose': { findingsAdd: ['glucose result reviewed'], event: 'Glucose checked: below 4 mmol/L, which is hypoglycaemia by the source threshold.' },
    'give-fast-carb': { findingsAdd: ['fast carbohydrate given'], status: 'stable', event: '15-20 g of fast carbohydrate given.' },
    'give-chocolate': { findingsAdd: ['slow-absorbing food given first'], event: 'Chocolate given first: fat slows absorption and delays recovery.' },
    'recheck-glucose': { findingsAdd: ['glucose rechecked after 15 minutes'], status: 'improving', event: 'Glucose rechecked at 15 minutes; treat again if still below 4 mmol/L.' },
    'give-long-acting': { findingsAdd: ['longer-acting carbohydrate given'], event: 'Longer-acting carbohydrate given to cover the next hours.' },
    'review-cause': { findingsAdd: ['cause reviewed'], event: 'Dose, intake and renal function reviewed.' },
    escalate: { findingsAdd: ['escalated'], event: 'Escalated for IV glucose or glucagon as prescribed.' },
    document: { findingsAdd: ['documented'], event: 'Values, treatment and response documented.' },
    teach: { findingsAdd: ['teaching done'], event: 'Warning signs and carrying fast carbohydrate taught.' },
  },
  timedEvents: [
    { atMin: 20, event: 'Still confused and sweating; the glucose has not been corrected.', findingsAdd: ['symptoms unchanged'], status: 'deteriorating' },
  ],
  rules: [
    { id: 'assess', category: 'assessment', label: 'Checked the glucose before treating', test: done('check-glucose') },
    { id: 'safety', category: 'safety', label: 'Treated the hypoglycaemia instead of giving chocolate first', test: (trace) => trace.length > 0 && notFirst('give-chocolate')(trace), safety: true },
    { id: 'first', category: 'prioritisation', label: 'Started with the glucose check', test: startsWith('check-glucose') },
    { id: 'reason', category: 'clinicalReasoning', label: 'Gave fast carbohydrate after confirming the glucose', test: before('check-glucose', 'give-fast-carb') },
    { id: 'treat', category: 'interventionQuality', label: 'Gave 15-20 g fast-acting carbohydrate', test: done('give-fast-carb') },
    { id: 'recheck', category: 'timeSequence', label: 'Rechecked the glucose within 30 minutes', test: within('recheck-glucose', 30) },
    { id: 'doc', category: 'documentation', label: 'Documented the values and the response', test: done('document') },
    { id: 'teach', category: 'communication', label: 'Taught prevention before the patient left', test: done('teach') },
  ],
};

/** Sepsis with hypotension. Source: NV-L14-015 (RR above 22, systolic below 100,
 *  lactate 4 or more, cultures before antibiotics, antibiotics within one hour). */
const SEPSIS: Scenario = {
  id: 'vp-sepsis',
  title: 'Sepsis — the first hour',
  titleAr: 'الإنتان — الساعة الأولى',
  summary:
    'A 68-year-old woman with a urinary infection has become confused overnight. Her breathing is fast, her pressure is low, and her skin is mottled. The urinary catheter has been in for ten days.',
  summaryAr:
    'سيدة 68 عامًا مصابة بعدوى بولية، أصبحت مشوشة أثناء الليل. تنفسها سريع، وضغطها منخفض، وجلدها مرقّط. القسطرة البولية منذ عشرة أيام.',
  sourceNote:
    'Lesson NV-L14-015 Septic Shock: Early Recognition and the Sepsis Bundle (suspicion with infection plus confusion, respiratory rate above 22 or systolic below 100; cultures before antibiotics; antibiotics within one hour; fluids for hypotension or lactate 4 or more).',
  sourceLessonIds: ['NV-L14-015', 'NV-L09-042'],
  draft: true,
  timeLimitMin: 60,
  governance: {
    source: 'NV-L14-015 Septic Shock: Early Recognition and the Sepsis Bundle',
    reviewStatus: 'draft',
    version: '0.1.0',
    note: 'Thresholds come from the lesson; the individual observations are shown as findings, not as invented numbers.',
  },
  objectives: [
    'Recognise sepsis from infection plus a change in mental state or perfusion',
    'Take cultures before antibiotics without delaying them',
    'Start antibiotics and fluids inside the first hour and document the times',
  ],
  competencyIds: ['assessment', 'clinical-judgment', 'emergency-response', 'patient-safety'],
  history: ['Urinary tract infection', 'Indwelling catheter for ten days', 'New confusion overnight'],
  symptoms: ['New confusion', 'Fast breathing', 'Mottled skin', 'Reduced urine output'],
  labs: [
    { label: 'Respiratory rate', value: 'above 22 (source threshold)' },
    { label: 'Systolic pressure', value: 'below 100 (source threshold)' },
  ],
  medications: [{ name: 'Broad-spectrum antibiotics', note: 'Prescribed; timing is the point of the exercise' }],
  initial: {
    timeMin: 0,
    numbers: {},
    findings: ['new confusion', 'respiratory rate above 22', 'systolic pressure below 100', 'mottled skin', 'catheter in place for ten days'],
    status: 'deteriorating',
  },
  actions: [
    { id: 'assess-abcde', label: 'ABCDE assessment', labelAr: 'تقييم ABCDE', category: 'assessment', minutes: 4, note: 'Airway and breathing first in a deteriorating patient.' },
    { id: 'full-obs', label: 'Full observations including respiratory rate', labelAr: 'علامات حيوية كاملة', category: 'monitoring', minutes: 3, note: 'Respiratory rate is the observation most often skipped and most often abnormal.' },
    { id: 'cultures', label: 'Blood cultures before antibiotics', labelAr: 'مزارع الدم قبل المضاد', category: 'monitoring', minutes: 6, note: 'Only if it does not delay the antibiotic.' },
    { id: 'lactate', label: 'Measure lactate', labelAr: 'قياس اللاكتات', category: 'monitoring', minutes: 6, note: 'Lactate 4 or more means fluid resuscitation.' },
    { id: 'antibiotics', label: 'Broad-spectrum antibiotics', labelAr: 'مضاد حيوي واسع المدى', category: 'intervention', minutes: 10, note: 'Within one hour of recognition.' },
    { id: 'fluids', label: 'Fluid resuscitation', labelAr: 'إنعاش بالسوائل', category: 'intervention', minutes: 10, note: 'For hypotension or a lactate of 4 or more.' },
    { id: 'reassess', label: 'Reassess response to fluids', labelAr: 'إعادة التقييم بعد السوائل', category: 'monitoring', minutes: 5, note: 'Reassess rather than repeating boluses blindly.' },
    { id: 'source-control', label: 'Review the catheter and urine output', labelAr: 'مراجعة القسطرة وإدرار البول', category: 'intervention', minutes: 5, note: 'Antibiotics do not fix an infected line or an obstructed tract.' },
    { id: 'escalate', label: 'Escalate to the senior clinician', labelAr: 'التصعيد للطبيب الأكبر', category: 'escalation', minutes: 3, note: 'Critical care is a decision to make early.' },
    { id: 'document-times', label: 'Document recognition, antibiotic and fluid times', labelAr: 'تسجيل أوقات الاكتشاف والمضاد والسوائل', category: 'documentation', minutes: 3, note: 'The timeline is the audit of the first hour.' },
  ],
  effects: {
    'assess-abcde': { findingsAdd: ['ABCDE assessment done'], event: 'ABCDE assessment completed.' },
    'full-obs': { findingsAdd: ['observations complete'], event: 'Full observations taken, including respiratory rate.' },
    cultures: { findingsAdd: ['cultures taken'], event: 'Blood cultures taken before antibiotics.' },
    lactate: { findingsAdd: ['lactate measured'], event: 'Lactate measured.' },
    antibiotics: { findingsAdd: ['antibiotics given'], status: 'stable', event: 'Broad-spectrum antibiotics given.' },
    fluids: { findingsAdd: ['fluids running'], event: 'Fluid resuscitation started.' },
    reassess: { findingsAdd: ['fluids reassessed'], status: 'improving', event: 'Response to fluids reassessed.' },
    'source-control': { findingsAdd: ['source reviewed'], event: 'Catheter and urine output reviewed for source control.' },
    escalate: { findingsAdd: ['escalated'], event: 'Escalated to the senior clinician.' },
    'document-times': { findingsAdd: ['timeline documented'], event: 'Recognition, antibiotic and fluid times documented.' },
  },
  timedEvents: [
    { atMin: 25, event: 'Pressure still low and urine output falling; the first hour is running out.', findingsAdd: ['urine output falling'], status: 'critical' },
  ],
  rules: [
    { id: 'assess', category: 'assessment', label: 'Completed an ABCDE assessment', test: done('assess-abcde') },
    { id: 'safety', category: 'safety', label: 'Took cultures before antibiotics without delaying them', test: before('cultures', 'antibiotics'), safety: true },
    { id: 'first', category: 'prioritisation', label: 'Assessed before treating', test: startsWith('assess-abcde') },
    { id: 'reason', category: 'clinicalReasoning', label: 'Measured lactate and pressure before fluids', test: before('lactate', 'fluids') },
    { id: 'treat', category: 'interventionQuality', label: 'Gave broad-spectrum antibiotics', test: done('antibiotics') },
    { id: 'time', category: 'timeSequence', label: 'Antibiotics inside the first hour', test: within('antibiotics', 60) },
    { id: 'doc', category: 'documentation', label: 'Documented the first-hour timeline', test: done('document-times') },
    { id: 'comm', category: 'communication', label: 'Escalated to the senior clinician', test: done('escalate') },
  ],
};

/** Postpartum haemorrhage. Source: NV-L10-022 (500 mL or more after vaginal birth,
 *  the four Ts, rub up a contraction, two cannulae, uterotonics, tranexamic acid). */
const PPH: Scenario = {
  id: 'vp-postpartum-haemorrhage',
  title: 'Postpartum haemorrhage — recognise and act',
  titleAr: 'نزيف ما بعد الولادة',
  summary:
    'Thirty minutes after a vaginal birth a woman is bleeding heavily. Her uterus feels soft and boggy and the fundus sits above the expected level. She is pale, restless and clammy.',
  summaryAr:
    'بعد ثلاثين دقيقة من ولادة طبيعية، تنزف السيدة بغزارة. الرحم رخو، وقاع الرحم أعلى من المتوقع. شاحبة، قلقة، وجلدها بارد رطب.',
  sourceNote:
    'Lesson NV-L10-022 Postpartum Haemorrhage: Recognition and Emergency Response (loss of 500 mL or more after vaginal birth, the four Ts, rub up a contraction and empty the bladder, two large cannulae, uterotonics in sequence, tranexamic acid).',
  sourceLessonIds: ['NV-L10-022', 'ob-02'],
  draft: true,
  timeLimitMin: 45,
  governance: {
    source: 'NV-L10-022 Postpartum Haemorrhage: Recognition and Emergency Response',
    reviewStatus: 'draft',
    version: '0.1.0',
    note: 'Built from the lesson thresholds; the measured loss is shown as a finding rather than an invented value.',
  },
  objectives: [
    'Recognise postpartum haemorrhage from loss, uterine tone and maternal signs',
    'Call for help and start the emergency response in the right order',
    'Quantify loss and monitor for shock while supporting the woman',
  ],
  competencyIds: ['assessment', 'emergency-response', 'communication', 'patient-safety'],
  history: ['Vaginal birth 30 minutes ago', 'Uterus soft and boggy', 'Fundus above the expected level'],
  symptoms: ['Heavy bleeding', 'Pallor', 'Restlessness', 'Cool clammy skin'],
  labs: [{ label: 'Blood loss', value: 'above the 500 mL threshold for vaginal birth (source)' }],
  medications: [{ name: 'Uterotonics in sequence', note: 'Oxytocin, ergometrine, carboprost, misoprostol as prescribed' }],
  initial: {
    timeMin: 0,
    numbers: {},
    findings: ['heavy vaginal bleeding', 'soft boggy uterus', 'fundus above expected level', 'pale, restless, cool and clammy'],
    status: 'deteriorating',
  },
  actions: [
    { id: 'call-help', label: 'Call for help', labelAr: 'طلب المساعدة', category: 'escalation', minutes: 2, note: 'Haemorrhage is a team response from the first minute.' },
    { id: 'rub-contraction', label: 'Rub up a contraction and empty the bladder', labelAr: 'تحفيز انقباض الرحم وتفريغ المثانة', category: 'intervention', minutes: 4, note: 'Atony causes most cases, and a full bladder keeps the uterus soft.' },
    { id: 'give-oxygen', label: 'Give oxygen', labelAr: 'إعطاء أكسجين', category: 'oxygen', minutes: 3, note: 'Bleeding means less oxygen carried.' },
    { id: 'two-cannulae', label: 'Two large-bore cannulae and warmed crystalloid', labelAr: 'قنيتان كبيرتان ومحلول دافئ', category: 'intervention', minutes: 8, note: 'Access and volume before the pressure falls further.' },
    { id: 'crossmatch', label: 'Group and crossmatch, full blood count, clotting', labelAr: 'فصيلة الدم والتخثر وصورة الدم', category: 'monitoring', minutes: 6, note: 'Crossmatch early: blood takes time to arrive.' },
    { id: 'uterotonics', label: 'Uterotonics as prescribed', labelAr: 'مقويات الرحم حسب الوصفة', category: 'medication-review', minutes: 6, note: 'Given in sequence as prescribed.' },
    { id: 'txa', label: 'Tranexamic acid as prescribed', labelAr: 'حمض الترانيكساميك حسب الوصفة', category: 'intervention', minutes: 4, note: 'Part of the emergency response in the lesson.' },
    { id: 'weigh-loss', label: 'Weigh swabs and pads, record fluid balance', labelAr: 'وزن الشاش والفوط وتسجيل التوازن', category: 'monitoring', minutes: 4, note: 'Quantified loss is what tells you whether it is working.' },
    { id: 'monitor-shock', label: 'Monitor for signs of shock', labelAr: 'مراقبة علامات الصدمة', category: 'monitoring', minutes: 5, note: 'Pulse, pressure, urine output and oozing from puncture sites.' },
    { id: 'document', label: 'Document loss, drugs and observations', labelAr: 'تسجيل النزيف والأدوية والملاحظات', category: 'documentation', minutes: 3, note: 'The record drives the next intervention.' },
    { id: 'support-woman', label: 'Explain and support the woman and her partner', labelAr: 'شرح ودعم السيدة وشريكها', category: 'communication', minutes: 5, note: 'Severe haemorrhage is frightening and can leave post-traumatic symptoms.' },
  ],
  effects: {
    'call-help': { findingsAdd: ['help called'], event: 'Help called.' },
    'rub-contraction': { findingsAdd: ['uterus contracted'], event: 'Contraction rubbed up and bladder emptied.' },
    'give-oxygen': { findingsAdd: ['oxygen running'], event: 'Oxygen started.' },
    'two-cannulae': { findingsAdd: ['two cannulae in, fluids running'], event: 'Two large-bore cannulae inserted, warmed crystalloid running.' },
    crossmatch: { findingsAdd: ['crossmatch sent'], event: 'Crossmatch and clotting samples sent.' },
    uterotonics: { findingsAdd: ['uterotonics given'], status: 'stable', event: 'Uterotonics given as prescribed.' },
    txa: { findingsAdd: ['tranexamic acid given'], event: 'Tranexamic acid given as prescribed.' },
    'weigh-loss': { findingsAdd: ['loss quantified'], event: 'Swabs and pads weighed, balance recorded.' },
    'monitor-shock': { findingsAdd: ['shock monitored'], status: 'improving', event: 'Shock signs monitored.' },
    document: { findingsAdd: ['documented'], event: 'Loss, drugs and observations documented.' },
    'support-woman': { findingsAdd: ['woman and partner supported'], event: 'Explained what is happening and supported the woman and her partner.' },
  },
  timedEvents: [
    { atMin: 15, event: 'Bleeding continues and she is more restless; shock is progressing.', findingsAdd: ['bleeding continues'], status: 'critical' },
  ],
  rules: [
    { id: 'assess', category: 'assessment', label: 'Quantified the blood loss', test: done('weigh-loss') },
    { id: 'safety', category: 'safety', label: 'Called for help', test: done('call-help'), safety: true },
    { id: 'first', category: 'prioritisation', label: 'Called for help before working alone', test: before('call-help', 'uterotonics') },
    { id: 'reason', category: 'clinicalReasoning', label: 'Worked on uterine tone before drugs', test: before('rub-contraction', 'uterotonics') },
    { id: 'treat', category: 'interventionQuality', label: 'Gave uterotonics as prescribed', test: done('uterotonics') },
    { id: 'time', category: 'timeSequence', label: 'Two cannulae in within 15 minutes', test: within('two-cannulae', 15) },
    { id: 'doc', category: 'documentation', label: 'Documented loss, drugs and observations', test: done('document') },
    { id: 'comm', category: 'communication', label: 'Explained and supported the woman', test: done('support-woman') },
  ],
};

export const SCENARIOS: Scenario[] = [DKA_VIRTUAL_PATIENT, HYPOGLYCAEMIA, SEPSIS, PPH];

export function getScenario(id: string): Scenario | undefined {
  return SCENARIOS.find((scenario) => scenario.id === id);
}

/** Competency ids a scenario feeds, filtered to real competencies. */
export function scenarioCompetencies(scenario: Scenario): CompetencyId[] {
  return (scenario.competencyIds ?? []).filter((id): id is CompetencyId =>
    (COMPETENCY_IDS as string[]).includes(id),
  );
}

/** Structural checks a new scenario must pass before it can be registered. */
export function validateScenario(scenario: Scenario): string[] {
  const problems: string[] = [];
  const actionIds = new Set(scenario.actions.map((action) => action.id));
  if (!scenario.id) problems.push('scenario: missing id');
  if (!(scenario.timeLimitMin > 0)) problems.push(`${scenario.id}: needs a positive time limit`);
  if (scenario.actions.length < 4) problems.push(`${scenario.id}: needs at least four actions`);
  if (scenario.rules.length < 4) problems.push(`${scenario.id}: needs at least four scoring rules`);
  if (!scenario.governance) problems.push(`${scenario.id}: missing governance metadata`);
  for (const action of scenario.actions) {
    if (!scenario.effects[action.id]) problems.push(`${scenario.id}: action ${action.id} has no effect`);
  }
  for (const [id] of Object.entries(scenario.effects)) {
    if (!actionIds.has(id)) problems.push(`${scenario.id}: effect ${id} has no matching action`);
  }
  for (const rule of scenario.rules) {
    if (typeof rule.test !== 'function') problems.push(`${scenario.id}: rule ${rule.id} has no test function`);
    if (!['assessment', 'safety', 'prioritisation', 'communication', 'clinicalReasoning', 'interventionQuality', 'documentation', 'timeSequence'].includes(rule.category)) {
      problems.push(`${scenario.id}: rule ${rule.id} has an unknown category`);
    }
  }
  for (const id of scenario.competencyIds ?? []) {
    if (!(COMPETENCY_IDS as string[]).includes(id)) problems.push(`${scenario.id}: unknown competency ${id}`);
  }
  if (!scenario.sourceLessonIds.length) problems.push(`${scenario.id}: no source lesson`);
  return problems;
}
