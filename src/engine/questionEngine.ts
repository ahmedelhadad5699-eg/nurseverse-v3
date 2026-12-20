/**
 * NurseVerse V3 — Question engine (pure functions, no React, no storage).
 *
 * One place that knows every question, which lesson teaches it, and how to
 * pick a round for a learner:
 *  - buildQuestionIndex: every question with its set, lesson, level, topic
 *    (set title) and a source quote taken from the lesson text.
 *  - pickRound: chooses N questions from a lesson or a set. Order of
 *    priority: questions the learner got wrong that are due, then never-seen
 *    questions, then the least recently seen. No repeats inside a round.
 *  - coverageAudit: per lesson and per level, how many questions exist.
 *
 * Difficulty is never invented. It is `unrated` until the learner has
 * answered; then it comes from real answers (see observedDifficulty).
 * Source quotes are matched automatically from the lesson text and must be
 * reviewed by a clinician before they are shown as references.
 */

import type { Lesson, QuizQuestion, QuizSet } from '../data/types';

export type Difficulty = 'unrated' | 'easy' | 'medium' | 'hard';

export interface IndexedQuestion {
  question: QuizQuestion;
  setId: string;
  topic: string;
  lessonId?: string;
  level?: number;
  sectionTitle?: string;
  /** Sentence from the lesson that best matches the question; flagged for review. */
  sourceQuote?: string;
  sourceNeedsReview: boolean;
}

export interface SeenRecord {
  /** Times answered, times wrong, ISO date of the last answer. */
  seen: number;
  wrong: number;
  lastISO?: string;
}

export type History = Record<string, SeenRecord>;

const STOP = new Set([
  'the',
  'a',
  'an',
  'of',
  'and',
  'or',
  'to',
  'in',
  'is',
  'are',
  'for',
  'with',
  'on',
  'at',
  'by',
  'what',
  'which',
  'how',
  'that',
  'this',
  'it',
  'be',
  'as',
  'from',
  'when',
  'should',
  'does',
  'do',
]);

export function tokens(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((w) => w.length > 2 && !STOP.has(w));
}

function sentencesOf(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 20);
}

/** Best matching lesson sentence for a question, or undefined when nothing overlaps enough. */
export function findSourceQuote(
  q: QuizQuestion,
  lesson: Lesson | undefined,
): { sectionTitle: string; quote: string } | undefined {
  if (!lesson) return undefined;
  const want = new Set([
    ...tokens(q.question),
    ...tokens(q.options[q.correctIndex] ?? ''),
    ...tokens(q.explanation),
  ]);
  if (want.size === 0) return undefined;
  let best: { sectionTitle: string; quote: string; score: number } | undefined;
  for (const section of lesson.sections) {
    const pool = [...sentencesOf(section.bodyEn), ...section.keyPoints];
    for (const sentence of pool) {
      const have = tokens(sentence);
      if (have.length === 0) continue;
      const hits = have.filter((w) => want.has(w)).length;
      const score = hits / Math.sqrt(have.length);
      if (hits >= 3 && (!best || score > best.score))
        best = { sectionTitle: section.title, quote: sentence, score };
    }
  }
  return best ? { sectionTitle: best.sectionTitle, quote: best.quote } : undefined;
}

export function buildQuestionIndex(sets: QuizSet[], lessons: Lesson[]): IndexedQuestion[] {
  const lessonBySet = new Map<string, Lesson>();
  for (const l of lessons) {
    if (!l.quizSetId) continue;
    const cur = lessonBySet.get(l.quizSetId);
    // A set named after its own lesson (quiz-NV-L04-004 -> NV-L04-004) belongs
    // to that lesson even when a sibling lesson links the same set.
    if (!cur || (l.quizSetId.includes(l.id) && !l.quizSetId.includes(cur.id)))
      lessonBySet.set(l.quizSetId, l);
  }
  const out: IndexedQuestion[] = [];
  for (const set of sets) {
    const lesson = lessonBySet.get(set.id);
    for (const question of set.questions) {
      const src = findSourceQuote(question, lesson);
      out.push({
        question,
        setId: set.id,
        topic: set.title,
        lessonId: lesson?.id,
        level: lesson?.level ?? set.level,
        sectionTitle: src?.sectionTitle,
        sourceQuote: src?.quote,
        sourceNeedsReview: true,
      });
    }
  }
  return out;
}

/** Difficulty from the learner's own answers: needs at least 3 answers. */
export function observedDifficulty(rec: SeenRecord | undefined): Difficulty {
  if (!rec || rec.seen < 3) return 'unrated';
  const missRate = rec.wrong / rec.seen;
  return missRate <= 0.2 ? 'easy' : missRate <= 0.5 ? 'medium' : 'hard';
}

