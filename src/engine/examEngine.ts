// Exam & question engine — V4 Phase 2.
//
// One engine for every exam mode the platform needs: learning (instant
// feedback), practice (untimed, no pass mark), timed assessment, specialty exams
// and a comprehensive exam. Selection is adaptive: a question whose competency
// the learner has not mastered is more likely to be picked, so a run spends its
// time on gaps instead of on material already proven.
//
// The question model is wider than the content the app ships today. Existing
// questions are single-best-answer (mcq); the engine and its grader also handle
// multiple-response, true/false, ordering, matching and calculation questions, so
// new content needs no engine change. Nothing here invents a clinical fact: the
// grader only compares the learner's answer with what the content already says.

import { QUIZ_INDEX, levelOfQuiz } from '../data/lessonIndex';
import { ensureLevels, getLoadedLevel, loadAllContent } from '../content/repository';
import { competenciesForSet } from './competency';
import type { CompetencyId } from './competency';
import type { QuizQuestion, QuizSet } from '../data/types';

export type QuestionType = 'mcq' | 'multi' | 'truefalse' | 'ordering' | 'matching' | 'calc';

export interface ExamQuestion {
  id: string;
  type: QuestionType;
  prompt: string;
  promptAr?: string;
  options: string[];
  optionsAr?: string[];
  /** mcq / truefalse / calc: index of the single correct option. */
  correctIndex?: number;
  /** multi: every correct option index. */
  correctIndexes?: number[];
  /** ordering: option indexes in the correct sequence. */
  correctOrder?: number[];
  /** matching: right-hand answer for each left option, aligned by index. */
  matches?: string[];
  explanation: string;
  explanationAr?: string;
  setId: string;
  setTitle: string;
  level?: number;
  competencyIds: CompetencyId[];
  /** New text awaiting clinician review. Never presented as approved. */
  draft: boolean;
}

export type Answer = number | number[] | Record<number, number> | null;

export const PASS_MARK = 70;

export function fromQuizQuestion(
  question: QuizQuestion,
  set: { id: string; title: string; level?: number },
  competencyIds: CompetencyId[],
): ExamQuestion {
  return {
    id: question.id,
    type: 'mcq',
    prompt: question.question,
    promptAr: question.questionAr,
    options: question.options,
    optionsAr: question.optionsAr,
    correctIndex: question.correctIndex,
    explanation: question.explanation,
    explanationAr: question.explanationAr,
    setId: set.id,
    setTitle: set.title,
    level: set.level,
    competencyIds,
    draft: question.draft === true,
  };
}

/** Every question in the given sets, with its competency mapping attached. */
export function examBankFromSets(sets: QuizSet[]): ExamQuestion[] {
  const bank: ExamQuestion[] = [];
  for (const set of sets) {
    const competencyIds = competenciesForSet(set.id);
    for (const question of set.questions) {
      bank.push(fromQuizQuestion(question, set, competencyIds));
    }
  }
  return bank;
}

export interface BankOptions {
  /** Only questions from this level. */
  level?: number;
  /** Only questions from these levels (a short run needs one chunk, not the library). */
  levels?: number[];
  /** Only questions whose competency is in this list. */
  competencyIds?: CompetencyId[];
}

/**
 * Load only the chunks this exam needs. A level exam fetches one level's
 * questions; a competency exam fetches the levels that hold those sets; the
 * comprehensive exam is the only one that loads everything.
 */
export async function loadExamBank(options: BankOptions = {}): Promise<ExamQuestion[]> {
  const matching = QUIZ_INDEX.filter((quiz) => {
    if (typeof options.level === 'number' && quiz.level !== options.level) return false;
    if (options.levels && options.levels.length > 0 && !options.levels.includes(quiz.level ?? -1)) {
      return false;
    }
    if (options.competencyIds && options.competencyIds.length > 0) {
      const ids = competenciesForSet(quiz.id);
      if (!ids.some((id) => options.competencyIds!.includes(id))) return false;
    }
    return true;
  });
  const matchingIds = new Set(matching.map((quiz) => quiz.id));

  if (matching.length === QUIZ_INDEX.length) {
    const { quizzes } = await loadAllContent();
    return examBankFromSets(quizzes);
  }

  const levels = Array.from(
    new Set(
      matching
        .map((quiz) => levelOfQuiz(quiz.id))
        .filter((level): level is number => typeof level === 'number'),
    ),
  );
  await ensureLevels(levels);

  const sets: QuizSet[] = [];
  for (const level of levels) {
    const bundle = getLoadedLevel(level);
    if (!bundle) continue;
    for (const quiz of bundle.quizzes) {
      if (matchingIds.has(quiz.id)) sets.push(quiz);
    }
  }
  return examBankFromSets(sets);
}

export type ExamMode = 'learning' | 'practice' | 'timed' | 'specialty' | 'comprehensive';

export interface ExamConfig {
  mode: ExamMode;
  /** How many questions the run asks for. */
  length: number;
  level?: number;
  competencyIds?: CompetencyId[];
  /** Seconds allowed; only for timed exams. */
  timeLimitSec?: number;
}

/** Per-mode defaults, all overridable. */
export function defaultConfig(mode: ExamMode, extra: Partial<ExamConfig> = {}): ExamConfig {
  const base: Record<ExamMode, Partial<ExamConfig>> = {
    learning: { length: 10 },
    practice: { length: 15 },
    timed: { length: 25, timeLimitSec: 25 * 60 },
    specialty: { length: 20, timeLimitSec: 30 * 60 },
    comprehensive: { length: 40, timeLimitSec: 50 * 60 },
  };
  return { mode, ...base[mode], ...extra } as ExamConfig;
}

