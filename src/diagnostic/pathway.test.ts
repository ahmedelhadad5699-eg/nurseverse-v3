/**
 * Global-market pathway (phase 4) — multi-week plan generation from
 * real weakness categories, on-device progress persistence, re-test
 * scheduling, and Gulf exam track honesty (information only, no
 * guarantees, no invented fees/dates/pass rates).
 */

import { LESSON_INDEX } from '../data/catalog-index';
import { DIAGNOSTIC_CATEGORIES, DIAGNOSTIC_QUESTIONS } from './questions';
import { scoreDiagnostic } from './logic';
import type { DiagnosticAnswers } from './logic';
import {
  LESSONS_PER_WEEK,
  PATHWAY_PLAN_KEY,
  adaptPathwayPlan,
  buildPathwayPlan,
  daysBetween,
  lessonPoolForCategory,
  loadPathwayPlan,
  pathwayCatchUp,
  pathwayProgress,
  pathwayTaskIds,
  pathwayWeeksFor,
  retestStatus,
  savePathwayPlan,
  togglePathwayTask,
} from './pathway';
import { GULF_EXAM_TRACKS, GULF_TRACKS_DISCLAIMER } from './gulfTracks';

const ARABIC = /[\u0600-\u06FF]/;
const lessonIds = new Set(LESSON_INDEX.map((lesson) => lesson.id));
const START = new Date(2026, 11, 7); // 2026-12-07 local

function allCorrect(): DiagnosticAnswers {
  return Object.fromEntries(DIAGNOSTIC_QUESTIONS.map((q) => [q.id, q.correctIndex]));
}

function missCategory(answers: DiagnosticAnswers, category: string): DiagnosticAnswers {
  const next = { ...answers };
  for (const q of DIAGNOSTIC_QUESTIONS.filter((item) => item.category === category)) {
    next[q.id] = (q.correctIndex + 1) % 4;
  }
  return next;
}

function memoryStorage() {
  const map = new Map<string, string>();
  return {
    map,
    getItem: async (key: string) => map.get(key) ?? null,
    setItem: async (key: string, value: string) => {
      map.set(key, value);
    },
  };
}