export interface PickOptions {
  size: number;
  history: History;
  /** Questions already used in this session, never picked again. */
  excludeIds?: string[];
  /** Deterministic tie-break (defaults to original order). */
  seed?: number;
}

function rank(iq: IndexedQuestion, history: History): [number, number, string] {
  const rec = history[iq.question.id];
  if (!rec) return [1, 0, ''];
  if (rec.wrong > 0) return [0, -(rec.wrong / Math.max(1, rec.seen)), rec.lastISO ?? ''];
  return [2, 0, rec.lastISO ?? ''];
}

/** Pick a round from candidates. Wrong-before first, then unseen, then oldest seen. */
export function pickRound(candidates: IndexedQuestion[], opts: PickOptions): IndexedQuestion[] {
  const skip = new Set(opts.excludeIds ?? []);
  const seen = new Set<string>();
  const pool = candidates.filter((c) => {
    if (skip.has(c.question.id) || seen.has(c.question.id)) return false;
    seen.add(c.question.id);
    return true;
  });
  const ranked = pool
    .map((c, i) => ({ c, i, r: rank(c, opts.history) }))
    .sort(
      (a, b) => a.r[0] - b.r[0] || a.r[1] - b.r[1] || a.r[2].localeCompare(b.r[2]) || a.i - b.i,
    );
  return ranked.slice(0, Math.max(0, opts.size)).map((x) => x.c);
}

export function questionsForLesson(index: IndexedQuestion[], lesson: Lesson): IndexedQuestion[] {
  return index.filter(
    (q) =>
      q.lessonId === lesson.id || (lesson.quizSetId !== undefined && q.setId === lesson.quizSetId),
  );
}

/** Record a finished round into the history (pure: returns a new object). */
export function recordRound(
  history: History,
  answers: { id: string; correct: boolean }[],
  nowISO: string,
): History {
  const next: History = { ...history };
  for (const a of answers) {
    const prev = next[a.id] ?? { seen: 0, wrong: 0 };
    next[a.id] = { seen: prev.seen + 1, wrong: prev.wrong + (a.correct ? 0 : 1), lastISO: nowISO };
  }
  return next;
}

export interface CoverageRow {
  lessonId: string;
  title: string;
  level: number;
  questions: number;
  withSource: number;
}

export interface CoverageReport {
  lessons: number;
  lessonsWithNoQuestions: number;
  lessonsUnderTen: number;
  questions: number;
  withSourceQuote: number;
  byLevel: { level: number; lessons: number; questions: number; noQuestions: number }[];
  thin: CoverageRow[];
}

export function coverageAudit(index: IndexedQuestion[], lessons: Lesson[]): CoverageReport {
  const per = new Map<string, CoverageRow>();
  for (const l of lessons)
    per.set(l.id, { lessonId: l.id, title: l.title, level: l.level, questions: 0, withSource: 0 });
  const bySet = new Map<string, { questions: number; withSource: number }>();
  for (const q of index) {
    const s = bySet.get(q.setId) ?? { questions: 0, withSource: 0 };
    s.questions += 1;
    if (q.sourceQuote) s.withSource += 1;
    bySet.set(q.setId, s);
    const row = q.lessonId ? per.get(q.lessonId) : undefined;
    if (row) {
      row.questions += 1;
      if (q.sourceQuote) row.withSource += 1;
    }
  }
  // Lessons that share a quiz set with a sibling still have those questions
  // available: count the linked set when direct attribution found nothing.
  for (const l of lessons) {
    const row = per.get(l.id);
    if (row && row.questions === 0 && l.quizSetId) {
      const s = bySet.get(l.quizSetId);
      if (s) {
        row.questions = s.questions;
        row.withSource = s.withSource;
      }
    }
  }
  const rows = [...per.values()];
  const levels = [...new Set(rows.map((r) => r.level))].sort((a, b) => a - b);
  return {
    lessons: rows.length,
    lessonsWithNoQuestions: rows.filter((r) => r.questions === 0).length,
    lessonsUnderTen: rows.filter((r) => r.questions < 10).length,
    questions: index.length,
    withSourceQuote: index.filter((q) => q.sourceQuote).length,
    byLevel: levels.map((level) => {
      const rs = rows.filter((r) => r.level === level);
      return {
        level,
        lessons: rs.length,
        questions: rs.reduce((n, r) => n + r.questions, 0),
        noQuestions: rs.filter((r) => r.questions === 0).length,
      };
    }),
    thin: rows
      .filter((r) => r.questions < 10)
      .sort((a, b) => a.questions - b.questions || a.level - b.level)
      .slice(0, 40),
  };
}
