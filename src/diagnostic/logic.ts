/**
 * NurseVerse V3 — NCLEX readiness diagnostic logic.
 *
 * Pure scoring / weakness / study-plan / waitlist-validation functions,
 * plus small AsyncStorage helpers for the last result and the waitlist.
 * AsyncStorage is loaded lazily inside the helpers only (same pattern as
 * src/agents/challengeAgent.ts): a top-level import breaks Jest for the
 * pure functions, and the storage helpers are the only part that needs it.
 *
 * Honesty rules baked in here:
 * - The result is an educational readiness estimate from 30 questions.
 *   It is not an official NCLEX predictor and guarantees nothing.
 * - The waitlist is stored on this device only. Nothing is sent
 *   anywhere, and the copy in the screen says so plainly.
 */

import { DIAGNOSTIC_BANK_VERSION, DIAGNOSTIC_CATEGORIES, DIAGNOSTIC_QUESTIONS } from './questions';
import type { DiagnosticCategoryId, DiagnosticQuestion } from './questions';

export const DIAGNOSTIC_RESULT_KEY = '@nurseverse/nclex-diagnostic/result/v1';
export const DIAGNOSTIC_WAITLIST_KEY = '@nurseverse/nclex-diagnostic/waitlist/v1';

/** questionId -> chosen option index. */
export type DiagnosticAnswers = Record<string, number>;

export interface CategoryScore {
  category: DiagnosticCategoryId;
  correct: number;
  total: number;
  pct: number;
}

export interface ReadinessBand {
  id: 'strong-foundation' | 'developing' | 'early-stage' | 'foundations-first';
  title: string;
  titleAr: string;
  guidance: string;
  guidanceAr: string;
}

export interface DiagnosticResult {
  correct: number;
  total: number;
  pct: number;
  byCategory: CategoryScore[];
  /** Categories weakest first (lowest pct, then fewest correct). */
  weakestFirst: CategoryScore[];
  missedQuestionIds: string[];
  band: ReadinessBand;
}

const BANDS: { minPct: number; band: ReadinessBand }[] = [
  {
    minPct: 80,
    band: {
      id: 'strong-foundation',
      title: 'Strong foundation on this sample',
      titleAr: 'أساس قوي في هذه العيّنة',
      guidance:
        'You handled most of these 30 questions well. Keep practising under timed conditions and review the categories below to close the remaining gaps.',
      guidanceAr:
        'تعاملت جيداً مع معظم هذه الأسئلة الثلاثين. واصل التدرب بوقت محدد وراجع الفئات أدناه لسد الفجوات المتبقية.',
    },
  },
  {
    minPct: 60,
    band: {
      id: 'developing',
      title: 'Developing — targeted review advised',
      titleAr: 'في طور التطور — يُنصح بمراجعة مركّزة',
      guidance:
        'Your base is forming, but some categories need focused work. Follow the study plan below, then retake the diagnostic to see movement.',
      guidanceAr:
        'قاعدتك تتشكل، لكن بعض الفئات تحتاج عملاً مركّزاً. اتبع خطة المذاكرة أدناه ثم أعد الاختبار التشخيصي لترى التقدم.',
    },
  },
  {
    minPct: 40,
    band: {
      id: 'early-stage',
      title: 'Early stage — structured study advised',
      titleAr: 'مرحلة مبكرة — يُنصح بمذاكرة منظمة',
      guidance:
        'This sample shows several areas to build. Work through the study plan lessons in order and use the quizzes after each lesson before retaking.',
      guidanceAr:
        'تُظهر هذه العيّنة مجالات عدة تحتاج بناءً. ادرس دروس خطة المذاكرة بالترتيب واستخدم اختبارات كل درس قبل إعادة الاختبار.',
    },
  },
  {
    minPct: 0,
    band: {
      id: 'foundations-first',
      title: 'Foundations first',
      titleAr: 'الأساسيات أولاً',
      guidance:
        'Start with the foundation lessons in the study plan below. Building core safety, assessment and pharmacology knowledge first will make later practice far more effective.',
      guidanceAr:
        'ابدأ بدروس الأساسيات في خطة المذاكرة أدناه. بناء معرفة السلامة والتقييم والأدوية أولاً سيجعل التدرب لاحقاً أكثر فاعلية بكثير.',
    },
  },
];

export function readinessBandFor(pct: number): ReadinessBand {
  const found = BANDS.find((entry) => pct >= entry.minPct);
  return (found ?? BANDS[BANDS.length - 1]).band;
}

