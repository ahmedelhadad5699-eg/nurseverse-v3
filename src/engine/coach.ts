// AI Clinical Coach — Phase 7B.
//
// The coach reads what the learner actually did (the evidence store) and says
// three things the analytics screen does not: what keeps going wrong, what kind
// of problem it is, and what to practise next. It sits above the tutor and the
// orchestrator and never invents content: every recommendation points at a real
// lesson, question set, skill or scenario, and every statement about the learner
// is derived from a recorded result.
//
// Two rules that matter:
//   1. A gap is classified from evidence, not from a hunch. Knowledge problems
//      come from wrong answers; reasoning, prioritisation, safety, communication
//      and documentation problems come from the activity that can show them
//      (simulation, hospital shift, skills lab) — and only when the evidence is
//      weak enough to say so.
//   2. Coaching is mode-aware. During a timed assessment the coach says nothing
//      about the questions; after it, the debrief is available in full.

import { COMPETENCIES, type CompetencyId } from './competency';
import { SOURCE_LABELS, stateFor, type EvidenceRecord, type EvidenceSource } from './evidence';

export type GapKind =
  | 'knowledge'
  | 'clinical-reasoning'
  | 'prioritisation'
  | 'safety'
  | 'communication'
  | 'documentation';

export const GAP_LABELS: Record<GapKind, string> = {
  knowledge: 'Knowledge gap',
  'clinical-reasoning': 'Clinical reasoning',
  prioritisation: 'Prioritisation',
  safety: 'Safety',
  communication: 'Communication',
  documentation: 'Documentation',
};

/**
 * Which gap a weak competency most likely represents, and which activity can
 * show it. This is a mapping of competencies and sources to gap kinds — product
 * metadata, not clinical logic: it decides what to practise, never what is true
 * about a patient.
 */
const GAP_BY_COMPETENCY: Record<CompetencyId, GapKind> = {
  assessment: 'clinical-reasoning',
  'clinical-judgment': 'clinical-reasoning',
  'patient-safety': 'safety',
  'infection-control': 'safety',
  'medication-safety': 'safety',
  'emergency-response': 'prioritisation',
  communication: 'communication',
  'patient-education': 'communication',
};

/** Activities whose results can distinguish a reasoning problem from recall. */
const REASONING_SOURCES: EvidenceSource[] = ['simulation', 'hospital'];

export interface ErrorPattern {
  competencyId: CompetencyId;
  title: string;
  kind: GapKind;
  /** Mean score across the evidence behind it, 0-100. */
  score: number;
  evidenceCount: number;
  sources: EvidenceSource[];
  /** True when the same source has produced a weak result more than once. */
  recurring: boolean;
  /** One line the learner can act on. */
  detail: string;
}

export interface CoachAnalysis {
  patterns: ErrorPattern[];
  strengths: { competencyId: CompetencyId; title: string; score: number }[];
  /** The single gap to work on first, when there is one. */
  focus: ErrorPattern | null;
  /** Plain-language summary of what the evidence supports. */
  summary: string;
}

const WEAK = 60;

/**
 * Find what keeps going wrong. A pattern needs at least one scored result and a
 * score under the bar; "recurring" needs two results from the same activity
 * family, because one bad run is not a pattern.
 */
export function analyseEvidence(
  records: readonly EvidenceRecord[],
  nowISO = new Date().toISOString(),
): CoachAnalysis {
  const patterns: ErrorPattern[] = [];
  const strengths: CoachAnalysis['strengths'] = [];

  for (const definition of COMPETENCIES) {
    const state = stateFor(definition.id, records, nowISO);
    if (state.scoredCount === 0) continue;
    if (state.mastery >= 80) {
      strengths.push({
        competencyId: definition.id,
        title: definition.title,
        score: state.mastery,
      });
      continue;
    }
    if (state.mastery >= WEAK) continue;

    const mine = records.filter(
      (record) => record.competencyId === definition.id && record.weight > 0,
    );
    const sources = [...new Set(mine.map((record) => record.source))];
    const reasoning = mine.some((record) => REASONING_SOURCES.includes(record.source));
    const repeated = sources.some(
      (source) => mine.filter((record) => record.source === source).length > 1,
    );
    // A weak result from a simulation or a shift is a reasoning/prioritisation
    // problem; the same score from questions is a knowledge problem. When both
    // are present the activity that shows reasoning wins, because it is the
    // harder evidence.
    const kind = reasoning ? GAP_BY_COMPETENCY[definition.id] : 'knowledge';
    patterns.push({
      competencyId: definition.id,
      title: definition.title,
      kind,
      score: state.mastery,
      evidenceCount: state.scoredCount,
      sources,
      recurring: repeated,
      detail: `${definition.title} sits at ${state.mastery}% across ${state.scoredCount} scored ${
        state.scoredCount === 1 ? 'result' : 'results'
      } from ${sources.map((source) => SOURCE_LABELS[source]).join(', ') || 'no recorded activity'}. ${
        kind === 'knowledge'
          ? 'The evidence is question practice, so start with recall and explanation.'
          : `The evidence comes from ${sources.map((source) => SOURCE_LABELS[source]).join(', ')}, so work on the decisions themselves, not the facts.`
      }${repeated ? ' The same activity has produced a weak result more than once.' : ''}`,
    });
  }

  patterns.sort((a, b) => a.score - b.score);
  const focus = patterns[0] ?? null;
  const summary =
    patterns.length === 0
      ? strengths.length === 0
        ? 'There is not enough evidence yet for a coaching plan. One practice set or one skill run starts it.'
        : `No weak area stands out. ${strengths.length} ${strengths.length === 1 ? 'competency is' : 'competencies are'} at 80% or above; keep them current with one practice set.`
      : `${patterns.length} ${patterns.length === 1 ? 'competency needs' : 'competencies need'} work. Start with ${focus?.title} (${focus?.score}%) — ${focus?.kind === 'knowledge' ? 'a knowledge gap' : `a ${GAP_LABELS[focus!.kind].toLowerCase()} gap`}.`;

  return { patterns, strengths, focus, summary };
}

