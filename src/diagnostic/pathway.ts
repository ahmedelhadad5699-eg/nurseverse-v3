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
 * Which category each week goes to. Weeks follow the size of the gap,
 * not a plain round-robin: a category at 0% needs more of the runway
 * than one at 80%, which a round-robin would treat as equals. Each
 * week goes to the category with the highest
 * `(60 + deficit) / (weeks already assigned + 1)`, where the deficit
 * is `100 - pct`. The base 60 keeps every weak category in the
 * rotation and spaces repeats out instead of blocking them together;
 * ties keep the diagnostic's weakest-first order, and equal gaps
 * (including an all-perfect maintenance plan) still alternate evenly.
 * This is a study-scheduling choice, not a statistic about any exam.
 */
function categoryForWeek(
  rotation: DiagnosticResult['weakestFirst'],
  assigned: Map<DiagnosticCategoryId, number>,
): DiagnosticResult['weakestFirst'][number] {
  let best = rotation[0];
  let bestScore = -Infinity;
  for (const score of rotation) {
    const weight = 60 + Math.max(0, 100 - score.pct);
    const value = weight / ((assigned.get(score.category) ?? 0) + 1);
    if (value > bestScore) {
      best = score;
      bestScore = value;
    }
  }
  assigned.set(best.category, (assigned.get(best.category) ?? 0) + 1);
  return best;
}

/**
 * Build the multi-week plan. Weeks are allocated to the weakness
 * categories by gap size (see `categoryForWeek`; perfect categories
 * only appear when every category is perfect, as maintenance). When a
 * category's lesson pool runs out, later weeks revisit its lessons as
 * explicit review tasks instead of inventing new content.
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
  const assignedWeeks = new Map<DiagnosticCategoryId, number>();

  const weeks: PathwayWeek[] = [];
  for (let index = 0; index < weekCount; index += 1) {
    const score = categoryForWeek(rotation, assignedWeeks);
    const category = DIAGNOSTIC_CATEGORIES.find((c) => c.id === score.category);
    const pool = lessonPoolForCategory(score.category, result.missedQuestionIds, options.questions);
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
export function togglePathwayTask(plan: PathwayPlan, taskId: string, done: boolean): PathwayPlan {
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
// Adapting after a re-test, and surfacing overdue work
// ---------------------------------------------------------------------

export interface CategoryMovement {
  category: DiagnosticCategoryId;
  /** Category score when the previous plan was built. */
  previousPct: number;
  /** Category score in the new diagnostic. */
  currentPct: number;
  /** currentPct - previousPct, in percentage points. */
  deltaPct: number;
}

export interface PathwayAdaptation {
  plan: PathwayPlan;
  /** New-plan task ids ticked because the lesson was already completed
   *  and its category is now perfect, so re-doing it would be busywork. */
  carriedTaskIds: string[];
  /** Lessons completed under the previous plan that are scheduled again
   *  as explicit review because their category is still below 100%. */
  reviewLessonIds: string[];
  /** Only categories the previous plan actually scheduled: a category
   *  with no recorded baseline is never given an invented one. */
  categoryMovement: CategoryMovement[];
  /** English first, Arabic underneath; every number is the learner's own. */
  explanation: string;
  explanationAr: string;
}

/**
 * Rebuild the plan from a fresh diagnostic without throwing away what
 * the learner already did. A plain `buildPathwayPlan` on a re-test
 * resets every tick and re-schedules finished lessons as if they were
 * new; this keeps the honest middle ground:
 *
 * - a completed lesson whose category is now perfect stays ticked
 *   (first occurrence only — a later repeat is a spaced revisit);
 * - a completed lesson whose category is still weak comes back as an
 *   unticked `review-lesson`, because the new result says the first
 *   pass did not close the gap yet;
 * - the re-test tick never carries: the new plan has a new re-test.
 */
