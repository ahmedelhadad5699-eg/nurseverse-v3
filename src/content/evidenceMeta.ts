// Evidence metadata for curriculum content — Phase 6.5.
//
// Every lesson and every question carries the same seven facts: source,
// reference, version, review status, reviewer, review date, learning objective
// and competency mapping. Content that predates the review workflow has none of
// these recorded, and the honest answer is not to invent them: it is to say so.
// A lesson with no source reads "Source not recorded. Treat as unreviewed."
// and every unapproved item is labelled REVIEW REQUIRED.
import type { Lesson, QuizQuestion } from '../data/types';
import { REVIEW_REQUIRED_LABEL, type ClinicalStage } from '../engine/clinicalReview';

export type ContentKind = 'lesson' | 'question';

export interface ContentEvidence {
  id: string;
  kind: ContentKind;
  /** Where the clinical facts come from; empty means it was never recorded. */
  source: string;
  reference?: string;
  version: string;
  stage: ClinicalStage;
  reviewer?: string;
  reviewDate?: string;
  objective?: string;
  competencyIds: string[];
  /** One line for a card or a review queue row. */
  label: string;
}

/** Version of the curriculum content as a whole, bumped with the content set. */
export const CURRICULUM_VERSION = '1.0.0';

/** Status on the lesson record mapped onto the review workflow. */
export function stageFromStatus(status?: string): ClinicalStage {
  switch (status) {
    case 'approved':
      return 'approved';
    case 'published':
      return 'published';
    case 'review':
      return 'clinical_review';
    default:
      return 'draft';
  }
}

function labelFor(evidence: Omit<ContentEvidence, 'label'>): string {
  const base = evidence.stage === 'approved' || evidence.stage === 'published'
    ? `${evidence.stage} v${evidence.version}`
    : `${REVIEW_REQUIRED_LABEL} · ${evidence.stage} v${evidence.version}`;
  return evidence.source ? `${base} · source: ${evidence.source}` : `${base} · source not recorded`;
}

export function lessonEvidence(lesson: Lesson): ContentEvidence {
  const stage = stageFromStatus(lesson.status);
  const draft: Omit<ContentEvidence, 'label'> = {
    id: lesson.id,
    kind: 'lesson',
    source: (lesson.references?.[0] ?? '').trim(),
    reference: lesson.references?.[1],
    version: CURRICULUM_VERSION,
    stage,
    objective: lesson.learningObjectives?.[0],
    competencyIds: [...(lesson.competencyTags ?? [])],
  };
  return { ...draft, label: labelFor(draft) };
}

export function questionEvidence(question: QuizQuestion, lesson?: Lesson): ContentEvidence {
  const draft: Omit<ContentEvidence, 'label'> = {
    id: question.id,
    kind: 'question',
    source: (lesson?.references?.[0] ?? '').trim(),
    reference: lesson ? `lesson ${lesson.id}` : undefined,
    version: CURRICULUM_VERSION,
    stage: stageFromStatus(lesson?.status),
    objective: lesson?.learningObjectives?.[0],
    competencyIds: [...(lesson?.competencyTags ?? [])],
  };
  return { ...draft, label: labelFor(draft) };
}

export interface Coverage {
  total: number;
  withSource: number;
  withObjective: number;
  withCompetency: number;
  approved: number;
  /** 0-100, share of items that record a source. */
  sourcePct: number;
}

/** How much of a content set actually carries its evidence metadata. */
export function coverage(items: ContentEvidence[]): Coverage {
  const total = items.length;
  const withSource = items.filter((item) => item.source.length > 0).length;
  const withObjective = items.filter((item) => (item.objective ?? '').trim().length > 0).length;
  const withCompetency = items.filter((item) => item.competencyIds.length > 0).length;
  const approved = items.filter((item) => item.stage === 'approved' || item.stage === 'published').length;
  return {
    total,
    withSource,
    withObjective,
    withCompetency,
    approved,
    sourcePct: total ? Math.round((withSource / total) * 100) : 0,
  };
}

/** Items that must not be presented as validated guidance. */
export function reviewRequiredItems(items: ContentEvidence[]): ContentEvidence[] {
  return items.filter((item) => item.stage !== 'approved' && item.stage !== 'published');
}
