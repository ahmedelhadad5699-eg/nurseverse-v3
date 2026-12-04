// XP is derived from real progress (no extra stored state, so it syncs with
// existing progress): 10 XP per correct answer in the latest attempt of each
// quiz set, plus 20 XP per completed lesson.
export const XP_PER_CORRECT = 10;
export const XP_PER_LESSON = 20;

export function totalXp(
  quizAttempts: Record<string, { score: number }> | undefined,
  completedLessonCount: number,
): number {
  const quiz = Object.values(quizAttempts ?? {}).reduce((sum, a) => sum + (a?.score ?? 0) * XP_PER_CORRECT, 0);
  return quiz + Math.max(0, completedLessonCount) * XP_PER_LESSON;
}
