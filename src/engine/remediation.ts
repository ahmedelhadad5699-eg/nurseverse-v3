/**
 * NurseVerse V3 — remediation engine.
 *
 * Turns what the learner actually did into a concrete, ordered repair loop
 * per weak topic:
 *
 *   relearn lesson -> guided questions -> retest (threshold) -> spaced recheck
 *
 * Inputs are the stores the app already keeps, nothing new is invented:
 *   - EvidenceRecord[]          (src/engine/evidence.ts)  — mastery per competency
 *   - rated answers             (src/engine/confidence.ts) — sure/unsure/guessing
 *   - ReviewItem store          (src/agents/reviewQueue.ts) — Smart Review burden
 *   - coach gap classification  (src/engine/coach.ts)      — reused, not re-derived
 *
 * Honesty rules, same as the rest of the engine layer:
 *   1. No evidence, no plan. A competency with no scored evidence is
 *      "unproven", never "weak", and never gets a fabricated prescription.
 *   2. Error type comes only from confidence ratings. Without ratings the
 *      engine can say "knowledge gap (unrated)" — it cannot claim a
 *      misconception or guessing it never observed.
 *   3. Content targets are injected by the caller (the knowledge graph's
 *      remediationPath). A step whose target the caller did not supply
 *      carries `target: null`; the UI must resolve it or hide the control,
 *      never render a dead button.
 *   4. Rated answers / review items that cannot be attributed to a
 *      competency are reported in `unattributed`, not silently dropped
 *      and not assigned to a guessed topic.
 *
 * Pure functions only: no React, no storage, no network, no clock reads
 * beyond the caller-supplied `nowISO` / `today`.
 */

import { addDays } from '../agents/studyCoach';
import {
  isDue,
  MASTERED_STREAK,
  overdueDays,
  REVIEW_LADDER_DAYS,
  type ReviewItem,
} from '../agents/reviewQueue';
import { analyseEvidence, type GapKind } from './coach';
import { COMPETENCIES, type CompetencyId } from './competency';
import { classifyConfidence, type RatedAnswer } from './confidence';
import { allStates, type CompetencyEvidenceState, type EvidenceRecord } from './evidence';

/* ------------------------------------------------------------------ */
/* Error-type classification                                           */
/* ------------------------------------------------------------------ */

/**
 * Why the learner is missing this topic, from confidence evidence:
 * - `misconception`: sure + wrong. The learner would act on a wrong belief;
 *   re-reading alone does not fix it, the wrong belief must be confronted.
 * - `knowledge-gap`: wrong while aware of not knowing (or unrated weak
 *   evidence). The facts were never there; teach, then practise.
 * - `guessing`: guessed-wrong or guessed-right (fragile). Recall is not
 *   reliable yet; retrieval practice with confidence rating is the fix.
 */
export type RemediationErrorType = 'misconception' | 'knowledge-gap' | 'guessing';

export const ERROR_TYPE_LABELS: Record<RemediationErrorType, { en: string; ar: string }> = {
  misconception: { en: 'Confident misconception', ar: 'اعتقاد خاطئ بثقة' },
  'knowledge-gap': { en: 'Knowledge gap', ar: 'فجوة معرفية' },
  guessing: { en: 'Guessing / fragile recall', ar: 'تخمين / استرجاع هش' },
};

export interface ErrorBreakdown {
  /** Answers the learner actually rated. */
  rated: number;
  /** Sure + wrong. */
  confidentErrors: number;
  /** Unsure + wrong: knew they did not know. */
  awareGaps: number;
  /** Guessing + wrong. */
  guessingWrong: number;
  /** Guessing + correct: right answer, no reliable recall behind it. */
  fragileCorrect: number;
  /** Unsure + correct. */
  building: number;
  /** Sure + correct. */
  solid: number;
  confidentErrorQuestionIds: string[];
  fragileQuestionIds: string[];
  guessingWrongQuestionIds: string[];
  awareGapQuestionIds: string[];
}

export interface ErrorClassification {
  /** Dominant error type, or null when there is no error signal at all. */
  primary: RemediationErrorType | null;
  breakdown: ErrorBreakdown;
  /**
   * How the classification was reached. `unrated` means no confidence data
   * existed, so only a knowledge gap may be claimed, and only from weak
   * scored evidence.
   */
  basis: 'rated' | 'unrated-weak-evidence' | 'none';
}

/** Count one topic's rated answers into the error buckets. */
export function errorBreakdown(answers: readonly RatedAnswer[]): ErrorBreakdown {
  const breakdown: ErrorBreakdown = {
    rated: answers.length,
    confidentErrors: 0,
    awareGaps: 0,
    guessingWrong: 0,
    fragileCorrect: 0,
    building: 0,
    solid: 0,
    confidentErrorQuestionIds: [],
    fragileQuestionIds: [],
    guessingWrongQuestionIds: [],
    awareGapQuestionIds: [],
  };
  for (const answer of answers) {
    const outcome = classifyConfidence(answer.confidence, answer.correct);
    if (outcome === 'confident-error') {
      breakdown.confidentErrors += 1;
      breakdown.confidentErrorQuestionIds.push(answer.questionId);
    } else if (outcome === 'fragile-correct') {
      breakdown.fragileCorrect += 1;
      breakdown.fragileQuestionIds.push(answer.questionId);
    } else if (outcome === 'aware-gap') {
      // classifyConfidence folds guessing+wrong into aware-gap; split it back
      // out, because the prescription differs (teach vs retrieval practice).
      if (answer.confidence === 'guessing') {
        breakdown.guessingWrong += 1;
        breakdown.guessingWrongQuestionIds.push(answer.questionId);
      } else {
        breakdown.awareGaps += 1;
        breakdown.awareGapQuestionIds.push(answer.questionId);
      }
    } else if (outcome === 'building') {
      breakdown.building += 1;
    } else {
      breakdown.solid += 1;
    }
  }
  return breakdown;
}

