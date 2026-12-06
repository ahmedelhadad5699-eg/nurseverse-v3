/**
 * NurseVerse V3 — global-market study pathway (goal 7, phase 4).
 *
 * Turns a finished NCLEX readiness diagnostic into a structured
 * multi-week study plan built from the learner's real weakness
 * categories. Every lesson task points at a real NurseVerse lesson id
 * (the exact lessons behind the questions missed come first, then the
 * category's core lessons). Progress (ticked tasks) and the re-test
 * date are persisted on this device only, same AsyncStorage pattern
 * as src/diagnostic/logic.ts.
 *
 * Honesty rules: the plan is a study schedule, nothing more. It does
 * not guarantee any exam, licensing, immigration or employment
 * outcome, and the re-test is the same educational diagnostic — a
 * progress check, not an official predictor.
 */

import { DIAGNOSTIC_CATEGORIES, DIAGNOSTIC_QUESTIONS } from './questions';
import type { DiagnosticCategoryId, DiagnosticQuestion } from './questions';
import type { DiagnosticResult } from './logic';

export const PATHWAY_PLAN_KEY = '@nurseverse/pathway/plan/v1';

/** Lesson tasks scheduled per week (plus each lesson's own quiz). */
export const LESSONS_PER_WEEK = 3;

export type PathwayTaskKind = 'lesson' | 'review-lesson' | 'retest';

export interface PathwayTask {
  /** Stable id, e.g. "w2-NV-L06-021" or "retest". */
  id: string;
  kind: PathwayTaskKind;
  category: DiagnosticCategoryId | null;
  /** Real NurseVerse lesson id for lesson tasks, null for the re-test. */
  lessonId: string | null;
}

export interface PathwayWeek {
  /** 1-based week number. */
  week: number;
  category: DiagnosticCategoryId;
  /** Diagnostic score in this category when the plan was built. */
  categoryPct: number;
  categoryCorrect: number;
  categoryTotal: number;
  /** Date-only ISO strings (yyyy-mm-dd). */
  startDate: string;
  endDate: string;
  goal: string;
  goalAr: string;
  tasks: PathwayTask[];
}

export interface PathwayPlan {
  version: 1;
  createdAt: string;
  /** Date-only ISO start of week 1. */
  startDate: string;
  basedOnPct: number;
  basedOnCorrect: number;
  basedOnTotal: number;
  weeks: PathwayWeek[];
  /** Date-only ISO day the diagnostic re-test is scheduled. */
  retestDate: string;
  completedTaskIds: string[];
}

/**
 * Plan length from the diagnostic score: weaker results get a longer
 * runway, a strong sample gets a short maintenance plan. This is a
 * study-scheduling choice, not a prediction about any real exam.
 */
export function pathwayWeeksFor(pct: number): number {
  if (pct >= 80) return 2;
  if (pct >= 60) return 4;
  if (pct >= 40) return 6;
  return 8;
}

