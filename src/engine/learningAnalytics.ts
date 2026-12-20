/**
 * NurseVerse V3 — honest learning analytics.
 *
 * What this module will and will not claim:
 * - It estimates readiness ONLY from the learner's own scored attempts,
 *   as an observed accuracy with a Wilson score interval that widens
 *   when the sample is small. Below a minimum-evidence floor it refuses
 *   to publish a readiness number at all (`readinessPct: null`).
 * - It never invents benchmarks, norms, percentiles, pass marks or
 *   pass predictions, and never compares the learner to anyone else.
 *   The minimum-evidence floors below are statistical guardrails
 *   (how much data before a number is shown), not performance bars.
 * - Confidence here is the ordinal rating from confidence.ts
 *   ('guessing' | 'unsure' | 'sure'). Because no numeric probability
 *   was elicited, there is no Brier score and no invented mapping like
 *   "sure = 90%": calibration is reported as observed accuracy per
 *   rating level, plus whether accuracy rises with stated confidence.
 * - A misconception is exactly what confidence.ts already defines:
 *   sure + wrong. Unrated answers can never create one.
 * - This is a practice estimate, not an exam-pass prediction and not
 *   clinical certification; human clinical (doctor) review of content
 *   remains a separate gate this module cannot satisfy.
 *
 * Pure functions only. English first, Arabic underneath (house rule).
 */

import { CONFIDENCE_LEVELS, type AnswerConfidence } from './confidence';

export interface AttemptObservation {
  /** When present, repeats of the same question are de-duplicated for
   *  readiness (first attempt counts; re-answering a known question
   *  must not inflate the sample). */
  questionId?: string;
  /** Optional topic attribution the caller already knows; never guessed. */
  topicId?: string;
  correct: boolean;
  /** Optional pre-answer rating; absent = unrated, never inferred. */
  confidence?: AnswerConfidence;
  /** ISO timestamp; absent/invalid = counted overall, excluded from trends. */
  atISO?: string;
}

export interface AnalyticsOptions {
  /** Guardrail: unique scored attempts before a readiness % is shown. */
  minReadinessAttempts?: number;
  /** Guardrail: rated answers per confidence level before its accuracy % is shown. */
  minPerConfidenceLevel?: number;
  /** Guardrail: dated rated answers per trend window before a trend is named. */
  minPerTrendWindow?: number;
  /** Guardrail: "sure" answers in a topic before its misconception rate % is shown. */
  minSurePerTopic?: number;
  /** Descriptive change (percentage points) before a trend is called
   *  improving/worsening rather than stable. Not a benchmark. */
  trendDeltaPp?: number;
  /** z for the Wilson interval; 1.96 ≈ 95%. */
  z?: number;
}

export const ANALYTICS_DEFAULTS: Required<AnalyticsOptions> = {
  minReadinessAttempts: 30,
  minPerConfidenceLevel: 10,
  minPerTrendWindow: 10,
  minSurePerTopic: 5,
  trendDeltaPp: 5,
  z: 1.96,
};

export const ANALYTICS_LABELS = {
  readiness: {
    en: 'Readiness estimate (your practice only)',
    ar: 'تقدير الاستعداد (من تدريبك فقط)',
  },
  insufficient: { en: 'Not enough evidence yet', ar: 'لا توجد أدلة كافية بعد' },
  interval: { en: 'Likely range given your sample size', ar: 'النطاق المرجح حسب حجم عينتك' },
  calibration: { en: 'Confidence vs accuracy', ar: 'الثقة مقابل الدقة' },
  misconceptionTrend: { en: 'Confident-mistake trend', ar: 'اتجاه الأخطاء الواثقة' },
  disclaimer: {
    en: 'Practice estimate only — not a pass prediction, not a comparison with other learners, and not clinical certification.',
    ar: 'تقدير تدريبي فقط — ليس توقعاً للنجاح، ولا مقارنة بمتعلمين آخرين، ولا اعتماداً سريرياً.',
  },
} as const;