/**
 * Classify a topic's dominant error type. Dominance is by observed count;
 * ties break toward the riskier state (misconception > knowledge > guessing),
 * because a sure-and-wrong belief is the one the learner would act on.
 * `weakEvidence` lets unrated weak mastery claim a knowledge gap — and
 * nothing stronger.
 */
export function classifyErrorType(
  answers: readonly RatedAnswer[],
  weakEvidence = false,
): ErrorClassification {
  const breakdown = errorBreakdown(answers);
  const signals: { type: RemediationErrorType; count: number }[] = [
    { type: 'misconception', count: breakdown.confidentErrors },
    { type: 'knowledge-gap', count: breakdown.awareGaps },
    { type: 'guessing', count: breakdown.guessingWrong + breakdown.fragileCorrect },
  ];
  const dominant = signals.reduce((best, signal) => (signal.count > best.count ? signal : best));
  if (dominant.count > 0) return { primary: dominant.type, breakdown, basis: 'rated' };
  if (weakEvidence) return { primary: 'knowledge-gap', breakdown, basis: 'unrated-weak-evidence' };
  return { primary: null, breakdown, basis: 'none' };
}

/* ------------------------------------------------------------------ */
/* Inputs                                                              */
/* ------------------------------------------------------------------ */

/**
 * A rated answer with the topic attribution the UI already knows at quiz
 * time. `competencyId` wins; otherwise `setId` is resolved through
 * `setCompetency`. With neither, the answer lands in `unattributed`.
 */
export interface RemediationRatedAnswer extends RatedAnswer {
  competencyId?: CompetencyId;
  setId?: string;
}

/**
 * A real content item the caller resolved from the knowledge graph.
 * Structurally identical to graph.ts `RecommendationStep`, so
 * `remediationPath(competencyId)` can be passed straight through.
 */
export interface RemediationContentRef {
  kind: 'lesson' | 'question-set' | 'skill' | 'scenario';
  id: string;
  label: string;
}

export interface RemediationOptions {
  /** Mastery below this (with scored evidence) counts as weak. Default 60, the coach/evidence bar. */
  weakThresholdPct?: number;
  /** Retest score needed to leave the loop. Default 80, the coach "strength" bar. */
  retestThresholdPct?: number;
  /** Minimum retest questions before the score means anything. Default 10. */
  retestMinQuestions?: number;
  /** Guided questions prescribed per topic, by error type. */
  guidedQuestions?: Partial<Record<RemediationErrorType, number>>;
  /** Topics prescribed at once; the rest are counted in `omittedTopics`. Default 3. */
  maxTopics?: number;
  /** Failed retests before the loop switches modality. Default 2. */
  maxRetestAttempts?: number;
}

export const REMEDIATION_DEFAULTS = {
  weakThresholdPct: 60,
  retestThresholdPct: 80,
  retestMinQuestions: 10,
  guidedQuestions: { misconception: 10, 'knowledge-gap': 15, guessing: 10 } as Record<
    RemediationErrorType,
    number
  >,
  maxTopics: 3,
  maxRetestAttempts: 2,
} as const;

export interface RemediationInput {
  evidence: readonly EvidenceRecord[];
  ratedAnswers?: readonly RemediationRatedAnswer[];
  /** Smart Review store, as kept in ProgressContext. */
  reviewItems?: Record<string, ReviewItem> | readonly ReviewItem[];
  /** Quiz set -> competency, e.g. built from competenciesForSet(). First match wins upstream. */
  setCompetency?: Record<string, CompetencyId>;
  /** Real content per competency, e.g. graph.remediationPath. Optional but recommended. */
  contentFor?: (competencyId: CompetencyId) => readonly RemediationContentRef[];
  /** ISO timestamp for evidence recency. Defaults to now. */
  nowISO?: string;
  /** 'YYYY-MM-DD' the plan is prescribed for. Defaults to nowISO's day. */
  today?: string;
  options?: RemediationOptions;
}

/* ------------------------------------------------------------------ */
/* Plan shapes                                                         */
/* ------------------------------------------------------------------ */

export type RemediationStepKind = 'relearn' | 'guided-questions' | 'retest' | 'spaced-recheck';

