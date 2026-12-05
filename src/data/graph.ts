// Knowledge graph — Phase 6 (E).
//
// Explicit relationships between lessons, question sets, competencies, skills
// and scenarios, all keyed by stable ids (never titles). Built from the content
// index plus the competency mappings, so it costs one pass over metadata and no
// lesson bodies. The remediation path is what turns a weak competency into a
// concrete next action.

import { LESSON_INDEX, QUIZ_INDEX } from './catalog-index';
import { COMPETENCIES, competenciesForLessonId, competenciesForSet, type CompetencyId } from '../engine/competency';
import { SKILLS } from './skills';
import { SCENARIOS, scenarioCompetencies } from './scenarios';

export type GraphNodeKind = 'lesson' | 'question-set' | 'skill' | 'scenario' | 'competency';

export interface GraphNode {
  id: string;
  kind: GraphNodeKind;
  label: string;
  level?: number;
  competencyIds: CompetencyId[];
}

export interface KnowledgeGraph {
  nodes: GraphNode[];
  byId: Map<string, GraphNode>;
  byCompetency: Map<CompetencyId, GraphNode[]>;
}

function addTo(map: Map<CompetencyId, GraphNode[]>, key: CompetencyId, node: GraphNode): void {
  const list = map.get(key) ?? [];
  list.push(node);
  map.set(key, list);
}

export function buildGraph(): KnowledgeGraph {
  const nodes: GraphNode[] = [];
  const byCompetency = new Map<CompetencyId, GraphNode[]>();

  for (const competency of COMPETENCIES) {
    const node: GraphNode = { id: competency.id, kind: 'competency', label: competency.title, competencyIds: [competency.id] };
    nodes.push(node);
    addTo(byCompetency, competency.id, node);
  }

  for (const lesson of LESSON_INDEX) {
    const competencyIds = competenciesForLessonId(lesson.id);
    if (competencyIds.length === 0) continue;
    const node: GraphNode = { id: lesson.id, kind: 'lesson', label: lesson.title, level: lesson.level, competencyIds };
    nodes.push(node);
    for (const id of competencyIds) addTo(byCompetency, id, node);
  }

  for (const quiz of QUIZ_INDEX) {
    const competencyIds = competenciesForSet(quiz.id);
    if (competencyIds.length === 0) continue;
    const node: GraphNode = { id: quiz.id, kind: 'question-set', label: quiz.title, level: quiz.level, competencyIds };
    nodes.push(node);
    for (const id of competencyIds) addTo(byCompetency, id, node);
  }

  for (const skill of SKILLS) {
    const competencyIds = skill.competencyIds.filter((id): id is CompetencyId =>
      COMPETENCIES.some((competency) => competency.id === id),
    );
    const node: GraphNode = { id: skill.id, kind: 'skill', label: skill.title, competencyIds };
    nodes.push(node);
    for (const id of competencyIds) addTo(byCompetency, id, node);
  }

  for (const scenario of SCENARIOS) {
    const competencyIds = scenarioCompetencies(scenario);
    const node: GraphNode = { id: scenario.id, kind: 'scenario', label: scenario.title, competencyIds };
    nodes.push(node);
    for (const id of competencyIds) addTo(byCompetency, id, node);
  }

  const byId = new Map(nodes.map((node) => [node.id, node]));
  return { nodes, byId, byCompetency };
}

let cached: KnowledgeGraph | null = null;

/** Cached graph; call resetGraph() in tests that change content. */
export function graph(): KnowledgeGraph {
  if (!cached) cached = buildGraph();
  return cached;
}

export function resetGraph(): void {
  cached = null;
}

export function nodesFor(competencyId: CompetencyId): GraphNode[] {
  return graph().byCompetency.get(competencyId) ?? [];
}

export type RecommendationKind = 'lesson' | 'question-set' | 'skill' | 'scenario';

export interface RecommendationStep {
  kind: RecommendationKind;
  id: string;
  label: string;
  /** What the learner does with it. */
  action: string;
}

export interface Recommendation {
  competencyId: CompetencyId;
  title: string;
  mastery: number;
  /** Why this competency is on the list. */
  why: string;
  steps: RecommendationStep[];
}

function firstOf(kind: GraphNodeKind, competencyId: CompetencyId, lowestLevel = true): GraphNode | undefined {
  const matches = nodesFor(competencyId).filter((node) => node.kind === kind);
  if (!matches.length) return undefined;
  if (!lowestLevel) return matches[0];
  return [...matches].sort((a, b) => (a.level ?? 99) - (b.level ?? 99))[0];
}

/** Lesson → practice → skill → simulation → reassess, from what actually exists. */
export function remediationPath(competencyId: CompetencyId): RecommendationStep[] {
  const steps: RecommendationStep[] = [];
  const lesson = firstOf('lesson', competencyId);
  const questions = firstOf('question-set', competencyId);
  const skill = firstOf('skill', competencyId, false);
  const scenario = firstOf('scenario', competencyId, false);
  if (lesson) steps.push({ kind: 'lesson', id: lesson.id, label: lesson.label, action: 'Read the lesson' });
  if (questions) steps.push({ kind: 'question-set', id: questions.id, label: questions.label, action: 'Practise the questions' });
  if (skill) steps.push({ kind: 'skill', id: skill.id, label: skill.label, action: 'Run the skill checklist' });
  if (scenario) steps.push({ kind: 'scenario', id: scenario.id, label: scenario.label, action: 'Run the simulation' });
  steps.push({
    kind: 'question-set',
    id: questions?.id ?? lesson?.id ?? competencyId,
    label: 'Reassess',
    action: 'Reassess with a fresh set',
  });
  return steps;
}

export function recommendFor(
  weak: { id: CompetencyId; mastery: number; title: string; reasons: string[] }[],
): Recommendation[] {
  return weak.map((item) => ({
    competencyId: item.id,
    title: item.title,
    mastery: item.mastery,
    why: `${item.title} is at ${item.mastery}% with evidence behind it. ${
      item.reasons.find((reason) => reason.includes('below 60%')) ?? 'Recent results sit under the mastery bar.'
    }`,
    steps: remediationPath(item.id),
  }));
}

const WORD = /[a-z0-9]{4,}/g;

function words(text: string): Set<string> {
  return new Set((text.toLowerCase().match(WORD) ?? []).filter((word) => word.length > 3));
}

/**
 * Content nodes whose label shares words with free text. Used when a question
 * names no competency, so the tutor can still point at a real lesson.
 */
export function contentForText(text: string, kinds: GraphNodeKind[] = ['lesson', 'question-set']): GraphNode[] {
  const wanted = words(text);
  if (wanted.size === 0) return [];
  const scored = graph()
    .nodes.filter((node) => kinds.includes(node.kind))
    .map((node) => {
      const labelWords = words(node.label);
      let overlap = 0;
      for (const word of wanted) if (labelWords.has(word)) overlap += 1;
      return { node, overlap };
    })
    .filter((entry) => entry.overlap > 0)
    .sort((a, b) => b.overlap - a.overlap);
  return scored.slice(0, 3).map((entry) => entry.node);
}