/** Score a set of answers against the bank (unanswered counts as missed). */
export function scoreDiagnostic(
  answers: DiagnosticAnswers,
  questions: DiagnosticQuestion[] = DIAGNOSTIC_QUESTIONS,
): DiagnosticResult {
  const byCategory: CategoryScore[] = DIAGNOSTIC_CATEGORIES.map((category) => {
    const inCategory = questions.filter((q) => q.category === category.id);
    const correct = inCategory.filter((q) => answers[q.id] === q.correctIndex).length;
    return {
      category: category.id,
      correct,
      total: inCategory.length,
      pct: inCategory.length === 0 ? 0 : Math.round((correct / inCategory.length) * 100),
    };
  }).filter((score) => score.total > 0);

  const correct = questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const total = questions.length;
  const pct = total === 0 ? 0 : Math.round((correct / total) * 100);
  const weakestFirst = [...byCategory].sort((a, b) => a.pct - b.pct || a.correct - b.correct);

  return {
    correct,
    total,
    pct,
    byCategory,
    weakestFirst,
    missedQuestionIds: questions.filter((q) => answers[q.id] !== q.correctIndex).map((q) => q.id),
    band: readinessBandFor(pct),
  };
}

export interface StudyPlanStep {
  category: DiagnosticCategoryId;
  pct: number;
  correct: number;
  total: number;
  focus: string;
  focusAr: string;
  /** Real NurseVerse lesson ids, missed-question lessons first. */
  lessonIds: string[];
}

/**
 * Build a study plan from the three weakest categories. Lessons for the
 * exact questions missed come first, then the category's core lessons,
 * de-duplicated and capped at three per step. A perfect category still
 * appears (as maintenance) when fewer than three categories are weak.
 */
export function buildStudyPlan(
  result: DiagnosticResult,
  questions: DiagnosticQuestion[] = DIAGNOSTIC_QUESTIONS,
): StudyPlanStep[] {
  const missed = new Set(result.missedQuestionIds);
  return result.weakestFirst.slice(0, 3).map((score) => {
    const category = DIAGNOSTIC_CATEGORIES.find((c) => c.id === score.category);
    const missedLessons = questions
      .filter((q) => q.category === score.category && missed.has(q.id))
      .map((q) => q.lessonId);
    const lessonIds = Array.from(new Set([...missedLessons, ...(category?.lessonIds ?? [])])).slice(
      0,
      3,
    );
    const perfect = score.pct === 100;
    return {
      category: score.category,
      pct: score.pct,
      correct: score.correct,
      total: score.total,
      focus: perfect
        ? 'You answered every question in this category correctly. Revisit these lessons occasionally to keep the knowledge fresh.'
        : `You scored ${score.correct}/${score.total} here. Study these lessons, then do the quiz at the end of each lesson.`,
      focusAr: perfect
        ? 'أجبت عن كل أسئلة هذه الفئة بشكل صحيح. راجع هذه الدروس من حين لآخر للحفاظ على معرفتك.'
        : `نتيجتك هنا ${score.correct}/${score.total}. ادرس هذه الدروس ثم حل اختبار نهاية كل درس.`,
      lessonIds,
    };
  });
}

// ---------------------------------------------------------------------
// Waitlist (local only — nothing leaves the device)
// ---------------------------------------------------------------------

export const ENGLISH_LEVELS = [
  'Beginner (A1–A2)',
  'Intermediate (B1)',
  'Upper-intermediate (B2)',
  'Advanced (C1+)',
  'Not tested yet',
] as const;
export type EnglishLevel = (typeof ENGLISH_LEVELS)[number];

export const TARGET_DESTINATIONS = [
  'Canada',
  'Saudi Arabia',
  'United Arab Emirates',
  'Qatar',
  'Kuwait',
  'Oman',
  'Bahrain',
  'Other / not decided yet',
] as const;
export type TargetDestination = (typeof TARGET_DESTINATIONS)[number];

export interface WaitlistInput {
  country: string;
  /** Raw text from the form; validated to an integer 0–60. */
  yearsExperience: string;
  englishLevel: string;
  targetDestination: string;
}

export interface WaitlistEntry {
  country: string;
  yearsExperience: number;
  englishLevel: EnglishLevel;
  targetDestination: TargetDestination;
  savedAt: string;
}

export type WaitlistErrors = Partial<
  Record<'country' | 'yearsExperience' | 'englishLevel' | 'targetDestination', string>
>;