export interface RemediationStep {
  kind: RemediationStepKind;
  /** 1-based position in the loop. */
  order: number;
  titleEn: string;
  titleAr: string;
  instructionEn: string;
  instructionAr: string;
  /** Real content to open, or null when the caller supplied none. */
  target: RemediationContentRef | null;
  /** Questions to work first, riskiest first. Empty when none are known. */
  questionIds: string[];
  /** Prescribed question count for guided/retest steps, else null. */
  questionCount: number | null;
  /** Pass bar for retest/recheck steps, else null. */
  passThresholdPct: number | null;
  /** Rate confidence before checking each answer. */
  requireConfidenceRating: boolean;
  /** What "done" means for this step, in learner words. */
  completionEn: string;
  completionAr: string;
}

export interface SpacedRecheck {
  /** 1-based recheck number. */
  sequence: number;
  /** Days after the retest is passed. */
  afterDays: number;
  /** 'YYYY-MM-DD' if the retest were passed on the plan day; UI re-anchors on the real pass day. */
  dueDay: string;
  passThresholdPct: number;
  /** A confident error fails a recheck even at a passing score. */
  maxConfidentErrors: 0;
}

export interface ExitCriterion {
  code:
    'retest-threshold' | 'no-confident-errors' | 'spaced-streak' | 'no-due-review' | 'out-of-weak';
  en: string;
  ar: string;
}

export interface RemediationTopic {
  competencyId: CompetencyId;
  title: string;
  titleAr: string;
  /** Evidence mastery 0-100; null when the topic entered on rated answers alone. */
  mastery: number | null;
  scoredCount: number;
  trend: CompetencyEvidenceState['trend'];
  /** Coach gap kind when the coach flagged this competency, else null. */
  gapKind: GapKind | null;
  recurring: boolean;
  errorType: RemediationErrorType;
  classificationBasis: ErrorClassification['basis'];
  breakdown: ErrorBreakdown;
  /** Smart Review items attributed to this topic. */
  reviewTracked: number;
  reviewDue: number;
  /** Most-overdue / most-missed due question ids, riskiest first. */
  dueReviewQuestionIds: string[];
  /** Transparent ranking score; see priorityReasons for its parts. */
  priorityScore: number;
  priorityReasonsEn: string[];
  priorityReasonsAr: string[];
  steps: RemediationStep[];
  spacedRechecks: SpacedRecheck[];
  exitCriteria: ExitCriterion[];
  /** Failed retests allowed before switching modality (skill/simulation). */
  maxRetestAttempts: number;
  /** Modality to switch to after repeated retest failure, when content exists. */
  escalationTarget: RemediationContentRef | null;
}

export interface RemediationPlan {
  status: 'no-evidence' | 'no-remediation-needed' | 'plan-ready';
  /** 'YYYY-MM-DD' the plan was prescribed for. */
  planDay: string;
  summaryEn: string;
  summaryAr: string;
  /** Prioritised weak topics, riskiest first, capped at maxTopics. */
  topics: RemediationTopic[];
  /** The single topic to start with, when there is one. */
  focus: RemediationTopic | null;
  /** Weak topics beyond the cap, so the UI can say "and N more". */
  omittedTopics: number;
  /** Signals that could not be attributed to a topic; never dropped, never guessed. */
  unattributed: {
    confidentErrorQuestionIds: string[];
    fragileQuestionIds: string[];
    dueReviewQuestionIds: string[];
  };
}

/* ------------------------------------------------------------------ */
/* Priority                                                            */
/* ------------------------------------------------------------------ */

/**
 * Competencies where a wrong belief can reach a patient fastest. This is
 * product prioritisation metadata (which topic to repair first), never a
 * clinical claim — the same status as coach.ts GAP_BY_COMPETENCY.
 */
const SAFETY_FIRST: ReadonlySet<CompetencyId> = new Set([
  'patient-safety',
  'medication-safety',
  'infection-control',
  'emergency-response',
]);

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function resolveOptions(options: RemediationOptions | undefined) {
  return {
    weakThresholdPct: clamp(
      options?.weakThresholdPct ?? REMEDIATION_DEFAULTS.weakThresholdPct,
      1,
      100,
    ),
    retestThresholdPct: clamp(
      options?.retestThresholdPct ?? REMEDIATION_DEFAULTS.retestThresholdPct,
      1,
      100,
    ),
    retestMinQuestions: Math.max(
      1,
      Math.round(options?.retestMinQuestions ?? REMEDIATION_DEFAULTS.retestMinQuestions),
    ),
    guidedQuestions: {
      misconception: Math.max(
        1,
        Math.round(
          options?.guidedQuestions?.misconception ??
            REMEDIATION_DEFAULTS.guidedQuestions.misconception,
        ),
      ),
      'knowledge-gap': Math.max(
        1,
        Math.round(
          options?.guidedQuestions?.['knowledge-gap'] ??
            REMEDIATION_DEFAULTS.guidedQuestions['knowledge-gap'],
        ),
      ),
      guessing: Math.max(
        1,
        Math.round(
          options?.guidedQuestions?.guessing ?? REMEDIATION_DEFAULTS.guidedQuestions.guessing,
        ),
      ),
    },
    maxTopics: Math.max(1, Math.round(options?.maxTopics ?? REMEDIATION_DEFAULTS.maxTopics)),
    maxRetestAttempts: Math.max(
      1,
      Math.round(options?.maxRetestAttempts ?? REMEDIATION_DEFAULTS.maxRetestAttempts),
    ),
  };
}

