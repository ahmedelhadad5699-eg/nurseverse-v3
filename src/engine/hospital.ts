// Virtual hospital — multi-patient shift (Phase 6, G).
//
// The shift engine runs several scenarios at once. Time is the shared resource:
// every action costs minutes for the patient you are with, and the same minutes
// pass for everyone else, so a deterioration can happen while you are elsewhere.
//
// The shift report scores what a shift actually tests — safety, prioritisation,
// time management, communication, documentation and clinical decisions — and
// turns the result into competency evidence.

import type { CompetencyId } from './competency';
import type { Governance } from '../data/governance';
import {
  advance,
  applyAction,
  createRun,
  finishRun,
  type Scenario,
  type SimRun,
} from './simulation';

export type ShiftCategory =
  | 'safety'
  | 'prioritisation'
  | 'timeManagement'
  | 'communication'
  | 'documentation'
  | 'clinicalDecisions';

export const SHIFT_CATEGORY_LABELS: Record<ShiftCategory, string> = {
  safety: 'Safety',
  prioritisation: 'Prioritisation',
  timeManagement: 'Time management',
  communication: 'Communication',
  documentation: 'Documentation',
  clinicalDecisions: 'Clinical decisions',
};

export interface ShiftPatient {
  /** Bed-scoped patient id (a scenario can appear in more than one shift). */
  id: string;
  scenarioId: string;
  bed: string;
  label: string;
  /** 1 is the highest acuity; the shift brief states each bed's acuity. */
  acuity: 1 | 2 | 3 | 4;
  /** What the outgoing nurse says about this bed. */
  handoff: string;
}

export interface ShiftDefinition {
  id: string;
  title: string;
  titleAr: string;
  /** Shift length in simulated minutes. */
  minutes: number;
  brief: string;
  patients: ShiftPatient[];
  competencyIds: CompetencyId[];
  governance?: Governance;
}

export interface ShiftAlert {
  atMin: number;
  patientId: string;
  text: string;
}

export interface ShiftRun {
  shiftId: string;
  clockMin: number;
  runs: Record<string, SimRun>;
  /** Patient ids in the order the learner opened them. */
  order: string[];
  alerts: ShiftAlert[];
  finished: boolean;
}

export interface ShiftReportCategory {
  id: ShiftCategory;
  label: string;
  pct: number;
  note: string;
}

export interface ShiftReport {
  overall: number;
  categories: ShiftReportCategory[];
  lines: string[];
  perPatient: {
    patientId: string;
    label: string;
    bed: string;
    seen: boolean;
    score: number;
    minutes: number;
  }[];
  evidence: { competencyId: CompetencyId; score: number; note: string }[];
}

function scenarioFor(scenarios: Record<string, Scenario>, patient: ShiftPatient): Scenario {
  const scenario = scenarios[patient.scenarioId];
  if (!scenario) throw new Error(`shift references unknown scenario ${patient.scenarioId}`);
  return scenario;
}

export function startShift(def: ShiftDefinition, scenarios: Record<string, Scenario>): ShiftRun {
  const runs: Record<string, SimRun> = {};
  for (const patient of def.patients) {
    runs[patient.id] = createRun(scenarioFor(scenarios, patient));
  }
  return { shiftId: def.id, clockMin: 0, runs, order: [], alerts: [], finished: false };
}

function syncOthers(
  run: ShiftRun,
  def: ShiftDefinition,
  scenarios: Record<string, Scenario>,
  activePatientId: string,
  minutes: number,
): ShiftRun {
  const runs = { ...run.runs };
  const alerts = [...run.alerts];
  for (const patient of def.patients) {
    if (patient.id === activePatientId) continue;
    const before = runs[patient.id];
    const after = advance(before, scenarioFor(scenarios, patient), minutes);
    for (const step of after.trace.slice(before.trace.length)) {
      alerts.push({
        atMin: step.atMin,
        patientId: patient.id,
        text: `${patient.bed}: ${step.event}`,
      });
    }
    runs[patient.id] = after;
  }
  return { ...run, runs, alerts, clockMin: run.clockMin + minutes };
}

/** Walk to a bed: costs two minutes and marks the patient as seen. */
export function openPatient(
  run: ShiftRun,
  def: ShiftDefinition,
  scenarios: Record<string, Scenario>,
  patientId: string,
): ShiftRun {
  if (run.finished) return run;
  const order = run.order.includes(patientId) ? run.order : [...run.order, patientId];
  const synced = syncOthers(run, def, scenarios, patientId, 2);
  return { ...synced, order };
}

/** Do one action for the patient at the bedside. */
export function doAction(
  run: ShiftRun,
  def: ShiftDefinition,
  scenarios: Record<string, Scenario>,
  patientId: string,
  actionId: string,
): ShiftRun {
  if (run.finished) return run;
  const patient = def.patients.find((item) => item.id === patientId);
  if (!patient) return run;
  const scenario = scenarioFor(scenarios, patient);
  const current = run.runs[patientId];
  const action = scenario.actions.find((item) => item.id === actionId);
  if (!action) return run;
  const order = run.order.includes(patientId) ? run.order : [...run.order, patientId];
  const runs = { ...run.runs, [patientId]: applyAction(current, scenario, actionId) };
  const synced = syncOthers({ ...run, runs, order }, def, scenarios, patientId, action.minutes);
  return synced;
}

