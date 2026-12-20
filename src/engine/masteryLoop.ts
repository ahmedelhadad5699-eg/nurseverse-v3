/**
 * NurseVerse V3 — per-topic mastery / retention loop (pure engine).
 *
 * What this adds over the existing engines:
 * - `confidence.ts` classifies one rated answer (solid, fragile-correct,
 *   confident-error, …) but has no memory across days.
 * - `pedagogy.ts` gates a whole level on lesson/quiz-set completion.
 * - `competency.ts` / `evidence.ts` aggregate the eight competencies
 *   (30-day half-life, source weights) but cannot say whether *this
 *   topic* is retained, or what to do about it next.
 *
 * This module answers, for one topic and from the learner's own real
 * attempts only: how strong is the evidence of mastery right now, how
 * fast will that estimate decay if they do nothing, and what is the
 * single next best action. No UI, no storage, no network, no voice,
 * no invented norms, no comparison to other learners, no pass or
 * certification claim. Every number is derived from `attempts`.
 *
 * Model (deliberately transparent, not a validated psychometric fit):
 *
 * 1. Attempt value. Accuracy and confidence calibration are folded
 *    into one value per attempt (see `attemptValue`): a sure correct
 *    answer is full evidence (1), a guessed correct answer is fragile
 *    (0.55), an unrated correct answer is 0.95 (rating is optional in
 *    `confidence.ts` and must never block mastery), and a sure *wrong*
 *    answer is -0.25 — a misconception the learner would act on is
 *    worse evidence than an aware gap (0).
 * 2. Recency / decay. Each attempt is weighted by a half-life, in the
 *    spirit of `evidence.ts`. The half-life grows with demonstrated
 *    spacing (14 days, +7 per extra spaced-success day, capped at 56):
 *    knowledge proven on separate days is retained longer than
 *    knowledge crammed into one sitting.
 * 3. Attempt count / shrinkage. The estimate is shrunk toward a
 *    chance-level prior (0.25, the 4-option MCQ floor) with the
 *    strength of 3 effective attempts:
 *      estimate = (Σ wᵢvᵢ + 3·0.25) / (Σ wᵢ + 3)
 *    One correct answer therefore reads ~44%, never 100%, and stale
 *    evidence regresses toward chance as its weight fades. That
 *    regression is "we no longer know", not "the learner improved" —
 *    `evidenceConfidence` falls alongside it and the level gates
 *    below still require fresh spaced success.
 * 4. Repetition discount. Re-answering the same `questionId` counts
 *    0.6×, 0.36×, … so memorising one item cannot inflate a topic.
 *    Attempts without a `questionId` still count toward accuracy but
 *    cannot prove question variety (see the distinct-question gate).
 *
 * Levels are gated on honest evidence, not on the estimate alone:
 * cramming 20 correct answers in one day caps at `developing`,
 * because `proficient`/`mastered` require success on different days,
 * a minimum attempt count, varied questions, and no unresolved
 * confident error. Percentages are floored, never rounded up (house
 * rule, same as the pedagogy mastery gates).
 */

import { classifyConfidence } from './confidence';
import type { AnswerConfidence } from './confidence';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type MasteryLevel = 'unseen' | 'novice' | 'developing' | 'proficient' | 'mastered';

export const MASTERY_LEVELS: readonly MasteryLevel[] = [
  'unseen',
  'novice',
  'developing',
  'proficient',
  'mastered',
];

/** English first, Arabic underneath (house rule). */
export const MASTERY_LEVEL_LABELS: Record<MasteryLevel, { en: string; ar: string }> = {
  unseen: { en: 'Not started', ar: 'لم يبدأ بعد' },
  novice: { en: 'Novice', ar: 'مبتدئ' },
  developing: { en: 'Developing', ar: 'قيد التطوير' },
  proficient: { en: 'Proficient', ar: 'متمكن' },
  mastered: { en: 'Mastered', ar: 'متقن' },
};

/** One real answered question on a topic. The only input that counts. */
export interface TopicAttempt {
  topicId: string;
  /**
   * Stable question id. Required to prove question variety and to
   * apply the repetition discount; attempts without one still count
   * toward accuracy but never toward the distinct-question gate.
   */
  questionId?: string;
  correct: boolean;
  /** Optional pre-answer rating from `confidence.ts`; null/omitted = unrated. */
  confidence?: AnswerConfidence | null;
  /** ISO timestamp of the attempt. Future-dated attempts are excluded. */
  atISO: string;
  /**
   * Learner-local calendar day 'YYYY-MM-DD', when the caller knows it.
   * Spaced-success days are counted on this day; without it the UTC
   * day of `atISO` is used.
   */
  day?: string;
}