function opts(options?: AnalyticsOptions): Required<AnalyticsOptions> {
  const merged = { ...ANALYTICS_DEFAULTS, ...options };
  // Guardrails can be tuned by callers but never switched off silently:
  // floors stay at least 1 and z stays positive.
  merged.minReadinessAttempts = Math.max(1, Math.floor(merged.minReadinessAttempts));
  merged.minPerConfidenceLevel = Math.max(1, Math.floor(merged.minPerConfidenceLevel));
  merged.minPerTrendWindow = Math.max(1, Math.floor(merged.minPerTrendWindow));
  merged.minSurePerTopic = Math.max(1, Math.floor(merged.minSurePerTopic));
  merged.trendDeltaPp = Math.max(0, merged.trendDeltaPp);
  merged.z = merged.z > 0 ? merged.z : ANALYTICS_DEFAULTS.z;
  return merged;
}

/** Floor, never round up (same rule as confidence.ts / mastery gates). */
const pctFloor = (part: number, whole: number): number => Math.floor((part / whole) * 100);

export interface WilsonInterval {
  /** Proportions in [0, 1]. */
  low: number;
  high: number;
  /** Display percentages: low floored, high ceiled, so rounding never
   *  makes the range look narrower than it is. */
  lowPct: number;
  highPct: number;
  widthPp: number;
}

/**
 * Wilson score interval for a binomial proportion. Preferred over the
 * normal approximation because it stays sane at small n and at 0%/100%
 * (10/10 correct still yields a wide interval, not false certainty).
 * Returns null when there is no sample at all.
 */
export function wilsonInterval(
  successes: number,
  total: number,
  z = ANALYTICS_DEFAULTS.z,
): WilsonInterval | null {
  if (!Number.isFinite(successes) || !Number.isFinite(total) || total <= 0) return null;
  const n = Math.floor(total);
  const k = Math.max(0, Math.min(n, Math.floor(successes)));
  if (n <= 0) return null;
  const zz = z > 0 ? z : ANALYTICS_DEFAULTS.z;
  const p = k / n;
  const denom = 1 + (zz * zz) / n;
  const centre = (p + (zz * zz) / (2 * n)) / denom;
  const margin = (zz * Math.sqrt((p * (1 - p) + (zz * zz) / (4 * n)) / n)) / denom;
  const low = Math.max(0, centre - margin);
  const high = Math.min(1, centre + margin);
  return {
    low,
    high,
    lowPct: Math.floor(low * 100),
    highPct: Math.ceil(high * 100),
    widthPp: Math.round((high - low) * 1000) / 10,
  };
}

const timeOf = (a: AttemptObservation): number => {
  const t = a.atISO ? Date.parse(a.atISO) : NaN;
  return Number.isFinite(t) ? t : Number.POSITIVE_INFINITY; // undated sort last, stable
};

/** First attempt per questionId (chronological); unidentified attempts all count. */
function dedupeFirstAttempts(attempts: readonly AttemptObservation[]): {
  kept: AttemptObservation[];
  excludedRepeats: number;
} {
  const ordered = attempts
    .map((a, i) => ({ a, i }))
    .sort((x, y) => timeOf(x.a) - timeOf(y.a) || x.i - y.i)
    .map(({ a }) => a);
  const seen = new Set<string>();
  const kept: AttemptObservation[] = [];
  let excludedRepeats = 0;
  for (const a of ordered) {
    if (a.questionId) {
      if (seen.has(a.questionId)) {
        excludedRepeats += 1;
        continue;
      }
      seen.add(a.questionId);
    }
    kept.push(a);
  }
  return { kept, excludedRepeats };
}

export type EvidenceStatus = 'no-evidence' | 'insufficient-evidence' | 'estimable';

