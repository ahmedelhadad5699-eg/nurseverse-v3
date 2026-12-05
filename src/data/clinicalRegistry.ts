// Clinical registry — Phase 6.5.
//
// Every clinical artefact the app ships is listed here with its review state, so
// the app can say what has been validated and what has not. Today every skill
// and every scenario is a draft awaiting review: the registry is the single
// place that fact lives, and the review queue, the badges and the analytics
// screen all read it.
//
// This module holds no clinical judgment. It copies the source, version,
// objective and competency mapping the content already carries into the review
// workflow record.
import { SCENARIOS } from './scenarios';
import { SKILLS } from './skills';
import type { Scenario } from '../engine/simulation';
import type { ClinicalRecord } from '../engine/clinicalReview';
import { isReviewRequired } from '../engine/clinicalReview';
import type { Skill } from './skills';

/** A skill as a review record. Skills ship at draft until a clinician signs. */
export function skillRecord(skill: Skill): ClinicalRecord {
  return {
    id: skill.id,
    kind: 'skill',
    version: skill.version,
    stage: skill.governance.reviewStatus === 'reviewed' ? 'approved' : 'draft',
    source: skill.governance.source,
    reference: skill.references[0],
    objective: skill.objectives[0],
    competencyIds: skill.competencyIds,
    clinicalReviewer: skill.governance.reviewer,
    clinicalReviewDate: skill.governance.reviewDate,
    notes: skill.governance.note,
    history: [],
  };
}

/** A scenario as a review record. */
export function scenarioRecord(scenario: Scenario): ClinicalRecord {
  return {
    id: scenario.id,
    kind: 'scenario',
    version: scenario.governance?.version ?? '0.1.0',
    stage: scenario.governance?.reviewStatus === 'reviewed' ? 'approved' : 'draft',
    source: scenario.governance?.source ?? scenario.sourceNote,
    reference: scenario.sourceLessonIds?.[0],
    objective: scenario.objectives?.[0],
    competencyIds: [...(scenario.competencyIds ?? [])],
    clinicalReviewer: scenario.governance?.reviewer,
    clinicalReviewDate: scenario.governance?.reviewDate,
    notes: scenario.governance?.note,
    history: [],
  };
}

export const CLINICAL_REGISTRY: ClinicalRecord[] = [
  ...SKILLS.map(skillRecord),
  ...SCENARIOS.map(scenarioRecord),
];

/** Everything that still needs a clinician before it can be called validated. */
export function reviewRequired(): ClinicalRecord[] {
  return CLINICAL_REGISTRY.filter(isReviewRequired);
}

/** Counts by kind, for the hardening dashboard. */
export function registrySummary(): { skills: number; scenarios: number; awaitingReview: number } {
  return {
    skills: CLINICAL_REGISTRY.filter((r) => r.kind === 'skill').length,
    scenarios: CLINICAL_REGISTRY.filter((r) => r.kind === 'scenario').length,
    awaitingReview: reviewRequired().length,
  };
}
