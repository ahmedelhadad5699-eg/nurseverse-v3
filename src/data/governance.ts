// Content governance — Phase 6.
//
// Every piece of clinical content the app adds carries who it came from, whether
// a clinician has reviewed it, and which version it is. The UI reads these fields
// to badge content and the review queue reads them to list what is waiting.
//
// Nothing in this module decides clinical truth: it only records status.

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
}

export const REVIEW_STATUS_LABELS: Record<ReviewStatus, string> = {
  draft: 'Draft — awaiting clinician review',
  unreviewed: 'Unreviewed source',
  'in-review': 'In clinician review',
  reviewed: 'Clinician reviewed',
};

/** True when the content must not be presented as validated guidance. */
export function needsReview(governance: Governance | undefined): boolean {
  if (!governance) return true;
  return governance.reviewStatus !== 'reviewed';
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
