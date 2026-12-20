/**
 * Clinical Case Factory — Phase 7C.
 *
 * Cases are data. A `CaseTemplate` declares the patient, the numbers with the
 * band each one may vary inside, the decisions, what each decision does to the
 * patient, the timed events, the escalation paths, the competency mapping and
 * the debrief. `generateCase` turns a template into one concrete instance from a
 * seed: the same seed always rebuilds the same patient, and a different seed
 * produces a clinically plausible variation that never leaves the band its
 * source states.
 *
 * Two guarantees are enforced in code, not by author discipline:
 *   1. An action marked `unsafe` can never score as correct, even if a template
 *      author also marked it correct. `validateTemplate` refuses such a template
 *      and `resolveDecision` refuses to award it at runtime.
 *   2. A case cannot be APPROVED or PUBLISHED without a real named reviewer with
 *      credentials. A generated case stays DRAFT until that exists.
 */
import { COMPETENCY_IDS, type CompetencyId } from './competency';

export type Difficulty = 'foundation' | 'intermediate' | 'advanced';
export const DIFFICULTIES: Difficulty[] = ['foundation', 'intermediate', 'advanced'];

/** A number the patient can have, with the band it may vary inside. */
export interface NumericField {
  id: string;
  label: string;
  unit: string;
  base: number;
  variation: number;
  min: number;
  max: number;
  worseWhen?: 'low' | 'high';
}

export interface Effect {
  field?: string;
  delta?: number;
  finding?: string;
  risk?: string;
  event?: string;
  minutes?: number;
  state?: PatientStateName;
}

export type PatientStateName = 'stable' | 'improving' | 'deteriorating' | 'critical' | 'recovered';

export interface DecisionOption {
  id: string;
  label: string;
  correct: boolean;
  /** Unsafe actions can never score as correct. */
  unsafe?: boolean;
  why: string;
  effects: Effect[];
  escalation?: string;
  debrief?: string;
}

export interface CaseStage {
  id: string;
  atMin: number;
  event: string;
  effects: Effect[];
  requiresDecision?: string;
  minDifficulty?: Difficulty;
}

export interface CaseSource {
  title: string;
  organisation: string;
  version: string;
  url?: string;
  reviewStatus: 'draft' | 'clinical_review' | 'approved';
  reviewer?: string;
  reviewerCredentials?: string;
  reviewDate?: string;
}

export interface CaseTemplate {
  id: string;
  title: string;
  presentation: string;
  source: CaseSource;
  demographics: { ageRange: [number, number]; sexes: string[]; contexts: string[] };
  history: string[];
  risks: string[];
  assessments: string[];
  medications: { name: string; note: string }[];
  vitals: NumericField[];
  labs: NumericField[];
  decisions: DecisionOption[];
  stages: CaseStage[];
  objectives: string[];
  competencyIds: CompetencyId[];
  skillIds: string[];
  lessonIds: string[];
  debrief: { whatHappened: string; whyItMattered: string; whatToPractiseNext: string };
}

export interface CaseInstance {
  id: string;
  templateId: string;
  seed: number;
  difficulty: Difficulty;
  title: string;
  presentation: string;
  demographics: { age: number; sex: string; context: string };
  history: string[];
  risks: string[];
  assessments: string[];
  medications: { name: string; note: string }[];
  vitals: Record<string, { label: string; value: number; unit: string }>;
  labs: Record<string, { label: string; value: number; unit: string }>;
  decisions: DecisionOption[];
  stages: CaseStage[];
  objectives: string[];
  competencyIds: CompetencyId[];
  skillIds: string[];
  lessonIds: string[];
  debrief: CaseTemplate['debrief'];
  source: CaseSource;
  reviewStatus: 'draft' | 'clinical_review' | 'approved';
}

export interface CaseState {
  atMin: number;
  state: PatientStateName;
  vitals: Record<string, number>;
  labs: Record<string, number>;
  findings: string[];
  risks: string[];
  events: string[];
  escalations: string[];
  taken: string[];
}

export interface CaseResolution {
  decision: DecisionOption;
  correct: boolean;
  unsafe: boolean;
  why: string;
  state: CaseState;
  debrief: string;
}

export interface ValidationIssue {
  templateId: string;
  code: string;
  message: string;
}

