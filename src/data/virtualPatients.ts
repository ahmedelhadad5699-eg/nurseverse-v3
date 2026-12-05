// Virtual patient scenarios — V4 Phase 4.
//
// Every clinical fact in a scenario comes from content the app already holds.
// This first scenario is the DKA training case that ships in
// src/data/dka.ts (24-year-old, type 1 diabetes, glucose 486 mg/dL, pH 7.18,
// bicarbonate 10, potassium 5.1 mEq/L, GCS 13, deep rapid breathing, acetone
// odour) and its care plan's order: ABCDE, large-bore access and labs, fluids
// first, potassium known before insulin, hourly glucose monitoring.
//
// Only the numbers the case states appear in the patient card. Heart rate,
// blood pressure and saturation are not given in that source, so the simulator
// shows them as "not given" rather than inventing values. The scenario is new
// simulation content, so it carries draft: true until a clinician reviews it.
//
// Additional scenario families from the master specification (sepsis,
// respiratory distress, shock, cardiac events, postoperative deterioration,
// paediatric and obstetric emergencies) need clinician-reviewed source content
// before they can be added; the engine already supports them.

import { happenedBefore } from '../engine/simulation';
import type { Scenario } from '../engine/simulation';

export const DKA_VIRTUAL_PATIENT: Scenario = {
  id: 'vp-dka-deterioration',
  title: 'DKA — the first hour',
  titleAr: 'الحماض الكيتوني السكري — الساعة الأولى',
  summary:
    'A 24-year-old man with type 1 diabetes arrives after two days of vomiting and abdominal pain. He stopped his insulin because he could not eat. He is severely dehydrated, breathing deep and fast, with acetone on his breath and increasing drowsiness.',
  summaryAr:
    'شاب 24 عامًا مصاب بالسكري النوع الأول، حضر بعد يومين من القيء وآلام البطن، وتوقف عن الإنسولين لعدم قدرته على الأكل. جفاف شديد، تنفس عميق وسريع، رائحة أسيتون، وخمول متزايد.',
  sourceNote:
    'DKA nursing care plan and training case already in the app (glucose 486 mg/dL, pH 7.18, bicarbonate 10 mEq/L, potassium 5.1 mEq/L, GCS 13).',
  sourceLessonIds: ['dka-deep-dive'],
  draft: true,
  governance: {
    source: 'DKA nursing care plan and training case already in the app (glucose 486 mg/dL, pH 7.18, bicarbonate 10 mEq/L, potassium 5.1 mEq/L, GCS 13).',
    reviewStatus: 'draft',
    version: '0.1.0',
    note: 'Numbers come from the existing case; unstated vitals stay "not given".',
  },
  objectives: [
    'Assess ABCDE before treating',
    'Know the potassium before starting insulin',
    'Start fluids first and monitor glucose hourly',
    'Escalate a falling level of consciousness',
  ],
  competencyIds: ['assessment', 'clinical-judgment', 'emergency-response', 'patient-safety', 'communication'],
  timeLimitMin: 60,
  initial: {
    timeMin: 0,
    numbers: {
      glucoseMgDl: null,
      ph: null,
      bicarbonateMeqL: null,
      potassiumMeqL: null,
      gcs: 13,
    },
    findings: ['severe dehydration', 'increasing drowsiness'],
    status: 'deteriorating',
  },
  actions: [
    {
      id: 'assess-abcde',
      label: 'ABCDE assessment',
      labelAr: 'تقييم ABCDE',
      category: 'assessment',
      minutes: 4,
      note: 'Airway, breathing, circulation, disability, exposure before anything else.',
    },
    {
      id: 'check-glucose-ketones',
      label: 'Capillary glucose and ketones',
      labelAr: 'سكر شعيري وكيتونات',
      category: 'monitoring',
      minutes: 3,
      note: 'Immediate capillary glucose and ketones, as the plan requires.',
    },
    {
      id: 'send-labs',
      label: 'Blood gases, electrolytes, kidney function',
      labelAr: 'غازات الدم والأملاح ووظائف الكلى',
      category: 'monitoring',
      minutes: 8,
      note: 'Large-bore cannula and samples: glucose, ketones, gases, electrolytes, kidney function.',
    },
    {
      id: 'check-potassium',
      label: 'Check potassium result',
      labelAr: 'مراجعة نتيجة البوتاسيوم',
      category: 'monitoring',
      minutes: 2,
      note: 'Potassium must be known before insulin: a first value that looks normal can still mean total-body depletion.',
    },
    {
      id: 'start-fluids',
      label: 'Start IV fluids (large-bore)',
      labelAr: 'بدء المحاليل الوريدية',
      category: 'intervention',
      minutes: 10,
      note: 'Fluids come first in this plan; they restore circulation before insulin moves potassium.',
    },
    {
      id: 'start-insulin',
      label: 'Start insulin infusion',
      labelAr: 'بدء الإنسولين',
      category: 'intervention',
      minutes: 6,
      note: 'Insulin only after fluids are running and potassium is known.',
    },
    {
      id: 'recheck-glucose',
      label: 'Hourly capillary glucose',
      labelAr: 'سكر شعيري كل ساعة',
      category: 'monitoring',
      minutes: 5,
      note: 'The plan requires hourly glucose while insulin runs.',
    },
    {
      id: 'escalate',
      label: 'Escalate to the treating team',
      labelAr: 'التصعيد للفريق المعالج',
      category: 'escalation',
      minutes: 3,
      note: 'Drowsiness and a falling GCS are escalation triggers, not observations to file.',
    },
    {
      id: 'sbar-handover',
      label: 'SBAR handover',
      labelAr: 'تسليم SBAR',
      category: 'communication',
      minutes: 5,
      note: 'Situation, background, assessment, recommendation — the plan uses SBAR.',
    },
    {
      id: 'document',
      label: 'Document the assessment and actions',
      labelAr: 'توثيق التقييم والإجراءات',
      category: 'documentation',
      minutes: 6,
      note: 'Times, findings and what was given, recorded as it happens.',
    },
    {
      id: 'review-meds',
      label: 'Review the medication chart',
      labelAr: 'مراجعة جدول الأدوية',
      category: 'medication-review',
      minutes: 5,
      note: 'Check what he has taken, including the insulin he stopped.',
    },
  ],
  effects: {
    'assess-abcde': {
      findingsAdd: ['deep rapid breathing', 'acetone odour on breath', 'diffuse abdominal pain'],
      event: 'ABCDE done: deep rapid breathing, acetone odour, diffuse abdominal pain, GCS 13.',
    },
    'check-glucose-ketones': {
      numbers: { glucoseMgDl: 486 },
      findingsAdd: ['capillary glucose 486 mg/dL', 'ketones positive'],
      event: 'Capillary glucose 486 mg/dL, ketones positive.',
    },
    'send-labs': {
      numbers: { ph: 7.18, bicarbonateMeqL: 10 },
      findingsAdd: ['pH 7.18, bicarbonate 10 mEq/L'],
      event: 'Blood gases: pH 7.18, bicarbonate 10 mEq/L — severe acidosis.',
    },
    'check-potassium': {
      numbers: { potassiumMeqL: 5.1 },
      findingsAdd: ['potassium 5.1 mEq/L on admission'],
      event: 'Potassium 5.1 mEq/L now; it falls with treatment, so it must be rechecked.',
    },
    'start-fluids': {
      findingsAdd: ['IV fluids running through a large-bore cannula'],
      findingsRemove: ['severe dehydration'],
      status: 'stable',
      event: 'Fluids started first, as the plan orders.',
    },
    'start-insulin': {
      findingsAdd: ['insulin infusion running'],
      status: 'improving',
      event: 'Insulin started.',
    },
    'recheck-glucose': {
      event: 'Hourly glucose checked and recorded; monitoring continues while insulin runs.',
    },
    escalate: {
      status: 'stable',
      event: 'Treating team informed with the current numbers and the trend.',
    },
    'sbar-handover': {
      event: 'SBAR handover given: situation, background, assessment, recommendation.',
    },
    document: {
      event: 'Assessment, times and interventions documented.',
    },
    'review-meds': {
      findingsAdd: ['insulin stopped at home for two days'],
      event: 'Medication review: insulin was stopped at home because he could not eat.',
    },
  },
  rules: [
    {
      id: 'abcde-first',
      category: 'prioritisation',
      label: 'Assessed ABCDE before starting treatment',
      test: (trace) => {
        const firstIntervention = trace.findIndex(
          (step) => step.actionId === 'start-fluids' || step.actionId === 'start-insulin',
        );
        const abcde = trace.findIndex((step) => step.actionId === 'assess-abcde');
        if (abcde === -1) return false;
        return firstIntervention === -1 || abcde < firstIntervention;
      },
    },
    {
      id: 'potassium-before-insulin',
      category: 'safety',
      label: 'Potassium known before insulin was started',
      safety: true,
      test: (trace) => happenedBefore(trace, 'check-potassium', 'start-insulin'),
    },
    {
      id: 'fluids-before-insulin',
      category: 'interventionQuality',
      label: 'Fluids running before insulin',
      test: (trace) => happenedBefore(trace, 'start-fluids', 'start-insulin'),
    },
    {
      id: 'glucose-before-insulin',
      category: 'clinicalReasoning',
      label: 'Glucose and ketones measured before insulin',
      test: (trace) => happenedBefore(trace, 'check-glucose-ketones', 'start-insulin'),
    },
    {
      id: 'hourly-glucose',
      category: 'assessment',
      label: 'Hourly glucose monitoring started',
      test: (trace) => trace.some((step) => step.actionId === 'recheck-glucose'),
    },
    {
      id: 'escalated',
      category: 'prioritisation',
      label: 'Escalated to the treating team',
      test: (trace) => trace.some((step) => step.actionId === 'escalate'),
    },
    {
      id: 'sbar',
      category: 'communication',
      label: 'Gave an SBAR handover',
      test: (trace) => trace.some((step) => step.actionId === 'sbar-handover'),
    },
    {
      id: 'documented',
      category: 'documentation',
      label: 'Documented assessment and actions',
      test: (trace) => trace.some((step) => step.actionId === 'document'),
    },
    {
      id: 'first-action-early',
      category: 'timeSequence',
      label: 'First action within five simulated minutes',
      test: (trace) => trace.length > 0 && trace[0].atMin <= 5,
    },
  ],
};

export const VIRTUAL_SCENARIOS: Scenario[] = [DKA_VIRTUAL_PATIENT];

export function scenarioById(id: string | undefined): Scenario {
  return VIRTUAL_SCENARIOS.find((scenario) => scenario.id === id) ?? VIRTUAL_SCENARIOS[0];
}
