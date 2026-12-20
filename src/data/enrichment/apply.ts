/**
 * Apply the enrichment overlay to lessons (Phase 20 fix).
 *
 * Until now the overlay was merged only in catalog.ts (ALL_LESSONS,
 * used by tests/search), while the lesson screen reads through the
 * content repository: native chunk loaders and web JSON chunks, which
 * never applied enrichment — so Phase 14/15/19 deepening sections
 * did not reach learners in the lesson view. This shared helper is
 * now used by catalog.ts, the native loaders (src/content/loaders.ts)
 * and the web chunk generator (scripts/gen-content-json.gen.ts), so
 * every path shows the same merged lesson. It is deliberately NOT
 * imported by repository-core/repository.web: the overlay is ~2 MB
 * of text and must stay out of the web JS bundle — on web it rides
 * inside the per-level content chunks instead.
 *
 * Fill-only for scalar fields; sections are appended with title
 * de-duplication so re-applying (or a chunk generated after this fix
 * passing through a loader) never duplicates a section. No question
 * or answer is touched.
 */
import type { Lesson } from '../types';
import { LESSON_ENRICHMENT } from './index';
import { deepenLessonCase } from './caseDeepening';

export function applyEnrichmentToLesson(lesson: Lesson): Lesson {
  const e = LESSON_ENRICHMENT[lesson.id];
  if (!e) {
    // Phase 23: even without an enrichment entry, a base case below the
    // full bar is deepened from the lesson's own content.
    return lesson.caseStudy
      ? { ...lesson, caseStudy: deepenLessonCase(lesson, lesson.caseStudy) }
      : lesson;
  }
  const existingTitles = new Set(lesson.sections.map((s) => s.title));
  const extra = [
    ...(e.extraSection ? [e.extraSection] : []),
    ...(e.extraSections ?? []),
  ].filter((s) => !existingTitles.has(s.title));
  const mergedCase = lesson.caseStudy ?? e.caseStudy;
  return {
    ...lesson,
    // Phase 23: thin cases are deepened to the full seven-element bar
    // (caseDeepening.ts) on every path that merges enrichment.
    caseStudy: mergedCase ? deepenLessonCase(lesson, mergedCase) : mergedCase,
    learningObjectives: lesson.learningObjectives?.length
      ? lesson.learningObjectives
      : e.learningObjectives,
    summary: lesson.summary ?? e.summary,
    references: lesson.references?.length ? lesson.references : e.references,
    sections: [...lesson.sections, ...extra],
  };
}

export function applyEnrichment(lessons: Lesson[]): Lesson[] {
  return lessons.map(applyEnrichmentToLesson);
}