describe('pathway plan generation', () => {
  it('plan length follows the diagnostic score band', () => {
    expect(pathwayWeeksFor(100)).toBe(2);
    expect(pathwayWeeksFor(80)).toBe(2);
    expect(pathwayWeeksFor(79)).toBe(4);
    expect(pathwayWeeksFor(60)).toBe(4);
    expect(pathwayWeeksFor(59)).toBe(6);
    expect(pathwayWeeksFor(40)).toBe(6);
    expect(pathwayWeeksFor(39)).toBe(8);
    expect(pathwayWeeksFor(0)).toBe(8);
  });

  it('weakest category leads week 1 with the missed-question lessons first', () => {
    const answers = missCategory(allCorrect(), 'pharmacology');
    const result = scoreDiagnostic(answers);
    const plan = buildPathwayPlan(result, { startDate: START });

    expect(plan.basedOnPct).toBe(result.pct);
    expect(plan.weeks).toHaveLength(pathwayWeeksFor(result.pct));
    expect(plan.weeks[0].category).toBe('pharmacology');
    expect(plan.weeks[0].categoryPct).toBe(0);
    const pharmacology = DIAGNOSTIC_QUESTIONS.filter((q) => q.category === 'pharmacology');
    expect(plan.weeks[0].tasks[0].lessonId).toBe(pharmacology[0].lessonId);
    expect(plan.weeks[0].goal).toContain('0/5');
    expect(plan.weeks[0].goalAr).toMatch(ARABIC);
  });

  it('rotates only through weak categories, weakest first', () => {
    let answers = allCorrect();
    answers = missCategory(answers, 'pharmacology');
    answers = missCategory(answers, 'psychosocial');
    const result = scoreDiagnostic(answers); // 20/30 = 67% -> 4 weeks
    const plan = buildPathwayPlan(result, { startDate: START });
    expect(plan.weeks).toHaveLength(4);
    // Both categories are 0%, so rotation follows the diagnostic's own
    // weakest-first order and alternates between the two weak categories.
    const [first, second] = result.weakestFirst;
    expect([first.category, second.category].sort()).toEqual(['pharmacology', 'psychosocial']);
    expect(plan.weeks.map((week) => week.category)).toEqual([
      first.category,
      second.category,
      first.category,
      second.category,
    ]);
  });

  it('every scheduled lesson is a real NurseVerse lesson, unique within its week', () => {
    const plan = buildPathwayPlan(scoreDiagnostic({}), { startDate: START });
    expect(plan.weeks).toHaveLength(8);
    for (const week of plan.weeks) {
      expect(week.tasks).toHaveLength(LESSONS_PER_WEEK);
      const ids = week.tasks.map((task) => task.lessonId);
      expect(new Set(ids).size).toBe(ids.length);
      for (const task of week.tasks) {
        expect(task.lessonId).not.toBeNull();
        expect(lessonIds.has(task.lessonId as string)).toBe(true);
        expect(task.category).toBe(week.category);
      }
      expect(week.goalAr).toMatch(ARABIC);
    }
    // All six categories appear across an 8-week foundations plan.
    expect(new Set(plan.weeks.map((week) => week.category)).size).toBe(6);
  });

  it('does not repeat a lesson in a category until its pool is exhausted', () => {
    let answers = allCorrect();
    answers = missCategory(answers, 'pharmacology');
    const plan = buildPathwayPlan(scoreDiagnostic(answers), { startDate: START });
    const scheduled = plan.weeks
      .filter((week) => week.category === 'pharmacology')
      .flatMap((week) => week.tasks);
    const pool = lessonPoolForCategory('pharmacology', scoreDiagnostic(answers).missedQuestionIds);
    const firstPass = scheduled.slice(0, pool.length);
    expect(new Set(firstPass.map((task) => task.lessonId)).size).toBe(firstPass.length);
    for (const task of firstPass) expect(task.kind).toBe('lesson');
    for (const task of scheduled.slice(pool.length)) {
      expect(task.kind).toBe('review-lesson');
    }
  });

  it('a perfect run gets a short maintenance plan, not an empty one', () => {
    const plan = buildPathwayPlan(scoreDiagnostic(allCorrect()), { startDate: START });
    expect(plan.weeks).toHaveLength(2);
    for (const week of plan.weeks) {
      expect(week.categoryPct).toBe(100);
      expect(week.goal).toContain('Maintenance');
      expect(week.tasks.length).toBeGreaterThan(0);
    }
  });

  it('week dates are consecutive and the re-test lands after the last week', () => {
    const plan = buildPathwayPlan(scoreDiagnostic({}), { startDate: START });
    expect(plan.startDate).toBe('2026-12-07');
    expect(plan.weeks[0].startDate).toBe('2026-12-07');
    expect(plan.weeks[0].endDate).toBe('2026-12-13');
    expect(plan.weeks[1].startDate).toBe('2026-12-14');
    const last = plan.weeks[plan.weeks.length - 1];
    expect(daysBetween(last.endDate, plan.retestDate)).toBe(1);
    expect(daysBetween(plan.startDate, plan.retestDate)).toBe(plan.weeks.length * 7);
  });

  it('lesson pool puts missed lessons before core lessons before correct ones', () => {
    const pharmacology = DIAGNOSTIC_QUESTIONS.filter((q) => q.category === 'pharmacology');
    const missed = [pharmacology[2].id];
    const pool = lessonPoolForCategory('pharmacology', missed);
    expect(pool[0]).toBe(pharmacology[2].lessonId);
    const core = DIAGNOSTIC_CATEGORIES.find((c) => c.id === 'pharmacology')!.lessonIds;
    for (const id of core) expect(pool).toContain(id);
    for (const id of pool) expect(lessonIds.has(id)).toBe(true);
    expect(new Set(pool).size).toBe(pool.length);
  });
});