/** Deterministic PRNG (mulberry32): the same seed always rebuilds the patient. */
export function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const DIFFICULTY_SCALE: Record<Difficulty, number> = {
  foundation: 0.4,
  intermediate: 1,
  advanced: 1.6,
};
const DIFFICULTY_RANK: Record<Difficulty, number> = { foundation: 0, intermediate: 1, advanced: 2 };

function pick<T>(items: T[], random: () => number): T {
  return items[Math.floor(random() * items.length) % items.length];
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function round(value: number): number {
  return Math.round(value * 10) / 10;
}

function valueFor(field: NumericField, difficulty: Difficulty, random: () => number): number {
  const spread = field.variation * DIFFICULTY_SCALE[difficulty];
  const offset = (random() * 2 - 1) * spread;
  const bias =
    field.worseWhen === 'low' ? -spread * 0.35 : field.worseWhen === 'high' ? spread * 0.35 : 0;
  return round(
    clamp(field.base + offset + bias * DIFFICULTY_RANK[difficulty], field.min, field.max),
  );
}

/** Build one concrete case from a template. Pure: same seed, same patient. */
export function generateCase(
  template: CaseTemplate,
  options: { difficulty?: Difficulty; seed?: number } = {},
): CaseInstance {
  const difficulty = options.difficulty ?? 'intermediate';
  const seed = options.seed ?? 1;
  const random = seeded(seed);

  const [ageLow, ageHigh] = template.demographics.ageRange;
  const age = Math.round(ageLow + random() * (ageHigh - ageLow));

  const vitals: CaseInstance['vitals'] = {};
  for (const field of template.vitals) {
    vitals[field.id] = {
      label: field.label,
      unit: field.unit,
      value: valueFor(field, difficulty, random),
    };
  }
  const labs: CaseInstance['labs'] = {};
  for (const field of template.labs) {
    labs[field.id] = {
      label: field.label,
      unit: field.unit,
      value: valueFor(field, difficulty, random),
    };
  }

  const stages = template.stages
    .filter(
      (stage) =>
        !stage.minDifficulty || DIFFICULTY_RANK[difficulty] >= DIFFICULTY_RANK[stage.minDifficulty],
    )
    .slice()
    .sort((a, b) => a.atMin - b.atMin);

  return {
    id: `${template.id}-${difficulty}-${seed}`,
    templateId: template.id,
    seed,
    difficulty,
    title: template.title,
    presentation: template.presentation,
    demographics: {
      age,
      sex: pick(template.demographics.sexes, random),
      context: pick(template.demographics.contexts, random),
    },
    history: template.history,
    risks: template.risks,
    assessments: template.assessments,
    medications: template.medications,
    vitals,
    labs,
    decisions: template.decisions,
    stages,
    objectives: template.objectives,
    competencyIds: template.competencyIds,
    skillIds: template.skillIds,
    lessonIds: template.lessonIds,
    debrief: template.debrief,
    source: template.source,
    reviewStatus: approvalStatus(template.source),
  };
}

/** A case is APPROVED only when a named reviewer with credentials signed it. */
export function approvalStatus(source: CaseSource): 'draft' | 'clinical_review' | 'approved' {
  const reviewed = !!source.reviewer?.trim() && !!source.reviewerCredentials?.trim();
  if (source.reviewStatus === 'approved') return reviewed ? 'approved' : 'draft';
  return source.reviewStatus;
}

export function initialState(instance: CaseInstance): CaseState {
  const vitals: Record<string, number> = {};
  for (const [id, field] of Object.entries(instance.vitals)) vitals[id] = field.value;
  const labs: Record<string, number> = {};
  for (const [id, field] of Object.entries(instance.labs)) labs[id] = field.value;
  return {
    atMin: 0,
    state: 'stable',
    vitals,
    labs,
    findings: [],
    risks: [],
    events: [],
    escalations: [],
    taken: [],
  };
}

function applyEffects(state: CaseState, effects: Effect[]): CaseState {
  const next: CaseState = {
    ...state,
    vitals: { ...state.vitals },
    labs: { ...state.labs },
    findings: [...state.findings],
    risks: [...state.risks],
    events: [...state.events],
    escalations: [...state.escalations],
    taken: [...state.taken],
  };
  for (const effect of effects) {
    if (effect.field && typeof effect.delta === 'number') {
      if (effect.field in next.vitals)
        next.vitals[effect.field] = round(next.vitals[effect.field] + effect.delta);
      else if (effect.field in next.labs)
        next.labs[effect.field] = round(next.labs[effect.field] + effect.delta);
    }
    if (effect.finding) next.findings.push(effect.finding);
    if (effect.risk) next.risks.push(effect.risk);
    if (effect.event) next.events.push(effect.event);
    if (effect.minutes) next.atMin += effect.minutes;
    if (effect.state) next.state = effect.state;
  }
  return next;
}

function fireStages(instance: CaseInstance, state: CaseState): CaseState {
  let next = state;
  for (const stage of instance.stages) {
    if (stage.requiresDecision && !next.taken.includes(stage.requiresDecision)) continue;
    if (stage.atMin > next.atMin) continue;
    if (next.events.includes(stage.event)) continue;
    next = applyEffects(next, [...stage.effects, { event: stage.event }]);
  }
  return next;
}

/**
 * Apply a decision. Unsafe actions are never correct, whatever the template says,
 * and a decision the template does not contain cannot be taken.
 */
export function resolveDecision(
  instance: CaseInstance,
  state: CaseState,
  decisionId: string,
): CaseResolution | null {
  const decision = instance.decisions.find((item) => item.id === decisionId);
  if (!decision) return null;
  const unsafe = decision.unsafe === true;
  const correct = decision.correct && !unsafe;
  let next = applyEffects(state, decision.effects);
  next.taken.push(decision.id);
  if (decision.escalation) next.escalations.push(decision.escalation);
  next = fireStages(instance, next);
  return {
    decision,
    correct,
    unsafe,
    why: decision.why,
    state: next,
    debrief: decision.debrief ?? decision.why,
  };
}

/** Advance the clock without a decision — deterioration continues on its own. */
export function advance(instance: CaseInstance, state: CaseState, minutes: number): CaseState {
  return fireStages(instance, applyEffects(state, [{ minutes }]));
}

/** Deterministic authoring checks: what stops unsafe scoring and unreviewed approval. */
export function validateTemplate(template: CaseTemplate): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const add = (code: string, message: string) =>
    issues.push({ templateId: template.id, code, message });

  if (!template.decisions.length) add('no-decisions', 'A case needs at least one decision.');
  if (!template.competencyIds.length)
    add('no-competencies', 'A case must map to at least one competency.');
  if (!template.objectives.length)
    add('no-objectives', 'A case must state its assessment objectives.');
  if (!template.lessonIds.length && !template.skillIds.length)
    add('no-content-mapping', 'A case must map to a lesson or a skill.');
  if (
    !template.debrief.whatHappened ||
    !template.debrief.whyItMattered ||
    !template.debrief.whatToPractiseNext
  )
    add(
      'no-debrief',
      'The debrief needs what happened, why it mattered and what to practise next.',
    );

  const ids = new Set<string>();
  for (const decision of template.decisions) {
    if (ids.has(decision.id)) add('duplicate-decision', `Decision ${decision.id} appears twice.`);
    ids.add(decision.id);
    if (decision.correct && decision.unsafe)
      add(
        'unsafe-scored-correct',
        `Decision ${decision.id} is marked unsafe and correct; an unsafe action cannot score as correct.`,
      );
    if (!decision.why.trim())
      add('decision-without-rationale', `Decision ${decision.id} has no clinical rationale.`);
    if (!decision.effects.length && !decision.escalation)
      add(
        'decision-without-consequence',
        `Decision ${decision.id} changes nothing; every decision needs a consequence.`,
      );
    if (decision.escalation && !template.stages.some((stage) => stage.id === decision.escalation))
      add(
        'broken-escalation',
        `Decision ${decision.id} opens escalation ${decision.escalation}, which no stage defines.`,
      );
  }

  if (!template.decisions.some((decision) => decision.correct && !decision.unsafe))
    add('no-correct-path', 'A case needs at least one correct decision.');
  if (!template.decisions.some((decision) => decision.unsafe))
    add('no-unsafe-path', 'A case needs at least one unsafe action so the safety rule is tested.');

  const checkField = (field: NumericField, kind: string) => {
    if (field.min > field.max) add('bad-band', `${kind} ${field.id} has min above max.`);
    if (field.base < field.min || field.base > field.max)
      add('base-outside-band', `${kind} ${field.id} has a base value outside its own band.`);
    if (field.variation < 0)
      add('negative-variation', `${kind} ${field.id} has a negative variation.`);
    if (field.variation > (field.max - field.min) / 2)
      add('variation-exceeds-band', `${kind} ${field.id} can vary beyond its clinical band.`);
  };
  template.vitals.forEach((field) => checkField(field, 'Vital sign'));
  template.labs.forEach((field) => checkField(field, 'Lab'));

  let lastMin = -1;
  for (const stage of template.stages) {
    if (stage.atMin < lastMin)
      add('stages-unordered', `Stage ${stage.id} fires before the stage above it.`);
    lastMin = stage.atMin;
    if (stage.requiresDecision && !ids.has(stage.requiresDecision))
      add(
        'stage-unknown-decision',
        `Stage ${stage.id} waits for decision ${stage.requiresDecision}, which does not exist.`,
      );
    if (!stage.effects.length)
      add('stage-without-effect', `Stage ${stage.id} fires but changes nothing.`);
  }

  if (!template.source.title || !template.source.organisation)
    add('missing-source', 'A case needs a source title and organisation.');
  if (
    template.source.reviewStatus === 'approved' &&
    (!template.source.reviewer || !template.source.reviewerCredentials)
  )
    add(
      'approval-without-reviewer',
      'A case cannot be approved without a named reviewer and their credentials.',
    );
  if (template.competencyIds.some((id) => !COMPETENCY_IDS.includes(id)))
    add('unknown-competency', 'A case maps to a competency that does not exist.');

  return issues;
}

