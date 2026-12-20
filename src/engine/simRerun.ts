/**
 * Spaced simulation re-run scheduling (light module: no catalog imports,
 * so screens can import it without pulling the whole curriculum index
 * into the entry bundle). Extracted from simLearning.ts, which re-exports
 * everything here for compatibility.
 */
import { SIMULATION_SCENARIO_LABELS } from '../simulation/analytics';
import {
  SIMULATION_SCENARIO_IDS,
  type SimulationProgress,
  type SimulationScenarioId,
} from '../simulation/progress';
import type { Bilingual } from '../simulation/scenario';
import type { FsrsGrade } from './fsrsScheduler';

const bi = (en: string, ar: string): Bilingual => ({ en, ar });

export interface RerunBand {
  /** Inclusive lower bound of the score percentage for this band. */
  minPct: number;
  intervalDays: number;
  grade: FsrsGrade;
  rationale: Bilingual;
}

/** Score → base interval. Higher score, longer spacing (retention). */
export const RERUN_BANDS: RerunBand[] = [
  {
    minPct: 95,
    intervalDays: 30,
    grade: 'easy',
    rationale: bi(
      'Excellent run — re-run in about a month to check retention.',
      'محاولة ممتازة — أعد التشغيل بعد نحو شهر للتحقق من الاحتفاظ.',
    ),
  },
  {
    minPct: 85,
    intervalDays: 14,
    grade: 'good',
    rationale: bi(
      'Strong run — re-run in about two weeks to consolidate.',
      'محاولة قوية — أعد التشغيل بعد نحو أسبوعين للترسيخ.',
    ),
  },
  {
    minPct: 70,
    intervalDays: 7,
    grade: 'good',
    rationale: bi(
      'Passing run with gaps — review the study plan, re-run in about a week.',
      'محاولة ناجحة مع ثغرات — راجع خطة المذاكرة وأعد التشغيل بعد نحو أسبوع.',
    ),
  },
  {
    minPct: 50,
    intervalDays: 3,
    grade: 'hard',
    rationale: bi(
      'Shaky run — work the study plan first, re-run in a few days.',
      'محاولة مهتزة — اعمل على خطة المذاكرة أولاً وأعد التشغيل بعد أيام قليلة.',
    ),
  },
  {
    minPct: 0,
    intervalDays: 1,
    grade: 'again',
    rationale: bi(
      'Weak run — review the core lesson and re-run tomorrow while it is fresh.',
      'محاولة ضعيفة — راجع الدرس الأساسي وأعد التشغيل غداً والموضوع ما زال حاضراً.',
    ),
  },
];

const MAX_RERUN_INTERVAL_DAYS = 60;

export interface RerunSchedule {
  scenarioId: SimulationScenarioId;
  /** 0–100, rounded. */
  pct: number;
  grade: FsrsGrade;
  intervalDays: number;
  /** ISO timestamp the re-run becomes due. */
  dueAtISO: string;
  rationale: Bilingual;
}

function bandFor(pct: number): RerunBand {
  return RERUN_BANDS.find((band) => pct >= band.minPct) ?? RERUN_BANDS[RERUN_BANDS.length - 1];
}

/**
 * Next re-run for one completed attempt. Returns null on invalid input
 * (non-positive max, unparseable date) rather than inventing a date.
 *
 * Adjustments on top of the score band, both deterministic:
 *  - two consecutive strong runs (previous and current ≥85%) double the
 *    interval, capped at 60 days — spacing grows with proven retention;
 *  - a drop of more than 15 points from the previous run halves the
 *    interval (minimum 1 day) — regression pulls the re-run closer.
 */
export function spacedRerunSchedule(input: {
  scenarioId: SimulationScenarioId;
  score: number;
  maxScore: number;
  completedAtISO: string;
  /** Previous attempt percentage (0–100), when known. */
  previousPct?: number;
}): RerunSchedule | null {
  const { scenarioId, score, maxScore, completedAtISO, previousPct } = input;
  if (
    !SIMULATION_SCENARIO_IDS.includes(scenarioId) ||
    !Number.isFinite(score) ||
    !Number.isFinite(maxScore) ||
    maxScore <= 0
  ) {
    return null;
  }
  const completedAt = Date.parse(completedAtISO);
  if (Number.isNaN(completedAt)) return null;

  const pct = Math.round((Math.min(Math.max(score, 0), maxScore) / maxScore) * 100);
  const band = bandFor(pct);
  let intervalDays = band.intervalDays;
  if (previousPct !== undefined && Number.isFinite(previousPct)) {
    if (previousPct >= 85 && pct >= 85) {
      intervalDays = Math.min(intervalDays * 2, MAX_RERUN_INTERVAL_DAYS);
    } else if (previousPct - pct > 15) {
      intervalDays = Math.max(1, Math.floor(intervalDays / 2));
    }
  }
  return {
    scenarioId,
    pct,
    grade: band.grade,
    intervalDays,
    dueAtISO: new Date(completedAt + intervalDays * 86_400_000).toISOString(),
    rationale: band.rationale,
  };
}

export interface RerunDueItem extends RerunSchedule {
  label: Bilingual;
  attempts: number;
  lastCompletedAtISO: string;
  isDue: boolean;
  /** Whole days past due; 0 when not due yet. */
  daysOverdue: number;
}

/**
 * Re-run queue from persisted simulation progress. Only scenarios with a
 * real recorded attempt appear — never-attempted scenarios are the
 * pre-brief's job, not invented due items. Most overdue first, then
 * soonest due.
 */
export function rerunDueList(progress: SimulationProgress, nowISO: string): RerunDueItem[] {
  const now = Date.parse(nowISO);
  if (Number.isNaN(now)) return [];
  const items: RerunDueItem[] = [];
  for (const id of SIMULATION_SCENARIO_IDS) {
    const entry = progress[id];
    if (!entry) continue;
    const schedule = spacedRerunSchedule({
      scenarioId: id,
      score: entry.lastScore,
      maxScore: entry.lastMaxScore,
      completedAtISO: entry.lastCompletedAtISO,
    });
    if (!schedule) continue;
    const dueAt = Date.parse(schedule.dueAtISO);
    items.push({
      ...schedule,
      label: SIMULATION_SCENARIO_LABELS[id],
      attempts: entry.attempts,
      lastCompletedAtISO: entry.lastCompletedAtISO,
      isDue: now >= dueAt,
      daysOverdue: now >= dueAt ? Math.floor((now - dueAt) / 86_400_000) : 0,
    });
  }
  return items.sort(
    (a, b) => b.daysOverdue - a.daysOverdue || Date.parse(a.dueAtISO) - Date.parse(b.dueAtISO),
  );
}
