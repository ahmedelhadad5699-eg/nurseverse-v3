// Competency evidence model — Phase 6.
//
// One record per demonstrated performance. Every system that can show what a
// learner actually did (exams, question practice, skills lab, virtual patient,
// hospital shift) writes here, so mastery is computed from evidence rather than
// from which screens were opened.
//
// Rules the model enforces:
//   1. Reading a lesson is exposure, not evidence: `lesson` carries weight 0 and
//      never moves a score. It only shows up in the explanation text.
//   2. Older evidence fades: each record is weighted by a 30-day half-life, so a
//      competency improves when the learner performs now, not once in the past.
//   3. Every score can be explained: stateFor() returns the reasons behind the
//      number, and explainChange() says what moved it.

import { COMPETENCIES, type CompetencyId } from './competency';

export type EvidenceSource = 'exam' | 'question' | 'skill' | 'simulation' | 'hospital' | 'lesson';

/** How much a source counts toward mastery. Lessons deliberately count zero. */
export const SOURCE_WEIGHTS: Record<EvidenceSource, number> = {
  exam: 1,
  question: 0.8,
  skill: 1.1,
  simulation: 1.2,
  hospital: 1.3,
  lesson: 0,
};

export const SOURCE_LABELS: Record<EvidenceSource, string> = {
  exam: 'exam',
  question: 'question practice',
  skill: 'skills lab',
  simulation: 'virtual patient',
  hospital: 'hospital shift',
  lesson: 'lesson read',
};

export interface EvidenceRecord {
  id: string;
  competencyId: CompetencyId;
  source: EvidenceSource;
  /** Question set id, skill id, scenario id or shift id. */
  sourceId: string;
  atISO: string;
  /** Demonstrated performance, 0..1. */
  score: number;
  weight: number;
  /** One line on what was demonstrated. */
  note: string;
}

export type Confidence = 'none' | 'low' | 'medium' | 'high';

export interface CompetencyEvidenceState {
  id: CompetencyId;
  title: string;
  /** 0-100, weighted by source and recency. */
  mastery: number;
  confidence: Confidence;
  evidenceCount: number;
  /** Evidence that actually counts (weight > 0). */
  scoredCount: number;
  lastAtISO: string | null;
  lastSource: EvidenceSource | null;
  lastScore: number | null;
  trend: 'up' | 'down' | 'flat' | 'new';
  weak: boolean;
  /** Why the number is what it is, in learner words. */
  reasons: string[];
}

const HALF_LIFE_DAYS = 30;
const MAX_RECORDS = 600;

/** 0.5 ^ (age in days / half-life). Future-dated records count as fresh. */
export function recencyWeight(atISO: string, nowISO: string): number {
  const ageMs = Date.parse(nowISO) - Date.parse(atISO);
  if (!Number.isFinite(ageMs)) return 0.5;
  const days = Math.max(0, ageMs / 86_400_000);
  return Math.pow(0.5, days / HALF_LIFE_DAYS);
}

let counter = 0;
function nextId(atISO: string): string {
  counter += 1;
  return `ev-${Date.parse(atISO) || 0}-${counter}`;
}

export interface EvidenceInput {
  competencyId: CompetencyId;
  source: EvidenceSource;
  sourceId: string;
  /** 0..100 or 0..1 — values above 1 are read as percentages. */
  score: number;
  atISO?: string;
  note?: string;
  weight?: number;
}

/** Append evidence, keeping the newest records and normalising the score. */
export function addEvidence(
  records: readonly EvidenceRecord[],
  input: EvidenceInput,
): EvidenceRecord[] {
  const atISO = input.atISO ?? new Date().toISOString();
  const raw = Math.max(0, Math.min(100, input.score));
  const score = raw > 1 ? raw / 100 : raw;
  const record: EvidenceRecord = {
    id: nextId(atISO),
    competencyId: input.competencyId,
    source: input.source,
    sourceId: input.sourceId,
    atISO,
    score,
    weight: input.weight ?? SOURCE_WEIGHTS[input.source],
    note: input.note ?? '',
  };
  const next = [...records, record];
  return next.length > MAX_RECORDS ? next.slice(next.length - MAX_RECORDS) : next;
}

function confidenceFor(scoredCount: number, totalWeight: number): Confidence {
  if (scoredCount === 0) return 'none';
  if (totalWeight >= 4) return 'high';
  if (totalWeight >= 1.5) return 'medium';
  return 'low';
}

/** Trend compares the newest half of the scored evidence with the older half. */
function trendFor(scored: EvidenceRecord[], nowISO: string): 'up' | 'down' | 'flat' | 'new' {
  if (scored.length < 2) return scored.length === 1 ? 'new' : 'flat';
  const ordered = [...scored].sort((a, b) => Date.parse(a.atISO) - Date.parse(b.atISO));
  const half = Math.floor(ordered.length / 2);
  const mean = (items: EvidenceRecord[]) => {
    const total = items.reduce(
      (sum, item) => sum + item.score * recencyWeight(item.atISO, nowISO),
      0,
    );
    const weight = items.reduce((sum, item) => sum + recencyWeight(item.atISO, nowISO), 0);
    return weight ? total / weight : 0;
  };
  const older = mean(ordered.slice(0, half));
  const newer = mean(ordered.slice(half));
  const delta = newer - older;
  if (delta > 0.05) return 'up';
  if (delta < -0.05) return 'down';
  return 'flat';
}