export interface MasteryLoopOptions {
  /** Chance-level prior the estimate shrinks toward. Default 0.25. */
  priorMean?: number;
  /** Prior strength, in effective attempts. Default 3. */
  priorStrength?: number;
  /** Half-life with no spaced success yet, in days. Default 14. */
  baseHalfLifeDays?: number;
  /** Half-life ceiling however well spaced, in days. Default 56. */
  maxHalfLifeDays?: number;
  /** Learner-local 'YYYY-MM-DD' for due-day maths; default: UTC day of now. */
  todayDay?: string;
}

export const MASTERY_LOOP_DEFAULTS = {
  priorMean: 0.25,
  priorStrength: 3,
  baseHalfLifeDays: 14,
  maxHalfLifeDays: 56,
  /** Extra half-life days earned per spaced-success day beyond the first. */
  halfLifePerSpacedDay: 7,
  /** Weight multiplier for each repeat of the same question. */
  repeatDiscount: 0.6,
} as const;

export interface LevelRequirement {
  minEstimate: number;
  minAttempts: number;
  minSpacedSuccessDays: number;
  minDistinctQuestions: number;
  /** An unresolved sure-but-wrong answer caps the level below this one. */
  requiresNoUnresolvedConfidentError: boolean;
}

/**
 * Honest evidence required per level. `novice`/`unseen` need no gate:
 * one attempt makes a novice, zero attempts is unseen — the engine
 * never claims more than the evidence shows.
 */
export const LEVEL_REQUIREMENTS: Record<
  Exclude<MasteryLevel, 'unseen' | 'novice'>,
  LevelRequirement
> = {
  developing: {
    minEstimate: 0.45,
    minAttempts: 4,
    minSpacedSuccessDays: 1,
    minDistinctQuestions: 3,
    requiresNoUnresolvedConfidentError: false,
  },
  proficient: {
    minEstimate: 0.65,
    minAttempts: 8,
    minSpacedSuccessDays: 2,
    minDistinctQuestions: 5,
    requiresNoUnresolvedConfidentError: true,
  },
  mastered: {
    minEstimate: 0.8,
    minAttempts: 12,
    minSpacedSuccessDays: 3,
    minDistinctQuestions: 8,
    requiresNoUnresolvedConfidentError: true,
  },
};

export type EvidenceConfidence = 'none' | 'low' | 'medium' | 'high';

export interface CalibrationCounts {
  rated: number;
  confidentErrors: number;
  fragileCorrect: number;
  awareGaps: number;
  building: number;
  solid: number;
}

export interface DecayOutlook {
  /** Retention half-life implied by the spacing demonstrated so far. */
  halfLifeDays: number;
  /** Estimate if the learner does nothing for 7 / 30 days (floored %). */
  estimateIn7DaysPct: number;
  estimateIn30DaysPct: number;
  /**
   * Day the estimate is forecast to fall below the current level's
   * floor — the honest "review by" date. Null when unseen/novice
   * (nothing proven to lose yet).
   */
  reviewDueDay: string | null;
  daysUntilReview: number | null;
}

export interface TopicMasteryState {
  topicId: string;
  level: MasteryLevel;
  /** Shrunk, decay-weighted mastery estimate, 0..1. */
  estimate: number;
  /** Floored percentage for display; never rounded up. */
  estimatePct: number;
  /** How much evidence backs the estimate (effective, decayed weight). */
  evidenceConfidence: EvidenceConfidence;
  attempts: number;
  correct: number;
  /** Raw accuracy over all valid attempts; null when none. */
  accuracyPct: number | null;
  /** Recency-weighted accuracy; null when none. */
  weightedAccuracyPct: number | null;
  distinctQuestions: number;
  activeDays: number;
  /** Days with ≥1 non-guessed correct answer and ≥60% day accuracy. */
  spacedSuccessDays: number;
  lastAttemptDay: string | null;
  daysSinceLastAttempt: number | null;
  calibration: CalibrationCounts;
  /**
   * 1 − RMSE between stated confidence (guessing .4 / unsure .65 /
   * sure .9) and outcome, as a floored %. Null when nothing was
   * rated — no invented calibration score.
   */
  calibrationScorePct: number | null;
  /** Sure-but-wrong with no later sure-and-correct answer after it. */
  unresolvedConfidentError: boolean;
  /** Attempts dropped as invalid, future-dated, or for another topic. */
  excludedAttempts: number;
  decay: DecayOutlook;
  /** Next level up and exactly what evidence is missing for it. */
  nextLevel: MasteryLevel | null;
  missingForNextLevel: string[];
  missingForNextLevelAr: string[];
  /** Why the estimate is what it is, in learner words. EN first. */
  reasons: string[];
  reasonsAr: string[];
}

export interface DecayForecastPoint {
  daysFromNow: number;
  day: string;
  estimatePct: number;
  level: MasteryLevel;
}

export interface DecayForecast {
  topicId: string;
  halfLifeDays: number;
  /** Forecast assuming no further practice. */
  points: DecayForecastPoint[];
  reviewDueDay: string | null;
  daysUntilReview: number | null;
}

