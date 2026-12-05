/**
 * Case templates — Phase 7C. Configuration, not logic.
 *
 * Every number here carries the band its source states: the generator varies a
 * patient inside the band and never outside it. Every decision carries its
 * consequence, its rationale and, where it is unsafe, the `unsafe` flag that
 * makes it impossible to score as correct.
 *
 * Both templates are DRAFT: no named clinician with credentials has reviewed
 * them, so `approvalStatus` keeps them at draft and the UI must show that.
 */
import type { CaseTemplate } from '../engine/caseFactory';

/** DKA in an adult with new-onset type 1 diabetes. Source: the DKA lessons. */
export const DKA_ADULT: CaseTemplate = {
  id: 'case-dka-adult',
  title: 'DKA — the first hour',
  presentation:
    'A young adult brought in by a friend: thirsty for days, vomiting since last night, breathing deep and fast, drowsy but rousable, ketotic breath.',
  source: {
    title: 'DKA Deep Dive and Distinctive Presentations (lesson set)',
    organisation: 'NurseVerse curriculum',
    version: '0.3.0',
    reviewStatus: 'draft',
  },
  demographics: { ageRange: [19, 34], sexes: ['female', 'male'], contexts: ['new diagnosis', 'missed insulin', 'intercurrent infection'] },
  history: ['Polyuria and polydipsia for several days', 'Vomiting overnight, unable to keep fluids down', 'No insulin for two days'],
  risks: ['Hypokalaemia once insulin starts', 'Cerebral oedema if fluid is corrected too fast', 'Aspiration while drowsy'],
  assessments: ['Airway and conscious level', 'Hydration and capillary refill', 'Ketones and glucose', 'Potassium before insulin'],
  medications: [
    { name: 'Sodium chloride 0.9%', note: 'Fluid resuscitation first' },
    { name: 'Soluble insulin infusion', note: 'Only after potassium is known' },
  ],
  vitals: [
    { id: 'hr', label: 'Heart rate', unit: 'bpm', base: 118, variation: 8, min: 100, max: 135, worseWhen: 'high' },
    { id: 'sbp', label: 'Systolic BP', unit: 'mmHg', base: 102, variation: 6, min: 88, max: 115, worseWhen: 'low' },
    { id: 'rr', label: 'Respiratory rate', unit: '/min', base: 28, variation: 4, min: 22, max: 36, worseWhen: 'high' },
    { id: 'temp', label: 'Temperature', unit: '°C', base: 37.4, variation: 0.5, min: 36.5, max: 38.6, worseWhen: 'high' },
  ],
  labs: [
    { id: 'glucose', label: 'Blood glucose', unit: 'mmol/L', base: 27, variation: 6, min: 18, max: 38, worseWhen: 'high' },
    { id: 'ketones', label: 'Blood ketones', unit: 'mmol/L', base: 5.2, variation: 1.4, min: 3.2, max: 7.5, worseWhen: 'high' },
    { id: 'potassium', label: 'Potassium', unit: 'mmol/L', base: 4.8, variation: 0.6, min: 3.6, max: 5.9 },
    { id: 'ph', label: 'Venous pH', unit: '', base: 7.15, variation: 0.07, min: 7.0, max: 7.26, worseWhen: 'low' },
  ],
  decisions: [
    {
      id: 'fluids-first',
      label: 'Start sodium chloride 0.9% and check potassium before any insulin',
      correct: true,
      why: 'Fluid resuscitation comes first and insulin waits until potassium is known: starting insulin into an unknown potassium can drop it into an arrhythmia.',
      effects: [
        { field: 'hr', delta: -6, minutes: 15 },
        { field: 'sbp', delta: 5 },
        { finding: 'Vein filled, capillary refill under 3 seconds', state: 'improving' },
      ],
      debrief: 'Fluid first, potassium before insulin. That sequence is the whole first hour.',
    },
    {
      id: 'insulin-bolus-20',
      label: 'Give 20 units soluble insulin IV bolus immediately',
      correct: false,
      unsafe: true,
      why: 'A bolus is not the DKA protocol and, with potassium unknown, it can cause a fatal hypokalaemia.',
      effects: [
        { field: 'potassium', delta: -1.1 },
        { risk: 'Hypokalaemia after an insulin bolus with unknown potassium', state: 'deteriorating' },
      ],
      escalation: 'arrhythmia',
      debrief: 'The bolus was the dangerous choice: potassium was never checked.',
    },
    {
      id: 'wait-and-repeat-obs',
      label: 'Recheck the observations in an hour before doing anything',
      correct: false,
      why: 'DKA deteriorates on its own; an hour of waiting deepens the acidosis.',
      effects: [{ field: 'ph', delta: -0.08 }, { field: 'ketones', delta: 0.9 }, { minutes: 60, state: 'deteriorating' }],
      debrief: 'Waiting was the wrong call: the acidosis deepened while nothing was done.',
    },
    {
      id: 'oral-fluids',
      label: 'Encourage oral fluids and reassess later',
      correct: false,
      unsafe: true,
      why: 'The patient is vomiting and drowsy: oral fluids risk aspiration and cannot correct the deficit.',
      effects: [{ risk: 'Aspiration in a drowsy vomiting patient', state: 'deteriorating' }],
      escalation: 'aspiration',
      debrief: 'Oral fluids in a drowsy vomiting patient is an aspiration risk.',
    },
  ],
  stages: [
    {
      id: 'arrhythmia',
      atMin: 20,
      event: 'Cardiac monitor shows peaked T waves followed by a run of ventricular ectopics',
      effects: [{ field: 'potassium', delta: -0.8 }, { risk: 'Arrhythmia from hypokalaemia' }, { state: 'critical' }],
      requiresDecision: 'insulin-bolus-20',
    },
    {
      id: 'aspiration',
      atMin: 25,
      event: 'Coughing and falling oxygen saturation after vomit',
      effects: [{ risk: 'Aspiration pneumonitis' }, { state: 'critical' }],
      requiresDecision: 'oral-fluids',
    },
    {
      id: 'second-patient',
      atMin: 30,
      event: 'A second patient arrives with the same presentation while you are still with this one',
      effects: [{ risk: 'Divided attention during a resuscitation' }],
      minDifficulty: 'advanced',
    },
    {
      id: 'recovery',
      atMin: 45,
      event: 'Glucose falling, ketones clearing, patient more alert',
      effects: [{ field: 'glucose', delta: -6 }, { field: 'ketones', delta: -1.8 }, { state: 'improving' }],
      requiresDecision: 'fluids-first',
    },
    {
      id: 'acidosis-deepens',
      atMin: 60,
      event: 'Ketones rising and breathing deeper',
      effects: [{ field: 'ph', delta: -0.06 }, { state: 'deteriorating' }],
      requiresDecision: 'wait-and-repeat-obs',
    },
  ],
  objectives: [
    'Prioritise fluid resuscitation before insulin in DKA',
    'Check potassium before starting insulin',
    'Recognise that an insulin bolus with unknown potassium is unsafe',
  ],
  competencyIds: ['assessment', 'clinical-judgment', 'medication-safety', 'patient-safety'],
  skillIds: [],
  lessonIds: ['dka-deep-dive', 'dka-distinctive-presentations'],
  debrief: {
    whatHappened: 'A first-hour DKA resuscitation where the order of fluids, potassium and insulin decided the outcome.',
    whyItMattered: 'The sequence is the safety margin: fluid first, potassium before insulin, never a bolus.',
    whatToPractiseNext: 'Run the same case at advanced difficulty and keep the sequence under a second patient arriving.',
  },
};