describe('pathway progress and persistence', () => {
  it('toggles tasks purely and reports progress including the re-test', () => {
    const plan = buildPathwayPlan(scoreDiagnostic({}), { startDate: START });
    const total = pathwayTaskIds(plan).length;
    expect(total).toBe(plan.weeks.length * LESSONS_PER_WEEK + 1);
    expect(pathwayProgress(plan)).toEqual({ done: 0, total, pct: 0 });

    const firstTask = plan.weeks[0].tasks[0].id;
    const ticked = togglePathwayTask(plan, firstTask, true);
    expect(plan.completedTaskIds).toEqual([]); // original untouched
    expect(pathwayProgress(ticked).done).toBe(1);

    const unticked = togglePathwayTask(ticked, firstTask, false);
    expect(pathwayProgress(unticked).done).toBe(0);

    // Unknown ids are ignored, ticking twice does not double-count.
    expect(togglePathwayTask(plan, 'nope', true)).toBe(plan);
    const twice = togglePathwayTask(ticked, firstTask, true);
    expect(pathwayProgress(twice).done).toBe(1);
  });

  it('round-trips through storage with progress intact', async () => {
    const storage = memoryStorage();
    let plan = buildPathwayPlan(scoreDiagnostic({}), { startDate: START });
    plan = togglePathwayTask(plan, plan.weeks[0].tasks[0].id, true);
    plan = togglePathwayTask(plan, 'retest', true);
    await savePathwayPlan(plan, storage);
    expect(storage.map.has(PATHWAY_PLAN_KEY)).toBe(true);
    const loaded = await loadPathwayPlan(storage);
    expect(loaded).toEqual(plan);
    expect(loaded && pathwayProgress(loaded).done).toBe(2);
  });

  it('returns null for missing, corrupt or malformed stored plans', async () => {
    const storage = memoryStorage();
    expect(await loadPathwayPlan(storage)).toBeNull();
    storage.map.set(PATHWAY_PLAN_KEY, 'not json');
    expect(await loadPathwayPlan(storage)).toBeNull();
    storage.map.set(PATHWAY_PLAN_KEY, JSON.stringify({ version: 1, weeks: [] }));
    expect(await loadPathwayPlan(storage)).toBeNull();
    const plan = buildPathwayPlan(scoreDiagnostic({}), { startDate: START });
    const tampered = {
      ...plan,
      weeks: plan.weeks.map((week, i) =>
        i === 0
          ? {
              ...week,
              tasks: [{ id: 'x', kind: 'lesson', category: week.category, lessonId: 'FAKE-1' }],
            }
          : week,
      ),
    };
    storage.map.set(PATHWAY_PLAN_KEY, JSON.stringify(tampered));
    expect(await loadPathwayPlan(storage)).toBeNull();
  });

  it('drops ticked ids that do not belong to the stored plan', async () => {
    const storage = memoryStorage();
    const plan = buildPathwayPlan(scoreDiagnostic({}), { startDate: START });
    storage.map.set(
      PATHWAY_PLAN_KEY,
      JSON.stringify({ ...plan, completedTaskIds: ['ghost-task', 'retest'] }),
    );
    const loaded = await loadPathwayPlan(storage);
    expect(loaded?.completedTaskIds).toEqual(['retest']);
  });

  it('re-test status moves from scheduled to due to done', () => {
    const plan = buildPathwayPlan(scoreDiagnostic(allCorrect()), { startDate: START });
    // 2-week plan from 2026-12-07 -> re-test 2026-12-21.
    expect(plan.retestDate).toBe('2026-12-21');
    expect(retestStatus(plan, new Date(2026, 11, 7))).toEqual({
      state: 'scheduled',
      daysUntil: 14,
    });
    expect(retestStatus(plan, new Date(2026, 11, 21)).state).toBe('due');
    expect(retestStatus(plan, new Date(2026, 11, 25)).state).toBe('due');
    const done = togglePathwayTask(plan, 'retest', true);
    expect(retestStatus(done, new Date(2026, 11, 25)).state).toBe('done');
  });
});

describe('gap-weighted week allocation', () => {
  it('gives more weeks to the bigger gap, not an equal round-robin share', () => {
    // 15-question sample: pharmacology 0/5, psychosocial 4/5,
    // safe care 5/5 -> 9/15 = 60% -> 4 weeks over two weak categories.
    const bank = DIAGNOSTIC_QUESTIONS.filter((q) =>
      ['pharmacology', 'psychosocial', 'safe-effective-care'].includes(q.category),
    );
    const answers: DiagnosticAnswers = {};
    for (const q of bank) answers[q.id] = q.correctIndex;
    for (const q of bank.filter((item) => item.category === 'pharmacology')) {
      answers[q.id] = (q.correctIndex + 1) % 4;
    }
    const firstPsychosocial = bank.find((q) => q.category === 'psychosocial')!;
    answers[firstPsychosocial.id] = (firstPsychosocial.correctIndex + 1) % 4;

    const result = scoreDiagnostic(answers, bank);
    expect(result.pct).toBe(60);
    const plan = buildPathwayPlan(result, { startDate: START, questions: bank });
    expect(plan.weeks).toHaveLength(4);
    // Round-robin would split 2/2; the 0% category earns 3 of 4 weeks,
    // with the 80% category's week spaced in between, not dropped.
    expect(plan.weeks.map((week) => week.category)).toEqual([
      'pharmacology',
      'pharmacology',
      'psychosocial',
      'pharmacology',
    ]);
  });

  it('equal gaps still alternate, including perfect maintenance weeks', () => {
    const plan = buildPathwayPlan(scoreDiagnostic(allCorrect()), { startDate: START });
    expect(plan.weeks).toHaveLength(2);
    expect(plan.weeks[0].category).not.toBe(plan.weeks[1].category);
  });
});

