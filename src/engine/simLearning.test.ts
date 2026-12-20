import {
  allSimLearningEntries,
  debriefFromScoreReport,
  debriefRemediation,
  preBrief,
  rerunDueList,
  simLearningEntry,
  spacedRerunSchedule,
  verifySimLearningCatalog,
  WEAK_DECISION_RATIO,
} from './simLearning';
import { COMPETENCY_IDS } from './competency';
import { lessonMeta, quizMeta } from '../data/catalog-index';
import { SIMULATION_SCENARIO_IDS } from '../simulation/progress';
import type { SimulationScenarioId } from '../simulation/progress';
import { createScenario, scoreScenario } from '../simulation/engine';
import { createSepsisScenario, scoreSepsisScenario } from '../simulation/sepsisEngine';
import {
  createAnaphylaxisScenario,
  scoreAnaphylaxisScenario,
} from '../simulation/anaphylaxisEngine';
import { createStrokeScenario, scoreStrokeScenario } from '../simulation/strokeEngine';
import { createMiScenario, scoreMiScenario } from '../simulation/miEngine';
import { createDkaScenario, scoreDkaScenario } from '../simulation/dkaEngine';
import { createAsthmaScenario, scoreAsthmaScenario } from '../simulation/asthmaEngine';
import {
  createHypoglycemiaScenario,
  scoreHypoglycemiaScenario,
} from '../simulation/hypoglycemiaEngine';
import { createOpioidScenario, scoreOpioidScenario } from '../simulation/opioidEngine';
import { createGiBleedScenario, scoreGiBleedScenario } from '../simulation/giBleedEngine';
import {
  createStatusEpilepticusScenario,
  scoreStatusEpilepticusScenario,
} from '../simulation/statusEpilepticusEngine';

/** Fresh-run score report of each real engine: the ground truth for ids. */
const FRESH_REPORTS: Record<
  SimulationScenarioId,
  { decisions: { id: string; points: number; maxPoints: number }[] }
> = {
  'code-blue': scoreScenario(createScenario()),
  sepsis: scoreSepsisScenario(createSepsisScenario()),
  anaphylaxis: scoreAnaphylaxisScenario(createAnaphylaxisScenario()),
  stroke: scoreStrokeScenario(createStrokeScenario()),
  mi: scoreMiScenario(createMiScenario()),
  dka: scoreDkaScenario(createDkaScenario()),
  asthma: scoreAsthmaScenario(createAsthmaScenario()),
  hypoglycemia: scoreHypoglycemiaScenario(createHypoglycemiaScenario()),
  opioid: scoreOpioidScenario(createOpioidScenario()),
  'gi-bleed': scoreGiBleedScenario(createGiBleedScenario()),
  'status-epilepticus': scoreStatusEpilepticusScenario(createStatusEpilepticusScenario()),
};

describe('simLearning — catalog mapping', () => {
  it('covers all 11 simulations with zero unresolved references', () => {
    const check = verifySimLearningCatalog();
    expect(check.scenarios).toBe(11);
    expect(check.relatedLessonRefs).toBe(55);
    expect(check.decisionMappings).toBe(108);
    expect(check.missingRelatedLessonIds).toEqual([]);
    expect(check.missingDecisionLessonIds).toEqual([]);
    expect(check.lessonsWithoutQuiz).toEqual([]);
    // 55 related refs + shared SBAR/ABCDE lessons, minus cross-scenario
    // overlaps (e.g. insulin, airway, respiratory-distress lessons).
    expect(check.uniqueLessonIds).toBe(52);
    expect(check.uniqueQuizSetIds).toBe(52);
    expect(check.quizRefs).toBe(52);
  });

  it('every related lesson and quiz set actually exists in the catalog', () => {
    for (const entry of allSimLearningEntries()) {
      expect(entry.relatedLessons).toHaveLength(5);
      expect(entry.quizSetIds).toHaveLength(5);
      for (const lesson of entry.relatedLessons) {
        expect(lessonMeta(lesson.lessonId)?.title).toBe(lesson.title);
        expect(lesson.quizSetId).not.toBeNull();
        expect(quizMeta(lesson.quizSetId as string)).toBeDefined();
        expect(lesson.quizQuestionCount).toBeGreaterThan(0);
      }
    }
  });

  it('decision map matches each real engine exactly, in order', () => {
    for (const id of SIMULATION_SCENARIO_IDS) {
      const engineIds = FRESH_REPORTS[id].decisions.map((d) => d.id);
      expect({ id, ids: simLearningEntry(id).decisionIds }).toEqual({
        id,
        ids: engineIds,
      });
    }
  });

  it('objectives, quiz topics and labels are bilingual EN-first', () => {
    for (const entry of allSimLearningEntries()) {
      expect(entry.label.en.length).toBeGreaterThan(0);
      expect(entry.label.ar.length).toBeGreaterThan(0);
      expect(entry.objectives.length).toBeGreaterThanOrEqual(4);
      expect(entry.quizTopics.length).toBeGreaterThanOrEqual(3);
      for (const text of [...entry.objectives, ...entry.quizTopics, entry.stem]) {
        expect(text.en.trim().length).toBeGreaterThan(0);
        expect(text.ar.trim().length).toBeGreaterThan(0);
        expect(text.ar).not.toBe(text.en);
      }
      for (const weight of entry.competencies) {
        expect(COMPETENCY_IDS).toContain(weight.competencyId);
        expect(weight.decisionCount).toBeGreaterThan(0);
      }
      const mapped = entry.competencies.reduce((sum, w) => sum + w.decisionCount, 0);
      expect(mapped).toBe(entry.decisionIds.length);
    }
  });
});