export function adaptPathwayPlan(
  previous: PathwayPlan | null,
  result: DiagnosticResult,
  options: { startDate?: Date; questions?: DiagnosticQuestion[] } = {},
): PathwayAdaptation {
  const built = buildPathwayPlan(result, options);
  if (!previous) {
    return {
      plan: built,
      carriedTaskIds: [],
      reviewLessonIds: [],
      categoryMovement: [],
      explanation: `New plan built from this diagnostic (${result.correct}/${result.total}, ${result.pct}%).`,
      explanationAr: `خطة جديدة مبنية على هذا الاختبار التشخيصي (${result.correct}/${result.total}، ${result.pct}٪).`,
    };
  }

  const completedBefore = new Set(
    previous.weeks
      .flatMap((week) => week.tasks)
      .filter((task) => previous.completedTaskIds.includes(task.id) && task.lessonId)
      .map((task) => task.lessonId as string),
  );
  const pctByCategory = new Map(result.byCategory.map((score) => [score.category, score.pct]));

  const carriedTaskIds: string[] = [];
  const reviewLessonIds: string[] = [];
  const carriedLessons = new Set<string>();
  const weeks = built.weeks.map((week) => ({
    ...week,
    tasks: week.tasks.map((task) => {
      if (!task.lessonId || !completedBefore.has(task.lessonId)) return task;
      const categoryPerfect = (pctByCategory.get(week.category) ?? 0) >= 100;
      if (categoryPerfect && !carriedLessons.has(task.lessonId)) {
        carriedLessons.add(task.lessonId);
        carriedTaskIds.push(task.id);
        return task;
      }
      if (!reviewLessonIds.includes(task.lessonId)) reviewLessonIds.push(task.lessonId);
      return { ...task, kind: 'review-lesson' as const };
    }),
  }));
  const plan: PathwayPlan = { ...built, weeks, completedTaskIds: [...carriedTaskIds] };

  const previousPctByCategory = new Map<DiagnosticCategoryId, number>();
  for (const week of previous.weeks) {
    if (!previousPctByCategory.has(week.category)) {
      previousPctByCategory.set(week.category, week.categoryPct);
    }
  }
  const categoryMovement: CategoryMovement[] = [];
  for (const [category, previousPct] of previousPctByCategory) {
    const currentPct = pctByCategory.get(category);
    if (currentPct === undefined) continue;
    categoryMovement.push({
      category,
      previousPct,
      currentPct,
      deltaPct: currentPct - previousPct,
    });
  }

  const delta = result.pct - previous.basedOnPct;
  const movementEn =
    delta === 0
      ? `Your diagnostic score is unchanged at ${result.pct}%.`
      : `Your diagnostic moved from ${previous.basedOnPct}% to ${result.pct}% (${delta > 0 ? '+' : ''}${delta} points).`;
  const movementAr =
    delta === 0
      ? `نتيجة اختبارك التشخيصي ثابتة عند ${result.pct}٪.`
      : `تحركت نتيجة اختبارك التشخيصي من ${previous.basedOnPct}٪ إلى ${result.pct}٪ (${delta > 0 ? '+' : ''}${delta} نقطة).`;
  const carriedEn =
    carriedTaskIds.length > 0
      ? ` ${carriedTaskIds.length} completed lesson${carriedTaskIds.length === 1 ? '' : 's'} carried over as done because ${carriedTaskIds.length === 1 ? 'its' : 'their'} category is now perfect.`
      : '';
  const carriedAr =
    carriedTaskIds.length > 0
      ? ` وتم ترحيل ${carriedTaskIds.length} درس مكتمل كمُنجز لأن فئته أصبحت كاملة الآن.`
      : '';
  const reviewEn =
    reviewLessonIds.length > 0
      ? ` ${reviewLessonIds.length} lesson${reviewLessonIds.length === 1 ? '' : 's'} you completed before ${reviewLessonIds.length === 1 ? 'is' : 'are'} scheduled again as review, because that category is still below 100%.`
      : '';
  const reviewAr =
    reviewLessonIds.length > 0
      ? ` وتمت جدولة ${reviewLessonIds.length} درس أكملته من قبل مرة أخرى كمراجعة، لأن تلك الفئة ما زالت دون 100٪.`
      : '';

  return {
    plan,
    carriedTaskIds,
    reviewLessonIds,
    categoryMovement,
    explanation: `${movementEn}${carriedEn}${reviewEn}`,
    explanationAr: `${movementAr}${carriedAr}${reviewAr}`,
  };
}