function weightFor(question: ExamQuestion, mastery: Partial<Record<CompetencyId, number>>): number {
  if (question.competencyIds.length === 0) return 1;
  const scores = question.competencyIds.map((id) => mastery[id] ?? 0);
  const lowest = Math.min(...scores);
  // A competency at 0% is picked twice as often as one at 100%.
  return 1 + (100 - lowest) / 100;
}

/**
 * Adaptive selection: weighted sampling without replacement. Deterministic when
 * `random` is supplied, which is what the tests rely on.
 */
export function buildExam(
  bank: ExamQuestion[],
  config: ExamConfig,
  input: { mastery?: Partial<Record<CompetencyId, number>>; random?: () => number } = {},
): ExamQuestion[] {
  const mastery = input.mastery ?? {};
  const random = input.random ?? Math.random;
  const pool = [...bank];
  const picked: ExamQuestion[] = [];
  const target = Math.min(config.length, pool.length);

  while (picked.length < target && pool.length > 0) {
    const weights = pool.map((question) => weightFor(question, mastery));
    const total = weights.reduce((sum, weight) => sum + weight, 0);
    let ticket = random() * total;
    let index = pool.length - 1;
    for (let i = 0; i < pool.length; i += 1) {
      ticket -= weights[i];
      if (ticket <= 0) {
        index = i;
        break;
      }
    }
    picked.push(pool[index]);
    pool.splice(index, 1);
  }

  return picked;
}

export function isAnswered(question: ExamQuestion, answer: Answer): boolean {
  if (answer === null || answer === undefined) return false;
  if (typeof answer === 'number') return answer >= 0;
  if (Array.isArray(answer)) return answer.length > 0;
  return Object.keys(answer).length >= question.options.length;
}

/** True when the learner's answer matches what the content says. */
export function gradeAnswer(question: ExamQuestion, answer: Answer): boolean {
  if (answer === null || answer === undefined) return false;

  switch (question.type) {
    case 'mcq':
    case 'truefalse':
    case 'calc':
      return typeof answer === 'number' && answer === question.correctIndex;
    case 'multi': {
      if (!Array.isArray(answer) || !question.correctIndexes) return false;
      const given = [...new Set(answer)].sort((a, b) => a - b);
      const expected = [...new Set(question.correctIndexes)].sort((a, b) => a - b);
      return given.length === expected.length && given.every((value, i) => value === expected[i]);
    }
    case 'ordering': {
      if (!Array.isArray(answer) || !question.correctOrder) return false;
      return (
        answer.length === question.correctOrder.length &&
        answer.every((value, i) => value === question.correctOrder![i])
      );
    }
    case 'matching': {
      if (!question.matches || typeof answer !== 'object' || Array.isArray(answer)) return false;
      return question.options.every((_, left) => answer[left] === left);
    }
    default:
      return false;
  }
}

export interface CompetencyResult {
  id: CompetencyId;
  total: number;
  correct: number;
  pct: number;
}

export interface ExamResult {
  total: number;
  answered: number;
  correct: number;
  pct: number;
  passed: boolean;
  perCompetency: CompetencyResult[];
  missedQuestionIds: string[];
  /** Set ids the run drew from, for recording one attempt per set. */
  setIds: string[];
}

export function scoreExam(questions: ExamQuestion[], answers: Record<string, Answer>): ExamResult {
  let correct = 0;
  let answered = 0;
  const missedQuestionIds: string[] = [];
  const perCompetency = new Map<CompetencyId, CompetencyResult>();
  const setIds = new Set<string>();

  for (const question of questions) {
    setIds.add(question.setId);
    const answer = answers[question.id] ?? null;
    const gotIt = gradeAnswer(question, answer);
    if (isAnswered(question, answer)) answered += 1;
    if (gotIt) correct += 1;
    else missedQuestionIds.push(question.id);

    for (const id of question.competencyIds) {
      const row = perCompetency.get(id) ?? { id, total: 0, correct: 0, pct: 0 };
      row.total += 1;
      if (gotIt) row.correct += 1;
      row.pct = Math.round((row.correct / row.total) * 100);
      perCompetency.set(id, row);
    }
  }

  const total = questions.length;
  const pct = total === 0 ? 0 : Math.round((correct / total) * 100);
  // One pass mark everywhere: the modes differ in feedback and clock, not in what
  // counts as a pass. Practice still reports it so a learner can see progress.
  const passed = pct >= PASS_MARK;

  return {
    total,
    answered,
    correct,
    pct,
    passed,
    perCompetency: Array.from(perCompetency.values()).sort((a, b) => a.pct - b.pct),
    missedQuestionIds,
    setIds: Array.from(setIds),
  };
}

/** Seconds left for a timed run; null when the mode has no clock. */
export function secondsLeft(
  timeLimitSec: number | undefined,
  startedAt: number,
  now: number,
): number | null {
  if (!timeLimitSec) return null;
  return Math.max(0, Math.round(timeLimitSec - (now - startedAt) / 1000));
}

/** "12:05" for a clock display. */
export function formatClock(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds));
  const minutes = Math.floor(safe / 60);
  const rest = safe % 60;
  return `${minutes}:${String(rest).padStart(2, '0')}`;
}