export interface ReadinessEstimate {
  status: EvidenceStatus;
  /** Null until the minimum-evidence floor is met — no number is shown. */
  readinessPct: number | null;
  /** Observed accuracy is always reportable as a raw count, with its n. */
  correct: number;
  /** Unique scored attempts the estimate rests on (repeats excluded). */
  sampleSize: number;
  excludedRepeats: number;
  /** Distinct topics observed; null when no attempt carried a topicId,
   *  so coverage is unknown rather than implied complete. */
  topicsCovered: number | null;
  minRequired: number;
  /** Attempts still needed before a readiness % may be shown. */
  attemptsNeeded: number;
  interval: WilsonInterval | null;
  labelEn: string;
  labelAr: string;
  explanationEn: string;
  explanationAr: string;
}

export function readinessEstimate(
  attempts: readonly AttemptObservation[],
  options?: AnalyticsOptions,
): ReadinessEstimate {
  const o = opts(options);
  const { kept, excludedRepeats } = dedupeFirstAttempts(attempts);
  const sampleSize = kept.length;
  const correct = kept.filter((a) => a.correct).length;
  const topics = new Set(kept.map((a) => a.topicId).filter((t): t is string => !!t));
  const interval = wilsonInterval(correct, sampleSize, o.z);
  const attemptsNeeded = Math.max(0, o.minReadinessAttempts - sampleSize);
  const status: EvidenceStatus =
    sampleSize === 0 ? 'no-evidence' : attemptsNeeded > 0 ? 'insufficient-evidence' : 'estimable';

  let explanationEn: string;
  let explanationAr: string;
  if (status === 'no-evidence') {
    explanationEn =
      'No scored attempts yet, so there is nothing honest to estimate. Answer practice questions to start building evidence.';
    explanationAr =
      'لا توجد محاولات مُقيّمة بعد، فلا يوجد ما يمكن تقديره بصدق. أجب عن أسئلة تدريبية لبدء بناء الأدلة.';
  } else if (status === 'insufficient-evidence') {
    explanationEn = `Only ${sampleSize} unique scored attempt${sampleSize === 1 ? '' : 's'} so far — too few for a readiness number. ${attemptsNeeded} more unique attempt${attemptsNeeded === 1 ? '' : 's'} needed; the wide range below shows why a percentage now would mislead.`;
    explanationAr = `لديك ${sampleSize} محاولة فريدة مُقيّمة فقط حتى الآن — أقل مما يلزم لرقم استعداد. يلزم ${attemptsNeeded} محاولة فريدة إضافية؛ والنطاق الواسع بالأسفل يوضح لماذا ستكون النسبة الآن مضللة.`;
  } else {
    explanationEn = `Based on your ${sampleSize} unique scored attempts (${correct} correct). The range, not the single number, is the honest estimate: with this sample size your true practice accuracy plausibly sits inside it.`;
    explanationAr = `بناءً على ${sampleSize} محاولة فريدة مُقيّمة (${correct} صحيحة). النطاق، لا الرقم الواحد، هو التقدير الصادق: بهذا الحجم من العينة تقع دقتك الحقيقية في التدريب غالباً داخله.`;
  }

  return {
    status,
    readinessPct: status === 'estimable' ? pctFloor(correct, sampleSize) : null,
    correct,
    sampleSize,
    excludedRepeats,
    topicsCovered: topics.size > 0 ? topics.size : null,
    minRequired: o.minReadinessAttempts,
    attemptsNeeded,
    interval,
    labelEn:
      status === 'estimable' ? ANALYTICS_LABELS.readiness.en : ANALYTICS_LABELS.insufficient.en,
    labelAr:
      status === 'estimable' ? ANALYTICS_LABELS.readiness.ar : ANALYTICS_LABELS.insufficient.ar,
    explanationEn,
    explanationAr,
  };
}

export interface ConfidenceLevelCalibration {
  level: AnswerConfidence;
  rated: number;
  correct: number;
  /** Null below the per-level floor — counts still shown, % withheld. */
  accuracyPct: number | null;
  interval: WilsonInterval | null;
  minRequired: number;
}

