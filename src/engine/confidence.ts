/**
 * NurseVerse V3 — confidence calibration for quiz feedback.
 *
 * A right/wrong score alone hides the two states that matter most for
 * safe nursing practice:
 * - sure + wrong  = a confident error (likely misconception). Highest
 *   review priority: the learner would act on this belief.
 * - guessing + correct = fragile knowledge. The score says "known",
 *   but recall is not there yet, so the question belongs in Smart
 *   Review instead of being treated as mastered.
 *
 * The learner rates confidence BEFORE checking the answer (optional,
 * never blocks checking). Everything here is pure and computed only
 * from the learner's own ratings in this run — no invented norms, no
 * comparison to other learners, no pass prediction.
 */

export type AnswerConfidence = 'guessing' | 'unsure' | 'sure';

export const CONFIDENCE_LEVELS: readonly AnswerConfidence[] = ['guessing', 'unsure', 'sure'];

export const CONFIDENCE_LABELS: Record<AnswerConfidence, { en: string; ar: string }> = {
  guessing: { en: 'Guessing', ar: 'أخمّن' },
  unsure: { en: 'Unsure', ar: 'غير متأكد' },
  sure: { en: 'Sure', ar: 'متأكد' },
};

export type CalibrationOutcome =
  'confident-error' | 'fragile-correct' | 'aware-gap' | 'solid' | 'building';

export interface ConfidenceFeedback {
  outcome: CalibrationOutcome;
  /** English first, Arabic underneath (house rule). */
  en: string;
  ar: string;
  /** True when this answer should (re)enter Smart Review. */
  needsReview: boolean;
}

export function classifyConfidence(
  confidence: AnswerConfidence,
  correct: boolean,
): CalibrationOutcome {
  if (!correct) return confidence === 'sure' ? 'confident-error' : 'aware-gap';
  if (confidence === 'guessing') return 'fragile-correct';
  return confidence === 'sure' ? 'solid' : 'building';
}

const FEEDBACK: Record<CalibrationOutcome, Omit<ConfidenceFeedback, 'outcome'>> = {
  'confident-error': {
    en: 'You were sure, but this is wrong — that is the most important kind of mistake to fix. Read why each option is right or wrong, then meet this question again in Smart Review.',
    ar: 'كنت متأكداً لكن الإجابة خاطئة — وهذا أهم نوع من الأخطاء يجب إصلاحه. اقرأ لماذا كل اختيار صواب أو خطأ، وستقابل هذا السؤال مجدداً في المراجعة الذكية.',
    needsReview: true,
  },
  'fragile-correct': {
    en: 'Correct — but you were guessing, so this is not learned yet. It goes to Smart Review so it comes back until you can answer it with confidence.',
    ar: 'إجابة صحيحة — لكنك كنت تخمّن، فهذا لم يُتعلَّم بعد. سيذهب إلى المراجعة الذكية ليعود حتى تجيب عنه بثقة.',
    needsReview: true,
  },
  'aware-gap': {
    en: 'Wrong, and you knew you were unsure — good self-awareness. The explanation below fills exactly this gap, and Smart Review will bring it back.',
    ar: 'إجابة خاطئة وكنت تعلم أنك غير متأكد — وعي ذاتي جيد. الشرح بالأسفل يسد هذه الفجوة بالضبط، والمراجعة الذكية ستعيده.',
    needsReview: true,
  },
  building: {
    en: 'Correct, though you were unsure. One more confident recall in review will make it solid.',
    ar: 'إجابة صحيحة رغم عدم تأكدك. استرجاع واحد واثق في المراجعة سيجعلها راسخة.',
    needsReview: false,
  },
  solid: {
    en: 'Correct and confident — that is solid knowledge. Keep going.',
    ar: 'صحيحة وبثقة — هذه معرفة راسخة. واصل التقدم.',
    needsReview: false,
  },
};

export function confidenceFeedback(
  confidence: AnswerConfidence,
  correct: boolean,
): ConfidenceFeedback {
  const outcome = classifyConfidence(confidence, correct);
  return { outcome, ...FEEDBACK[outcome] };
}

export interface RatedAnswer {
  questionId: string;
  confidence: AnswerConfidence;
  correct: boolean;
}

