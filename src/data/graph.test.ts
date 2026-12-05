import { buildGraph, nodesFor, recommendFor, remediationPath, resetGraph } from './graph';
import { COMPETENCY_IDS } from '../engine/competency';

beforeEach(() => resetGraph());

test('the graph holds every competency plus content nodes', () => {
  const graph = buildGraph();
  const competencyNodes = graph.nodes.filter((node) => node.kind === 'competency');
  expect(competencyNodes.length).toBe(COMPETENCY_IDS.length);
  expect(graph.nodes.some((node) => node.kind === 'lesson')).toBe(true);
  expect(graph.nodes.some((node) => node.kind === 'question-set')).toBe(true);
  expect(graph.nodes.some((node) => node.kind === 'skill')).toBe(true);
  expect(graph.nodes.some((node) => node.kind === 'scenario')).toBe(true);
});

test('nodes are keyed by stable ids, not titles', () => {
  const graph = buildGraph();
  expect(graph.byId.has('skill-medication-rights')).toBe(true);
  expect(graph.byId.has('vp-sepsis')).toBe(true);
  expect(graph.byId.has('Medication administration — the rights')).toBe(false);
});

test('medication safety links to its skill, its lessons and its questions', () => {
  const nodes = nodesFor('medication-safety');
  expect(nodes.some((node) => node.id === 'skill-medication-rights')).toBe(true);
  expect(nodes.some((node) => node.kind === 'lesson')).toBe(true);
  expect(nodes.some((node) => node.kind === 'question-set')).toBe(true);
});

test('a remediation path starts with a lesson and ends with reassessment', () => {
  const path = remediationPath('infection-control');
  expect(path[0].kind).toBe('lesson');
  expect(path[path.length - 1].label).toBe('Reassess');
  expect(path.length).toBeGreaterThanOrEqual(2);
});

test('recommendations explain why and give steps', () => {
  const recs = recommendFor([
    { id: 'medication-safety', mastery: 42, title: 'Medication safety', reasons: ['2 results below 60% — this is what pulls the score down.'] },
  ]);
  expect(recs.length).toBe(1);
  expect(recs[0].why).toContain('42%');
  expect(recs[0].steps.length).toBeGreaterThan(1);
});