export interface PathwayCatchUp {
  status: 'not-started' | 'on-track' | 'behind' | 'lessons-complete';
  /** Week containing today (1-based), or null outside the plan dates. */
  currentWeek: number | null;
  /** Incomplete lesson tasks from weeks that have already ended. */
  overdueTasks: PathwayTask[];
  /** Earliest incomplete lesson task in plan order, overdue first. */
  nextTask: PathwayTask | null;
  /** Days since the earliest overdue week ended; 0 when not behind. */
  behindByDays: number;
  /** Lesson tasks still open anywhere in the plan (re-test excluded). */
  remainingLessons: number;
  /** English first, Arabic underneath; every number is the learner's own. */
  headline: string;
  headlineAr: string;
}

/**
 * Where the learner actually stands against the plan dates.
 * `pathwayProgress` alone cannot tell "half done, on schedule" from
 * "half done, three weeks late" — both read as the same percentage —
 * so overdue work and the single next task are surfaced explicitly.
 * Plan dates never move silently: being behind is stated, not hidden
 * by re-dating the plan.
 */
export function pathwayCatchUp(plan: PathwayPlan, now: Date = new Date()): PathwayCatchUp {
  const today = toDateOnly(now);
  const done = new Set(plan.completedTaskIds);
  const lessonTasks = plan.weeks.flatMap((week) => week.tasks.map((task) => ({ task, week })));
  const open = lessonTasks.filter(({ task }) => !done.has(task.id));
  const overdue = open.filter(({ week }) => daysBetween(week.endDate, today) > 0);
  const current = plan.weeks.find(
    (week) => daysBetween(week.startDate, today) >= 0 && daysBetween(today, week.endDate) >= 0,
  );
  const nextTask = open[0]?.task ?? null;
  const behindByDays = overdue.length > 0 ? daysBetween(overdue[0].week.endDate, today) : 0;

  const status: PathwayCatchUp['status'] =
    open.length === 0
      ? 'lessons-complete'
      : overdue.length > 0
        ? 'behind'
        : daysBetween(today, plan.startDate) > 0
          ? 'not-started'
          : 'on-track';

  const totalLessons = lessonTasks.length;
  let headline: string;
  let headlineAr: string;
  if (status === 'lessons-complete') {
    const retestDone = done.has('retest');
    headline = retestDone
      ? `All ${totalLessons} lesson tasks are done and the re-test is marked done.`
      : `All ${totalLessons} lesson tasks are done. The re-test is scheduled for ${plan.retestDate}.`;
    headlineAr = retestDone
      ? `كل مهام الدروس (${totalLessons}) مُنجزة وإعادة الاختبار مُعلّمة كمُنجزة.`
      : `كل مهام الدروس (${totalLessons}) مُنجزة. إعادة الاختبار مقررة في ${plan.retestDate}.`;
  } else if (status === 'behind') {
    headline = `${overdue.length} lesson task${overdue.length === 1 ? '' : 's'} from earlier weeks ${overdue.length === 1 ? 'is' : 'are'} still open. Start with the oldest one; the plan dates have not moved.`;
    headlineAr = `${overdue.length} مهمة درس من أسابيع سابقة ما زالت مفتوحة. ابدأ بالأقدم؛ تواريخ الخطة لم تتغير.`;
  } else if (status === 'not-started') {
    headline = `Your plan starts on ${plan.startDate}. ${open.length} lesson tasks are scheduled.`;
    headlineAr = `خطتك تبدأ في ${plan.startDate}. وهناك ${open.length} مهمة درس مجدولة.`;
  } else {
    headline = `You are on track: no earlier-week tasks are open. ${open.length} lesson task${open.length === 1 ? '' : 's'} remain in this plan.`;
    headlineAr = `أنت على المسار: لا مهام مفتوحة من أسابيع سابقة. تبقّى ${open.length} مهمة درس في هذه الخطة.`;
  }

  return {
    status,
    currentWeek: current?.week ?? null,
    overdueTasks: overdue.map(({ task }) => task),
    nextTask,
    behindByDays,
    remainingLessons: open.length,
    headline,
    headlineAr,
  };
}

// ---------------------------------------------------------------------
// Local persistence (on this device only)
// ---------------------------------------------------------------------

type AsyncStorageLike = {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
};

function getStorage(): AsyncStorageLike {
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