export type CalibrationVerdict =
  | 'insufficient-evidence'
  | 'well-ordered' // accuracy rises with stated confidence
  | 'flat' // confidence carries no signal yet
  | 'inverted'; // more confident, less accurate — act on this first

export interface CalibrationReport {
  rated: number;
  unrated: number;
  levels: ConfidenceLevelCalibration[];
  verdict: CalibrationVerdict;
  /** sure accuracy − guessing accuracy (pp); null unless both levels
   *  meet their floor. Ordinal gap only — no invented probabilities. */
  sureMinusGuessingPp: number | null;
  /** Sure-but-wrong share of "sure" answers; null below the floor. */
  confidentErrorRatePct: number | null;
  /** Guessing-but-correct share of "guessing" answers; null below the floor. */
  fragileCorrectRatePct: number | null;
  labelEn: string;
  labelAr: string;
  explanationEn: string;
  explanationAr: string;
}

export function calibrationReport(
  attempts: readonly AttemptObservation[],
  options?: AnalyticsOptions,
): CalibrationReport {
  const o = opts(options);
  const ratedAttempts = attempts.filter((a) => a.confidence);
  const levels: ConfidenceLevelCalibration[] = CONFIDENCE_LEVELS.map((level) => {
    const mine = ratedAttempts.filter((a) => a.confidence === level);
    const correct = mine.filter((a) => a.correct).length;
    return {
      level,
      rated: mine.length,
      correct,
      accuracyPct: mine.length >= o.minPerConfidenceLevel ? pctFloor(correct, mine.length) : null,
      interval: wilsonInterval(correct, mine.length, o.z),
      minRequired: o.minPerConfidenceLevel,
    };
  });
  const byLevel = Object.fromEntries(levels.map((l) => [l.level, l])) as Record<
    AnswerConfidence,
    ConfidenceLevelCalibration
  >;
  const sure = byLevel.sure;
  const guessing = byLevel.guessing;
  const comparable = sure.accuracyPct !== null && guessing.accuracyPct !== null;
  const sureMinusGuessingPp = comparable ? sure.accuracyPct! - guessing.accuracyPct! : null;

  let verdict: CalibrationVerdict = 'insufficient-evidence';
  if (comparable) {
    if (sureMinusGuessingPp! >= o.trendDeltaPp) verdict = 'well-ordered';
    else if (sureMinusGuessingPp! <= -o.trendDeltaPp) verdict = 'inverted';
    else verdict = 'flat';
  }

  const explanations: Record<CalibrationVerdict, { en: string; ar: string }> = {
    'insufficient-evidence': {
      en: `Rate your confidence before checking, and reach ${o.minPerConfidenceLevel} rated answers at both "guessing" and "sure" before calibration can be judged. Counts are shown; percentages are withheld until then.`,
      ar: `قيّم ثقتك قبل التحقق، واصِل إلى ${o.minPerConfidenceLevel} إجابة مُقيّمة في كلٍّ من «أخمّن» و«متأكد» قبل الحكم على المعايرة. تُعرض الأعداد وتُحجب النسب حتى ذلك الحين.`,
    },
    'well-ordered': {
      en: 'When you say you are sure, you are right more often than when you guess — your confidence carries real signal. Keep rating; watch the confident errors that remain.',
      ar: 'عندما تقول إنك متأكد تصيب أكثر مما عندما تخمّن — ثقتك تحمل إشارة حقيقية. واصل التقييم وراقب الأخطاء الواثقة المتبقية.',
    },
    flat: {
      en: 'Your accuracy is about the same whether you guess or feel sure, so confidence is not yet telling you what you know. Slow down on "sure" answers and check your reasoning before committing.',
      ar: 'دقتك متقاربة سواء خمّنت أو شعرت بالتأكد، فالثقة لا تخبرك بعد بما تعرفه. تمهّل في إجابات «متأكد» وتحقق من استدلالك قبل الحسم.',
    },
    inverted: {
      en: 'You are right less often when sure than when guessing — the riskiest pattern, because you would act on wrong beliefs. Review every confident error first.',
      ar: 'تصيب أقل عندما تكون متأكداً مما عندما تخمّن — وهو أخطر نمط لأنك ستتصرف بناءً على معتقدات خاطئة. راجع كل خطأ واثق أولاً.',
    },
  };

  return {
    rated: ratedAttempts.length,
    unrated: attempts.length - ratedAttempts.length,
    levels,
    verdict,
    sureMinusGuessingPp,
    confidentErrorRatePct:
      sure.rated >= o.minPerConfidenceLevel
        ? pctFloor(sure.rated - sure.correct, sure.rated)
        : null,
    fragileCorrectRatePct:
      guessing.rated >= o.minPerConfidenceLevel ? pctFloor(guessing.correct, guessing.rated) : null,
    labelEn: ANALYTICS_LABELS.calibration.en,
    labelAr: ANALYTICS_LABELS.calibration.ar,
    explanationEn: explanations[verdict].en,
    explanationAr: explanations[verdict].ar,
  };
}

