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

export const ALL_LESSONS = [
  ...LESSONS,
  ...SPECIALTY_TRACKS.flatMap((track) => track.lessons),
];

export const ALL_QUIZ_SETS = [
  ...QUIZ_SETS,
  ...SPECIALTY_TRACKS.flatMap((track) => track.quizSets),
];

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
