/**
 * NurseVerse V3 — teach-back / self-explanation prompts for a lesson.
 *
 * Pure functions only: no React, no storage, no network (the screen owns
 * AsyncStorage, same split as commerce/cpd.ts + CpdCard). Prompts are
 * built ONLY from what the lesson itself already says — its written
 * learning objectives and its section titles/key points, quoted
 * verbatim. The only added words are generic study instructions
 * ("explain this in your own words…"); no clinical fact, value, step or
 * threshold is invented here, and nothing is auto-graded: the learner
 * explains first, then compares against the lesson's own key points.
 *
 * English first, Arabic underneath (guardrails §4). Written objectives
 * exist in English only in the content model, so their Arabic line is
 * the generic instruction without a translated objective — never a
 * machine-invented translation of clinical content.
 */
import type { Lesson } from '../data/types';

export type TeachBackKind = 'objective' | 'section';

export interface TeachBackPrompt {
  /** Stable per lesson + source position, e.g. `NV-L01-001:section:2`. */
  id: string;
  kind: TeachBackKind;
  /** Verbatim lesson text the prompt is about (objective or section title). */
  sourceEn: string;
  /** Verbatim Arabic section title when the lesson carries one. */
  sourceAr?: string;
  promptEn: string;
  promptAr: string;
  /**
   * Verbatim key points to compare against AFTER explaining (section
   * prompts only; empty for objectives, whose source text is the check).
   */
  checkEn: string[];
  /** Arabic key points aligned by index with checkEn, when present. */
  checkAr: (string | undefined)[];
}

/** Compact card: at most this many prompts, spread across the lesson. */
export const MAX_TEACH_BACK_PROMPTS = 5;

/** AsyncStorage key prefix; completion state is local-only, per lesson. */
export const TEACH_BACK_STORAGE_PREFIX = 'nurseverse:teachback:v1:';

export function teachBackStorageKey(lessonId: string): string {
  return `${TEACH_BACK_STORAGE_PREFIX}${lessonId}`;
}

const clean = (text: string | undefined): string => (text ?? '').trim();

/** Case/space-insensitive key so an objective repeating a title dedupes. */
function dedupeKey(text: string): string {
  return text.toLowerCase().replace(/\s+/g, ' ').trim();
}

function objectivePrompt(lesson: Lesson, objective: string, index: number): TeachBackPrompt {
  return {
    id: `${lesson.id}:objective:${index}`,
    kind: 'objective',
    sourceEn: objective,
    promptEn: `Teach it back: explain “${objective}” in your own words, as if teaching a colleague — without looking back at the lesson.`,
    promptAr: 'اشرح هذا الهدف بكلماتك كأنك تعلّم زميلاً، دون الرجوع إلى الدرس.',
    checkEn: [],
    checkAr: [],
  };
}

function sectionPrompt(lesson: Lesson, sectionIndex: number): TeachBackPrompt | undefined {
  const section = lesson.sections[sectionIndex];
  const title = clean(section?.title);
  if (!section || !title) return undefined;
  const titleAr = clean(section.titleAr) || undefined;
  const checkEn = section.keyPoints.map(clean).filter(Boolean);
  return {
    id: `${lesson.id}:section:${sectionIndex}`,
    kind: 'section',
    sourceEn: title,
    sourceAr: titleAr,
    promptEn: `Teach it back: explain “${title}” from memory in your own words, then compare with the lesson's key points below.`,
    promptAr: titleAr
      ? `اشرح «${titleAr}» من ذاكرتك وبكلماتك، ثم قارن شرحك بالنقاط الأساسية في الدرس أدناه.`
      : 'اشرح هذا القسم من ذاكرتك وبكلماتك، ثم قارن شرحك بالنقاط الأساسية في الدرس أدناه.',
    checkEn,
    checkAr: checkEn.map((_, i) => clean(section.keyPointsAr?.[i]) || undefined),
  };
}

/**
 * Evenly spread `count` picks across `length` positions (first and last
 * included) so a long lesson's prompts cover its whole arc, not just
 * the opening sections. Deterministic; indexes stay in lesson order.
 */