export interface MisconceptionWindow {
  rated: number;
  sure: number;
  misconceptions: number;
  /** Misconceptions per rated answer; null below the window floor. */
  ratePct: number | null;
}

export type MisconceptionTrend = 'insufficient-evidence' | 'improving' | 'stable' | 'worsening';

export interface TopicMisconceptions {
  topicId: string;
  misconceptions: number;
  sureAttempts: number;
  /** Null below the per-topic floor — count shown, rate withheld. */
  ratePct: number | null;
}

export interface MisconceptionReport {
  trend: MisconceptionTrend;
  /** Chronological first/second halves of dated rated answers. */
  earlier: MisconceptionWindow;
  later: MisconceptionWindow;
  /** later.ratePct − earlier.ratePct (pp); null when either is withheld. */
  deltaPp: number | null;
  totalMisconceptions: number;
  /** Rated answers without a usable date: counted in totals, never in trend. */
  undatedRated: number;
  /** Topics with ≥1 misconception, most first. Unattributed answers are
   *  never assigned to a guessed topic. */
  byTopic: TopicMisconceptions[];
  unattributedMisconceptions: number;
  labelEn: string;
  labelAr: string;
  explanationEn: string;
  explanationAr: string;
}

function windowOf(items: readonly AttemptObservation[], minRated: number): MisconceptionWindow {
  const misconceptions = items.filter((a) => a.confidence === 'sure' && !a.correct).length;
  return {
    rated: items.length,
    sure: items.filter((a) => a.confidence === 'sure').length,
    misconceptions,
    ratePct: items.length >= minRated ? pctFloor(misconceptions, items.length) : null,
  };
}