describe('simLearning — pre-brief', () => {
  it('marks the core prerequisite and sums only incomplete prep time', () => {
    const entry = simLearningEntry('sepsis');
    const coreId = entry.relatedLessons[0].lessonId;
    const brief = preBrief('sepsis', {
      completedLessonIds: new Set([coreId]),
    });
    expect(brief.corePrerequisiteMet).toBe(true);
    expect(brief.prerequisiteLessons[0].isCore).toBe(true);
    expect(brief.prerequisiteLessons[0].completed).toBe(true);
    expect(brief.prerequisiteLessons[1].completed).toBe(false);
    const expected = entry.relatedLessons.slice(1).reduce((sum, l) => sum + l.durationMin, 0);
    expect(brief.estimatedPrepMinutes).toBe(expected);
  });

  it('reports unknown completion honestly instead of inventing it', () => {
    const brief = preBrief('stroke');
    expect(brief.corePrerequisiteMet).toBeNull();
    expect(brief.prerequisiteLessons.every((l) => l.completed === null)).toBe(true);
    expect(brief.estimatedPrepMinutes).toBeGreaterThan(0);
  });
});

describe('simLearning — debrief remediation', () => {
  it('a fresh (no-action) run remediates every weak decision to a real lesson+quiz', () => {
    for (const id of SIMULATION_SCENARIO_IDS) {
      const report = FRESH_REPORTS[id];
      const debrief = debriefFromScoreReport(id, report);
      const weak = report.decisions.filter(
        (d) => d.maxPoints > 0 && d.points / d.maxPoints < WEAK_DECISION_RATIO,
      );
      expect(debrief.decisionCount).toBe(report.decisions.length);
      expect(debrief.weakCount).toBe(weak.length);
      expect(debrief.recommendations).toHaveLength(weak.length);
      for (const rec of debrief.recommendations) {
        expect(rec.mapped).toBe(true);
        expect(rec.lesson).not.toBeNull();
        expect(lessonMeta(rec.lesson?.lessonId as string)).toBeDefined();
        expect(quizMeta(rec.lesson?.quizSetId as string)).toBeDefined();
        expect(rec.reason.en).toContain(rec.lesson?.title as string);
        expect(rec.reason.ar.length).toBeGreaterThan(0);
      }
      // Study plan is the same recommendations deduplicated by lesson.
      const planDecisionIds = debrief.studyPlan.flatMap((i) => i.decisionIds);
      expect(planDecisionIds.sort()).toEqual(
        debrief.recommendations.map((r) => r.decisionId).sort(),
      );
      const planLessons = debrief.studyPlan.map((i) => i.lesson.lessonId);
      expect(new Set(planLessons).size).toBe(planLessons.length);
    }
  });

  it('sorts by points lost, grades severity, and keeps strengths separate', () => {
    const debrief = debriefRemediation('sepsis', [
      { id: 'recognise', points: 15, maxPoints: 15 }, // strength
      { id: 'antibiotics', points: 0, maxPoints: 20 }, // missed, lost 20
      { id: 'oxygen', points: 4, maxPoints: 10 }, // weak, lost 6
      { id: 'fluids', points: 6, maxPoints: 10 }, // partial, lost 4
      { id: 'escalate', points: 12, maxPoints: 15 }, // 0.8: neither
    ]);
    expect(debrief.recommendations.map((r) => r.decisionId)).toEqual([
      'antibiotics',
      'oxygen',
      'fluids',
    ]);
    expect(debrief.recommendations.map((r) => r.severity)).toEqual(['missed', 'weak', 'partial']);
    expect(debrief.recommendations[0].lesson?.lessonId).toBe('NV-L14-015');
    expect(debrief.recommendations[0].competencyId).toBe('medication-safety');
    expect(debrief.strengths.map((s) => s.decisionId)).toEqual(['recognise']);
    expect(debrief.weakCompetencies[0]).toMatchObject({
      competencyId: 'medication-safety',
      lostPoints: 20,
    });
  });

  it('caps recommendations, falls back honestly on unknown ids, skips invalid rows', () => {
    const debrief = debriefRemediation(
      'mi',
      [
        { id: 'ecg', points: 0, maxPoints: 15 },
        { id: 'not-a-real-decision', points: 0, maxPoints: 10 },
        { id: 'reperfusion', points: Number.NaN, maxPoints: 20 },
        { id: 'safety', points: 0, maxPoints: 0 },
      ],
      { maxRecommendations: 1 },
    );
    expect(debrief.decisionCount).toBe(2);
    expect(debrief.weakCount).toBe(2);
    expect(debrief.recommendations).toHaveLength(1);
    expect(debrief.recommendations[0].decisionId).toBe('ecg');

    const unknown = debriefRemediation('mi', [
      { id: 'not-a-real-decision', points: 0, maxPoints: 10 },
    ]);
    expect(unknown.recommendations[0].mapped).toBe(false);
    // Falls back to the scenario's core related lesson, which is real.
    expect(unknown.recommendations[0].lesson?.lessonId).toBe(
      simLearningEntry('mi').relatedLessons[0].lessonId,
    );
  });

  it('a perfect run produces no remediation', () => {
    const report = FRESH_REPORTS['code-blue'];
    const perfect = report.decisions.map((d) => ({
      ...d,
      points: d.maxPoints,
    }));
    const debrief = debriefRemediation('code-blue', perfect);
    expect(debrief.weakCount).toBe(0);
    expect(debrief.recommendations).toEqual([]);
    expect(debrief.studyPlan).toEqual([]);
    expect(debrief.strengths).toHaveLength(perfect.length);
  });
});