/* ------------------------------------------------------------------ */
/* Debrief — after a simulation or a shift                              */
/* ------------------------------------------------------------------ */

export interface RunDecision {
  /** What the learner did, in their own case's words. */
  label: string;
  /** Whether the case data scores it as the right action. */
  correct: boolean;
  /** The consequence the case produced, when it produced one. */
  consequence?: string;
  /** The risk the case says this action creates. */
  risk?: string;
  /** The case's own explanation, shown after the run. */
  rationale?: string;
}

export interface RunSummary {
  kind: 'simulation' | 'hospital';
  title: string;
  decisions: RunDecision[];
  /** 0-100. */
  score: number;
  /** Case-defined competency mapping, so the debrief ties to the right area. */
  competencyIds?: CompetencyId[];
}

export interface Debrief {
  whatHappened: string;
  whyItMattered: string;
  risk: string;
  improve: string;
  practiceNext: string;
  /** True when the run went well enough that the debrief is mostly reassurance. */
  clean: boolean;
}

/**
 * Build the five-part debrief the brief asks for. Every sentence comes from the
 * case's own decision data: the engine composes, it does not author clinical
 * judgement.
 */
export function debriefFor(run: RunSummary): Debrief {
  const total = run.decisions.length;
  const wrong = run.decisions.filter((decision) => !decision.correct);
  const clean = wrong.length === 0 && run.score >= 80;
  const firstWrong = wrong[0];

  const whatHappened =
    total === 0
      ? `You completed ${run.title} without recording a decision.`
      : `You made ${total} ${total === 1 ? 'decision' : 'decisions'} in ${run.title} and scored ${Math.round(run.score)}%. ${
          wrong.length === 0
            ? 'Every recorded decision matched the case.'
            : `${wrong.length} did not match the case.`
        }`;

  const whyItMattered = firstWrong
    ? `The decision that mattered most was "${firstWrong.label}". ${firstWrong.rationale ?? 'The case scores it as the wrong action.'}`
    : `The sequence held together: each action followed from what the patient was doing at the time.`;

  const risk = firstWrong
    ? (firstWrong.risk ??
      firstWrong.consequence ??
      'The case records a worse patient state after that action.')
    : 'No avoidable risk was created in this run.';

  const improve = firstWrong
    ? `Next time, before "${firstWrong.label}", reassess and say out loud what you expect to change. ${
        firstWrong.consequence ? `The case showed: ${firstWrong.consequence}` : ''
      }`.trim()
    : 'Keep the same structure, and narrate your reasoning so a colleague could follow it.';

  const competency = run.competencyIds?.[0];
  const title = competency ? COMPETENCIES.find((item) => item.id === competency)?.title : undefined;
  const practiceNext = title
    ? `Practise ${title.toLowerCase()} with a fresh case, then reassess with a question set on the same topic.`
    : 'Practise a fresh case in the same area, then reassess with a question set on the same topic.';

  return { whatHappened, whyItMattered, risk, improve, practiceNext, clean };
}

/* ------------------------------------------------------------------ */
/* Mode rules                                                          */
/* ------------------------------------------------------------------ */

export type CoachingMode = 'study' | 'practice' | 'timed-exam' | 'simulation' | 'hospital';

/**
 * Whether the coach may speak during an activity. A timed assessment forbids
 * coaching outright: an answer that arrives mid-exam is a leaked answer.
 */
export function coachingAllowed(mode: CoachingMode): boolean {
  return mode !== 'timed-exam';
}

export interface CoachMessage {
  allowed: boolean;
  text: string;
}

/** What the coach says in a given mode, before and during an activity. */
export function coachMessage(mode: CoachingMode, analysis: CoachAnalysis): CoachMessage {
  if (!coachingAllowed(mode)) {
    return {
      allowed: false,
      text: 'Coaching is off during a timed assessment. Your debrief and plan open as soon as it is submitted.',
    };
  }
  if (mode === 'simulation' || mode === 'hospital') {
    return {
      allowed: true,
      text: 'Coaching stays out of the way until the run ends; the debrief follows the last decision.',
    };
  }
  return { allowed: true, text: analysis.summary };
}

/* ------------------------------------------------------------------ */
/* Remediation plan                                                    */
/* ------------------------------------------------------------------ */

export interface PlanStep {
  kind: 'lesson' | 'practice' | 'skill' | 'simulation' | 'reassess';
  label: string;
  id?: string;
  why: string;
}

/**
 * Turn the focus pattern into the loop the brief asks for:
 * performance → weakness → lesson → questions → skill → simulation → reassess.
 * The content ids come from the graph; this function only orders them.
 */
export function remediationPlan(
  analysis: CoachAnalysis,
  pathFor: (competencyId: CompetencyId) => { kind: string; label: string; id: string }[],
): PlanStep[] {
  const focus = analysis.focus;
  if (!focus) return [];
  const steps: PlanStep[] = [];
  for (const node of pathFor(focus.competencyId)) {
    const kind: PlanStep['kind'] =
      node.kind === 'question-set'
        ? 'practice'
        : node.kind === 'scenario'
          ? 'simulation'
          : node.kind === 'reassess'
            ? 'reassess'
            : node.kind === 'skill'
              ? 'skill'
              : 'lesson';
    steps.push({
      kind,
      label: node.label,
      id: node.id,
      why: `${focus.title} is at ${focus.score}% — this is the ${kind} that addresses it.`,
    });
  }
  return steps;
}