export function misconceptionReport(
  attempts: readonly AttemptObservation[],
  options?: AnalyticsOptions,
): MisconceptionReport {
  const o = opts(options);
  const ratedAttempts = attempts.filter((a) => a.confidence);
  const dated = ratedAttempts
    .filter((a) => a.atISO && Number.isFinite(Date.parse(a.atISO)))
    .sort((a, b) => Date.parse(a.atISO!) - Date.parse(b.atISO!));
  const half = Math.floor(dated.length / 2);
  const earlier = windowOf(dated.slice(0, half), o.minPerTrendWindow);
  const later = windowOf(dated.slice(half), o.minPerTrendWindow);
  const deltaPp =
    earlier.ratePct !== null && later.ratePct !== null ? later.ratePct - earlier.ratePct : null;

  let trend: MisconceptionTrend = 'insufficient-evidence';
  if (deltaPp !== null) {
    if (deltaPp <= -o.trendDeltaPp) trend = 'improving';
    else if (deltaPp >= o.trendDeltaPp) trend = 'worsening';
    else trend = 'stable';
  }

  const topicMap = new Map<string, { misconceptions: number; sureAttempts: number }>();
  let unattributedMisconceptions = 0;
  let totalMisconceptions = 0;
  for (const a of ratedAttempts) {
    const isMisconception = a.confidence === 'sure' && !a.correct;
    if (isMisconception) totalMisconceptions += 1;
    if (!a.topicId) {
      if (isMisconception) unattributedMisconceptions += 1;
      continue;
    }
    const entry = topicMap.get(a.topicId) ?? { misconceptions: 0, sureAttempts: 0 };
    if (a.confidence === 'sure') entry.sureAttempts += 1;
    if (isMisconception) entry.misconceptions += 1;
    topicMap.set(a.topicId, entry);
  }
  const byTopic: TopicMisconceptions[] = [...topicMap.entries()]
    .filter(([, v]) => v.misconceptions > 0)
    .map(([topicId, v]) => ({
      topicId,
      misconceptions: v.misconceptions,
      sureAttempts: v.sureAttempts,
      ratePct:
        v.sureAttempts >= o.minSurePerTopic ? pctFloor(v.misconceptions, v.sureAttempts) : null,
    }))
    .sort((a, b) => b.misconceptions - a.misconceptions || a.topicId.localeCompare(b.topicId));

  const explanations: Record<MisconceptionTrend, { en: string; ar: string }> = {
    'insufficient-evidence': {
      en: `A trend needs at least ${o.minPerTrendWindow} dated, confidence-rated answers in each half of your history. Until then only counts are shown — no direction is claimed.`,
      ar: `الاتجاه يحتاج ${o.minPerTrendWindow} إجابة مؤرخة ومُقيّمة الثقة على الأقل في كل نصف من تاريخك. حتى ذلك الحين تُعرض الأعداد فقط — دون ادعاء اتجاه.`,
    },
    improving: {
      en: 'Confident mistakes are becoming rarer in your recent rated answers than in your earlier ones. Keep reviewing the ones that remain.',
      ar: 'الأخطاء الواثقة أصبحت أندر في إجاباتك المُقيّمة الحديثة منها في السابقة. واصل مراجعة ما تبقى منها.',
    },
    stable: {
      en: 'Confident mistakes are occurring at about the same rate as before. The topics listed below are where to aim review.',
      ar: 'الأخطاء الواثقة تحدث بالمعدل نفسه تقريباً كما من قبل. المواضيع المدرجة بالأسفل هي حيث توجّه المراجعة.',
    },
    worsening: {
      en: 'Confident mistakes are becoming more frequent in your recent rated answers. Slow down on "sure" answers and review those topics before new material.',
      ar: 'الأخطاء الواثقة أصبحت أكثر تكراراً في إجاباتك المُقيّمة الحديثة. تمهّل في إجابات «متأكد» وراجع تلك المواضيع قبل مادة جديدة.',
    },
  };

  return {
    trend,
    earlier,
    later,
    deltaPp,
    totalMisconceptions,
    undatedRated: ratedAttempts.length - dated.length,
    byTopic,
    unattributedMisconceptions,
    labelEn: ANALYTICS_LABELS.misconceptionTrend.en,
    labelAr: ANALYTICS_LABELS.misconceptionTrend.ar,
    explanationEn: explanations[trend].en,
    explanationAr: explanations[trend].ar,
  };
}

export interface LearningAnalytics {
  readiness: ReadinessEstimate;
  calibration: CalibrationReport;
  misconceptions: MisconceptionReport;
  disclaimerEn: string;
  disclaimerAr: string;
}

/** All three reports from one attempt history; each guards itself. */
export function learningAnalytics(
  attempts: readonly AttemptObservation[],
  options?: AnalyticsOptions,
): LearningAnalytics {
  return {
    readiness: readinessEstimate(attempts, options),
    calibration: calibrationReport(attempts, options),
    misconceptions: misconceptionReport(attempts, options),
    disclaimerEn: ANALYTICS_LABELS.disclaimer.en,
    disclaimerAr: ANALYTICS_LABELS.disclaimer.ar,
  };
}