type ResolvedOptions = ReturnType<typeof resolveOptions>;

/* ------------------------------------------------------------------ */
/* Loop construction                                                   */
/* ------------------------------------------------------------------ */

function firstRef(
  refs: readonly RemediationContentRef[],
  kinds: readonly RemediationContentRef['kind'][],
): RemediationContentRef | null {
  for (const kind of kinds) {
    const match = refs.find((ref) => ref.kind === kind);
    if (match) return match;
  }
  return null;
}

function buildSteps(
  topic: {
    title: string;
    errorType: RemediationErrorType;
    breakdown: ErrorBreakdown;
    dueReviewQuestionIds: string[];
  },
  refs: readonly RemediationContentRef[],
  opts: ResolvedOptions,
): RemediationStep[] {
  const lesson = firstRef(refs, ['lesson']);
  const questionSet = firstRef(refs, ['question-set']);
  const guidedCount = opts.guidedQuestions[topic.errorType];

  const relearnInstruction: Record<RemediationErrorType, { en: string; ar: string }> = {
    misconception: {
      en: `Start with the ${topic.breakdown.confidentErrors} question${topic.breakdown.confidentErrors === 1 ? '' : 's'} you were sure about and got wrong: read why the right option is right and why yours was wrong, then relearn the lesson section behind them. Name the wrong belief in your own words before moving on.`,
      ar: 'ابدأ بالأسئلة التي كنت متأكداً منها وأخطأت فيها: اقرأ لماذا الاختيار الصحيح صواب ولماذا كان اختيارك خطأ، ثم أعد تعلّم قسم الدرس المرتبط بها. صِف الاعتقاد الخاطئ بكلماتك قبل المتابعة.',
    },
    'knowledge-gap': {
      en: `Relearn the ${topic.title} lesson first, section by section. The evidence says the facts are not there yet, so questions come after the teaching, not before.`,
      ar: 'أعد تعلّم الدرس أولاً، قسماً بعد قسم. الدليل يقول إن الحقائق غير موجودة بعد، لذا تأتي الأسئلة بعد الشرح لا قبله.',
    },
    guessing: {
      en: `Skim the ${topic.title} lesson to rebuild the reasoning, then move quickly to questions: your answers show recall that is not reliable yet, and only retrieval practice fixes that.`,
      ar: 'راجع الدرس لبناء الاستدلال من جديد، ثم انتقل سريعاً إلى الأسئلة: إجاباتك تُظهر استرجاعاً غير موثوق بعد، ولا يصلحه إلا التدريب على الاسترجاع.',
    },
  };

  // Riskiest questions first: confident errors, then due review, then fragile.
  const guidedIds = [
    ...new Set([
      ...topic.breakdown.confidentErrorQuestionIds,
      ...topic.dueReviewQuestionIds,
      ...topic.breakdown.fragileQuestionIds,
      ...topic.breakdown.guessingWrongQuestionIds,
      ...topic.breakdown.awareGapQuestionIds,
    ]),
  ];

  return [
    {
      kind: 'relearn',
      order: 1,
      titleEn: 'Relearn the lesson',
      titleAr: 'أعد تعلّم الدرس',
      instructionEn: relearnInstruction[topic.errorType].en,
      instructionAr: relearnInstruction[topic.errorType].ar,
      target: lesson,
      questionIds: topic.breakdown.confidentErrorQuestionIds,
      questionCount: null,
      passThresholdPct: null,
      requireConfidenceRating: false,
      completionEn: 'Lesson reopened and the explanation of every confident error read.',
      completionAr: 'أُعيد فتح الدرس وقُرئ شرح كل خطأ واثق.',
    },
    {
      kind: 'guided-questions',
      order: 2,
      titleEn: 'Guided questions',
      titleAr: 'أسئلة موجّهة',
      instructionEn: `Work ${guidedCount} guided questions with the explanation open after each one. Rate your confidence (guessing / unsure / sure) before checking every answer — that rating is how we tell a misconception from a guess.`,
      instructionAr: `حلّ ${guidedCount} أسئلة موجّهة مع فتح الشرح بعد كل سؤال. قيّم ثقتك (أخمّن / غير متأكد / متأكد) قبل التحقق من كل إجابة — فهذا التقييم هو ما يميّز الاعتقاد الخاطئ عن التخمين.`,
      target: questionSet,
      questionIds: guidedIds,
      questionCount: guidedCount,
      passThresholdPct: null,
      requireConfidenceRating: true,
      completionEn: `${guidedCount} questions answered, each rated before checking, each explanation read.`,
      completionAr: `أُجيب عن ${guidedCount} أسئلة، قُيّمت الثقة قبل التحقق من كل منها، وقُرئ كل شرح.`,
    },
    {
      kind: 'retest',
      order: 3,
      titleEn: 'Retest',
      titleAr: 'إعادة الاختبار',
      instructionEn: `Retest on fresh questions you have not just seen: at least ${opts.retestMinQuestions} questions, ${opts.retestThresholdPct}% or above, and zero answers you were sure about and got wrong. Below the bar, repeat the guided step — do not just retake the same set.`,
      instructionAr: `أعد الاختبار بأسئلة جديدة لم ترها للتو: ${opts.retestMinQuestions} أسئلة على الأقل، و${opts.retestThresholdPct}% أو أكثر، ودون أي إجابة كنت متأكداً منها وأخطأت فيها. إن كنت دون الحد، كرّر خطوة الأسئلة الموجّهة — لا تُعد نفس المجموعة فقط.`,
      target: questionSet,
      questionIds: [],
      questionCount: opts.retestMinQuestions,
      passThresholdPct: opts.retestThresholdPct,
      requireConfidenceRating: true,
      completionEn: `Retest passed at ${opts.retestThresholdPct}%+ with no confident errors.`,
      completionAr: `اجتياز إعادة الاختبار بنسبة ${opts.retestThresholdPct}% أو أكثر دون أخطاء واثقة.`,
    },
    {
      kind: 'spaced-recheck',
      order: 4,
      titleEn: 'Spaced rechecks',
      titleAr: 'مراجعات متباعدة',
      instructionEn: `Passing once is not keeping it. Recheck on the spaced schedule (${REVIEW_LADDER_DAYS.slice(0, MASTERED_STREAK).join(', ')} days after the retest); ${MASTERED_STREAK} passed rechecks in a row retire the topic, the same rule Smart Review uses per question.`,
      instructionAr: `النجاح مرة واحدة لا يعني الاحتفاظ بالمعرفة. راجع وفق الجدول المتباعد، و${MASTERED_STREAK} مراجعات ناجحة متتالية تُنهي الموضوع، وهي نفس قاعدة المراجعة الذكية لكل سؤال.`,
      target: questionSet,
      questionIds: topic.dueReviewQuestionIds,
      questionCount: null,
      passThresholdPct: opts.retestThresholdPct,
      requireConfidenceRating: true,
      completionEn: `${MASTERED_STREAK} spaced rechecks passed in a row.`,
      completionAr: `اجتياز ${MASTERED_STREAK} مراجعات متباعدة متتالية.`,
    },
  ];
}

