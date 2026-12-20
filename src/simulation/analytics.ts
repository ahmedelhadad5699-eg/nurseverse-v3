/**
 * NurseVerse V3 — simulation results for learner analytics.
 *
 * Pure aggregation over the persisted SimulationProgress
 * (src/simulation/progress.ts) for the Analytics screen. Real
 * recorded runs only: a scenario with no attempts reports
 * `attempted: false` and null scores — never a typed-in number —
 * and an empty progress object reports `hasAttempts: false` with
 * null best/latest so the screen can show an honest empty state.
 * Scores are educational simulation scores, not certification and
 * not clinical competence evidence.
 */
import type { Bilingual } from './scenario';
import {
  SIMULATION_SCENARIO_IDS,
  type SimulationProgress,
  type SimulationProgressEntry,
  type SimulationScenarioId,
} from './progress';

export const SIMULATION_SCENARIO_LABELS: Record<SimulationScenarioId, Bilingual> = {
  'code-blue': { en: 'Code Blue', ar: 'توقف القلب' },
  sepsis: { en: 'Sepsis', ar: 'الإنتان' },
  anaphylaxis: { en: 'Anaphylaxis', ar: 'التأق' },
  stroke: { en: 'Acute Stroke', ar: 'السكتة الدماغية الحادة' },
  mi: { en: 'Acute Chest Pain / MI', ar: 'ألم الصدر الحاد / الجلطة القلبية' },
  dka: { en: 'Diabetic Ketoacidosis (DKA)', ar: 'الحماض الكيتوني السكري' },
  asthma: { en: 'Acute Asthma Exacerbation', ar: 'نوبة الربو الحادة' },
  hypoglycemia: { en: 'Hypoglycaemia', ar: 'هبوط سكر الدم' },
  opioid: { en: 'Opioid Overdose', ar: 'جرعة الأفيون الزائدة' },
  'gi-bleed': { en: 'Upper GI Bleed', ar: 'نزيف الجهاز الهضمي العلوي' },
  'status-epilepticus': { en: 'Status Epilepticus', ar: 'الحالة الصرعية المستمرة' },
};

/** Engine outcome strings → learner-facing labels. Unknown values pass through. */
const OUTCOME_LABELS: Record<string, Bilingual> = {
  rosc: { en: 'ROSC achieved', ar: 'عاد النبض' },
  'no-rosc': { en: 'No ROSC in that run', ar: 'لم يعد النبض في تلك المحاولة' },
  stabilising: { en: 'Simulated patient stabilising', ar: 'المريض في المحاكاة يستقر' },
  'not-stabilised': { en: 'Not stabilised in that run', ar: 'لم يستقر في تلك المحاولة' },
  'transferred-for-imaging': { en: 'Transferred for urgent imaging', ar: 'نُقل للتصوير العاجل' },
  'not-transferred': {
    en: 'Imaging pathway not reached in that run',
    ar: 'لم يُبلغ مسار التصوير في تلك المحاولة',
  },
  'reperfusion-pathway': { en: 'Reperfusion pathway reached', ar: 'بُلغ مسار إعادة التروية' },
  'not-reperfused': {
    en: 'Reperfusion pathway not reached in that run',
    ar: 'لم يُبلغ مسار إعادة التروية في تلك المحاولة',
  },
  'dka-stabilising': {
    en: 'DKA stabilising under monitored care',
    ar: 'الحماض الكيتوني يستقر تحت رعاية مراقبة',
  },
  'dka-not-stabilised': {
    en: 'DKA not stabilised in that run',
    ar: 'الحماض الكيتوني لم يستقر في تلك المحاولة',
  },
  'asthma-stabilising': {
    en: 'Asthma stabilising under monitored care',
    ar: 'الربو يستقر تحت رعاية مراقبة',
  },
  'asthma-not-stabilised': {
    en: 'Asthma not stabilised in that run',
    ar: 'الربو لم يستقر في تلك المحاولة',
  },
  'hypoglycemia-stabilising': {
    en: 'Hypoglycaemia stabilising under monitored care',
    ar: 'هبوط السكر يستقر تحت رعاية مراقبة',
  },
  'hypoglycemia-not-stabilised': {
    en: 'Hypoglycaemia not stabilised in that run',
    ar: 'هبوط السكر لم يستقر في تلك المحاولة',
  },
  'opioid-stabilising': {
    en: 'Opioid overdose stabilising under monitored care',
    ar: 'جرعة الأفيون الزائدة تستقر تحت رعاية مراقبة',
  },
  'opioid-not-stabilised': {
    en: 'Opioid overdose not stabilised in that run',
    ar: 'جرعة الأفيون الزائدة لم تستقر في تلك المحاولة',
  },
  'gi-bleed-stabilising': {
    en: 'Upper GI bleed stabilising under monitored care',
    ar: 'نزيف الجهاز الهضمي العلوي يستقر تحت رعاية مراقبة',
  },
  'gi-bleed-not-stabilised': {
    en: 'Upper GI bleed not stabilised in that run',
    ar: 'نزيف الجهاز الهضمي العلوي لم يستقر في تلك المحاولة',
  },
  'status-epilepticus-stabilising': {
    en: 'Status epilepticus stabilising under monitored care',
    ar: 'الحالة الصرعية المستمرة تستقر تحت رعاية مراقبة',
  },
  'status-epilepticus-not-stabilised': {
    en: 'Status epilepticus not stabilised in that run',
    ar: 'الحالة الصرعية المستمرة لم تستقر في تلك المحاولة',
  },
};

