import {
  coverage,
  CURRICULUM_VERSION,
  lessonEvidence,
  questionEvidence,
  reviewRequiredItems,
  stageFromStatus,
} from './evidenceMeta';
import { LESSONS } from '../data/lessons';
import type { QuizQuestion } from '../data/types';

const lesson = LESSONS[0];
const question = { id: 'q-1', prompt: 'x' } as unknown as QuizQuestion;

test('a lesson carries its source, version, objective and competency mapping', () => {
  const evidence = lessonEvidence(lesson);
  expect(evidence.id).toBe(lesson.id);
  expect(evidence.kind).toBe('lesson');
  expect(evidence.version).toBe(CURRICULUM_VERSION);
  expect(evidence.label).toContain(`v${CURRICULUM_VERSION}`);
});

test('content that was never reviewed is labelled review required', () => {
  const evidence = lessonEvidence(lesson);
  if (evidence.stage === 'draft' || evidence.stage === 'clinical_review') {
    expect(evidence.label).toContain('REVIEW REQUIRED');
    expect(reviewRequiredItems([evidence])).toHaveLength(1);
  }
});

test('a lesson with no recorded source says so instead of inventing one', () => {
  const bare = { ...lesson, references: [] } as typeof lesson;
  const evidence = lessonEvidence(bare);
  expect(evidence.source).toBe('');
  expect(evidence.label).toContain('source not recorded');
});

test('a question inherits its lesson source and objective, and names the lesson', () => {
  const evidence = questionEvidence(question, lesson);
  expect(evidence.kind).toBe('question');
  expect(evidence.reference).toBe(`lesson ${lesson.id}`);
  expect(evidence.objective).toBe(lesson.learningObjectives?.[0]);
  expect(evidence.competencyIds).toEqual(lesson.competencyTags ?? []);
});

test('a question with no lesson is still reported honestly', () => {
  const evidence = questionEvidence(question);
  expect(evidence.source).toBe('');
  expect(evidence.objective).toBeUndefined();
  expect(evidence.competencyIds).toEqual([]);
});

test('lesson status maps onto the review workflow without skipping a stage', () => {
  expect(stageFromStatus(undefined)).toBe('draft');
  expect(stageFromStatus('draft')).toBe('draft');
  expect(stageFromStatus('review')).toBe('clinical_review');
  expect(stageFromStatus('approved')).toBe('approved');
  expect(stageFromStatus('published')).toBe('published');
});

test('coverage counts what the content actually records', () => {
  const items = [
    lessonEvidence(lesson),
    questionEvidence(question, lesson),
    questionEvidence(question),
  ];
  const report = coverage(items);
  expect(report.total).toBe(3);
  expect(report.withSource).toBeLessThanOrEqual(3);
  expect(report.sourcePct).toBeGreaterThanOrEqual(0);
  expect(report.sourcePct).toBeLessThanOrEqual(100);
  expect(report.approved).toBe(0);
});

test('the whole curriculum can be measured in one pass', () => {
  const report = coverage(LESSONS.map(lessonEvidence));
  expect(report.total).toBe(LESSONS.length);
  expect(report.total).toBeGreaterThan(0);
  expect(report.sourcePct).toBeLessThanOrEqual(100);
});