function toDateOnly(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDays(dateOnly: string, days: number): string {
  const [y, m, d] = dateOnly.split('-').map(Number);
  const date = new Date(y, m - 1, d + days);
  return toDateOnly(date);
}

/** Whole days from `from` to `to` (both date-only ISO); negative if past. */
export function daysBetween(from: string, to: string): number {
  const parse = (value: string) => {
    const [y, m, d] = value.split('-').map(Number);
    return Date.UTC(y, m - 1, d);
  };
  return Math.round((parse(to) - parse(from)) / 86_400_000);
}

/**
 * Ordered real lessons for one category: lessons behind the exact
 * questions missed first, then the category's core lessons, then the
 * lessons behind the questions answered correctly.
 */
export function lessonPoolForCategory(
  category: DiagnosticCategoryId,
  missedQuestionIds: readonly string[],
  questions: DiagnosticQuestion[] = DIAGNOSTIC_QUESTIONS,
): string[] {
  const missed = new Set(missedQuestionIds);
  const inCategory = questions.filter((q) => q.category === category);
  const core = DIAGNOSTIC_CATEGORIES.find((c) => c.id === category)?.lessonIds ?? [];
  return Array.from(
    new Set([
      ...inCategory.filter((q) => missed.has(q.id)).map((q) => q.lessonId),
      ...core,
      ...inCategory.filter((q) => !missed.has(q.id)).map((q) => q.lessonId),
    ]),
  );
}

/**
 * Build the multi-week plan. Weeks rotate through the weakness
 * categories weakest-first (perfect categories only appear when every
 * category is perfect, as maintenance). When a category's lesson pool
 * runs out, later weeks revisit its lessons as explicit review tasks
 * instead of inventing new content.
 */
export function buildPathwayPlan(
  result: DiagnosticResult,
  options: { startDate?: Date; questions?: DiagnosticQuestion[] } = {},
): PathwayPlan {
  const start = options.startDate ?? new Date();
  const startDate = toDateOnly(start);
  const weekCount = pathwayWeeksFor(result.pct);
  const weak = result.weakestFirst.filter((score) => score.pct < 100);
  const rotation = weak.length > 0 ? weak : result.weakestFirst;
  const usedByCategory = new Map<DiagnosticCategoryId, number>();

  const weeks: PathwayWeek[] = [];
  for (let index = 0; index < weekCount; index += 1) {
    const score = rotation[index % rotation.length];
    const category = DIAGNOSTIC_CATEGORIES.find((c) => c.id === score.category);
    const pool = lessonPoolForCategory(
      score.category,
      result.missedQuestionIds,
      options.questions,
    );
    const used = usedByCategory.get(score.category) ?? 0;
    const tasks: PathwayTask[] = [];
    for (let slot = 0; slot < LESSONS_PER_WEEK && pool.length > 0; slot += 1) {
      const position = used + slot;
      const lessonId = pool[position % pool.length];
      // Never schedule the same lesson twice inside one week.
      if (tasks.some((task) => task.lessonId === lessonId)) continue;
      tasks.push({
        id: `w${index + 1}-${lessonId}`,
        kind: position < pool.length ? 'lesson' : 'review-lesson',
        category: score.category,
        lessonId,
      });
    }
    usedByCategory.set(score.category, used + tasks.length);

    const weekStart = addDays(startDate, index * 7);
    const perfect = score.pct === 100;
    weeks.push({
      week: index + 1,
      category: score.category,
      categoryPct: score.pct,
      categoryCorrect: score.correct,
      categoryTotal: score.total,
      startDate: weekStart,
      endDate: addDays(weekStart, 6),
      goal: perfect
        ? `Maintenance week: ${category?.title ?? score.category} was perfect in your diagnostic. Revisit these lessons and their quizzes to keep the knowledge fresh.`
        : `Focus: ${category?.title ?? score.category} — you scored ${score.correct}/${score.total} (${score.pct}%) here. Study each lesson below, then finish the quiz at the end of that lesson.`,
      goalAr: perfect
        ? `أسبوع صيانة: فئة ${category?.titleAr ?? ''} كانت كاملة في اختبارك التشخيصي. راجع هذه الدروس واختباراتها للحفاظ على معرفتك.`
        : `التركيز: ${category?.titleAr ?? ''} — نتيجتك هنا ${score.correct}/${score.total} (${score.pct}٪). ادرس كل درس أدناه ثم أكمل اختبار نهاية الدرس.`,
      tasks,
    });
  }

  return {
    version: 1,
    createdAt: start.toISOString(),
    startDate,
    basedOnPct: result.pct,
    basedOnCorrect: result.correct,
    basedOnTotal: result.total,
    weeks,
    retestDate: addDays(startDate, weekCount * 7),
    completedTaskIds: [],
  };
}

/** Every tickable task id in the plan, including the re-test. */
export function pathwayTaskIds(plan: PathwayPlan): string[] {
  return [...plan.weeks.flatMap((week) => week.tasks.map((task) => task.id)), 'retest'];
}

export interface PathwayProgress {
  done: number;
  total: number;
  pct: number;
}

export function pathwayProgress(plan: PathwayPlan): PathwayProgress {
  const ids = pathwayTaskIds(plan);
  const done = ids.filter((id) => plan.completedTaskIds.includes(id)).length;
  return {
    done,
    total: ids.length,
    pct: ids.length === 0 ? 0 : Math.round((done / ids.length) * 100),
  };
}

/** Pure toggle: returns a new plan, unknown task ids are ignored. */
export function togglePathwayTask(
  plan: PathwayPlan,
  taskId: string,
  done: boolean,
): PathwayPlan {
  if (!pathwayTaskIds(plan).includes(taskId)) return plan;
  const completed = new Set(plan.completedTaskIds);
  if (done) completed.add(taskId);
  else completed.delete(taskId);
  return { ...plan, completedTaskIds: Array.from(completed) };
}

export interface RetestStatus {
  state: 'scheduled' | 'due' | 'done';
  /** Days until the re-test date; 0 when due, negative when overdue. */
  daysUntil: number;
}

export function retestStatus(plan: PathwayPlan, now: Date = new Date()): RetestStatus {
  const daysUntil = daysBetween(toDateOnly(now), plan.retestDate);
  if (plan.completedTaskIds.includes('retest')) return { state: 'done', daysUntil };
  return { state: daysUntil <= 0 ? 'due' : 'scheduled', daysUntil };
}

// ---------------------------------------------------------------------
// Local persistence (on this device only)
// ---------------------------------------------------------------------

type AsyncStorageLike = {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
};

function getStorage(): AsyncStorageLike {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const mod = require('@react-native-async-storage/async-storage');
  return (mod.default ?? mod) as AsyncStorageLike;
}

const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;
const LESSON_ID = /^NV-L\d\d-\d\d\d$/;
const CATEGORY_IDS = new Set<string>(DIAGNOSTIC_CATEGORIES.map((c) => c.id));

function isValidPlan(value: unknown): value is PathwayPlan {
  if (!value || typeof value !== 'object') return false;
  const plan = value as Partial<PathwayPlan>;
  if (
    plan.version !== 1 ||
    typeof plan.createdAt !== 'string' ||
    typeof plan.startDate !== 'string' ||
    !DATE_ONLY.test(plan.startDate) ||
    typeof plan.retestDate !== 'string' ||
    !DATE_ONLY.test(plan.retestDate) ||
    typeof plan.basedOnPct !== 'number' ||
    typeof plan.basedOnCorrect !== 'number' ||
    typeof plan.basedOnTotal !== 'number' ||
    !Array.isArray(plan.weeks) ||
    plan.weeks.length === 0 ||
    !Array.isArray(plan.completedTaskIds)
  ) {
    return false;
  }
  return plan.weeks.every(
    (week) =>
      week &&
      typeof week.week === 'number' &&
      CATEGORY_IDS.has(week.category) &&
      typeof week.startDate === 'string' &&
      DATE_ONLY.test(week.startDate) &&
      typeof week.endDate === 'string' &&
      DATE_ONLY.test(week.endDate) &&
      typeof week.goal === 'string' &&
      typeof week.goalAr === 'string' &&
      Array.isArray(week.tasks) &&
      week.tasks.length > 0 &&
      week.tasks.every(
        (task) =>
          task &&
          typeof task.id === 'string' &&
          (task.kind === 'lesson' || task.kind === 'review-lesson') &&
          typeof task.lessonId === 'string' &&
          LESSON_ID.test(task.lessonId),
      ),
  );
}

export async function savePathwayPlan(
  plan: PathwayPlan,
  storage: AsyncStorageLike = getStorage(),
): Promise<PathwayPlan> {
  await storage.setItem(PATHWAY_PLAN_KEY, JSON.stringify(plan));
  return plan;
}

export async function loadPathwayPlan(
  storage: AsyncStorageLike = getStorage(),
): Promise<PathwayPlan | null> {
  try {
    const raw = await storage.getItem(PATHWAY_PLAN_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isValidPlan(parsed)) return null;
    // Drop ticked ids that no longer belong to the plan.
    const known = new Set(pathwayTaskIds(parsed));
    return {
      ...parsed,
      completedTaskIds: parsed.completedTaskIds.filter(
        (id): id is string => typeof id === 'string' && known.has(id),
      ),
    };
  } catch {
    return null;
  }
}
