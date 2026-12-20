// Virtual patient simulation engine — V4 Phase 4.
//
// A patient state that moves with what the learner does (and with time), scored
// on the eight domains the master specification names: assessment, safety,
// prioritisation, communication, clinical reasoning, intervention quality,
// documentation and time/sequence. The engine is generic; the clinical facts
// live in scenario data, and a scenario may only carry numbers its source states.
//
// Two rules the code enforces:
//   1. A scenario declares the numbers it was given. Nothing is interpolated, so
//      a vital sign the source never stated shows as "not given" instead of a
//      plausible-looking number.
//   2. Scoring is rule-based and traceable: every point comes from a rule the
//      scenario states, and the debrief names the rule behind each line.

export type PatientStatus = 'critical' | 'deteriorating' | 'stable' | 'improving';

export type ActionCategory =
  | 'assessment'
  | 'monitoring'
  | 'oxygen'
  | 'medication-review'
  | 'escalation'
  | 'intervention'
  | 'communication'
  | 'documentation';

export type ScoreCategory =
  | 'assessment'
  | 'safety'
  | 'prioritisation'
  | 'communication'
  | 'clinicalReasoning'
  | 'interventionQuality'
  | 'documentation'
  | 'timeSequence';

export const SCORE_CATEGORIES: { id: ScoreCategory; label: string }[] = [
  { id: 'assessment', label: 'Assessment' },
  { id: 'safety', label: 'Safety' },
  { id: 'prioritisation', label: 'Prioritisation' },
  { id: 'communication', label: 'Communication' },
  { id: 'clinicalReasoning', label: 'Clinical reasoning' },
  { id: 'interventionQuality', label: 'Intervention quality' },
  { id: 'documentation', label: 'Documentation' },
  { id: 'timeSequence', label: 'Time & sequence' },
];

export interface PatientSnapshot {
  /** Simulated minutes since the scenario started. */
  timeMin: number;
  /** Only the values the scenario's source states; null means "not given". */
  numbers: Record<string, number | null>;
  findings: string[];
  status: PatientStatus;
}

export interface SimAction {
  id: string;
  label: string;
  labelAr: string;
  category: ActionCategory;
  /** Simulated minutes the action takes. */
  minutes: number;
  /** Why this action matters, in one line (shown after it is taken). */
  note: string;
}

export interface ActionEffect {
  findingsAdd?: string[];
  findingsRemove?: string[];
  numbers?: Record<string, number | null>;
  status?: PatientStatus;
  /** One line added to the run log. */
  event: string;
}

export interface SimRule {
  id: string;
  category: ScoreCategory;
  /** What the rule checks, in learner words. */
  label: string;
  /** True when the trace satisfies the rule. */
  test: (trace: TraceStep[]) => boolean;
  /** True when this rule is about avoiding harm, so a miss is listed as an error. */
  safety?: boolean;
}

/** A scheduled change in the patient state, so a scenario can deteriorate on its own. */
export interface TimedEvent {
  /** Simulated minute this fires at. */
  atMin: number;
  /** One line added to the run log when it fires. */
  event: string;
  findingsAdd?: string[];
  numbers?: Record<string, number | null>;
  status?: PatientStatus;
}

export interface Scenario {
  id: string;
  title: string;
  titleAr: string;
  /** One-paragraph case summary, English then Arabic. */
  summary: string;
  summaryAr: string;
  /** Where the clinical facts come from. */
  sourceNote: string;
  /** Lesson ids the scenario teaches from. */
  sourceLessonIds: string[];
  /** New simulation content awaiting clinician review. */
  draft: boolean;
  actions: SimAction[];
  initial: PatientSnapshot;
  effects: Record<string, ActionEffect>;
  rules: SimRule[];
  /** Simulated minutes after which the case must be closed out. */
  timeLimitMin: number;
  /** Deterioration the case states happens on its own, applied by advance(). */
  timedEvents?: TimedEvent[];
  /** Stated background, symptoms, labs and medicines, for the patient card. */
  history?: string[];
  symptoms?: string[];
  labs?: { label: string; value: string }[];
  medications?: { name: string; note: string }[];
  /** Learning objectives this scenario trains. */
  objectives?: string[];
  /** Competencies this scenario produces evidence for. */
  competencyIds?: string[];
  /** Source and review status. */
  governance?: {
    source: string;
    reviewStatus: 'draft' | 'unreviewed' | 'in-review' | 'reviewed';
    version: string;
    reviewDate?: string;
    reviewer?: string;
    note?: string;
  };
}

export interface TraceStep {
  actionId: string;
  atMin: number;
  event: string;
}

export interface SimRun {
  scenarioId: string;
  snapshot: PatientSnapshot;
  trace: TraceStep[];
  finished: boolean;
}

export function createRun(scenario: Scenario): SimRun {
  return {
    scenarioId: scenario.id,
    snapshot: {
      ...scenario.initial,
      numbers: { ...scenario.initial.numbers },
      findings: [...scenario.initial.findings],
    },
    trace: [],
    finished: false,
  };
}