/** A template is publishable only when it validates and a reviewer signed it. */
export function publishable(template: CaseTemplate): {
  ok: boolean;
  issues: ValidationIssue[];
  status: 'draft' | 'clinical_review' | 'approved';
} {
  const issues = validateTemplate(template);
  const status = approvalStatus(template.source);
  return { ok: issues.length === 0 && status === 'approved', issues, status };
}

/** The end-of-case debrief, answered from the case's own record. */
export function caseDebrief(instance: CaseInstance, state: CaseState) {
  const unsafeTaken = state.taken.filter(
    (id) => instance.decisions.find((d) => d.id === id)?.unsafe,
  );
  const correctTaken = state.taken.filter((id) => {
    const decision = instance.decisions.find((d) => d.id === id);
    return decision?.correct && !decision.unsafe;
  });
  return {
    whatHappened: `${state.taken.length} decisions over ${state.atMin} minutes; the patient ended ${state.state}. ${instance.debrief.whatHappened}`,
    whyItMattered: instance.debrief.whyItMattered,
    riskCreated: state.risks.length ? state.risks.join('; ') : 'No avoidable risk was created.',
    improve: unsafeTaken.length
      ? instance.decisions
          .filter((d) => unsafeTaken.includes(d.id))
          .map((d) => `${d.label}: ${d.why}`)
          .join(' ')
      : correctTaken.length
        ? 'The decisions taken were the right ones; keep the same reasoning under time pressure.'
        : 'No decision was recorded, so there is nothing to debrief yet.',
    practiseNext: instance.debrief.whatToPractiseNext,
  };
}

/**
 * Score a played case. The denominator is the number of safe correct decisions
 * the case contains, and every unsafe decision taken subtracts: an unsafe action
 * can never lift the score, only lower it.
 */
export function caseOutcome(instance: CaseInstance, state: CaseState) {
  const taken = state.taken
    .map((id) => instance.decisions.find((decision) => decision.id === id))
    .filter((decision): decision is DecisionOption => !!decision);
  const safeCorrect = instance.decisions.filter(
    (decision) => decision.correct && !decision.unsafe,
  ).length;
  const correct = taken.filter((decision) => decision.correct && !decision.unsafe).length;
  const unsafe = taken.filter((decision) => decision.unsafe).length;
  const raw = safeCorrect ? (correct / safeCorrect) * 100 - unsafe * 25 : 0;
  return {
    score: Math.max(0, Math.min(100, Math.round(raw))),
    correct,
    unsafe,
    total: safeCorrect,
    endState: state.state,
    minutes: state.atMin,
    competencyIds: instance.competencyIds,
  };
}