/** Hypoglycaemia in a conscious adult. Source: lesson NV-L08-037 thresholds. */
export const HYPOGLYCAEMIA_ADULT: CaseTemplate = {
  id: 'case-hypoglycaemia-adult',
  title: 'Hypoglycaemia — the conscious patient',
  presentation: 'Sweating, shaky and confused an hour after the morning insulin dose, having eaten little at breakfast. Awake and able to swallow.',
  source: {
    title: 'Hypoglycemia: Recognition and Emergency Management (NV-L08-037)',
    organisation: 'NurseVerse curriculum',
    version: '0.2.0',
    reviewStatus: 'draft',
  },
  demographics: { ageRange: [45, 78], sexes: ['male', 'female'], contexts: ['type 2 diabetes on insulin', 'poor intake after the dose'] },
  history: ['Type 2 diabetes on insulin', 'Ate little at breakfast', 'Symptoms began an hour after the dose'],
  risks: ['Aspiration if given food while drowsy', 'Recurrence without a longer-acting carbohydrate'],
  assessments: ['Conscious level and swallow', 'Capillary glucose', 'Cause of the low reading'],
  medications: [{ name: 'Insulin (morning dose)', note: 'Taken as usual; intake was poor afterwards' }],
  vitals: [
    { id: 'hr', label: 'Heart rate', unit: 'bpm', base: 98, variation: 10, min: 80, max: 118, worseWhen: 'high' },
    { id: 'sbp', label: 'Systolic BP', unit: 'mmHg', base: 124, variation: 8, min: 105, max: 140 },
  ],
  labs: [{ id: 'glucose', label: 'Capillary glucose', unit: 'mmol/L', base: 3.1, variation: 0.5, min: 2.2, max: 3.9, worseWhen: 'low' }],
  decisions: [
    {
      id: 'fast-carb',
      label: 'Give 15–20 g fast carbohydrate and recheck in 15 minutes',
      correct: true,
      why: 'A conscious patient who can swallow gets oral fast carbohydrate, then a recheck at 15 minutes before anything else.',
      effects: [{ field: 'glucose', delta: 1.6, minutes: 15 }, { finding: 'More alert, tremor settling', state: 'improving' }],
      debrief: 'Fast carbohydrate, recheck at 15 minutes — the source threshold, applied.',
    },
    {
      id: 'insulin-again',
      label: 'Give the next insulin dose as charted',
      correct: false,
      unsafe: true,
      why: 'More insulin into a hypoglycaemic patient deepens the hypoglycaemia.',
      effects: [{ field: 'glucose', delta: -0.9 }, { risk: 'Severe hypoglycaemia and loss of consciousness', state: 'critical' }],
      escalation: 'collapse',
      debrief: 'Giving insulin during hypoglycaemia is the dangerous choice.',
    },
    {
      id: 'long-acting-snack',
      label: 'Give a longer-acting carbohydrate once glucose is above 4 mmol/L',
      correct: true,
      why: 'Once the reading is above the threshold, a longer-acting carbohydrate prevents recurrence.',
      effects: [{ field: 'glucose', delta: 0.6, minutes: 20 }, { state: 'recovered' }],
      debrief: 'The longer-acting carbohydrate is what stops the second episode.',
    },
  ],
  stages: [
    {
      id: 'collapse',
      atMin: 15,
      event: 'Drowsy and no longer able to swallow safely',
      effects: [{ risk: 'Airway at risk from an unresponsive hypoglycaemic patient' }, { state: 'critical' }],
      requiresDecision: 'insulin-again',
    },
    {
      id: 'rebound',
      atMin: 45,
      event: 'Glucose falling again',
      effects: [{ field: 'glucose', delta: -0.8 }, { state: 'deteriorating' }],
      requiresDecision: 'fast-carb',
    },
  ],
  objectives: [
    'Recognise hypoglycaemia from adrenergic and neuroglycopenic signs',
    'Treat a conscious patient with fast carbohydrate and recheck at 15 minutes',
    'Prevent recurrence with a longer-acting carbohydrate',
  ],
  competencyIds: ['assessment', 'clinical-judgment', 'medication-safety', 'patient-education'],
  skillIds: [],
  lessonIds: ['NV-L08-037'],
  debrief: {
    whatHappened: 'A hypoglycaemic episode in a patient who could still swallow, where the choice was carbohydrate or more insulin.',
    whyItMattered: 'Insulin during hypoglycaemia is the error that kills; the recheck at 15 minutes is what proves the treatment worked.',
    whatToPractiseNext: 'Practise the 15-minute recheck and the longer-acting carbohydrate that prevents the second episode.',
  },
};

export const CASE_TEMPLATES: CaseTemplate[] = [DKA_ADULT, HYPOGLYCAEMIA_ADULT];
