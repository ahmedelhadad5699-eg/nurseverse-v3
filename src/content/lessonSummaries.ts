// Async loader for lesson summary prose (bundle split).
//
// The light index (src/data/lessonIndex.ts) ships in the entry bundle
// without summaries; only lesson search (Curriculum) and the body-system
// matcher (BodyMap) read them. This module is the SINGLE dynamic-import
// site for src/data/lessonSummaries.ts, so Metro emits the prose as one
// async chunk fetched on first search / BodyMap open instead of hoisting
// it into the entry (the specialtyIndex pattern). Callers render from the
// light index immediately and re-run with the merged index when it lands;
// if the chunk fails (offline first visit), the light result stands —
// search still matches titles/subtitles/tags, it never crashes.
import { LESSON_INDEX, type LessonLightMeta } from '../data/lessonIndex';

/** Light meta plus the summary prose, once loaded. */
export type LessonMetaWithSummary = LessonLightMeta & { summary?: string };

let merged: LessonMetaWithSummary[] | null = null;
let pending: Promise<LessonMetaWithSummary[]> | null = null;

/** The merged index if summaries already loaded, else null. */
export function loadedLessonIndexWithSummaries(): LessonMetaWithSummary[] | null {
  return merged;
}

/**
 * Load summaries once and return LESSON_INDEX with `summary` filled in
 * (same order, same objects' fields otherwise). Rejects never: on chunk
 * failure it resolves with the light index so callers keep working.
 */
export function loadLessonIndexWithSummaries(): Promise<LessonMetaWithSummary[]> {
  if (merged) return Promise.resolve(merged);
  if (!pending) {
    pending = import('../data/lessonSummaries')
      .then(({ LESSON_SUMMARIES }) => {
        merged = LESSON_INDEX.map((lesson) => {
          const summary = LESSON_SUMMARIES[lesson.id];
          return summary ? { ...lesson, summary } : lesson;
        });
        return merged;
      })
      .catch(() => {
        // Allow a later retry (e.g. back online) instead of caching failure.
        pending = null;
        return LESSON_INDEX;
      });
  }
  return pending;
}
