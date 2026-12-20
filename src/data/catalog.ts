import { fixLessonLevels, fixQuizLevels } from './levelFix';
import { newLevel, OLD_LEVEL_TITLE } from './curriculum/levels';
import { orderLessons, buildLessonNumbers } from './lessonOrder';
// NurseVerse V3 — unified content catalog.
//
// Merges the core content (lessons, quizzes, flashcards) with every
// specialty track from src/data/specialties.ts, so detail screens can
// look up any lesson, quiz set or deck by id without knowing which
// module it came from. Adding a new specialty track needs no change
// here — the catalog picks it up automatically.
import { LESSONS } from './lessons';
import { QUIZ_SETS } from './quizzes';
import { FLASHCARD_DECKS } from './flashcards';
import { SPECIALTY_TRACKS } from './specialties';
import { LEVEL_01_CONTENT_WAVE1 } from './curriculum-content/level-01';
import { LEVEL_01_QUIZZES_WAVE1 } from './curriculum-content/quizzes-level-01';
import { LEVEL_07_CONTENT } from './curriculum-content/level-07';
import { LEVEL_07_QUIZZES } from './curriculum-content/quizzes-level-07';
import { LEVEL_08_CONTENT } from './curriculum-content/level-08';
import { LEVEL_08_QUIZZES } from './curriculum-content/quizzes-level-08';
import { LEVEL_09_CONTENT } from './curriculum-content/level-09';
import { LEVEL_10_CONTENT } from './curriculum-content/level-10';
import { LEVEL_09_QUIZZES } from './curriculum-content/quizzes-level-09';
import { LEVEL_10_QUIZZES } from './curriculum-content/quizzes-level-10';
import { LEVEL_11_CONTENT } from './curriculum-content/level-11';
import { LEVEL_11_QUIZZES } from './curriculum-content/quizzes-level-11';
import { LEVEL_12_CONTENT } from './curriculum-content/level-12';
import { LEVEL_12_QUIZZES } from './curriculum-content/quizzes-level-12';
import { LEVEL_13_CONTENT, LEVEL_13_QUIZZES } from './curriculum-content/level-13';
import { LEVEL_14_CONTENT, LEVEL_14_QUIZZES } from './curriculum-content/level-14';
import { LEVEL_15_CONTENT, LEVEL_15_QUIZZES } from './curriculum-content/level-15';
import { LEVEL_16_CONTENT, LEVEL_16_QUIZZES } from './curriculum-content/level-16';
import { LEVEL_17_CONTENT, LEVEL_17_QUIZZES } from './curriculum-content/level-17';
import { LEVEL_18_CONTENT, LEVEL_18_QUIZZES } from './curriculum-content/level-18';
import { LEVEL_04_CONTENT } from './curriculum-content/level-04';
import { LEVEL_04_QUIZZES } from './curriculum-content/quizzes-level-04';
import { LEVEL_02_CONTENT } from './curriculum-content/level-02';
import { LEVEL_02_QUIZZES } from './curriculum-content/level-02';
import { LEVEL_05_CONTENT } from './curriculum-content/level-05';
import { LEVEL_05_QUIZZES } from './curriculum-content/quizzes-level-05';
import { LEVEL_06_CONTENT } from './curriculum-content/level-06';
import { LEVEL_06_QUIZZES } from './curriculum-content/quizzes-level-06';
import { LEVEL_03_CONTENT } from './curriculum-content/level-03';
import { LEVEL_03_QUIZZES } from './curriculum-content/level-03';
import { LEVEL_01_EXT_CONTENT } from './curriculum-content/level-01-ext';
import { LEVEL_01_EXT_QUIZZES } from './curriculum-content/level-01-ext';
import { applyEnrichmentToLesson } from './enrichment/apply';
import { balancedQuizSet } from './questionAudit';
import { expansionSetsForLessons } from './questionExpansion';
import { enrichLessonQuality } from '../content/contentQuality';