/** Close the shift and score it. */
export function finishShift(
  run: ShiftRun,
  def: ShiftDefinition,
  scenarios: Record<string, Scenario>,
): ShiftReport {
  const perPatient = def.patients.map((patient) => {
    const scenario = scenarioFor(scenarios, patient);
    const patientRun = run.runs[patient.id];
    const result = finishRun(patientRun, scenario);
    return {
      patientId: patient.id,
      label: patient.label,
      bed: patient.bed,
      seen: run.order.includes(patient.id),
      score: result.score,
      minutes: patientRun.snapshot.timeMin,
      trace: patientRun.trace,
      status: patientRun.snapshot.status,
    };
  });

  const seen = perPatient.filter((item) => item.seen);
  const acuityOf = (patientId: string) =>
    def.patients.find((item) => item.id === patientId)?.acuity ?? 4;
  const highAcuity = def.patients
    .filter((patient) => patient.acuity === 1)
    .map((patient) => patient.id);
  const highSeen = highAcuity.filter((id) => run.order.includes(id));
  const firstTwo = run.order.slice(0, 2);
  const highFirst = highAcuity.filter((id) => firstTwo.includes(id)).length;

  const safetyPct = Math.round(
    100 *
      (highAcuity.length === 0 ? 1 : highSeen.length / highAcuity.length) *
      (perPatient.some((item) => item.status === 'critical' && !item.seen) ? 0.6 : 1),
  );

  const prioritisationPct = Math.round(
    100 * (highAcuity.length === 0 ? 1 : highFirst / Math.min(2, highAcuity.length)) * 0.7 +
      100 * (seen.length / Math.max(1, def.patients.length)) * 0.3,
  );

  const timePct =
    run.clockMin <= def.minutes ? 100 : Math.max(0, Math.round((100 * def.minutes) / run.clockMin));

  const communicationDone = seen.filter((item) =>
    item.trace.some((step) => {
      const action = scenarioFor(
        scenarios,
        def.patients.find((p) => p.id === item.patientId)!,
      ).actions.find((a) => a.id === step.actionId);
      return action?.category === 'communication' || action?.category === 'escalation';
    }),
  ).length;

  const documentationDone = seen.filter((item) =>
    item.trace.some((step) => {
      const action = scenarioFor(
        scenarios,
        def.patients.find((p) => p.id === item.patientId)!,
      ).actions.find((a) => a.id === step.actionId);
      return action?.category === 'documentation';
    }),
  ).length;

  const communicationPct = Math.round((100 * communicationDone) / Math.max(1, def.patients.length));
  const documentationPct = Math.round((100 * documentationDone) / Math.max(1, def.patients.length));
  const decisionsPct =
    seen.length === 0
      ? 0
      : Math.round(seen.reduce((sum, item) => sum + item.score, 0) / seen.length);

  const categories: ShiftReportCategory[] = [
    {
      id: 'safety',
      label: SHIFT_CATEGORY_LABELS.safety,
      pct: safetyPct,
      note:
        highSeen.length === highAcuity.length
          ? 'Every highest-acuity bed was seen.'
          : `Missed ${highAcuity.length - highSeen.length} highest-acuity bed(s).`,
    },
    {
      id: 'prioritisation',
      label: SHIFT_CATEGORY_LABELS.prioritisation,
      pct: prioritisationPct,
      note: `Order: ${run.order.map((id) => def.patients.find((p) => p.id === id)?.bed ?? id).join(' → ') || 'none'}.`,
    },
    {
      id: 'timeManagement',
      label: SHIFT_CATEGORY_LABELS.timeManagement,
      pct: timePct,
      note: `${run.clockMin} of ${def.minutes} shift minutes used.`,
    },
    {
      id: 'communication',
      label: SHIFT_CATEGORY_LABELS.communication,
      pct: communicationPct,
      note: `${communicationDone} of ${def.patients.length} beds had an escalation or a conversation.`,
    },
    {
      id: 'documentation',
      label: SHIFT_CATEGORY_LABELS.documentation,
      pct: documentationPct,
      note: `${documentationDone} of ${def.patients.length} beds were documented.`,
    },
    {
      id: 'clinicalDecisions',
      label: SHIFT_CATEGORY_LABELS.clinicalDecisions,
      pct: decisionsPct,
      note: 'Average of the per-patient scenario scores for the beds you saw.',
    },
  ];

  const overall = Math.round(
    categories.reduce((sum, item) => sum + item.pct, 0) / categories.length,
  );

  const lines = [
    `Shift: ${def.title}. You used ${run.clockMin} of ${def.minutes} minutes and saw ${seen.length} of ${def.patients.length} beds.`,
    ...perPatient.map(
      (item) =>
        `${item.bed} (${item.label}): ${item.seen ? `${item.score}% on the scenario, ${item.minutes} minutes` : 'never seen'}`,
    ),
    ...(run.alerts.length
      ? [`Alerts while you were elsewhere: ${run.alerts.map((alert) => alert.text).join(' · ')}`]
      : ['No deterioration alerts fired.']),
    'This is a training shift, not a protocol for real care. Local policy and the treating clinician decide.',
  ];

  const evidence = def.competencyIds.map((competencyId) => ({
    competencyId,
    score: overall,
    note: `hospital shift ${def.id}`,
  }));

  return {
    overall,
    categories,
    lines,
    perPatient: perPatient.map(({ trace: _trace, status: _status, ...rest }) => rest),
    evidence,
  };
}
