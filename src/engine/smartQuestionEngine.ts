/**
 * NurseVerse V3 — Smart adaptive question engine.
 *
 * A transparent, on-device item-response model. It does not invent a
 * learner score from nothing: ability starts from the learner's real
 * recorded attempts (shrunk toward zero when evidence is thin), then
 * updates after every answer in the live session. Item difficulty is
 * estimated only from visible question features (level, vignette,
 * stem/option complexity and question type) and is used solely to pick
 * the next most informative question — never shown as a certified
 * difficulty or a pass prediction.
 *
 * Selection priorities, in order of weight: previously missed or
 * fragile questions, questions due for spaced review, unseen
 * questions, then questions whose difficulty is near the learner's
 * current ability (target success probability ~65%, the productive
 * challenge zone), with a diversity penalty so one question type does
 * not dominate a session.
 */
import type { QuizQuestion } from '../data/types';
import type { AnswerConfidence } from './confidence';

export interface AttemptSummary {
  score: number;
  total: number;
  dateISO?: string;
}

export type SmartReason =
  | 'missed-before'
  | 'fragile-before'
  | 'due-review'
  | 'new-question'
  | 'right-challenge'
  | 'stretch'
  | 'rebuild';

export interface SmartChoice {
  question: QuizQuestion;
  difficulty: number;
  successProbability: number;
  reason: SmartReason;
  reasonEn: string;
  reasonAr: string;
}

