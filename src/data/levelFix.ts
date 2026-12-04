/**
 * Older hand-written lessons, quizzes were filed under Level 5 (Fundamentals of
 * Nursing Practice) although their topic belongs to a specialty level.
 * Owner-approved (أحمد, 2026-12-04): put them in their right level. Counts and
 * progress follow because every screen reads level from these objects.
 */
const LESSON_LEVEL: Record<string, number> = {
  'ob-01': 10, 'ob-02': 10,
  'peds-01': 11, 'peds-02': 11,
  'mh-01': 12, 'mh-02': 12,
  'comm-01': 13, 'comm-02': 13,
  'crit-01': 14, 'crit-02': 14, 'crit-03': 14,
  'icu-01': 14, 'icu-02': 14, 'emerg-01': 14, 'emerg-02': 14,
};
const QUIZ_LEVEL: Record<string, number> = {
  'ob-quiz-01': 10, 'peds-quiz-01': 11, 'mh-quiz-01': 12, 'comm-quiz-01': 13,
  'icu-quiz-01': 14, 'emerg-quiz-01': 14, 'dka-distinctive-presentations': 14, 'dka-deep-dive': 14,
};
/** Official level titles (src/data/curriculum/levels.ts) for lessons whose old levelName was wrong. */
export function fixLessonLevels<T extends { id: string; level: number; levelName: string }>(
  lessons: T[], titleOf: (level: number) => string | undefined,
): T[] {
  return lessons.map((l) => {
    const lv = LESSON_LEVEL[l.id];
    if (lv) return { ...l, level: lv, levelName: titleOf(lv) ?? l.levelName };
    if (l.id === 'pharm-01') return { ...l, levelName: titleOf(l.level) ?? l.levelName };
    return l;
  });
}
export function fixQuizLevels<T extends { id: string; level?: number }>(sets: T[]): T[] {
  return sets.map((q) => (QUIZ_LEVEL[q.id] ? { ...q, level: QUIZ_LEVEL[q.id] } : q));
}