function buildExitCriteria(opts: ResolvedOptions): ExitCriterion[] {
  return [
    {
      code: 'retest-threshold',
      en: `Retest at ${opts.retestThresholdPct}% or above on at least ${opts.retestMinQuestions} fresh questions.`,
      ar: `إعادة اختبار بنسبة ${opts.retestThresholdPct}% أو أكثر في ${opts.retestMinQuestions} أسئلة جديدة على الأقل.`,
    },
    {
      code: 'no-confident-errors',
      en: 'Zero sure-and-wrong answers in the retest and every recheck.',
      ar: 'لا إجابات واثقة خاطئة في إعادة الاختبار وفي كل مراجعة.',
    },
    {
      code: 'spaced-streak',
      en: `${MASTERED_STREAK} spaced rechecks passed in a row (${REVIEW_LADDER_DAYS.slice(0, MASTERED_STREAK).join(', ')} days).`,
      ar: `اجتياز ${MASTERED_STREAK} مراجعات متباعدة متتالية.`,
    },
    {
      code: 'no-due-review',
      en: 'No Smart Review questions for this topic left due.',
      ar: 'لا أسئلة مراجعة ذكية مستحقة متبقية لهذا الموضوع.',
    },
    {
      code: 'out-of-weak',
      en: `Evidence mastery back at ${opts.weakThresholdPct}% or above.`,
      ar: `عودة إتقان الدليل إلى ${opts.weakThresholdPct}% أو أكثر.`,
    },
  ];
}

/* ------------------------------------------------------------------ */
/* Main entry                                                          */
/* ------------------------------------------------------------------ */

/**
 * Build the remediation plan. A topic is prescribed when any of these hold:
 * weak scored evidence (mastery under the bar), at least one confident
 * error, repeated guessing signals, or a due Smart Review burden of 2+.
 * A single fragile-correct answer alone stays in Smart Review — it does
 * not earn a full loop.
 */
