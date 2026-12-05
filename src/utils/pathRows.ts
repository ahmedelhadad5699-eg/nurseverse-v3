// Level rows for the home screen.
//
// The home screen used to import its level helpers from the learning-path and
// quiz screens. Those screens pull the whole curriculum with them, so the first
// download carried every lesson and quiz set. This module reads only the index
// metadata, which keeps the first screen small.
import { LESSON_INDEX, QUIZ_INDEX } from '../data/catalog-index';
import { CURRICULUM_LEVELS } from '../data/curriculum/levels';

export interface HomeLevelRow {
  level: number;
  title: string;
  done: number;
  total: number;
  pct: number;
  quizSets: number;
  /** First lesson of this level the student has not finished. */
  nextLessonId?: string;
}

export function buildLevelRows(completed: ReadonlySet<string>): HomeLevelRow[] {
  return CURRICULUM_LEVELS.map((level) => {
    const lessons = LESSON_INDEX.filter((lesson) => lesson.level === level.number);
    const done = lessons.filter((lesson) => completed.has(lesson.id)).length;
    const next = lessons.find((lesson) => !completed.has(lesson.id));
    // Totals are the lessons that actually open in this level, not the
    // curriculum-table target, so a learner can reach 100% of what exists.
    const total = lessons.length;
    return {
      level: level.number,
      title: level.title,
      done,
      total,
      pct: total === 0 ? 0 : Math.round((done / total) * 100),
      quizSets: QUIZ_INDEX.filter((set) => set.level === level.number).length,
      nextLessonId: next?.id,
    };
  });
}

export function currentLevelOf(rows: HomeLevelRow[]): HomeLevelRow | undefined {
  return rows.find((row) => row.done < row.total);
}

/** Exam / quiz / practice, from the set's category. */
export function quizKind(set: { category: string }): 'Exam' | 'Quiz' | 'Practice' {
  if (set.category === 'NCLEX-style') return 'Exam';
  return /quiz/i.test(set.category) ? 'Quiz' : 'Practice';
}
