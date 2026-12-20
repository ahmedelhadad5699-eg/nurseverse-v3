/**
 * Professional ordering + taxonomy for Exams & Quizzes (owner request
 * 2026-12-12, from his screenshots): the bank must read in curriculum
 * order — Level 1 first, lesson by lesson — never in raw catalog order
 * (which opened with Level 14 DKA sets), and the filters must match the
 * real composition of the bank instead of category-name accidents
 * (old mapping: Quizzes 11 / Exams 2 / Practice 1,469).
 *
 * Real composition: 718 lesson practice sets (8,616 questions) +
 * 751 Mastery Expansion sets (18,024) + 13 exams/specialty/review sets
 * (130) = 1,482 sets / 26,770 questions. Counts are derived from the
 * index at runtime, never typed in.
 */

export type QuizGroup = 'Lesson Practice' | 'Mastery Expansion' | 'Exams & Specialty';

export interface QuizOrderLike {
  id: string;
  title: string;
  category: string;
  level?: number;
  questionCount?: number;
}

export function quizGroup(set: QuizOrderLike): QuizGroup {
  if (set.category === 'Mastery Expansion') return 'Mastery Expansion';
  if (set.id.startsWith('quiz-NV-')) return 'Lesson Practice';
  return 'Exams & Specialty';
}

/** Card label: the set's real purpose, not a category substring guess. */
export function quizKindLabel(set: QuizOrderLike): string {
  const group = quizGroup(set);
  if (group !== 'Exams & Specialty') return group;
  if (set.category === 'NCLEX-style') return 'Exam';
  if (set.category === 'Specialty Quiz') return 'Specialty Quiz';
  return 'Review Quiz';
}

/**
 * Lesson sequence key inside a level. Authored sets are
 * `quiz-NV-Lxx-yyy`; their expansion twin is `quiz-exp-NV-Lxx-yyy`
 * (legacy lessons: `quiz-exp-found-01`). Sets with no lesson key
 * (specialty/review/exam) sort after the level's lesson sets.
 */
function lessonKey(set: QuizOrderLike): { seq: number; rank: number } {
  const m = /NV-L\d+-(\d+)/.exec(set.id);
  if (m) return { seq: Number(m[1]), rank: set.category === 'Mastery Expansion' ? 1 : 0 };
  const legacy = /found-(\d+)/.exec(set.id);
  if (legacy) return { seq: 0, rank: set.category === 'Mastery Expansion' ? 1 : 0 };
  return { seq: Number.MAX_SAFE_INTEGER, rank: 2 };
}

/** Curriculum order: level ↑, lesson ↑, authored set before its expansion twin. */
export function sortQuizSets<T extends QuizOrderLike>(sets: readonly T[]): T[] {
  return [...sets].sort((a, b) => {
    const la = a.level && a.level > 0 ? a.level : Number.MAX_SAFE_INTEGER;
    const lb = b.level && b.level > 0 ? b.level : Number.MAX_SAFE_INTEGER;
    if (la !== lb) return la - lb;
    const ka = lessonKey(a);
    const kb = lessonKey(b);
    if (ka.seq !== kb.seq) return ka.seq - kb.seq;
    if (ka.rank !== kb.rank) return ka.rank - kb.rank;
    return a.title.localeCompare(b.title);
  });
}

export interface QuizGroupCount {
  group: QuizGroup | 'All';
  sets: number;
  questions: number;
}

/** Derived filter counts (sets + questions) for All and each real group. */
export function quizGroupCounts(sets: readonly QuizOrderLike[]): QuizGroupCount[] {
  const groups: QuizGroup[] = ['Lesson Practice', 'Mastery Expansion', 'Exams & Specialty'];
  const out: QuizGroupCount[] = [
    {
      group: 'All',
      sets: sets.length,
      questions: sets.reduce((s, x) => s + (x.questionCount ?? 0), 0),
    },
  ];
  for (const g of groups) {
    const inGroup = sets.filter((x) => quizGroup(x) === g);
    out.push({
      group: g,
      sets: inGroup.length,
      questions: inGroup.reduce((s, x) => s + (x.questionCount ?? 0), 0),
    });
  }
  return out;
}