describe('adapting the plan after a re-test', () => {
  it('with no previous plan it is a plain build with no invented baseline', () => {
    const result = scoreDiagnostic(missCategory(allCorrect(), 'pharmacology'));
    const adapted = adaptPathwayPlan(null, result, { startDate: START });
    expect(adapted.plan).toEqual(buildPathwayPlan(result, { startDate: START }));
    expect(adapted.carriedTaskIds).toEqual([]);
    expect(adapted.categoryMovement).toEqual([]);
    expect(adapted.explanation).toContain('25/30');
    expect(adapted.explanationAr).toMatch(ARABIC);
  });

  it('carries a completed lesson only when its category is now perfect, never the re-test', () => {
    let previous = buildPathwayPlan(scoreDiagnostic(allCorrect()), { startDate: START });
    const firstTask = previous.weeks[0].tasks[0];
    previous = togglePathwayTask(previous, firstTask.id, true);
    previous = togglePathwayTask(previous, 'retest', true);

    const adapted = adaptPathwayPlan(previous, scoreDiagnostic(allCorrect()), {
      startDate: START,
    });
    expect(adapted.carriedTaskIds).toEqual([firstTask.id]);
    expect(adapted.plan.completedTaskIds).toEqual([firstTask.id]);
    expect(adapted.reviewLessonIds).toEqual([]);
    expect(adapted.explanation).toContain('unchanged at 100%');
    expect(adapted.explanationAr).toMatch(ARABIC);
  });

  it('a completed lesson in a still-weak category returns as unticked review', () => {
    let previous = buildPathwayPlan(scoreDiagnostic(missCategory(allCorrect(), 'pharmacology')), {
      startDate: START,
    });
    const completedLessons = previous.weeks.flatMap((week) => week.tasks);
    for (const task of completedLessons) previous = togglePathwayTask(previous, task.id, true);

    // Re-test: pharmacology improves 0% -> 60% but is not closed yet.
    const answers = allCorrect();
    const pharmacology = DIAGNOSTIC_QUESTIONS.filter((q) => q.category === 'pharmacology');
    for (const q of pharmacology.slice(0, 2)) answers[q.id] = (q.correctIndex + 1) % 4;
    const adapted = adaptPathwayPlan(previous, scoreDiagnostic(answers), {
      startDate: START,
    });

    expect(adapted.carriedTaskIds).toEqual([]);
    expect(adapted.plan.completedTaskIds).toEqual([]);
    expect(adapted.reviewLessonIds.length).toBeGreaterThan(0);
    const completedIds = new Set(completedLessons.map((task) => task.lessonId));
    for (const week of adapted.plan.weeks) {
      for (const task of week.tasks) {
        if (completedIds.has(task.lessonId)) expect(task.kind).toBe('review-lesson');
      }
    }
    expect(adapted.categoryMovement).toEqual([
      { category: 'pharmacology', previousPct: 0, currentPct: 60, deltaPct: 60 },
    ]);
    expect(adapted.explanation).toContain('83% to 93%');
    expect(adapted.explanation).toContain('scheduled again as review');
    expect(adapted.explanationAr).toMatch(ARABIC);
  });
});

describe('catch-up surfacing against the plan dates', () => {
  it('distinguishes not-started, on-track and behind with the oldest task first', () => {
    const plan = buildPathwayPlan(scoreDiagnostic({}), { startDate: START });

    const before = pathwayCatchUp(plan, new Date(2026, 11, 6));
    expect(before.status).toBe('not-started');
    expect(before.currentWeek).toBeNull();
    expect(before.overdueTasks).toEqual([]);
    expect(before.nextTask?.id).toBe(plan.weeks[0].tasks[0].id);
    expect(before.headline).toContain('2026-12-07');
    expect(before.headlineAr).toMatch(ARABIC);

    const during = pathwayCatchUp(plan, new Date(2026, 11, 10));
    expect(during.status).toBe('on-track');
    expect(during.currentWeek).toBe(1);
    expect(during.behindByDays).toBe(0);

    // Week 1 ticked, week 2 left open, now in week 3.
    let ticked = plan;
    for (const task of plan.weeks[0].tasks) ticked = togglePathwayTask(ticked, task.id, true);
    const behind = pathwayCatchUp(ticked, new Date(2026, 11, 21));
    expect(behind.status).toBe('behind');
    expect(behind.currentWeek).toBe(3);
    expect(behind.overdueTasks.map((task) => task.id)).toEqual(
      plan.weeks[1].tasks.map((task) => task.id),
    );
    expect(behind.nextTask?.id).toBe(plan.weeks[1].tasks[0].id);
    expect(behind.behindByDays).toBe(1);
    expect(behind.headline).toContain('3 lesson tasks');
    expect(behind.headlineAr).toMatch(ARABIC);
  });

  it('all lessons done reads complete even after the plan dates pass', () => {
    let plan = buildPathwayPlan(scoreDiagnostic(allCorrect()), { startDate: START });
    for (const week of plan.weeks) {
      for (const task of week.tasks) plan = togglePathwayTask(plan, task.id, true);
    }
    const done = pathwayCatchUp(plan, new Date(2027, 0, 15));
    expect(done.status).toBe('lessons-complete');
    expect(done.nextTask).toBeNull();
    expect(done.overdueTasks).toEqual([]);
    expect(done.remainingLessons).toBe(0);
    expect(done.headline).toContain(plan.retestDate);
    expect(done.headlineAr).toMatch(ARABIC);
  });
});

