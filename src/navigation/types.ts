/**
 * NurseVerse V3 — React Navigation route types.
 *
 * RootStackParamList covers the tab navigator (mounted as `Main`) plus
 * every detail screen pushed on top of it. TabParamList covers the six
 * bottom tabs. Keep this file in sync with AppNavigator.tsx.
 */

export type TabParamList = {
  Home: undefined;
  Learn: undefined;
  Quizzes: undefined;
  Flashcards: undefined;
  Tools: undefined;
  More: undefined;
};

export type RootStackParamList = {
  /** The bottom-tab navigator. */
  Main: undefined;
  LessonDetail: { lessonId: string };
  QuizRunner: { setId: string };
  FlashcardDeck: { deckId: string; reviewOnly?: boolean };
  Calculator: { calcId: string };
  DiseaseDetail: { diseaseId: string };
  DKACarePlan: undefined;
  Diseases: undefined;
  Store: undefined;
  Forum: undefined;
  Specialties: undefined;
  SpecialtyDetail: { trackId: string };
};
