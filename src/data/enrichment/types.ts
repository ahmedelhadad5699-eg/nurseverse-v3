// Phase 13 content-completeness enrichment overlay (owner directive
// 2026-12-07: every lesson complete). Keyed by stable lesson id; merged in
// catalog.ts only where the base lesson lacks the field. No question or
// answer is touched. Clinical content is study material awaiting human
// clinical review — never presented as approved.
import type { LessonCase, LessonSection } from '../types';

export interface LessonEnrichment {
  caseStudy?: LessonCase;
  learningObjectives?: string[];
  summary?: string;
  references?: string[];
  /** Appended as a final section for thin / few-section lessons. */
  extraSection?: LessonSection;
  /** Additional appended sections (specialty lessons starting from 2). */
  extraSections?: LessonSection[];
}

export type EnrichmentMap = Record<string, LessonEnrichment>;