const RAW_QUIZ_SETS = fixQuizLevels([
  ...QUIZ_SETS,
  ...LEVEL_01_QUIZZES_WAVE1,
  ...LEVEL_07_QUIZZES,
  ...LEVEL_08_QUIZZES,
  ...LEVEL_09_QUIZZES,
  ...LEVEL_10_QUIZZES,
  ...LEVEL_11_QUIZZES,
  ...LEVEL_12_QUIZZES,
  ...LEVEL_13_QUIZZES,
  ...LEVEL_14_QUIZZES,
  ...LEVEL_15_QUIZZES,
  ...LEVEL_16_QUIZZES,
  ...LEVEL_17_QUIZZES,
  ...LEVEL_18_QUIZZES,
  ...LEVEL_04_QUIZZES,
  ...LEVEL_02_QUIZZES,
  ...LEVEL_05_QUIZZES,
  ...LEVEL_06_QUIZZES,
  ...LEVEL_03_QUIZZES,
  ...LEVEL_01_EXT_QUIZZES,
  ...SPECIALTY_TRACKS.flatMap((track) => track.quizSets),
]).map((q) => (q.level ? { ...q, level: newLevel(q.level) } : q));

/**
 * Answer-position balancing at catalog load (see questionAudit header):
 * the catalog copy matches what the repository hands every runtime
 * surface, so scripts/tests grade the same option order learners see.
 * Idempotent — the repository re-balancing this copy is a no-op.
 */
const AUTHORED_QUIZ_SETS = RAW_QUIZ_SETS.map(balancedQuizSet);

const RAW_LESSONS = orderLessons(fixLessonLevels([
  ...LESSONS,
  ...LEVEL_01_CONTENT_WAVE1,
  ...LEVEL_01_EXT_CONTENT,
  ...LEVEL_07_CONTENT,
  ...LEVEL_08_CONTENT,
  ...LEVEL_09_CONTENT,
  ...LEVEL_10_CONTENT,
  ...LEVEL_11_CONTENT,
  ...LEVEL_12_CONTENT,
  ...LEVEL_13_CONTENT,
  ...LEVEL_14_CONTENT,
  ...LEVEL_15_CONTENT,
  ...LEVEL_16_CONTENT,
  ...LEVEL_17_CONTENT,
  ...LEVEL_18_CONTENT,
  ...LEVEL_04_CONTENT,
  ...LEVEL_02_CONTENT,
  ...LEVEL_05_CONTENT,
  ...LEVEL_06_CONTENT,
  ...LEVEL_03_CONTENT,
  ...SPECIALTY_TRACKS.flatMap((track) => track.lessons),
], OLD_LEVEL_TITLE).map((l) => ({ ...l, level: newLevel(l.level) })).map(applyEnrichmentToLesson));

/**
 * Lesson quality enrichment at catalog load (see contentQuality):
 * derivable §5 fields filled verbatim; authored values win. The
 * repository applies the same enrichment per chunk at runtime.
 */
const QUIZ_SET_BY_ID = new Map(AUTHORED_QUIZ_SETS.map((set) => [set.id, set]));
export const ALL_LESSONS = RAW_LESSONS.map(
  (lesson) =>
    enrichLessonQuality(
      lesson,
      lesson.quizSetId ? QUIZ_SET_BY_ID.get(lesson.quizSetId) ?? null : null,
    ).lesson,
);

/**
 * Mastery Expansion (2026-12-11): +18,024 questions generated
 * deterministically from each lesson's own bilingual key points and
 * clinical case (see questionExpansion.ts), taking the bank from
 * 8,746 authored to 26,770. The repository generates the
 * identical sets per chunk at runtime, so content chunks do not grow.
 */
export const ALL_QUIZ_SETS = [
  ...AUTHORED_QUIZ_SETS,
  ...expansionSetsForLessons(ALL_LESSONS).map(balancedQuizSet),
];

export const LESSON_NUMBER = buildLessonNumbers(ALL_LESSONS);

export const ALL_DECKS = [
  ...FLASHCARD_DECKS,
  ...SPECIALTY_TRACKS.flatMap((track) => track.decks),
];

export function getLessonById(id: string) {
  return ALL_LESSONS.find((lesson) => lesson.id === id);
}

export function getQuizSetById(id: string) {
  return ALL_QUIZ_SETS.find((set) => set.id === id);
}

export function getDeckById(id: string) {
  return ALL_DECKS.find((deck) => deck.id === id);
}