describe('simLearning — spaced re-run schedule', () => {
  const at = '2026-12-10T12:00:00.000Z';
  const schedule = (score: number, previousPct?: number) =>
    spacedRerunSchedule({
      scenarioId: 'sepsis',
      score,
      maxScore: 100,
      completedAtISO: at,
      previousPct,
    });

  it('bands interval and grade by score', () => {
    expect(schedule(40)).toMatchObject({
      pct: 40,
      grade: 'again',
      intervalDays: 1,
      dueAtISO: '2026-12-11T12:00:00.000Z',
    });
    expect(schedule(60)).toMatchObject({ grade: 'hard', intervalDays: 3 });
    expect(schedule(75)).toMatchObject({ grade: 'good', intervalDays: 7 });
    expect(schedule(90)).toMatchObject({ grade: 'good', intervalDays: 14 });
    expect(schedule(98)).toMatchObject({ grade: 'easy', intervalDays: 30 });
  });

  it('doubles spacing after consecutive strong runs, capped at 60 days', () => {
    expect(schedule(90, 88)?.intervalDays).toBe(28);
    expect(schedule(99, 97)?.intervalDays).toBe(60);
    expect(schedule(90, 60)?.intervalDays).toBe(14);
  });

  it('pulls the re-run closer after a sharp regression', () => {
    expect(schedule(70, 92)?.intervalDays).toBe(3);
    expect(schedule(40, 90)?.intervalDays).toBe(1);
  });

  it('returns null on invalid input instead of inventing a date', () => {
    expect(
      spacedRerunSchedule({ scenarioId: 'sepsis', score: 10, maxScore: 0, completedAtISO: at }),
    ).toBeNull();
    expect(
      spacedRerunSchedule({
        scenarioId: 'sepsis',
        score: 10,
        maxScore: 100,
        completedAtISO: 'not-a-date',
      }),
    ).toBeNull();
    expect(schedule(150)?.pct).toBe(100);
  });

  it('due list only includes attempted scenarios, most overdue first', () => {
    const entry = (lastScore: number, lastCompletedAtISO: string, attempts = 1) => ({
      attempts,
      bestScore: lastScore,
      bestMaxScore: 100,
      lastScore,
      lastMaxScore: 100,
      lastOutcome: 'stabilising',
      lastCompletedAtISO,
      lastDurationSeconds: 600,
    });
    const due = rerunDueList(
      {
        sepsis: entry(40, '2026-12-01T12:00:00.000Z', 2), // due 12-02, 8d overdue
        stroke: entry(90, '2026-12-09T12:00:00.000Z'), // due 12-23, not due
        mi: entry(60, '2026-12-05T12:00:00.000Z'), // due 12-08, 2d overdue
      },
      at,
    );
    expect(due.map((d) => d.scenarioId)).toEqual(['sepsis', 'mi', 'stroke']);
    expect(due[0]).toMatchObject({ isDue: true, daysOverdue: 8, attempts: 2 });
    expect(due[2]).toMatchObject({ isDue: false, daysOverdue: 0 });
    expect(rerunDueList({}, at)).toEqual([]);
    expect(rerunDueList({ sepsis: entry(40, at) }, 'junk')).toEqual([]);
  });
});