export function buildRemediationPlan(input: RemediationInput): RemediationPlan {
  const opts = resolveOptions(input.options);
  const nowISO = input.nowISO ?? new Date().toISOString();
  const planDay = input.today ?? nowISO.slice(0, 10);
  const rated = input.ratedAnswers ?? [];
  const reviewList: ReviewItem[] = Array.isArray(input.reviewItems)
    ? [...input.reviewItems]
    : Object.values(input.reviewItems ?? {});
  const setCompetency = input.setCompetency ?? {};

  const states = allStates(input.evidence, nowISO);
  const stateById = new Map(states.map((state) => [state.id, state]));
  const analysis = analyseEvidence(input.evidence, nowISO);
  const patternById = new Map(analysis.patterns.map((pattern) => [pattern.competencyId, pattern]));

  // Attribute rated answers and review items to competencies.
  const ratedByCompetency = new Map<CompetencyId, RemediationRatedAnswer[]>();
  const unattributed: RemediationPlan['unattributed'] = {
    confidentErrorQuestionIds: [],
    fragileQuestionIds: [],
    dueReviewQuestionIds: [],
  };
  for (const answer of rated) {
    const competencyId =
      answer.competencyId ?? (answer.setId ? setCompetency[answer.setId] : undefined);
    if (!competencyId) {
      const outcome = classifyConfidence(answer.confidence, answer.correct);
      if (outcome === 'confident-error')
        unattributed.confidentErrorQuestionIds.push(answer.questionId);
      if (outcome === 'fragile-correct') unattributed.fragileQuestionIds.push(answer.questionId);
      continue;
    }
    const list = ratedByCompetency.get(competencyId) ?? [];
    list.push(answer);
    ratedByCompetency.set(competencyId, list);
  }
  const reviewByCompetency = new Map<CompetencyId, ReviewItem[]>();
  for (const item of reviewList) {
    const competencyId = setCompetency[item.setId];
    if (!competencyId) {
      if (isDue(item, planDay)) unattributed.dueReviewQuestionIds.push(item.questionId);
      continue;
    }
    const list = reviewByCompetency.get(competencyId) ?? [];
    list.push(item);
    reviewByCompetency.set(competencyId, list);
  }

  const anyScored = states.some((state) => state.scoredCount > 0);
  const anySignal =
    rated.length > 0 || reviewList.length > 0 || unattributed.confidentErrorQuestionIds.length > 0;
  if (!anyScored && !anySignal) {
    return {
      status: 'no-evidence',
      planDay,
      summaryEn:
        'No scored evidence yet, so there is nothing honest to remediate. One practice set or one skill run starts the picture.',
      summaryAr:
        'لا يوجد دليل مُقيَّم بعد، فلا شيء صادقاً لمعالجته. مجموعة تدريب واحدة أو تشغيل مهارة واحد يبدأ الصورة.',
      topics: [],
      focus: null,
      omittedTopics: 0,
      unattributed,
    };
  }

  const topics: RemediationTopic[] = [];
  for (const definition of COMPETENCIES) {
    const state = stateById.get(definition.id);
    const answers = ratedByCompetency.get(definition.id) ?? [];
    const weak = !!state && state.scoredCount > 0 && state.mastery < opts.weakThresholdPct;
    const reviewItems = reviewByCompetency.get(definition.id) ?? [];
    const dueItems = reviewItems
      .filter((item) => isDue(item, planDay))
      .sort((a, b) => overdueDays(b, planDay) - overdueDays(a, planDay) || b.misses - a.misses);
    // A due Smart Review burden is unrated evidence of missed questions: it
    // may claim a knowledge gap, never a misconception or guessing.
    const classification = classifyErrorType(answers, weak || dueItems.length >= 2);
    const { breakdown } = classification;
    const guessingSignals = breakdown.guessingWrong + breakdown.fragileCorrect;

    const prescribed =
      weak ||
      breakdown.confidentErrors > 0 ||
      guessingSignals >= 2 ||
      (guessingSignals >= 1 && !!state && state.scoredCount > 0 && state.mastery < 80) ||
      dueItems.length >= 2;
    if (!prescribed || !classification.primary) continue;

    const errorType = classification.primary;
    const pattern = patternById.get(definition.id);
    const mastery = state && state.scoredCount > 0 ? state.mastery : null;

    // Transparent priority: severity, then the risky signals on top.
    let priorityScore = mastery === null ? 30 : 100 - mastery;
    const reasonsEn: string[] = [];
    const reasonsAr: string[] = [];
    if (mastery !== null) {
      reasonsEn.push(
        `Mastery ${mastery}% across ${state!.scoredCount} scored result${state!.scoredCount === 1 ? '' : 's'}.`,
      );
      reasonsAr.push(`الإتقان ${mastery}% عبر ${state!.scoredCount} نتيجة مُقيَّمة.`);
    } else {
      reasonsEn.push('No scored mastery yet; prescribed from rated answers alone.');
      reasonsAr.push('لا إتقان مُقيَّم بعد؛ وُصفت المعالجة من الإجابات المُقيَّمة الثقة وحدها.');
    }
    if (breakdown.confidentErrors > 0) {
      // Heaviest single signal: confidence.ts ranks confident errors as the
      // highest review priority, above a merely low score.
      priorityScore += Math.min(60, breakdown.confidentErrors * 25);
      reasonsEn.push(
        `${breakdown.confidentErrors} confident error${breakdown.confidentErrors === 1 ? '' : 's'} — sure and wrong is the riskiest gap.`,
      );
      reasonsAr.push(`${breakdown.confidentErrors} خطأ واثق — أن تكون متأكداً ومخطئاً هي أخطر فجوة.`);
    }
    if (guessingSignals > 0) {
      priorityScore += Math.min(20, guessingSignals * 5);
      reasonsEn.push(
        `${guessingSignals} guessing signal${guessingSignals === 1 ? '' : 's'} (guessed wrong or fragile correct).`,
      );
      reasonsAr.push(`${guessingSignals} إشارة تخمين (تخمين خاطئ أو صواب هش).`);
    }
    if (dueItems.length > 0) {
      priorityScore += Math.min(20, dueItems.length * 4);
      reasonsEn.push(
        `${dueItems.length} Smart Review question${dueItems.length === 1 ? '' : 's'} due now.`,
      );
      reasonsAr.push(`${dueItems.length} سؤال مراجعة ذكية مستحق الآن.`);
    }
    if (pattern?.recurring) {
      priorityScore += 10;
      reasonsEn.push('Recurring: the same activity has produced a weak result more than once.');
      reasonsAr.push('متكرر: النشاط نفسه أنتج نتيجة ضعيفة أكثر من مرة.');
    }
    if (state?.trend === 'down') {
      priorityScore += 8;
      reasonsEn.push('Trend is down: recent evidence is weaker than older evidence.');
      reasonsAr.push('الاتجاه هابط: الدليل الحديث أضعف من الدليل الأقدم.');
    }
    if (SAFETY_FIRST.has(definition.id)) {
      priorityScore += 10;
      reasonsEn.push('Safety-first competency: a wrong belief here can reach a patient fastest.');
      reasonsAr.push('كفاءة سلامة أولاً: الاعتقاد الخاطئ هنا قد يصل إلى المريض أسرع.');
    }

    const refs = input.contentFor?.(definition.id) ?? [];
    const dueReviewQuestionIds = dueItems.map((item) => item.questionId);
    topics.push({
      competencyId: definition.id,
      title: definition.title,
      titleAr: definition.titleAr,
      mastery,
      scoredCount: state?.scoredCount ?? 0,
      trend: state?.trend ?? 'flat',
      gapKind: pattern?.kind ?? null,
      recurring: pattern?.recurring ?? false,
      errorType,
      classificationBasis: classification.basis,
      breakdown,
      reviewTracked: reviewItems.length,
      reviewDue: dueItems.length,
      dueReviewQuestionIds,
      priorityScore: Math.round(priorityScore),
      priorityReasonsEn: reasonsEn,
      priorityReasonsAr: reasonsAr,
      steps: buildSteps(
        { title: definition.title, errorType, breakdown, dueReviewQuestionIds },
        refs,
        opts,
      ),
      spacedRechecks: REVIEW_LADDER_DAYS.slice(0, MASTERED_STREAK).map((afterDays, index) => ({
        sequence: index + 1,
        afterDays,
        dueDay: addDays(planDay, afterDays),
        passThresholdPct: opts.retestThresholdPct,
        maxConfidentErrors: 0 as const,
      })),
      exitCriteria: buildExitCriteria(opts),
      maxRetestAttempts: opts.maxRetestAttempts,
      escalationTarget: firstRef(refs, ['skill', 'scenario']),
    });
  }

  topics.sort(
    (a, b) =>
      b.priorityScore - a.priorityScore ||
      (a.mastery ?? 101) - (b.mastery ?? 101) ||
      a.competencyId.localeCompare(b.competencyId),
  );
  const kept = topics.slice(0, opts.maxTopics);
  const omittedTopics = topics.length - kept.length;
  const focus = kept[0] ?? null;

  if (!focus) {
    return {
      status: 'no-remediation-needed',
      planDay,
      summaryEn:
        'Nothing needs remediation right now: no weak competency, no confident errors, and no guessing pattern in the evidence held.',
      summaryAr:
        'لا شيء يحتاج معالجة الآن: لا كفاءة ضعيفة، ولا أخطاء واثقة، ولا نمط تخمين في الدليل المتاح.',
      topics: [],
      focus: null,
      omittedTopics: 0,
      unattributed,
    };
  }

  const summaryEn = `${topics.length} topic${topics.length === 1 ? '' : 's'} to repair. Start with ${focus.title}${
    focus.mastery !== null ? ` (${focus.mastery}%)` : ''
  } — ${ERROR_TYPE_LABELS[focus.errorType].en.toLowerCase()}. Loop: relearn, ${opts.guidedQuestions[focus.errorType]} guided questions, retest at ${opts.retestThresholdPct}%+, then spaced rechecks.${
    omittedTopics > 0
      ? ` ${omittedTopics} more topic${omittedTopics === 1 ? '' : 's'} queued after these.`
      : ''
  }`;
  const summaryAr = `${topics.length} موضوع يحتاج إصلاحاً. ابدأ بـ${focus.titleAr} — ${ERROR_TYPE_LABELS[focus.errorType].ar}. الحلقة: إعادة تعلّم، ثم أسئلة موجّهة، ثم إعادة اختبار بنسبة ${opts.retestThresholdPct}% أو أكثر، ثم مراجعات متباعدة.`;

  return {
    status: 'plan-ready',
    planDay,
    summaryEn,
    summaryAr,
    topics: kept,
    focus,
    omittedTopics,
    unattributed,
  };
}