export function validateWaitlist(input: WaitlistInput): {
  valid: boolean;
  errors: WaitlistErrors;
  entry: Omit<WaitlistEntry, 'savedAt'> | null;
} {
  const errors: WaitlistErrors = {};
  const country = input.country.trim();
  if (country.length < 2) {
    errors.country = 'Enter your current country.';
  }
  const yearsText = input.yearsExperience.trim();
  const years = Number(yearsText);
  if (yearsText === '' || !Number.isInteger(years) || years < 0 || years > 60) {
    errors.yearsExperience =
      'Enter your years of nursing experience (0–60). Use 0 if you are still a student.';
  }
  if (!(ENGLISH_LEVELS as readonly string[]).includes(input.englishLevel)) {
    errors.englishLevel = 'Choose your English level.';
  }
  if (!(TARGET_DESTINATIONS as readonly string[]).includes(input.targetDestination)) {
    errors.targetDestination = 'Choose your target destination.';
  }
  const valid = Object.keys(errors).length === 0;
  return {
    valid,
    errors,
    entry: valid
      ? {
          country,
          yearsExperience: years,
          englishLevel: input.englishLevel as EnglishLevel,
          targetDestination: input.targetDestination as TargetDestination,
        }
      : null,
  };
}

// ---------------------------------------------------------------------
// Local persistence (last result + waitlist)
// ---------------------------------------------------------------------

export interface StoredDiagnosticResult {
  /** Question-bank version the answers were recorded against. Answers
   * are option indexes, so a result from an older bank (different
   * option order) must never be re-graded against the current bank. */
  bankVersion: number;
  correct: number;
  total: number;
  pct: number;
  answers: DiagnosticAnswers;
  completedAt: string;
}

type AsyncStorageLike = {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem?(key: string): Promise<void>;
};

function getStorage(): AsyncStorageLike {
  const mod = require('@react-native-async-storage/async-storage');
  return (mod.default ?? mod) as AsyncStorageLike;
}

export async function saveDiagnosticResult(
  result: DiagnosticResult,
  answers: DiagnosticAnswers,
  storage: AsyncStorageLike = getStorage(),
  now: Date = new Date(),
): Promise<StoredDiagnosticResult> {
  const stored: StoredDiagnosticResult = {
    bankVersion: DIAGNOSTIC_BANK_VERSION,
    correct: result.correct,
    total: result.total,
    pct: result.pct,
    answers,
    completedAt: now.toISOString(),
  };
  await storage.setItem(DIAGNOSTIC_RESULT_KEY, JSON.stringify(stored));
  return stored;
}

export async function loadDiagnosticResult(
  storage: AsyncStorageLike = getStorage(),
): Promise<StoredDiagnosticResult | null> {
  try {
    const raw = await storage.getItem(DIAGNOSTIC_RESULT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredDiagnosticResult>;
    // Version gate: results saved before bank v2 have no bankVersion
    // and their option indexes point at different options now.
    // Discard them honestly instead of misgrading the learner.
    if (parsed.bankVersion !== DIAGNOSTIC_BANK_VERSION) {
      await storage.removeItem?.(DIAGNOSTIC_RESULT_KEY).catch(() => undefined);
      return null;
    }
    if (
      typeof parsed.correct !== 'number' ||
      typeof parsed.total !== 'number' ||
      typeof parsed.pct !== 'number' ||
      typeof parsed.completedAt !== 'string' ||
      !parsed.answers ||
      typeof parsed.answers !== 'object'
    ) {
      return null;
    }
    // Answer indexes must point at real options in the current bank.
    const validIds = new Set(DIAGNOSTIC_QUESTIONS.map((q) => q.id));
    for (const [questionId, optionIndex] of Object.entries(parsed.answers)) {
      if (
        !validIds.has(questionId) ||
        !Number.isInteger(optionIndex) ||
        optionIndex < 0 ||
        optionIndex > 3
      ) {
        return null;
      }
    }
    return parsed as StoredDiagnosticResult;
  } catch {
    return null;
  }
}

export async function saveWaitlistEntry(
  entry: Omit<WaitlistEntry, 'savedAt'>,
  storage: AsyncStorageLike = getStorage(),
  now: Date = new Date(),
): Promise<WaitlistEntry> {
  const stored: WaitlistEntry = { ...entry, savedAt: now.toISOString() };
  await storage.setItem(DIAGNOSTIC_WAITLIST_KEY, JSON.stringify(stored));
  return stored;
}

export async function loadWaitlistEntry(
  storage: AsyncStorageLike = getStorage(),
): Promise<WaitlistEntry | null> {
  try {
    const raw = await storage.getItem(DIAGNOSTIC_WAITLIST_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<WaitlistEntry>;
    const check = validateWaitlist({
      country: typeof parsed.country === 'string' ? parsed.country : '',
      yearsExperience:
        typeof parsed.yearsExperience === 'number' ? String(parsed.yearsExperience) : '',
      englishLevel: typeof parsed.englishLevel === 'string' ? parsed.englishLevel : '',
      targetDestination:
        typeof parsed.targetDestination === 'string' ? parsed.targetDestination : '',
    });
    if (!check.valid || !check.entry || typeof parsed.savedAt !== 'string') return null;
    return { ...check.entry, savedAt: parsed.savedAt };
  } catch {
    return null;
  }
}
