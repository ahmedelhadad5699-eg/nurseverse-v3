// The pre-existing, hand-written content (legacy lessons, specialty tracks and
// their quiz sets). It is small compared to the curriculum levels but still
// loaded on demand: screens read its titles from `catalog-index.ts`.
import type { Lesson, QuizSet } from './types';
import { LESSONS } from './lessons';
import { QUIZ_SETS } from './quizzes';
import { SPECIALTY_TRACKS } from './specialties';

export function legacyBundle(): { lessons: Lesson[]; quizzes: QuizSet[] } {
  return {
    lessons: [...LESSONS, ...SPECIALTY_TRACKS.flatMap((track) => track.lessons)],
    quizzes: [...QUIZ_SETS, ...SPECIALTY_TRACKS.flatMap((track) => track.quizSets)],
  };
}