/* ------------------------------------------------------------------ */
/* Exit evaluation                                                     */
/* ------------------------------------------------------------------ */

export interface RemediationOutcome {
  /** Latest retest result, when taken. */
  retest?: { pct: number; totalQuestions: number; confidentErrors: number };
  /** Consecutive spaced rechecks passed since the retest. */
  spacedRechecksPassed?: number;
  /** Due Smart Review questions left for this topic, when known. */
  dueReviewRemaining?: number;
  /** Evidence mastery after the loop, when recomputed. */
  masteryAfterPct?: number;
  /** Retests already failed in this loop. */
  failedRetests?: number;
}

export type RemediationNextAction =
  'exit' | 'take-retest' | 'repeat-guided' | 'continue-spaced' | 'escalate-modality';

export interface RemediationExitEvaluation {
  met: boolean;
  /** Criteria measured and satisfied. */
  satisfied: ExitCriterion['code'][];
  /** Criteria measured and not yet satisfied. */
  unmet: ExitCriterion['code'][];
  /** Criteria the caller did not measure; they block exit until measured. */
  unmeasured: ExitCriterion['code'][];
  nextAction: RemediationNextAction;
  en: string;
  ar: string;
}

/**
 * Judge a topic against its exit criteria. Unmeasured criteria block exit:
 * the engine never declares a topic repaired on data it was not given.
 * Repeated retest failure escalates to a different modality (skill lab /
 * simulation) instead of prescribing the same loop forever.
 */