/** Apply one action and let the scenario decide what changes. */
export function applyAction(run: SimRun, scenario: Scenario, actionId: string): SimRun {
  if (run.finished) return run;
  const action = scenario.actions.find((item) => item.id === actionId);
  if (!action) return run;
  const effect = scenario.effects[actionId];

  const findings = new Set(run.snapshot.findings);
  for (const item of effect?.findingsAdd ?? []) findings.add(item);
  for (const item of effect?.findingsRemove ?? []) findings.delete(item);

  const atMin = run.snapshot.timeMin + action.minutes;
  const snapshot: PatientSnapshot = {
    timeMin: atMin,
    numbers: { ...run.snapshot.numbers, ...(effect?.numbers ?? {}) },
    findings: Array.from(findings),
    status: effect?.status ?? run.snapshot.status,
  };

  return {
    ...run,
    snapshot,
    trace: [...run.trace, { actionId, atMin, event: effect?.event ?? action.note }],
  };
}

/**
 * Move the clock forward and fire any timed events in the window. Used by the
 * hospital shift, where time passes for patients the learner is not with.
 */
export function advance(run: SimRun, scenario: Scenario, minutes: number): SimRun {
  if (run.finished || minutes <= 0) return run;
  const from = run.snapshot.timeMin;
  const to = from + minutes;
  const due = (scenario.timedEvents ?? []).filter((item) => item.atMin > from && item.atMin <= to);
  if (due.length === 0) {
    return { ...run, snapshot: { ...run.snapshot, timeMin: to } };
  }
  const findings = new Set(run.snapshot.findings);
  const numbers = { ...run.snapshot.numbers };
  let status = run.snapshot.status;
  const trace = [...run.trace];
  for (const item of due) {
    for (const finding of item.findingsAdd ?? []) findings.add(finding);
    Object.assign(numbers, item.numbers ?? {});
    if (item.status) status = item.status;
    trace.push({ actionId: `timed:${item.atMin}`, atMin: item.atMin, event: item.event });
  }
  return {
    ...run,
    snapshot: { timeMin: to, numbers, findings: Array.from(findings), status },
    trace,
  };
}

export function endRun(run: SimRun): SimRun {
  return { ...run, finished: true };
}

export interface CategoryScore {
  id: ScoreCategory;
  label: string;
  total: number;
  passed: number;
  pct: number;
}

export interface SimResult {
  score: number;
  categories: CategoryScore[];
  doneWell: string[];
  errors: string[];
  missedPriorities: string[];
  /** True when the run closed within the scenario's time limit. */
  inTime: boolean;
  minutes: number;
}

function indexOf(trace: TraceStep[], actionId: string): number {
  return trace.findIndex((step) => step.actionId === actionId);
}

/** Ordered check: `first` happened before `second` (both must exist). */
export function happenedBefore(trace: TraceStep[], first: string, second: string): boolean {
  const a = indexOf(trace, first);
  const b = indexOf(trace, second);
  if (a === -1 || b === -1) return false;
  return a < b;
}

export function finishRun(run: SimRun, scenario: Scenario): SimResult {
  const perCategory = new Map<ScoreCategory, { total: number; passed: number }>();
  const doneWell: string[] = [];
  const errors: string[] = [];
  const missedPriorities: string[] = [];

  for (const rule of scenario.rules) {
    // A malformed rule is skipped rather than allowed to throw: scoring must never
    // take the whole debrief down with it. validateScenario reports it.
    if (typeof rule.test !== 'function') continue;
    const row = perCategory.get(rule.category) ?? { total: 0, passed: 0 };
    row.total += 1;
    const ok = rule.test(run.trace);
    if (ok) {
      row.passed += 1;
      doneWell.push(rule.label);
    } else if (rule.safety) {
      errors.push(rule.label);
    } else {
      missedPriorities.push(rule.label);
    }
    perCategory.set(rule.category, row);
  }

  const categories: CategoryScore[] = SCORE_CATEGORIES.filter((entry) =>
    perCategory.has(entry.id),
  ).map((entry) => {
    const row = perCategory.get(entry.id)!;
    return {
      id: entry.id,
      label: entry.label,
      total: row.total,
      passed: row.passed,
      pct: row.total === 0 ? 0 : Math.round((row.passed / row.total) * 100),
    };
  });

  const score =
    categories.length === 0
      ? 0
      : Math.round(categories.reduce((sum, entry) => sum + entry.pct, 0) / categories.length);

  const inTime = run.snapshot.timeMin <= scenario.timeLimitMin;
  return {
    score,
    categories,
    doneWell,
    errors,
    missedPriorities,
    inTime,
    minutes: run.snapshot.timeMin,
  };
}

/** Plain-language debrief: what happened, what went well, what to practise. */
export function debriefLines(run: SimRun, scenario: Scenario, result: SimResult): string[] {
  const lines: string[] = [];
  lines.push(
    `You spent ${result.minutes} simulated minutes with this patient and scored ${result.score}%.`,
  );
  if (!result.inTime) {
    lines.push(
      `The case allows ${scenario.timeLimitMin} minutes. Time ran past that, which in a real shift is when handover and escalation get squeezed.`,
    );
  }
  if (result.errors.length > 0) {
    lines.push(`Safety: ${result.errors.join('; ')}.`);
  }
  if (result.missedPriorities.length > 0) {
    lines.push(`Missed priorities: ${result.missedPriorities.join('; ')}.`);
  }
  if (result.doneWell.length > 0) {
    lines.push(`Done well: ${result.doneWell.join('; ')}.`);
  }
  lines.push(`Source: ${scenario.sourceNote}`);
  lines.push(
    'This is a training simulation, not a protocol for a real patient. Local policy and the treating clinician decide care.',
  );
  return lines;
}
