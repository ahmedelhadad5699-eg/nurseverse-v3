// AI Orchestrator — Phase 6 (F).
//
// One experience, several specialists. The orchestrator reads the question, picks
// the agent whose instructions fit it, looks at the learner's own competency
// state, and returns a plan the tutor screen renders as next steps: answer,
// lesson, practice, skill, simulation, reassess.
//
// It never invents content: every step it proposes points at a real node in the
// knowledge graph.

import { AGENTS, routeAgent, type AgentId } from './agents';
import { competenciesForText, type CompetencyId } from '../engine/competency';
import type { CompetencyEvidenceState } from '../engine/evidence';
import { contentForText, nodesFor, remediationPath } from '../data/graph';

export type OrchestratorStepKind =
  'answer' | 'lesson' | 'practice' | 'skill' | 'simulation' | 'reassess';

export interface OrchestratorStep {
  kind: OrchestratorStepKind;
  label: string;
  id?: string;
}

export interface OrchestratorPlan {
  primaryAgent: AgentId;
  supportingAgents: AgentId[];
  competencyIds: CompetencyId[];
  /** Why these agents and steps were chosen. */
  reason: string;
  steps: OrchestratorStep[];
}

export interface LearnerSnapshot {
  states: CompetencyEvidenceState[];
}

/** Agents that name a competency in their profile, in a stable order. */
function agentsFor(competencyId: CompetencyId): AgentId[] {
  return AGENTS.filter((agent) => (agent.competencyIds ?? []).includes(competencyId)).map(
    (agent) => agent.id,
  );
}

export function planFor(question: string, learner?: LearnerSnapshot): OrchestratorPlan {
  const primaryAgent = routeAgent(question);
  const competencyIds = competenciesForText(question);
  const supportingAgents: AgentId[] = [];
  const steps: OrchestratorStep[] = [
    { kind: 'answer', label: 'Answer from approved content', id: primaryAgent },
  ];

  const reasons: string[] = [];

  for (const competencyId of competencyIds) {
    for (const agentId of agentsFor(competencyId)) {
      if (agentId !== primaryAgent && !supportingAgents.includes(agentId))
        supportingAgents.push(agentId);
    }
  }

  const weak = competencyIds
    .map((id) => learner?.states.find((state) => state.id === id))
    .filter(
      (state): state is CompetencyEvidenceState =>
        !!state && state.scoredCount > 0 && state.mastery < 60,
    );

  if (competencyIds.length === 0) {
    const related = contentForText(question);
    if (related.length > 0) {
      reasons.push(
        'No competency was named, so the plan follows the content the question matches.',
      );
      for (const node of related.slice(0, 2)) {
        steps.push({
          kind: node.kind === 'lesson' ? 'lesson' : 'practice',
          label: node.label,
          id: node.id,
        });
      }
    } else {
      reasons.push('No competency or matching content was found, so the answer stands alone.');
    }
  } else if (weak.length === 0) {
    reasons.push(
      learner
        ? 'Your evidence in this area is above the mastery bar, so the plan stays short: answer, then one practice set to keep it current.'
        : 'This is a first pass on the topic, so the plan starts with the lesson behind the answer.',
    );
    const first = competencyIds[0];
    const lesson = nodesFor(first).find((node) => node.kind === 'lesson');
    const practice = nodesFor(first).find((node) => node.kind === 'question-set');
    if (lesson) steps.push({ kind: 'lesson', label: lesson.label, id: lesson.id });
    if (practice) steps.push({ kind: 'practice', label: practice.label, id: practice.id });
  } else {
    for (const state of weak) {
      reasons.push(`${state.title} sits at ${state.mastery}% with real evidence behind it.`);
      for (const step of remediationPath(state.id)) {
        if (step.label === 'Reassess') {
          steps.push({
            kind: 'reassess',
            label: `Reassess ${state.title.toLowerCase()} with a fresh set`,
            id: step.id,
          });
        } else {
          steps.push({
            kind:
              step.kind === 'question-set'
                ? 'practice'
                : step.kind === 'scenario'
                  ? 'simulation'
                  : step.kind,
            label: step.label,
            id: step.id,
          });
        }
      }
    }
  }

  return { primaryAgent, supportingAgents, competencyIds, reason: reasons.join(' '), steps };
}