export function evaluateRemediationExit(
  topic: Pick<
    RemediationTopic,
    'title' | 'exitCriteria' | 'maxRetestAttempts' | 'escalationTarget'
  >,
  outcome: RemediationOutcome,
  options?: RemediationOptions,
): RemediationExitEvaluation {
  const opts = resolveOptions(options);
  const satisfied: ExitCriterion['code'][] = [];
  const unmet: ExitCriterion['code'][] = [];
  const unmeasured: ExitCriterion['code'][] = [];
  const judge = (code: ExitCriterion['code'], value: boolean | undefined) => {
    if (value === undefined) unmeasured.push(code);
    else if (value) satisfied.push(code);
    else unmet.push(code);
  };

  judge(
    'retest-threshold',
    outcome.retest
      ? outcome.retest.pct >= opts.retestThresholdPct &&
          outcome.retest.totalQuestions >= opts.retestMinQuestions
      : undefined,
  );
  judge('no-confident-errors', outcome.retest ? outcome.retest.confidentErrors === 0 : undefined);
  judge(
    'spaced-streak',
    outcome.spacedRechecksPassed !== undefined
      ? outcome.spacedRechecksPassed >= MASTERED_STREAK
      : undefined,
  );
  judge(
    'no-due-review',
    outcome.dueReviewRemaining !== undefined ? outcome.dueReviewRemaining === 0 : undefined,
  );
  judge(
    'out-of-weak',
    outcome.masteryAfterPct !== undefined
      ? outcome.masteryAfterPct >= opts.weakThresholdPct
      : undefined,
  );

  const met = unmet.length === 0 && unmeasured.length === 0;
  const failedRetests = outcome.failedRetests ?? 0;
  let nextAction: RemediationNextAction;
  if (met) nextAction = 'exit';
  else if (!outcome.retest) nextAction = 'take-retest';
  else if (unmet.includes('retest-threshold') || unmet.includes('no-confident-errors')) {
    nextAction = failedRetests >= topic.maxRetestAttempts ? 'escalate-modality' : 'repeat-guided';
  } else nextAction = 'continue-spaced';

  const text: Record<RemediationNextAction, { en: string; ar: string }> = {
    exit: {
      en: `${topic.title} is repaired: retest passed, no confident errors, spaced rechecks held. It leaves the remediation plan.`,
      ar: 'تم إصلاح الموضوع: اجتيزت إعادة الاختبار، ولا أخطاء واثقة، وثبتت المراجعات المتباعدة. يخرج من خطة المعالجة.',
    },
    'take-retest': {
      en: `${topic.title} has no retest result yet, so it cannot exit. Relearn and guided questions first, then retest at ${opts.retestThresholdPct}%+.`,
      ar: 'لا توجد نتيجة إعادة اختبار بعد، فلا يمكن الخروج. إعادة التعلّم والأسئلة الموجّهة أولاً، ثم إعادة الاختبار.',
    },
    'repeat-guided': {
      en: `${topic.title} did not clear the retest bar. Repeat the guided questions with explanations, then retest on fresh questions.`,
      ar: 'لم يجتز الموضوع حد إعادة الاختبار. كرّر الأسئلة الموجّهة مع الشروح، ثم أعد الاختبار بأسئلة جديدة.',
    },
    'continue-spaced': {
      en: `${topic.title} passed the retest; what remains is keeping it. Continue the spaced rechecks until ${MASTERED_STREAK} pass in a row.`,
      ar: 'اجتاز الموضوع إعادة الاختبار؛ المتبقي هو الاحتفاظ به. واصل المراجعات المتباعدة حتى تنجح متتالية.',
    },
    'escalate-modality': {
      en: `${topic.title} has failed ${failedRetests} retests, so repeating the same loop is not the answer. Switch modality${
        topic.escalationTarget ? `: ${topic.escalationTarget.label}` : ' (skills lab or simulation)'
      }, then re-enter the loop.`,
      ar: 'فشل الموضوع في إعادة الاختبار مراراً، فتكرار الحلقة نفسها ليس الحل. غيّر الوسيلة (معمل مهارات أو محاكاة) ثم عد إلى الحلقة.',
    },
  };

  return { met, satisfied, unmet, unmeasured, nextAction, ...text[nextAction] };
}