describe('Gulf exam tracks — honest information only', () => {
  it('covers SCFHS, DHA and DOH with bilingual what/who/steps', () => {
    expect(GULF_EXAM_TRACKS.map((track) => track.id)).toEqual(['scfhs', 'dha', 'doh']);
    for (const track of GULF_EXAM_TRACKS) {
      expect(track.name.length).toBeGreaterThan(0);
      expect(track.nameAr).toMatch(ARABIC);
      expect(track.regulatorAr).toMatch(ARABIC);
      expect(track.whatItIs.length).toBeGreaterThan(80);
      expect(track.whatItIsAr).toMatch(ARABIC);
      expect(track.whoRequiresIt.length).toBeGreaterThan(80);
      expect(track.whoRequiresItAr).toMatch(ARABIC);
      expect(track.steps.length).toBeGreaterThanOrEqual(4);
      for (const step of track.steps) {
        expect(step.title.length).toBeGreaterThan(0);
        expect(step.titleAr).toMatch(ARABIC);
        expect(step.detailAr).toMatch(ARABIC);
      }
      // Every track tells the learner to verify with the regulator.
      const text = JSON.stringify(track).toLowerCase();
      expect(text).toContain('check the official regulator');
      expect(text).toContain('does not by itself give you a licence, a job or a visa');
    }
    expect(GULF_TRACKS_DISCLAIMER.body).toContain('Information only');
    expect(GULF_TRACKS_DISCLAIMER.bodyAr).toMatch(ARABIC);
  });

  it('maps each track to real NurseVerse lessons via diagnostic categories', () => {
    const categoryIds = new Set(DIAGNOSTIC_CATEGORIES.map((c) => c.id));
    for (const track of GULF_EXAM_TRACKS) {
      expect(track.focusCategories.length).toBeGreaterThanOrEqual(3);
      for (const id of track.focusCategories) expect(categoryIds.has(id)).toBe(true);
      expect(track.lessonIds.length).toBe(track.focusCategories.length);
      for (const id of track.lessonIds) expect(lessonIds.has(id)).toBe(true);
      expect(track.mappingNote).toContain('not an official exam blueprint');
      expect(track.mappingNoteAr).toMatch(ARABIC);
    }
  });

  it('makes no guarantee promises and invents no fees, dates or pass rates', () => {
    const all = JSON.stringify({ GULF_EXAM_TRACKS, GULF_TRACKS_DISCLAIMER }).toLowerCase();
    for (const banned of [
      'guaranteed',
      'guarantee you',
      'will pass',
      'pass rate',
      'pass mark',
      'salary',
      'job placement',
      'we will find you',
      '100%',
    ]) {
      expect(all).not.toContain(banned);
    }
    // The only "guarantee" wording allowed is the explicit negation.
    const withoutNegations = all.replace(/does not guarantee/g, '').replace(/لا تضمن/g, '');
    expect(withoutNegations).not.toContain('guarantee');
    // No money amounts in any currency, no calendar dates.
    expect(all).not.toMatch(/\b(sar|aed|usd|eur|gbp)\s?\d/);
    expect(all).not.toMatch(/\$\s?\d/);
    expect(all).not.toMatch(/\b\d{4}-\d{2}-\d{2}\b/);
    expect(all).not.toMatch(
      /\b(january|february|march|april|may|june|july|august|september|october|november|december)\b/,
    );
  });
});