export type NextActionKind =
  | 'start-topic'
  | 'fix-misconception'
  | 'relearn'
  | 'spaced-review'
  | 'retrieval-practice'
  | 'new-questions'
  | 'practice-more'
  | 'return-tomorrow'
  | 'maintain';

export interface NextBestAction {
  kind: NextActionKind;
  topicId: string;
  /** 'YYYY-MM-DD' the action is due; today unless spacing/maintenance says later. */
  dueDay: string;
  /** Higher = do first when ranking across topics. */
  priority: number;
  /** Suggested number of questions, when the action is countable. */
  targetQuestions: number | null;
  reasonEn: string;
  reasonAr: string;
}

// ---------------------------------------------------------------------------
// Small pure helpers
// ---------------------------------------------------------------------------

const DAY_MS = 86_400_000;

function clamp(value: number, min: number, max: number, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

function floorPct(fraction: number): number {
  return Math.floor(clamp(fraction, 0, 1, 0) * 100);
}

/** 'YYYY-MM-DD' that really exists (rejects roll-overs like 2026-02-31). */
function isValidDay(day: string | undefined): day is string {
  if (!day || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return false;
  const date = new Date(`${day}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === day;
}

function dayOfMs(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

function addDays(day: string, days: number): string {
  return dayOfMs(Date.parse(`${day}T00:00:00.000Z`) + days * DAY_MS);
}

function daysBetween(fromDay: string, toDay: string): number {
  return Math.round(
    (Date.parse(`${toDay}T00:00:00.000Z`) - Date.parse(`${fromDay}T00:00:00.000Z`)) / DAY_MS,
  );
}

interface ResolvedOptions {
  priorMean: number;
  priorStrength: number;
  baseHalfLifeDays: number;
  maxHalfLifeDays: number;
  todayDay: string;
}

function resolveOptions(nowMs: number, options?: MasteryLoopOptions): ResolvedOptions {
  const base = clamp(
    options?.baseHalfLifeDays ?? MASTERY_LOOP_DEFAULTS.baseHalfLifeDays,
    1,
    365,
    MASTERY_LOOP_DEFAULTS.baseHalfLifeDays,
  );
  return {
    priorMean: clamp(options?.priorMean ?? MASTERY_LOOP_DEFAULTS.priorMean, 0, 1, 0.25),
    priorStrength: clamp(options?.priorStrength ?? MASTERY_LOOP_DEFAULTS.priorStrength, 0, 100, 3),
    baseHalfLifeDays: base,
    maxHalfLifeDays: Math.max(
      base,
      clamp(options?.maxHalfLifeDays ?? MASTERY_LOOP_DEFAULTS.maxHalfLifeDays, 1, 730, 56),
    ),
    todayDay: isValidDay(options?.todayDay) ? options.todayDay : dayOfMs(nowMs),
  };
}

/**
 * Evidence value of one attempt: accuracy adjusted by calibration.
 * Exported so wiring/tests can explain a single answer's contribution
 * with the same numbers the estimate uses.
 */
export function attemptValue(correct: boolean, confidence?: AnswerConfidence | null): number {
  if (correct) {
    switch (confidence) {
      case 'sure':
        return 1;
      case 'unsure':
        return 0.85;
      case 'guessing':
        return 0.55;
      default:
        return 0.95;
    }
  }
  // Sure and wrong is a misconception: it drags below a plain miss.
  return confidence === 'sure' ? -0.25 : 0;
}

/** Stated-confidence → implied probability, for the calibration score. */
const CONFIDENCE_PROBABILITY: Record<AnswerConfidence, number> = {
  guessing: 0.4,
  unsure: 0.65,
  sure: 0.9,
};

// ---------------------------------------------------------------------------
// Core computation
// ---------------------------------------------------------------------------

interface PreparedAttempt {
  attempt: TopicAttempt;
  atMs: number;
  day: string;
  /** Recency × repetition weight. */
  weight: number;
  value: number;
}

interface CoreResult {
  prepared: PreparedAttempt[];
  excluded: number;
  halfLifeDays: number;
  spacedSuccessDays: number;
  activeDays: number;
  distinctQuestions: number;
  /** Σ wᵢvᵢ and Σ wᵢ — everything the forecast needs. */
  weightedValueSum: number;
  weightSum: number;
  estimate: number;
}

function prepare(
  topicId: string,
  attempts: readonly TopicAttempt[],
  nowMs: number,
  opts: ResolvedOptions,
): CoreResult {
  const valid: { attempt: TopicAttempt; atMs: number; day: string }[] = [];
  let excluded = 0;
  for (const attempt of attempts) {
    const atMs = Date.parse(attempt.atISO);
    if (
      attempt.topicId !== topicId ||
      typeof attempt.correct !== 'boolean' ||
      !Number.isFinite(atMs) ||
      atMs > nowMs // future-dated evidence proves nothing yet
    ) {
      excluded += 1;
      continue;
    }
    valid.push({
      attempt,
      atMs,
      day: isValidDay(attempt.day) ? attempt.day : dayOfMs(atMs),
    });
  }
  // Chronological, stable for equal timestamps; input is never mutated.
  valid.sort((a, b) => a.atMs - b.atMs);

  // Spaced-success days first: they set the retention half-life.
  const byDay = new Map<string, { correct: number; total: number; solidCorrect: number }>();
  for (const { attempt, day } of valid) {
    const entry = byDay.get(day) ?? { correct: 0, total: 0, solidCorrect: 0 };
    entry.total += 1;
    if (attempt.correct) {
      entry.correct += 1;
      if (attempt.confidence !== 'guessing') entry.solidCorrect += 1;
    }
    byDay.set(day, entry);
  }
  let spacedSuccessDays = 0;
  for (const entry of byDay.values()) {
    if (entry.solidCorrect >= 1 && entry.correct / entry.total >= 0.6) spacedSuccessDays += 1;
  }

  const halfLifeDays = clamp(
    opts.baseHalfLifeDays +
      MASTERY_LOOP_DEFAULTS.halfLifePerSpacedDay * Math.max(0, spacedSuccessDays - 1),
    opts.baseHalfLifeDays,
    opts.maxHalfLifeDays,
    opts.baseHalfLifeDays,
  );

  const seenPerQuestion = new Map<string, number>();
  const distinct = new Set<string>();
  let weightedValueSum = 0;
  let weightSum = 0;
  const prepared = valid.map(({ attempt, atMs, day }) => {
    const ageDays = Math.max(0, (nowMs - atMs) / DAY_MS);
    let weight = Math.pow(0.5, ageDays / halfLifeDays);
    if (attempt.questionId) {
      distinct.add(attempt.questionId);
      const repeats = seenPerQuestion.get(attempt.questionId) ?? 0;
      weight *= Math.pow(MASTERY_LOOP_DEFAULTS.repeatDiscount, repeats);
      seenPerQuestion.set(attempt.questionId, repeats + 1);
    }
    const value = attemptValue(attempt.correct, attempt.confidence);
    weightedValueSum += weight * value;
    weightSum += weight;
    return { attempt, atMs, day, weight, value };
  });

  const estimate = clamp(
    (weightedValueSum + opts.priorStrength * opts.priorMean) / (weightSum + opts.priorStrength),
    0,
    1,
    opts.priorMean,
  );

  return {
    prepared,
    excluded,
    halfLifeDays,
    spacedSuccessDays,
    activeDays: byDay.size,
    distinctQuestions: distinct.size,
    weightedValueSum,
    weightSum,
    estimate,
  };
}

/** Estimate `daysAhead` from now with no new practice (weights all decay). */
function forecastEstimate(core: CoreResult, opts: ResolvedOptions, daysAhead: number): number {
  const decay = Math.pow(0.5, Math.max(0, daysAhead) / core.halfLifeDays);
  return clamp(
    (core.weightedValueSum * decay + opts.priorStrength * opts.priorMean) /
      (core.weightSum * decay + opts.priorStrength),
    0,
    1,
    opts.priorMean,
  );
}

interface EvidenceFacts {
  attempts: number;
  spacedSuccessDays: number;
  distinctQuestions: number;
  unresolvedConfidentError: boolean;
}

function meetsRequirement(estimate: number, facts: EvidenceFacts, req: LevelRequirement): boolean {
  return (
    estimate >= req.minEstimate &&
    facts.attempts >= req.minAttempts &&
    facts.spacedSuccessDays >= req.minSpacedSuccessDays &&
    facts.distinctQuestions >= req.minDistinctQuestions &&
    (!req.requiresNoUnresolvedConfidentError || !facts.unresolvedConfidentError)
  );
}

function levelFor(estimate: number, facts: EvidenceFacts): MasteryLevel {
  if (facts.attempts === 0) return 'unseen';
  if (meetsRequirement(estimate, facts, LEVEL_REQUIREMENTS.mastered)) return 'mastered';
  if (meetsRequirement(estimate, facts, LEVEL_REQUIREMENTS.proficient)) return 'proficient';
  if (meetsRequirement(estimate, facts, LEVEL_REQUIREMENTS.developing)) return 'developing';
  return 'novice';
}

function missingFor(
  estimate: number,
  facts: EvidenceFacts,
  level: Exclude<MasteryLevel, 'unseen' | 'novice'>,
): { en: string[]; ar: string[] } {
  const req = LEVEL_REQUIREMENTS[level];
  const en: string[] = [];
  const ar: string[] = [];
  if (facts.attempts < req.minAttempts) {
    en.push(`Answer ${req.minAttempts - facts.attempts} more question(s) on this topic`);
    ar.push(`أجب عن ${req.minAttempts - facts.attempts} سؤال/أسئلة أخرى في هذا الموضوع`);
  }
  if (facts.spacedSuccessDays < req.minSpacedSuccessDays) {
    const missing = req.minSpacedSuccessDays - facts.spacedSuccessDays;
    en.push(
      `Succeed on ${missing} more separate day(s) — same-day practice does not prove retention`,
    );
    ar.push(`انجح في ${missing} يوم/أيام منفصلة أخرى — التدريب في نفس اليوم لا يثبت الاحتفاظ`);
  }
  if (facts.distinctQuestions < req.minDistinctQuestions) {
    en.push(
      `Answer ${req.minDistinctQuestions - facts.distinctQuestions} more different question(s), not repeats`,
    );
    ar.push(
      `أجب عن ${req.minDistinctQuestions - facts.distinctQuestions} سؤال/أسئلة مختلفة أخرى، لا تكراراً`,
    );
  }
  if (req.requiresNoUnresolvedConfidentError && facts.unresolvedConfidentError) {
    en.push(
      'Fix the confident error: review why the sure answer was wrong, then answer surely and correctly',
    );
    ar.push('أصلح الخطأ الواثق: راجع لماذا كانت الإجابة المتأكدة خاطئة، ثم أجب بثقة وصواب');
  }
  if (estimate < req.minEstimate) {
    en.push(
      `Raise the mastery estimate to ${floorPct(req.minEstimate)}% (now ${floorPct(estimate)}%)`,
    );
    ar.push(`ارفع تقدير الإتقان إلى ${floorPct(req.minEstimate)}٪ (حالياً ${floorPct(estimate)}٪)`);
  }
  return { en, ar };
}

/** Days until the no-practice forecast falls below `floor`; null if never/already. */
function daysUntilBelow(core: CoreResult, opts: ResolvedOptions, floor: number): number | null {
  if (core.estimate < floor) return null;
  // Monotonic toward the prior; binary-search the crossing day.
  let lo = 0;
  let hi = 730;
  if (forecastEstimate(core, opts, hi) >= floor) return null;
  while (hi - lo > 1) {
    const mid = Math.floor((lo + hi) / 2);
    if (forecastEstimate(core, opts, mid) >= floor) lo = mid;
    else hi = mid;
  }
  return hi;
}

function evidenceConfidenceFor(weightSum: number): EvidenceConfidence {
  if (weightSum >= 10) return 'high';
  if (weightSum >= 5) return 'medium';
  if (weightSum > 0) return 'low';
  return 'none';
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Mastery state for one topic from the learner's own attempts.
 * `nowISO` is explicit so the maths is deterministic and testable.
 */
export function estimateTopicMastery(
  topicId: string,
  attempts: readonly TopicAttempt[],
  nowISO: string,
  options?: MasteryLoopOptions,
): TopicMasteryState {
  const nowMs = Date.parse(nowISO);
  const safeNowMs = Number.isFinite(nowMs) ? nowMs : Date.now();
  const opts = resolveOptions(safeNowMs, options);
  const core = prepare(topicId, attempts, safeNowMs, opts);
  const { prepared } = core;

  const correct = prepared.filter((p) => p.attempt.correct).length;
  const weightedCorrect = prepared.reduce((sum, p) => sum + (p.attempt.correct ? p.weight : 0), 0);

  const calibration: CalibrationCounts = {
    rated: 0,
    confidentErrors: 0,
    fragileCorrect: 0,
    awareGaps: 0,
    building: 0,
    solid: 0,
  };
  let squaredErrorSum = 0;
  let lastConfidentErrorMs = -Infinity;
  let lastSolidMs = -Infinity;
  for (const p of prepared) {
    const confidence = p.attempt.confidence;
    if (!confidence) continue;
    calibration.rated += 1;
    const outcome = classifyConfidence(confidence, p.attempt.correct);
    if (outcome === 'confident-error') {
      calibration.confidentErrors += 1;
      lastConfidentErrorMs = Math.max(lastConfidentErrorMs, p.atMs);
    } else if (outcome === 'fragile-correct') calibration.fragileCorrect += 1;
    else if (outcome === 'aware-gap') calibration.awareGaps += 1;
    else if (outcome === 'building') calibration.building += 1;
    else {
      calibration.solid += 1;
      lastSolidMs = Math.max(lastSolidMs, p.atMs);
    }
    const error = CONFIDENCE_PROBABILITY[confidence] - (p.attempt.correct ? 1 : 0);
    squaredErrorSum += error * error;
  }
  const unresolvedConfidentError = lastConfidentErrorMs > lastSolidMs;
  const calibrationScorePct =
    calibration.rated === 0 ? null : floorPct(1 - Math.sqrt(squaredErrorSum / calibration.rated));

  const facts: EvidenceFacts = {
    attempts: prepared.length,
    spacedSuccessDays: core.spacedSuccessDays,
    distinctQuestions: core.distinctQuestions,
    unresolvedConfidentError,
  };
  const level = levelFor(core.estimate, facts);
  const levelIndex = MASTERY_LEVELS.indexOf(level);
  const nextLevel = levelIndex < MASTERY_LEVELS.length - 1 ? MASTERY_LEVELS[levelIndex + 1] : null;
  const missing =
    nextLevel && nextLevel !== 'novice' && nextLevel !== 'unseen'
      ? missingFor(core.estimate, facts, nextLevel)
      : { en: [], ar: [] };

  const last = prepared[prepared.length - 1];
  const lastAttemptDay = last ? last.day : null;

  const levelFloor =
    level === 'mastered' || level === 'proficient' || level === 'developing'
      ? LEVEL_REQUIREMENTS[level].minEstimate
      : null;
  const daysUntilReview = levelFloor === null ? null : daysUntilBelow(core, opts, levelFloor);

  const reasons: string[] = [];
  const reasonsAr: string[] = [];
  if (prepared.length === 0) {
    reasons.push('No answered questions on this topic yet — nothing is claimed.');
    reasonsAr.push('لا توجد أسئلة مُجابة في هذا الموضوع بعد — لا يُدّعى شيء.');
  } else {
    reasons.push(
      `${prepared.length} answered question(s) over ${core.activeDays} day(s); ` +
        `${core.spacedSuccessDays} spaced-success day(s), ${core.distinctQuestions} different question(s).`,
    );
    reasonsAr.push(
      `${prepared.length} سؤال/أسئلة مُجابة على مدى ${core.activeDays} يوم/أيام؛ ` +
        `${core.spacedSuccessDays} يوم/أيام نجاح متباعدة، ${core.distinctQuestions} سؤال/أسئلة مختلفة.`,
    );
    if (calibration.confidentErrors > 0) {
      reasons.push(
        `${calibration.confidentErrors} confident error(s) — sure but wrong — pull the estimate down most.`,
      );
      reasonsAr.push(
        `${calibration.confidentErrors} خطأ/أخطاء واثقة — متأكد لكن مخطئ — تخفض التقدير أكثر من غيرها.`,
      );
    }
    if (calibration.fragileCorrect > 0) {
      reasons.push(
        `${calibration.fragileCorrect} correct answer(s) were guesses, so they count as fragile, not learned.`,
      );
      reasonsAr.push(
        `${calibration.fragileCorrect} إجابة/إجابات صحيحة كانت تخميناً، لذا تُحسب هشة لا متعلَّمة.`,
      );
    }
    reasons.push(
      `Older answers fade with a ${core.halfLifeDays}-day half-life; spaced success lengthens it.`,
    );
    reasonsAr.push(
      `الإجابات الأقدم تتلاشى بنصف عمر ${core.halfLifeDays} يوماً؛ النجاح المتباعد يطيله.`,
    );
  }

  return {
    topicId,
    level,
    estimate: Math.round(core.estimate * 10000) / 10000,
    estimatePct: floorPct(core.estimate),
    evidenceConfidence: evidenceConfidenceFor(core.weightSum),
    attempts: prepared.length,
    correct,
    accuracyPct: prepared.length === 0 ? null : floorPct(correct / prepared.length),
    weightedAccuracyPct: core.weightSum === 0 ? null : floorPct(weightedCorrect / core.weightSum),
    distinctQuestions: core.distinctQuestions,
    activeDays: core.activeDays,
    spacedSuccessDays: core.spacedSuccessDays,
    lastAttemptDay,
    daysSinceLastAttempt:
      lastAttemptDay === null ? null : Math.max(0, daysBetween(lastAttemptDay, opts.todayDay)),
    calibration,
    calibrationScorePct,
    unresolvedConfidentError,
    excludedAttempts: core.excluded,
    decay: {
      halfLifeDays: core.halfLifeDays,
      estimateIn7DaysPct: floorPct(forecastEstimate(core, opts, 7)),
      estimateIn30DaysPct: floorPct(forecastEstimate(core, opts, 30)),
      reviewDueDay: daysUntilReview === null ? null : addDays(opts.todayDay, daysUntilReview),
      daysUntilReview,
    },
    nextLevel,
    missingForNextLevel: missing.en,
    missingForNextLevelAr: missing.ar,
    reasons,
    reasonsAr,
  };
}

/**
 * States for every topic in `attempts`, plus any `topicIds` the caller
 * wants shown even when unseen (in the caller's order first, then any
 * remaining attempted topics alphabetically). Deterministic.
 */
export function estimateAllTopics(
  attempts: readonly TopicAttempt[],
  nowISO: string,
  topicIds: readonly string[] = [],
  options?: MasteryLoopOptions,
): TopicMasteryState[] {
  const ordered: string[] = [];
  for (const id of topicIds) if (!ordered.includes(id)) ordered.push(id);
  const extra = Array.from(new Set(attempts.map((a) => a.topicId)))
    .filter((id) => !ordered.includes(id))
    .sort();
  return [...ordered, ...extra].map((id) => estimateTopicMastery(id, attempts, nowISO, options));
}

/**
 * Decay forecast assuming no further practice. Horizons are deduped,
 * sorted, and invalid/negative values dropped; default 7/14/30/60.
 */
export function forecastDecay(
  topicId: string,
  attempts: readonly TopicAttempt[],
  nowISO: string,
  horizonDays: readonly number[] = [7, 14, 30, 60],
  options?: MasteryLoopOptions,
): DecayForecast {
  const nowMs = Date.parse(nowISO);
  const safeNowMs = Number.isFinite(nowMs) ? nowMs : Date.now();
  const opts = resolveOptions(safeNowMs, options);
  const core = prepare(topicId, attempts, safeNowMs, opts);
  const state = estimateTopicMastery(topicId, attempts, nowISO, options);
  const facts: EvidenceFacts = {
    attempts: core.prepared.length,
    spacedSuccessDays: core.spacedSuccessDays,
    distinctQuestions: core.distinctQuestions,
    unresolvedConfidentError: state.unresolvedConfidentError,
  };
  const horizons = Array.from(
    new Set(horizonDays.filter((d) => Number.isFinite(d) && d >= 0).map((d) => Math.floor(d))),
  ).sort((a, b) => a - b);
  return {
    topicId,
    halfLifeDays: core.halfLifeDays,
    points: horizons.map((daysFromNow) => {
      const estimate = forecastEstimate(core, opts, daysFromNow);
      return {
        daysFromNow,
        day: addDays(opts.todayDay, daysFromNow),
        estimatePct: floorPct(estimate),
        level: levelFor(estimate, facts),
      };
    }),
    reviewDueDay: state.decay.reviewDueDay,
    daysUntilReview: state.decay.daysUntilReview,
  };
}

// ---------------------------------------------------------------------------
// Next best action
// ---------------------------------------------------------------------------

/**
 * The single most useful next step for a topic, in safety-first order:
 * confident errors before everything, relearn before more quizzing
 * when accuracy is low, decay review before new material when proven
 * knowledge is about to fade, and "come back tomorrow" instead of
 * same-day cramming when only spacing is missing.
 */
export function nextBestAction(
  state: TopicMasteryState,
  nowISO: string,
  options?: MasteryLoopOptions,
): NextBestAction {
  const nowMs = Date.parse(nowISO);
  const opts = resolveOptions(Number.isFinite(nowMs) ? nowMs : Date.now(), options);
  const today = opts.todayDay;
  const base = { topicId: state.topicId, dueDay: today, targetQuestions: null as number | null };

  if (state.level === 'unseen') {
    return {
      ...base,
      kind: 'start-topic',
      priority: 40,
      reasonEn: 'Not started yet — read the lesson, then answer a first set of questions.',
      reasonAr: 'لم يبدأ بعد — اقرأ الدرس، ثم أجب عن أول مجموعة أسئلة.',
    };
  }

  if (state.unresolvedConfidentError) {
    return {
      ...base,
      kind: 'fix-misconception',
      priority: 100,
      targetQuestions: 3,
      reasonEn:
        'A sure answer was wrong and has not been corrected yet — review why, then retest. This is the riskiest gap.',
      reasonAr:
        'إجابة متأكدة كانت خاطئة ولم تُصحَّح بعد — راجع السبب، ثم أعد الاختبار. هذه أخطر فجوة.',
    };
  }

  if (
    state.attempts >= LEVEL_REQUIREMENTS.developing.minAttempts &&
    state.weightedAccuracyPct !== null &&
    state.weightedAccuracyPct < 50
  ) {
    return {
      ...base,
      kind: 'relearn',
      priority: 90,
      reasonEn:
        'Recent accuracy is below 50% — re-read the lesson and explanations before more questions.',
      reasonAr: 'الدقة الأخيرة أقل من ٥٠٪ — أعد قراءة الدرس والشروح قبل مزيد من الأسئلة.',
    };
  }

  const decayUrgent =
    (state.level === 'proficient' || state.level === 'mastered') &&
    state.decay.daysUntilReview !== null &&
    state.decay.daysUntilReview <= 7;
  if (decayUrgent) {
    return {
      ...base,
      kind: 'spaced-review',
      priority: 85,
      targetQuestions: 5,
      reasonEn: `Proven knowledge is fading — the estimate falls below ${state.level} in about ${state.decay.daysUntilReview} day(s) without review.`,
      reasonAr:
        'المعرفة المثبتة تتلاشى — سينخفض التقدير دون المستوى الحالي خلال أيام قليلة دون مراجعة.',
    };
  }

  if (
    state.calibration.fragileCorrect >= 2 &&
    state.calibration.fragileCorrect > state.calibration.solid &&
    state.level !== 'mastered'
  ) {
    return {
      ...base,
      kind: 'retrieval-practice',
      priority: 75,
      targetQuestions: 5,
      reasonEn:
        'Several correct answers were guesses — retrieval practice until you can answer with confidence.',
      reasonAr: 'عدة إجابات صحيحة كانت تخميناً — تدرّب على الاسترجاع حتى تجيب بثقة.',
    };
  }

  if (state.level === 'mastered') {
    return {
      ...base,
      kind: 'maintain',
      priority: 5,
      dueDay: state.decay.reviewDueDay ?? addDays(today, 30),
      targetQuestions: 5,
      reasonEn: state.decay.reviewDueDay
        ? `Mastered — a short review by ${state.decay.reviewDueDay} keeps it that way.`
        : 'Mastered — keep it fresh with an occasional short review.',
      reasonAr: 'متقن — مراجعة قصيرة قبل الموعد المحدد تحافظ على ذلك.',
    };
  }

  // What is missing for the next level decides between waiting for a
  // new day, seeking varied questions, and plain more practice.
  const nextReq =
    state.nextLevel && state.nextLevel !== 'novice' && state.nextLevel !== 'unseen'
      ? LEVEL_REQUIREMENTS[state.nextLevel]
      : null;
  if (nextReq) {
    const attemptsMissing = Math.max(0, nextReq.minAttempts - state.attempts);
    const distinctMissing = Math.max(0, nextReq.minDistinctQuestions - state.distinctQuestions);
    const spacedMissing = Math.max(0, nextReq.minSpacedSuccessDays - state.spacedSuccessDays);
    const succeededToday = state.lastAttemptDay === today && state.spacedSuccessDays > 0;

    if (spacedMissing > 0 && attemptsMissing === 0 && distinctMissing === 0 && succeededToday) {
      return {
        ...base,
        kind: 'return-tomorrow',
        priority: 10,
        dueDay: addDays(today, 1),
        targetQuestions: 5,
        reasonEn:
          'Only spaced success is missing — more questions today cannot prove retention. Come back tomorrow.',
        reasonAr: 'ينقص فقط النجاح المتباعد — مزيد من الأسئلة اليوم لا يثبت الاحتفاظ. عُد غداً.',
      };
    }
    if (distinctMissing > 0 && attemptsMissing === 0) {
      return {
        ...base,
        kind: 'new-questions',
        priority: 60,
        targetQuestions: distinctMissing,
        reasonEn: `Answer ${distinctMissing} different question(s) — repeats of known items do not prove mastery.`,
        reasonAr: `أجب عن ${distinctMissing} سؤال/أسئلة مختلفة — تكرار المعروف لا يثبت الإتقان.`,
      };
    }
    return {
      ...base,
      kind: 'practice-more',
      priority: 65,
      targetQuestions: Math.max(5, attemptsMissing),
      reasonEn:
        attemptsMissing > 0
          ? `Answer at least ${attemptsMissing} more question(s) on this topic to build real evidence.`
          : 'Keep practising this topic — accuracy and confidence need to rise together.',
      reasonAr:
        attemptsMissing > 0
          ? `أجب عن ${attemptsMissing} سؤال/أسئلة أخرى على الأقل في هذا الموضوع لبناء دليل حقيقي.`
          : 'واصل التدرب على هذا الموضوع — الدقة والثقة يجب أن ترتفعا معاً.',
    };
  }

  return {
    ...base,
    kind: 'practice-more',
    priority: 65,
    targetQuestions: 5,
    reasonEn: 'Keep practising this topic.',
    reasonAr: 'واصل التدرب على هذا الموضوع.',
  };
}

/**
 * Next actions across topics, most urgent first. Ties break toward
 * the lower estimate, then the earlier due day, then topic id, so the
 * order is deterministic. Future-dated actions (return-tomorrow,
 * maintain) sort last by priority; callers building today's list
 * should filter `dueDay <= today`.
 */
export function rankNextBestActions(
  states: readonly TopicMasteryState[],
  nowISO: string,
  options?: MasteryLoopOptions & { limit?: number },
): NextBestAction[] {
  const estimateByTopic = new Map(states.map((s) => [s.topicId, s.estimate]));
  const actions = states.map((s) => nextBestAction(s, nowISO, options));
  actions.sort(
    (a, b) =>
      b.priority - a.priority ||
      (estimateByTopic.get(a.topicId) ?? 0) - (estimateByTopic.get(b.topicId) ?? 0) ||
      a.dueDay.localeCompare(b.dueDay) ||
      a.topicId.localeCompare(b.topicId),
  );
  const limit = options?.limit;
  return typeof limit === 'number' && Number.isFinite(limit) && limit >= 0
    ? actions.slice(0, Math.floor(limit))
    : actions;
}