function spreadIndexes(length: number, count: number): number[] {
  if (count <= 0 || length === 0) return [];
  if (count >= length) return Array.from({ length }, (_, i) => i);
  if (count === 1) return [0];
  const picked = new Set<number>();
  for (let i = 0; i < count; i += 1) {
    picked.add(Math.round((i * (length - 1)) / (count - 1)));
  }
  return [...picked].sort((a, b) => a - b);
}

/**
 * Teach-back prompts for a lesson: written objectives first (they are
 * what the learner must be able to do), then section prompts spread
 * across the lesson, deduped and capped at MAX_TEACH_BACK_PROMPTS.
 * Lessons without written objectives get section prompts only — derived
 * objectives (lessonFlow) are section titles in disguise and would
 * duplicate them. A lesson with neither returns [] and the card hides.
 */
export function teachBackPrompts(lesson: Lesson): TeachBackPrompt[] {
  const seen = new Set<string>();
  const prompts: TeachBackPrompt[] = [];

  (lesson.learningObjectives ?? []).forEach((raw, index) => {
    const objective = clean(raw);
    if (!objective || seen.has(dedupeKey(objective))) return;
    seen.add(dedupeKey(objective));
    prompts.push(objectivePrompt(lesson, objective, index));
  });

  const sectionIndexes: number[] = [];
  lesson.sections.forEach((section, index) => {
    const title = clean(section.title);
    if (!title || seen.has(dedupeKey(title))) return;
    seen.add(dedupeKey(title));
    sectionIndexes.push(index);
  });
  const room = Math.max(0, MAX_TEACH_BACK_PROMPTS - prompts.length);
  for (const index of spreadIndexes(sectionIndexes.length, room)) {
    const prompt = sectionPrompt(lesson, sectionIndexes[index]);
    if (prompt) prompts.push(prompt);
  }

  return prompts.slice(0, MAX_TEACH_BACK_PROMPTS);
}

// ---------------------------------------------------------------------------
// Local-only completion state (pure parse/toggle; screen owns AsyncStorage)
// ---------------------------------------------------------------------------

/**
 * Parse persisted done-ids. Anything malformed (bad JSON, wrong shape,
 * non-strings, duplicates, ids not in `validIds` when given) is dropped
 * rather than trusted — storage is learner-device data, not authority.
 */
export function parseTeachBackDone(
  raw: string | null | undefined,
  validIds?: readonly string[],
): string[] {
  if (!raw) return [];
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return [];
  }
  const list = Array.isArray(parsed)
    ? parsed
    : Array.isArray((parsed as { doneIds?: unknown })?.doneIds)
      ? (parsed as { doneIds: unknown[] }).doneIds
      : [];
  const valid = validIds ? new Set(validIds) : undefined;
  const out: string[] = [];
  for (const item of list) {
    if (typeof item !== 'string' || !item) continue;
    if (valid && !valid.has(item)) continue;
    if (!out.includes(item)) out.push(item);
  }
  return out;
}

export function serializeTeachBackDone(doneIds: readonly string[]): string {
  return JSON.stringify({ doneIds: [...doneIds] });
}

/** Toggle one prompt's done state; returns a new array, order preserved. */
export function toggleTeachBackDone(doneIds: readonly string[], promptId: string): string[] {
  return doneIds.includes(promptId)
    ? doneIds.filter((id) => id !== promptId)
    : [...doneIds, promptId];
}

export interface TeachBackProgress {
  done: number;
  total: number;
  /** True only when there is at least one prompt and all are done. */
  complete: boolean;
}

export function teachBackProgress(
  prompts: readonly TeachBackPrompt[],
  doneIds: readonly string[],
): TeachBackProgress {
  const doneSet = new Set(doneIds);
  const done = prompts.filter((prompt) => doneSet.has(prompt.id)).length;
  return { done, total: prompts.length, complete: prompts.length > 0 && done === prompts.length };
}