/** Full state for one competency. `nowISO` keeps the maths testable. */
export function stateFor(
  competencyId: CompetencyId,
  records: readonly EvidenceRecord[],
  nowISO: string = new Date().toISOString(),
): CompetencyEvidenceState {
  const definition = COMPETENCIES.find((item) => item.id === competencyId);
  const mine = records.filter((record) => record.competencyId === competencyId);
  const scored = mine.filter((record) => record.weight > 0);
  const lessonsRead = mine.filter((record) => record.source === 'lesson').length;

  let weighted = 0;
  let totalWeight = 0;
  for (const record of scored) {
    const w = record.weight * recencyWeight(record.atISO, nowISO);
    weighted += record.score * w;
    totalWeight += w;
  }
  const mastery = totalWeight > 0 ? Math.round((weighted / totalWeight) * 100) : 0;
  const latest = [...scored].sort((a, b) => Date.parse(b.atISO) - Date.parse(a.atISO))[0] ?? null;

  const reasons: string[] = [];
  if (scored.length === 0) {
    reasons.push(
      'No scored evidence yet — practice questions, a skill run or a simulation will start this.',
    );
  } else {
    reasons.push(
      `${scored.length} scored ${scored.length === 1 ? 'result' : 'results'}, weighted by source and recency (30-day half-life).`,
    );
    if (latest) {
      reasons.push(
        `Last: ${SOURCE_LABELS[latest.source]} at ${Math.round(latest.score * 100)}%${
          latest.note ? ` — ${latest.note}` : ''
        }.`,
      );
    }
    const strong = scored.filter((record) => record.score >= 0.8).length;
    const weak = scored.filter((record) => record.score < 0.6).length;
    if (strong) reasons.push(`${strong} result${strong === 1 ? '' : 's'} at 80% or above.`);
    if (weak)
      reasons.push(
        `${weak} result${weak === 1 ? '' : 's'} below 60% — this is what pulls the score down.`,
      );
  }
  if (lessonsRead) {
    reasons.push(
      `${lessonsRead} lesson${lessonsRead === 1 ? '' : 's'} read: exposure only, it does not raise mastery.`,
    );
  }

  return {
    id: competencyId,
    title: definition?.title ?? competencyId,
    mastery,
    confidence: confidenceFor(scored.length, totalWeight),
    evidenceCount: mine.length,
    scoredCount: scored.length,
    lastAtISO: latest?.atISO ?? null,
    lastSource: latest?.source ?? null,
    lastScore: latest ? Math.round(latest.score * 100) : null,
    trend: trendFor(scored, nowISO),
    weak: scored.length > 0 && mastery < 60,
    reasons,
  };
}

/** State for every competency, strongest evidence first is left to the caller. */
export function allStates(
  records: readonly EvidenceRecord[],
  nowISO: string = new Date().toISOString(),
): CompetencyEvidenceState[] {
  return COMPETENCIES.map((definition) => stateFor(definition.id, records, nowISO));
}

/** Weak competencies: scored evidence exists and mastery is under the bar. */
export function weakCompetencies(
  states: readonly CompetencyEvidenceState[],
  threshold = 60,
): CompetencyEvidenceState[] {
  return states
    .filter((state) => state.scoredCount > 0 && state.mastery < threshold)
    .sort((a, b) => a.mastery - b.mastery);
}

/** Competencies with no evidence at all, so the UI can prompt a first assessment. */
export function unprovenCompetencies(
  states: readonly CompetencyEvidenceState[],
): CompetencyEvidenceState[] {
  return states.filter((state) => state.scoredCount === 0);
}

export function overallMastery(states: readonly CompetencyEvidenceState[]): number {
  const scored = states.filter((state) => state.scoredCount > 0);
  if (scored.length === 0) return 0;
  return Math.round(scored.reduce((sum, state) => sum + state.mastery, 0) / scored.length);
}

/** One line that says exactly what moved a competency, for the analytics screen. */
export function explainChange(
  before: CompetencyEvidenceState,
  after: CompetencyEvidenceState,
): string {
  const delta = after.mastery - before.mastery;
  if (delta === 0) {
    return after.lastSource
      ? `No change: the latest ${SOURCE_LABELS[after.lastSource]} result matched the existing score.`
      : 'No change: nothing scored yet.';
  }
  const direction = delta > 0 ? 'up' : 'down';
  const source = after.lastSource ? SOURCE_LABELS[after.lastSource] : 'new evidence';
  return `${delta > 0 ? '+' : ''}${delta} points ${direction} after ${source} (${after.lastScore}%).`;
}

/** Newest evidence first, for the "recent evidence" list. */
export function recentEvidence(records: readonly EvidenceRecord[], limit = 10): EvidenceRecord[] {
  return [...records]
    .filter((record) => record.weight > 0)
    .sort((a, b) => Date.parse(b.atISO) - Date.parse(a.atISO))
    .slice(0, limit);
}
