/**
 * Question-bank audit + answer-position balancing.
 *
 * Why this exists (audit of 2026-12-10, all 8,746 questions / 731 sets):
 * authored explanations are complete, but the bank is heavily cued —
 * the correct answer sits at index 1 (B) in 43.5% of questions
 * (~90% in levels 13–17; 73 sets have the same key position for every
 * question) and the longest option is the correct one in ~84%
 * (median correct option is ~2.1x the length of a distractor).
 * A learner can score far above chance without knowing the content,
 * which caps the educational value no matter how good the rationales are.
 *
 * This module changes no question, option, key or explanation text.
 * `balancedQuizSet` only permutes option order deterministically so the
 * key position is uniform; `auditQuestions` reports the quality signals
 * above plus duplicates, broken lesson links and reference traceability
 * so regressions are caught by tests instead of by learners.
 *
 * Wiring (2026-12-10): applied ONCE at content load, never per surface —
 * `normalize()` in src/content/repository-core.ts (the single point both
 * the native loaders and the web JSON chunks pass through, so lesson
 * quiz, adaptive ordering, Review, Exam and retrieval all inherit the
 * same order) and in src/data/catalog.ts (ALL_QUIZ_SETS, for scripts and
 * tests). Balancing is idempotent, so a set balanced in the catalog and
 * again in the repository keeps the same order and the same
 * `optionOrder` (permutations compose). The authored depth overlay's
 * optionRationales are authored-order; questionDepthRuntime permutes
 * them by the question's `optionOrder`.
 *
 * Stored-index risk, checked before wiring: persisted quiz attempts
 * (ProgressContext QuizAttempt) store score / wrongQuestionIds /
 * questionIds / confidence — never the selected option index — and
 * review items store streaks keyed by question id. So no stored answer
 * can be mis-graded by the permutation. The one bank that DOES persist
 * answer indexes is the NCLEX diagnostic (StoredDiagnosticResult.answers,
 * src/diagnostic) — a separate 30-question bank that does not pass
 * through the repository/catalog and is deliberately NOT balanced here;
 * competitions reuse that same diagnostic bank. All-numeric option sets
 * keep their authored (ascending) order.
 */
import type { Lesson, QuizQuestion, QuizSet } from './types';

const ARABIC = /[\u0600-\u06ff]/;