export function simulationOutcomeLabel(outcome: string): Bilingual {
  return OUTCOME_LABELS[outcome] ?? { en: outcome, ar: outcome };
}

export interface SimulationAnalyticsRow {
  scenarioId: SimulationScenarioId;
  label: Bilingual;
  attempted: boolean;
  attempts: number;
  /** Null when never attempted — no invented score. */
  bestScore: number | null;
  bestMaxScore: number | null;
  bestPct: number | null;
  lastScore: number | null;
  lastMaxScore: number | null;
  lastPct: number | null;
  lastOutcome: string | null;
  lastOutcomeLabel: Bilingual | null;
  lastCompletedAtISO: string | null;
  /** Simulation-seconds of the latest run. */
  lastDurationSeconds: number | null;
}

export interface SimulationAnalytics {
  hasAttempts: boolean;
  totalAttempts: number;
  scenariosAttempted: number;
  totalScenarios: number;
  /** Best percentage across attempted scenarios; null when none. */
  bestPct: number | null;
  /** Most recent run across scenarios; null when none. */
  latest: {
    scenarioId: SimulationScenarioId;
    label: Bilingual;
    score: number;
    maxScore: number;
    pct: number;
    outcome: string;
    outcomeLabel: Bilingual;
    completedAtISO: string;
    durationSeconds: number;
  } | null;
  /** One row per known scenario, in SIMULATION_SCENARIO_IDS order. */
  rows: SimulationAnalyticsRow[];
}

function pct(score: number, maxScore: number): number {
  return maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
}

function rowFor(
  scenarioId: SimulationScenarioId,
  entry: SimulationProgressEntry | undefined,
): SimulationAnalyticsRow {
  const label = SIMULATION_SCENARIO_LABELS[scenarioId];
  if (!entry) {
    return {
      scenarioId,
      label,
      attempted: false,
      attempts: 0,
      bestScore: null,
      bestMaxScore: null,
      bestPct: null,
      lastScore: null,
      lastMaxScore: null,
      lastPct: null,
      lastOutcome: null,
      lastOutcomeLabel: null,
      lastCompletedAtISO: null,
      lastDurationSeconds: null,
    };
  }
  return {
    scenarioId,
    label,
    attempted: true,
    attempts: entry.attempts,
    bestScore: entry.bestScore,
    bestMaxScore: entry.bestMaxScore,
    bestPct: pct(entry.bestScore, entry.bestMaxScore),
    lastScore: entry.lastScore,
    lastMaxScore: entry.lastMaxScore,
    lastPct: pct(entry.lastScore, entry.lastMaxScore),
    lastOutcome: entry.lastOutcome,
    lastOutcomeLabel: simulationOutcomeLabel(entry.lastOutcome),
    lastCompletedAtISO: entry.lastCompletedAtISO,
    lastDurationSeconds: entry.lastDurationSeconds,
  };
}

export function buildSimulationAnalytics(progress: SimulationProgress): SimulationAnalytics {
  const rows = SIMULATION_SCENARIO_IDS.map((id) => rowFor(id, progress[id]));
  const attempted = rows.filter((row) => row.attempted);
  const latestRow = attempted.reduce<SimulationAnalyticsRow | null>(
    (newest, row) =>
      newest === null || (row.lastCompletedAtISO as string) > (newest.lastCompletedAtISO as string)
        ? row
        : newest,
    null,
  );
  return {
    hasAttempts: attempted.length > 0,
    totalAttempts: attempted.reduce((sum, row) => sum + row.attempts, 0),
    scenariosAttempted: attempted.length,
    totalScenarios: SIMULATION_SCENARIO_IDS.length,
    bestPct:
      attempted.length === 0 ? null : Math.max(...attempted.map((row) => row.bestPct as number)),
    latest:
      latestRow === null
        ? null
        : {
            scenarioId: latestRow.scenarioId,
            label: latestRow.label,
            score: latestRow.lastScore as number,
            maxScore: latestRow.lastMaxScore as number,
            pct: latestRow.lastPct as number,
            outcome: latestRow.lastOutcome as string,
            outcomeLabel: latestRow.lastOutcomeLabel as Bilingual,
            completedAtISO: latestRow.lastCompletedAtISO as string,
            durationSeconds: latestRow.lastDurationSeconds as number,
          },
    rows,
  };
}
