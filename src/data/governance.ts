// Content governance — Phase 6.
//
// Every piece of clinical content the app adds carries who it came from, whether
// a clinician has reviewed it, and which version it is. The UI reads these fields
// to badge content and the review queue reads them to list what is waiting.
//
// Nothing in this module decides clinical truth: it only records status.

import type { ClinicalStage } from '../engine/clinicalReview';

export type ReviewStatus = 'draft' | 'unreviewed' | 'in-review' | 'reviewed';

export interface Governance {
  /** Where the clinical facts came from (lesson id, guideline, textbook). */
  source: string;
  reviewStatus: ReviewStatus;
  /** Content version, bumped when the clinical facts change. */
  version: string;
  /** ISO date of the last clinician review, when one happened. */
  reviewDate?: string;
  /** Who reviewed it. Empty until a named clinician signs off. */
  reviewer?: string;
  /** Anything the reviewer or author needs to know. */
  note?: string;
  /**
   * The stage in the clinical review lifecycle, when the item has one.
   *
   * `reviewStatus` is the older four-value vocabulary and cannot tell a safety
   * pass from a publish. When an item records its real stage, that is what the
   * review record uses; `reviewStatus` stays as the fallback.
   */
  stage?: ClinicalStage;
}

export const REVIEW_STATUS_LABELS: Record<ReviewStatus, string> = {
  draft: 'Draft — awaiting clinician review',
  unreviewed: 'Unreviewed source',
  'in-review': 'In clinician review',
  reviewed: 'Clinician reviewed',
};

/** True when the content must not be presented as validated guidance. */
export function needsReview(governance: Governance | undefined): boolean {
  const stage = stageOf(governance);
  return stage !== 'approved' && stage !== 'published';
}

/** Short badge text for a card. */
export function governanceBadge(governance: Governance | undefined): string {
  if (!governance) return 'Draft — awaiting clinician review';
  if (governance.reviewStatus === 'reviewed') {
    return `Reviewed${governance.reviewDate ? ` ${governance.reviewDate}` : ''} · v${governance.version}`;
  }
  return `${REVIEW_STATUS_LABELS[governance.reviewStatus]} · v${governance.version}`;
}

/** Every item that still needs a clinician, for the governance queue. */
export function pendingReview<T extends { id: string; title: string; governance?: Governance }>(items: T[]): T[] {
  return items.filter((item) => needsReview(item.governance));
}

export function governanceLine(governance: Governance | undefined): string {
  if (!governance) return 'Source not recorded. Treat as unreviewed.';
  const parts = [`Source: ${governance.source}`, `v${governance.version}`];
  if (governance.reviewer) parts.push(`reviewer: ${governance.reviewer}`);
  if (governance.reviewDate) parts.push(`reviewed ${governance.reviewDate}`);
  return parts.join(' · ');
}

/**
 * The clinical review stage an item is actually in.
 *
 * An explicit `stage` always wins. Otherwise the four-value `reviewStatus` is
 * mapped onto the lifecycle without ever promoting anything: reviewed content
 * counts as approved, content in review counts as clinical review, and
 * everything else, including no governance record at all, is a draft.
 */
export function stageOf(governance: Governance | undefined): ClinicalStage {
  if (!governance) return 'draft';
  if (governance.stage) return governance.stage;
  switch (governance.reviewStatus) {
    case 'reviewed':
      return 'approved';
    case 'in-review':
      return 'clinical_review';
    default:
      return 'draft';
  }
}
