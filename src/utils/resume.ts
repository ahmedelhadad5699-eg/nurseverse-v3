// What "Resume lesson" opens.
//
// It used to reuse the next-action planner, which can answer "review a
// flashcard deck" when cards are due - so a button labelled Resume lesson
// opened cards. Resuming a lesson means a lesson: the next one the learner has
// not finished, or the level list when there is nothing left to open.
export type ResumeRoute =
  | { kind: 'lesson'; lessonId: string }
  | { kind: 'levels' };

export function resumeRoute(nextLessonId: string | undefined | null): ResumeRoute {
  const id = typeof nextLessonId === 'string' ? nextLessonId.trim() : '';
  return id ? { kind: 'lesson', lessonId: id } : { kind: 'levels' };
}

// Build marker: deployed to confirm the service worker hands phones the new bundle.