export interface CalibrationSummary {
  /** Answers the learner actually rated (unrated answers are excluded). */
  rated: number;
  confidentErrors: number;
  fragileCorrect: number;
  awareGaps: number;
  building: number;
  solid: number;
  /** Accuracy among answers rated "sure"; null when none were rated sure. */
  sureAccuracyPct: number | null;
  /** Accuracy among answers rated "guessing"; null when none. */
  guessingAccuracyPct: number | null;
  /** One honest next step, English first. Null when nothing was rated. */
  guidanceEn: string | null;
  guidanceAr: string | null;
}

function accuracyPct(answers: readonly RatedAnswer[]): number | null {
  if (answers.length === 0) return null;
  const correct = answers.filter((a) => a.correct).length;
  // Floor, never round up (same rule as the mastery gates).
  return Math.floor((correct / answers.length) * 100);
}

/**
 * Summarise one run's rated answers. Counts come only from `answers`;
 * with no ratings the summary is all zeros and guidance is null, so
 * the UI shows nothing rather than an invented calibration score.
 */
export function calibrationSummary(answers: readonly RatedAnswer[]): CalibrationSummary {
  const counts: Record<CalibrationOutcome, number> = {
    'confident-error': 0,
    'fragile-correct': 0,
    'aware-gap': 0,
    building: 0,
    solid: 0,
  };
  for (const answer of answers) counts[classifyConfidence(answer.confidence, answer.correct)] += 1;

  let guidanceEn: string | null = null;
  let guidanceAr: string | null = null;
  if (answers.length > 0) {
    if (counts['confident-error'] > 0) {
      guidanceEn = `Fix the ${counts['confident-error']} confident error${counts['confident-error'] === 1 ? '' : 's'} first — being sure and wrong is the riskiest gap. They are first in Smart Review.`;
      guidanceAr =
        'أصلح الأخطاء الواثقة أولاً — أن تكون متأكداً ومخطئاً هي أخطر فجوة. إنها أول ما في المراجعة الذكية.';
    } else if (counts['fragile-correct'] > 0) {
      guidanceEn = `${counts['fragile-correct']} correct answer${counts['fragile-correct'] === 1 ? ' was' : 's were'} a guess. Smart Review will bring ${counts['fragile-correct'] === 1 ? 'it' : 'them'} back until the knowledge is real.`;
      guidanceAr =
        'بعض الإجابات الصحيحة كانت تخميناً. المراجعة الذكية ستعيدها حتى تصبح المعرفة حقيقية.';
    } else if (counts['aware-gap'] > 0) {
      guidanceEn =
        'You knew what you did not know — that awareness makes review efficient. Work through Smart Review next.';
      guidanceAr =
        'كنت تعلم ما لا تعلمه — هذا الوعي يجعل المراجعة فعّالة. أكمل المراجعة الذكية بعد ذلك.';
    } else {
      guidanceEn =
        'Your confidence matched your answers in this run. Keep rating yourself — calibration is a clinical safety skill.';
      guidanceAr =
        'ثقتك طابقت إجاباتك في هذه الجولة. واصل تقييم نفسك — المعايرة مهارة سلامة سريرية.';
    }
  }

  return {
    rated: answers.length,
    confidentErrors: counts['confident-error'],
    fragileCorrect: counts['fragile-correct'],
    awareGaps: counts['aware-gap'],
    building: counts.building,
    solid: counts.solid,
    sureAccuracyPct: accuracyPct(answers.filter((a) => a.confidence === 'sure')),
    guessingAccuracyPct: accuracyPct(answers.filter((a) => a.confidence === 'guessing')),
    guidanceEn,
    guidanceAr,
  };
}

/** Correct-but-guessed question ids: fragile, so they enter Smart Review. */
export function fragileQuestionIds(answers: readonly RatedAnswer[]): string[] {
  return answers
    .filter((a) => classifyConfidence(a.confidence, a.correct) === 'fragile-correct')
    .map((a) => a.questionId);
}

/** Sure-but-wrong question ids, for labelling/prioritising in review. */
export function confidentErrorIds(answers: readonly RatedAnswer[]): string[] {
  return answers
    .filter((a) => classifyConfidence(a.confidence, a.correct) === 'confident-error')
    .map((a) => a.questionId);
}