/** Normalise for duplicate detection, keeping signs/operators that change meaning. */
export function normaliseStem(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06ff+\-×÷<>≤≥%/ ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Order-insensitive token signature: catches reworded-order near-duplicates. */
function tokenSignature(text: string): string {
  return normaliseStem(text)
    .split(' ')
    .filter((w) => w.length > 2)
    .sort()
    .join(' ');
}

export interface QuestionAuditReport {
  sets: number;
  questions: number;
  /** Correct-answer count per option index. */
  answerDistribution: number[];
  /** Correct-answer share (0–1) per option index. */
  answerShares: number[];
  perLevelDistribution: Record<string, number[]>;
  /** Sets where every question has the key in the same position. */
  setsAllSameAnswer: string[];
  /** Share of questions whose longest option is the correct one (chance ≈ 0.25). */
  longestOptionIsCorrectShare: number;
  /** Median of correct-option length / mean distractor length. */
  correctLengthRatioMedian: number;
  duplicateQuestionIds: string[];
  duplicateSetIds: string[];
  /** Groups of question ids sharing an identical normalised stem. */
  exactDuplicateStemGroups: string[][];
  /** Groups sharing a token signature but not an identical stem (near-duplicates). */
  nearDuplicateStemGroups: string[][];
  /** Questions with two identical options (signs/operators preserved). */
  duplicateOptionQuestions: string[];
  negativeStemQuestions: string[];
  /** Questions whose Arabic options are missing, misaligned, or not Arabic. */
  missingArabicOptionQuestions: string[];
  draftQuestions: string[];
  numericOptionQuestions: string[];
  /** Lesson quizSetId values that resolve to no quiz set. */
  brokenLessonQuizLinks: { lessonId: string; quizSetId: string }[];
  /** Quiz sets no lesson links to (no lesson references traceability). */
  orphanSets: string[];
  /** Quiz sets linked from more than one lesson. */
  sharedSets: string[];
  lessonsWithoutReferences: string[];
  /** Lessons with at least one verifiable reference (year, URL, or guidance code). */
  lessonsWithSpecificReference: number;
}

function duplicatesOf(items: string[]): string[] {
  const seen = new Map<string, number>();
  items.forEach((i) => seen.set(i, (seen.get(i) ?? 0) + 1));
  return [...seen.entries()].filter(([, n]) => n > 1).map(([i]) => i);
}

function groupsOf(entries: [string, string][]): string[][] {
  const map = new Map<string, string[]>();
  entries.forEach(([key, id]) => map.set(key, [...(map.get(key) ?? []), id]));
  return [...map.values()].filter((v) => v.length > 1);
}

export function isNumericOptions(question: QuizQuestion): boolean {
  return question.options.every((o) => /^[-+<>≤≥]?\s?\d/.test(o.trim()));
}

export function auditQuestions(sets: QuizSet[], lessons: Lesson[]): QuestionAuditReport {
  const flat = sets.flatMap((set) => set.questions.map((q) => ({ set, q })));
  const maxOptions = Math.max(0, ...flat.map(({ q }) => q.options.length));
  const answerDistribution = new Array<number>(maxOptions).fill(0);
  const perLevelDistribution: Record<string, number[]> = {};
  let longestCorrect = 0;
  const ratios: number[] = [];

  flat.forEach(({ set, q }) => {
    answerDistribution[q.correctIndex] = (answerDistribution[q.correctIndex] ?? 0) + 1;
    const level = String(set.level ?? 'none');
    perLevelDistribution[level] = perLevelDistribution[level] ?? new Array<number>(maxOptions).fill(0);
    perLevelDistribution[level][q.correctIndex]++;
    const lengths = q.options.map((o) => o.length);
    if (lengths.indexOf(Math.max(...lengths)) === q.correctIndex) longestCorrect++;
    const distractors = lengths.filter((_, i) => i !== q.correctIndex);
    const meanDistractor = distractors.reduce((a, b) => a + b, 0) / Math.max(1, distractors.length);
    ratios.push(lengths[q.correctIndex] / Math.max(1, meanDistractor));
  });
  ratios.sort((a, b) => a - b);

  const exactGroups = groupsOf(flat.map(({ q }) => [normaliseStem(q.question), q.id] as [string, string]));
  const exactIds = new Set(exactGroups.flat());
  const nearGroups = groupsOf(
    flat
      .filter(({ q }) => !exactIds.has(q.id))
      .map(({ q }) => [tokenSignature(q.question), q.id] as [string, string]),
  );

  const setIds = new Set(sets.map((s) => s.id));
  const linkedSetIds = lessons.map((l) => l.quizSetId).filter((id): id is string => !!id);

  return {
    sets: sets.length,
    questions: flat.length,
    answerDistribution,
    answerShares: answerDistribution.map((n) => (flat.length ? n / flat.length : 0)),
    perLevelDistribution,
    setsAllSameAnswer: sets
      .filter((s) => s.questions.length > 1 && new Set(s.questions.map((q) => q.correctIndex)).size === 1)
      .map((s) => s.id),
    longestOptionIsCorrectShare: flat.length ? longestCorrect / flat.length : 0,
    correctLengthRatioMedian: ratios.length ? ratios[Math.floor(ratios.length / 2)] : 0,
    duplicateQuestionIds: duplicatesOf(flat.map(({ q }) => q.id)),
    duplicateSetIds: duplicatesOf(sets.map((s) => s.id)),
    exactDuplicateStemGroups: exactGroups,
    nearDuplicateStemGroups: nearGroups,
    duplicateOptionQuestions: flat
      .filter(({ q }) => new Set(q.options.map(normaliseStem)).size !== q.options.length)
      .map(({ q }) => q.id),
    negativeStemQuestions: flat
      .filter(({ q }) => /\b(NOT|EXCEPT|LEAST|NEVER)\b/.test(q.question))
      .map(({ q }) => q.id),
    missingArabicOptionQuestions: flat
      .filter(
        ({ q }) =>
          !q.optionsAr ||
          q.optionsAr.length !== q.options.length ||
          q.optionsAr.some((o) => !ARABIC.test(o)),
      )
      .map(({ q }) => q.id),
    draftQuestions: flat.filter(({ q }) => q.draft).map(({ q }) => q.id),
    numericOptionQuestions: flat.filter(({ q }) => isNumericOptions(q)).map(({ q }) => q.id),
    brokenLessonQuizLinks: lessons
      .filter((l) => l.quizSetId && !setIds.has(l.quizSetId))
      .map((l) => ({ lessonId: l.id, quizSetId: l.quizSetId as string })),
    orphanSets: sets
      .filter(
        (s) =>
          !linkedSetIds.includes(s.id) &&
          !(s.lessonId && lessons.some((l) => l.id === s.lessonId)),
      )
      .map((s) => s.id),
    sharedSets: duplicatesOf(linkedSetIds),
    lessonsWithoutReferences: lessons.filter((l) => !(l.references ?? []).length).map((l) => l.id),
    lessonsWithSpecificReference: lessons.filter((l) =>
      (l.references ?? []).some((r) => /\b(19|20)\d{2}\b|https?:\/\/|\b(NG|CG)\d+\b/.test(r)),
    ).length,
  };
}

/**
 * Permutation (new index -> old index) that moves the correct option to
 * `targetIndex`, keeping distractors in their authored relative order.
 */
export function optionPermutation(question: QuizQuestion, targetIndex: number): number[] {
  const n = question.options.length;
  const target = ((targetIndex % n) + n) % n;
  const distractors = question.options.map((_, i) => i).filter((i) => i !== question.correctIndex);
  const order: number[] = [];
  let d = 0;
  for (let i = 0; i < n; i++) {
    order.push(i === target ? question.correctIndex : distractors[d++]);
  }
  return order;
}

export function permuteByOrder<T>(items: T[], order: number[]): T[] {
  return order.map((oldIndex) => items[oldIndex]);
}

/**
 * Same question, options permuted so the key lands on `targetIndex`. Text
 * untouched. Records `optionOrder` (new index -> authored index),
 * composing with any earlier permutation, so re-balancing an already
 * balanced question (catalog -> repository) is a no-op that keeps the
 * authored mapping for overlays keyed in authored order.
 */
export function balancedQuestion(question: QuizQuestion, targetIndex: number): QuizQuestion {
  if (isNumericOptions(question)) return question;
  const order = optionPermutation(question, targetIndex);
  const authored = question.optionOrder;
  return {
    ...question,
    options: permuteByOrder(question.options, order),
    optionsAr: question.optionsAr ? permuteByOrder(question.optionsAr, order) : question.optionsAr,
    optionRationales: question.optionRationales
      ? permuteByOrder(question.optionRationales, order)
      : question.optionRationales,
    optionOrder: authored ? order.map((oldIndex) => authored[oldIndex]) : order,
    correctIndex: order.indexOf(question.correctIndex),
  };
}

function hashCode(text: string): number {
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/**
 * Deterministically balance key positions across a set: question i targets
 * position (i + hash(set.id)) mod optionCount, so a 12-question set puts
 * exactly 3 keys in each position (numeric-option questions excepted).
 * Same input always yields the same order — safe for stored answers as
 * long as every rendering/grading surface uses it (see header).
 */
export function balancedQuizSet(set: QuizSet): QuizSet {
  const offset = hashCode(set.id);
  return {
    ...set,
    questions: set.questions.map((q, i) => balancedQuestion(q, i + offset)),
  };
}