export interface SmartSessionState {
  /** Latent ability on a logit scale, roughly -2.5..2.5. */
  ability: number;
  answeredIds: string[];
  /** Question types already used this session, for diversity. */
  usedTypes: string[];
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/** Question family from its stable id (expansion types included). */
export function questionType(question: QuizQuestion): string {
  const match = question.id.match(/-(self|esc|mis|step|kp|seq|sec)-\d+$/);
  if (match) return match[1];
  if (question.vignette) return 'case';
  return 'authored';
}

/**
 * Difficulty estimate on the same logit scale as ability.
 * Features only — no hidden labels, no invented clinical judgement.
 */
export function estimateDifficulty(question: QuizQuestion, level?: number): number {
  let d = -0.4;
  if (level && Number.isFinite(level)) d += (clamp(level, 1, 18) - 9) * 0.06;
  if (question.vignette) d += 0.45;
  const stemWords = question.question.split(/\s+/).filter(Boolean).length;
  d += clamp((stemWords - 18) / 60, -0.2, 0.45);
  const optionLengths = question.options.map((o) => o.length);
  const meanOption = optionLengths.reduce((a, b) => a + b, 0) / Math.max(1, optionLengths.length);
  d += clamp((meanOption - 45) / 220, -0.15, 0.35);
  if (/\b(not|except|least|never)\b/i.test(question.question)) d += 0.25;
  switch (questionType(question)) {
    case 'sec':
      d -= 0.35;
      break;
    case 'kp':
      d -= 0.15;
      break;
    case 'self':
      d += 0.1;
      break;
    case 'step':
      d += 0.15;
      break;
    case 'seq':
      d += 0.3;
      break;
    case 'mis':
      d += 0.35;
      break;
    case 'esc':
      d += 0.45;
      break;
    case 'case':
      d += 0.3;
      break;
    default:
      break;
  }
  return clamp(d, -2, 2);
}

export function successProbability(ability: number, difficulty: number): number {
  return 1 / (1 + Math.exp(-(ability - difficulty)));
}

/** Starting ability from real attempts, shrunk when evidence is thin. */
export function initialAbility(attempts: readonly AttemptSummary[]): number {
  let correct = 0;
  let total = 0;
  for (const a of attempts) {
    if (!Number.isFinite(a.score) || !Number.isFinite(a.total) || a.total <= 0) continue;
    correct += clamp(a.score, 0, a.total);
    total += a.total;
  }
  if (total === 0) return 0;
  // Beta-style shrinkage: 10 pseudo-answers at 50% keep a tiny sample
  // from producing an extreme ability estimate.
  const p = (correct + 5) / (total + 10);
  return clamp(Math.log(p / (1 - p)), -2.5, 2.5);
}

/**
 * Update ability after one answer. Confidence matters: a confident
 * error is strong evidence of a misconception (bigger drop), while a
 * guessed-correct answer is weak evidence of mastery (smaller rise).
 */
export function updateAbility(
  ability: number,
  difficulty: number,
  correct: boolean,
  confidence?: AnswerConfidence | null,
): number {
  const p = successProbability(ability, difficulty);
  let step = 0.55 * ((correct ? 1 : 0) - p);
  if (!correct && confidence === 'sure') step *= 1.5;
  if (correct && confidence === 'guessing') step *= 0.45;
  if (correct && confidence === 'sure') step *= 1.15;
  return clamp(ability + step, -2.5, 2.5);
}

export function abilityBand(ability: number): { en: string; ar: string } {
  if (ability < -0.8) return { en: 'Rebuilding foundations', ar: 'إعادة بناء الأساسيات' };
  if (ability < -0.15) return { en: 'Building up', ar: 'قيد البناء' };
  if (ability < 0.55) return { en: 'Steady', ar: 'مستقر' };
  if (ability < 1.2) return { en: 'Strong', ar: 'قوي' };
  return { en: 'Advanced', ar: 'متقدم' };
}

const REASONS: Record<SmartReason, { en: string; ar: string }> = {
  'missed-before': {
    en: 'Smart pick: you missed this before — repairing it now fixes the gap.',
    ar: 'اختيار ذكي: أخطأت في هذا من قبل — إصلاحه الآن يسد الفجوة.',
  },
  'fragile-before': {
    en: 'Smart pick: you guessed this right before — proving it again makes it solid.',
    ar: 'اختيار ذكي: خمّنت هذا صحيحاً من قبل — إثباته مجدداً يجعله ثابتاً.',
  },
  'due-review': {
    en: 'Smart pick: this question is due for spaced review today.',
    ar: 'اختيار ذكي: هذا السؤال مستحق للمراجعة المتباعدة اليوم.',
  },
  'new-question': {
    en: 'Smart pick: a new question to widen your coverage.',
    ar: 'اختيار ذكي: سؤال جديد لتوسيع تغطيتك.',
  },
  'right-challenge': {
    en: 'Smart pick: matched to your current level — challenging, not crushing.',
    ar: 'اختيار ذكي: مناسب لمستواك الحالي — تحدٍّ دون إحباط.',
  },
  stretch: {
    en: 'Smart pick: you are doing well, so this one stretches you.',
    ar: 'اختيار ذكي: أداؤك جيد، لذا هذا السؤال يرفع التحدي.',
  },
  rebuild: {
    en: 'Smart pick: stepping down briefly to rebuild the basics.',
    ar: 'اختيار ذكي: خطوة أخف مؤقتاً لإعادة بناء الأساسيات.',
  },
};

export interface ChooseOptions {
  ability: number;
  level?: number;
  wrongIds?: readonly string[];
  fragileIds?: readonly string[];
  dueIds?: readonly string[];
  seenIds?: readonly string[];
  usedTypes?: readonly string[];
  /** Deterministic tie-break seed (session-stable). */
  seed?: number;
}

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

/** Pick the next most useful question from the remaining candidates. */
export function chooseNextQuestion(
  candidates: readonly QuizQuestion[],
  opts: ChooseOptions,
): SmartChoice | undefined {
  if (candidates.length === 0) return undefined;
  const wrong = new Set(opts.wrongIds ?? []);
  const fragile = new Set(opts.fragileIds ?? []);
  const due = new Set(opts.dueIds ?? []);
  const seen = new Set(opts.seenIds ?? []);
  const typeCounts = new Map<string, number>();
  for (const t of opts.usedTypes ?? []) typeCounts.set(t, (typeCounts.get(t) ?? 0) + 1);
  const seed = opts.seed ?? 0;

  let best: (SmartChoice & { score: number }) | undefined;
  for (const question of candidates) {
    const difficulty = estimateDifficulty(question, opts.level);
    const p = successProbability(opts.ability, difficulty);
    // Information is highest near the productive-challenge target.
    let score = 2.2 * (1 - Math.abs(p - 0.65) / 0.65);
    let reason: SmartReason = p > 0.82 ? 'rebuild' : p < 0.42 ? 'stretch' : 'right-challenge';
    if (wrong.has(question.id)) {
      score += 5;
      reason = 'missed-before';
    } else if (fragile.has(question.id)) {
      score += 4.2;
      reason = 'fragile-before';
    } else if (due.has(question.id)) {
      score += 3.6;
      reason = 'due-review';
    } else if (!seen.has(question.id)) {
      score += 1.1;
      if (reason === 'right-challenge') reason = 'new-question';
    }
    score -= 0.55 * (typeCounts.get(questionType(question)) ?? 0);
    score += hash(`${seed}:${question.id}`) * 0.08;
    if (!best || score > best.score) {
      best = {
        question,
        difficulty,
        successProbability: p,
        reason,
        reasonEn: REASONS[reason].en,
        reasonAr: REASONS[reason].ar,
        score,
      };
    }
  }
  if (!best) return undefined;
  const { score: _score, ...choice } = best;
  return choice;
}

export interface SetRecommendation {
  setId: string;
  reasonEn: string;
  reasonAr: string;
}

/**
 * Recommend the next set to practise: a set with due review questions
 * first, then the weakest attempted set, then the earliest unseen set.
 * Real recorded data only — with no attempts it honestly says start.
 */
export function recommendNextSet(
  sets: readonly { id: string; title: string; level?: number }[],
  attempts: Readonly<Record<string, AttemptSummary & { wrongQuestionIds?: string[] }>>,
  dueSetIds: readonly string[] = [],
): SetRecommendation | undefined {
  if (sets.length === 0) return undefined;
  const due = sets.find((s) => dueSetIds.includes(s.id));
  if (due) {
    return {
      setId: due.id,
      reasonEn: `Due review waiting in “${due.title}” — spaced repetition works best on time.`,
      reasonAr: 'مراجعة مستحقة بانتظارك — التكرار المتباعد يعمل أفضل في موعده.',
    };
  }
  let weakest: { set: (typeof sets)[number]; pct: number } | undefined;
  for (const set of sets) {
    const a = attempts[set.id];
    if (!a || a.total <= 0) continue;
    const pct = (a.score / a.total) * 100;
    if (!weakest || pct < weakest.pct) weakest = { set, pct };
  }
  if (weakest && weakest.pct < 85) {
    return {
      setId: weakest.set.id,
      reasonEn: `Your weakest set is “${weakest.set.title}” at ${Math.round(weakest.pct)}% — the engine will repair missed questions first.`,
      reasonAr: `أضعف مجموعة لديك هي «${weakest.set.title}» بنسبة ${Math.round(weakest.pct)}٪ — سيصلح المحرك الأسئلة المخطئة أولاً.`,
    };
  }
  const unseen = [...sets]
    .filter((s) => !attempts[s.id])
    .sort((a, b) => (a.level ?? 99) - (b.level ?? 99))[0];
  if (unseen) {
    return {
      setId: unseen.id,
      reasonEn: `Next new ground: “${unseen.title}”. The engine adapts difficulty as you answer.`,
      reasonAr: 'أرض جديدة تالية — يكيّف المحرك الصعوبة أثناء إجابتك.',
    };
  }
  const first = sets[0];
  return {
    setId: first.id,
    reasonEn: `Keep sharp with “${first.title}” — the engine will stretch your difficulty.`,
    reasonAr: 'حافظ على حدّتك — سيرفع المحرك مستوى التحدي.',
  };
}
