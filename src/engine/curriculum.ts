/**
 * Adaptive curriculum engine — Phase 7E.
 *
 * The loop is Performance → Weakness → Lesson → Practice questions → Skill →
 * Simulation → Reassessment, and every step is driven by recorded evidence, never
 * by "you opened the lesson". Nothing here counts completion: reading a lesson is
 * not evidence, and one easy quiz cannot make a learner competent.
 *
 * A competency reaches `competent` only when the configured evidence requirement
 * is actually satisfied: enough separate results, from enough different kinds of
 * activity, at a high enough score, recent enough to still mean something. Until
 * then the view states exactly what is missing.
 */
import type { CompetencyId } from './competency';
import { competencyTitle } from './competency';
import type { EvidenceRecord } from './evidence';

export type MasteryState = 'not-started' | 'developing' | 'competent' | 'strong';
export type Trend = 'improving' | 'declining' | 'flat' | 'unknown';

export interface EvidenceRequirement {
  minEvidence: number;
  minSources: number;
  minScore: number;
  maxAgeDays: number;
  strongScore: number;
}

export const DEFAULT_REQUIREMENT: EvidenceRequirement = {
  minEvidence: 3,
  minSources: 2,
  minScore: 70,
  maxAgeDays: 45,
  strongScore: 85,
};

export interface CompetencyView {
  competencyId: CompetencyId;
  title: string;
  score: number;
  confidence: number;
  evidenceCount: number;
  sources: string[];
  trend: Trend;
  state: MasteryState;
  missing: string[];
  lastAt: string | null;
  requirement: EvidenceRequirement;
}

const DAY_MS = 24 * 60 * 60 * 1000;
const HALF_LIFE_DAYS = 30;

function ageDays(atISO: string, nowISO: string): number {
  const ms = Date.parse(nowISO) - Date.parse(atISO);
  return Number.isFinite(ms) ? Math.max(0, ms / DAY_MS) : 0;
}

function weightFor(atISO: string, nowISO: string): number {
  return Math.pow(0.5, ageDays(atISO, nowISO) / HALF_LIFE_DAYS);
}

function weightedScore(records: EvidenceRecord[], nowISO: string): number {
  let total = 0;
  let weight = 0;
  for (const record of records) {
    const w = weightFor(record.atISO, nowISO) * (record.weight || 1);
    total += record.score * 100 * w;
    weight += w;
  }
  return weight === 0 ? 0 : Math.round(total / weight);
}

function trendOf(records: EvidenceRecord[], nowISO: string): Trend {
  if (records.length < 2) return 'unknown';
  const sorted = records.slice().sort((a, b) => Date.parse(a.atISO) - Date.parse(b.atISO));
  const half = Math.ceil(sorted.length / 2);
  const older = weightedScore(sorted.slice(0, half), nowISO);
  const recent = weightedScore(sorted.slice(half), nowISO);
  const delta = recent - older;
  if (delta >= 8) return 'improving';
  if (delta <= -8) return 'declining';
  return 'flat';
}

/** Confidence grows with separate results and variety, and falls when they disagree. */
function confidenceOf(
  records: EvidenceRecord[],
  nowISO: string,
  requirement: EvidenceRequirement,
): number {
  if (records.length === 0) return 0;
  const sources = new Set(records.map((record) => record.source));
  const volume = Math.min(1, records.length / Math.max(1, requirement.minEvidence));
  const variety = Math.min(1, sources.size / Math.max(1, requirement.minSources));
  const mean = records.reduce((sum, record) => sum + record.score * 100, 0) / records.length;
  const spread = Math.sqrt(
    records.reduce((sum, record) => sum + Math.pow(record.score * 100 - mean, 2), 0) /
      records.length,
  );
  const consistency = Math.max(0, 1 - spread / 50);
  const newest = records.reduce(
    (latest, record) => (Date.parse(record.atISO) > Date.parse(latest) ? record.atISO : latest),
    records[0].atISO,
  );
  const freshness = Math.min(1, weightFor(newest, nowISO) + 0.35);
  return Math.round(100 * (0.4 * volume + 0.3 * variety + 0.2 * consistency + 0.1 * freshness));
}

export function competencyView(
  competencyId: CompetencyId,
  records: EvidenceRecord[],
  nowISO: string,
  requirement: EvidenceRequirement = DEFAULT_REQUIREMENT,
): CompetencyView {
  const mine = records.filter((record) => record.competencyId === competencyId);
  const fresh = mine.filter((record) => ageDays(record.atISO, nowISO) <= requirement.maxAgeDays);
  const score = weightedScore(fresh, nowISO);
  const sources = Array.from(new Set(fresh.map((record) => record.source)));
  const confidence = confidenceOf(fresh, nowISO, requirement);
  const trend = trendOf(fresh, nowISO);
  const lastAt = mine.length
    ? mine.reduce(
        (latest, record) => (Date.parse(record.atISO) > Date.parse(latest) ? record.atISO : latest),
        mine[0].atISO,
      )
    : null;

  const missing: string[] = [];
  if (fresh.length < requirement.minEvidence)
    missing.push(
      `${requirement.minEvidence - fresh.length} more recorded result${requirement.minEvidence - fresh.length === 1 ? '' : 's'}`,
    );
  if (sources.length < requirement.minSources)
    missing.push(
      `evidence from ${requirement.minSources - sources.length} more kind${requirement.minSources - sources.length === 1 ? '' : 's'} of activity`,
    );
  if (fresh.length > 0 && score < requirement.minScore)
    missing.push(`a score of at least ${requirement.minScore}% (now ${score}%)`);

  let state: MasteryState = 'not-started';
  if (fresh.length > 0) state = 'developing';
  if (
    fresh.length >= requirement.minEvidence &&
    sources.length >= requirement.minSources &&
    score >= requirement.minScore
  ) {
    state = score >= requirement.strongScore && confidence >= 60 ? 'strong' : 'competent';
  }

  return {
    competencyId,
    title: competencyTitle(competencyId),
    score,
    confidence,
    evidenceCount: fresh.length,
    sources,
    trend,
    state,
    missing,
    lastAt,
    requirement,
  };
}

export function competencyViews(
  records: EvidenceRecord[],
  nowISO: string,
  requirement: EvidenceRequirement = DEFAULT_REQUIREMENT,
  include: CompetencyId[] = [],
): CompetencyView[] {
  const ids = new Set<CompetencyId>(include);
  for (const record of records) ids.add(record.competencyId);
  return Array.from(ids)
    .map((id) => competencyView(id, records, nowISO, requirement))
    .sort((a, b) => a.score - b.score);
}

export interface ExplanationRow {
  evidenceId: string;
  source: string;
  sourceId: string;
  score: number;
  atISO: string;
  ageDays: number;
  weight: number;
  contribution: number;
}

/** Why the competency reads the way it does: the concrete evidence, weighted. */
export function explainCompetency(
  records: EvidenceRecord[],
  competencyId: CompetencyId,
  nowISO: string,
  requirement: EvidenceRequirement = DEFAULT_REQUIREMENT,
): { view: CompetencyView; rows: ExplanationRow[]; summary: string } {
  const view = competencyView(competencyId, records, nowISO, requirement);
  const mine = records.filter(
    (record) =>
      record.competencyId === competencyId &&
      ageDays(record.atISO, nowISO) <= requirement.maxAgeDays,
  );
  const weights = mine.map((record) => weightFor(record.atISO, nowISO) * (record.weight || 1));
  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
  const rows = mine
    .map((record, index) => ({
      evidenceId: record.id,
      source: record.source,
      sourceId: record.sourceId,
      score: Math.round(record.score * 100),
      atISO: record.atISO,
      ageDays: Math.round(ageDays(record.atISO, nowISO)),
      weight: Math.round(weights[index] * 100) / 100,
      contribution:
        totalWeight === 0 ? 0 : Math.round((record.score * 100 * weights[index]) / totalWeight),
    }))
    .sort((a, b) => Date.parse(b.atISO) - Date.parse(a.atISO));

  const summary =
    rows.length === 0
      ? `${view.title}: no current evidence. ${view.missing.join(', ') || 'Nothing recorded yet.'}`
      : `${view.title}: ${view.score}% from ${rows.length} result${rows.length === 1 ? '' : 's'} across ${view.sources.length} kind${view.sources.length === 1 ? '' : 's'} of activity, confidence ${view.confidence}%.${
          view.missing.length ? ` Still missing: ${view.missing.join('; ')}.` : ''
        }`;

  return { view, rows, summary };
}

const SOURCE_WORD: Record<string, string> = {
  exam: 'exam',
  question: 'question set',
  skill: 'skills lab',
  simulation: 'simulation',
  hospital: 'hospital shift',
  lesson: 'lesson',
};

/**
 * The shortfall for one competency, in its own terms: what was actually done, what
 * kind of activity it is missing, and how far the score has to travel.
 */
export function gapSummary(records: EvidenceRecord[], view: CompetencyView): string {
  const mine = records.filter((record) => record.competencyId === view.competencyId);
  const done = view.sources.map((source) => SOURCE_WORD[source] ?? source);
  const did =
    done.length === 0
      ? 'no evidence yet'
      : `${view.evidenceCount} ${done.join(' + ')} result${view.evidenceCount === 1 ? '' : 's'}`;
  const neededKinds = ['question', 'skill', 'simulation', 'hospital', 'exam']
    .filter((source) => !view.sources.includes(source as never))
    .slice(0, 2)
    .map((source) => SOURCE_WORD[source]);
  const parts: string[] = [`${view.title}: ${view.score}% from ${did}`];
  if (view.missing.length === 0) {
    parts.push(
      view.trend === 'unknown' ? 'requirement met' : `requirement met, trend ${view.trend}`,
    );
  } else {
    const more = Math.max(0, view.requirement.minEvidence - view.evidenceCount);
    if (more > 0) parts.push(`${more} more result${more === 1 ? '' : 's'}`);
    if (view.evidenceCount > 0 && view.score < view.requirement.minScore) {
      parts.push(`score needs to reach ${view.requirement.minScore}%`);
    }
    if (neededKinds.length > 0 && view.sources.length < view.requirement.minSources) {
      parts.push(`a different kind of activity (${neededKinds.join(' or ')})`);
    }
  }
  const last = mine.length
    ? mine.reduce(
        (latest, record) => (Date.parse(record.atISO) > Date.parse(latest) ? record.atISO : latest),
        mine[0].atISO,
      )
    : null;
  const age = last
    ? Math.round((Date.parse(view.lastAt ?? last) - Date.parse(last)) / 86400000)
    : 0;
  return `${parts.join('; ')}.${age > 0 ? ` Last evidence ${age} day${age === 1 ? '' : 's'} ago.` : ''}`;
}

export interface Recommendation {
  competencyId: CompetencyId;
  title: string;
  state: MasteryState;
  reason: string;
  evidenceIds: string[];
  steps: { kind: string; id: string; label: string; action: string }[];
}

/** What to do next, weakest first, each step justified by the evidence behind it. */
export function recommendNext(
  records: EvidenceRecord[],
  nowISO: string,
  pathFor: (
    competencyId: CompetencyId,
  ) => { kind: string; id: string; label: string; action: string }[],
  requirement: EvidenceRequirement = DEFAULT_REQUIREMENT,
): Recommendation[] {
  const views = competencyViews(records, nowISO, requirement).filter(
    (view) => view.state !== 'strong',
  );
  return views
    .filter((view) => view.state !== 'not-started' || records.length === 0)
    .slice(0, 3)
    .map((view) => {
      const rows = records.filter((record) => record.competencyId === view.competencyId).slice(-3);
      const reason =
        view.state === 'not-started'
          ? 'No evidence yet — nothing has been recorded for this competency.'
          : gapSummary(records, view);
      return {
        competencyId: view.competencyId,
        title: view.title,
        state: view.state,
        reason,
        evidenceIds: rows.map((record) => record.id),
        steps: pathFor(view.competencyId),
      };
    });
}

export interface Reassessment {
  competencyId: CompetencyId;
  before: number;
  after: number;
  delta: number;
  verdict: 'improved' | 'no change' | 'worse';
  beforeCount: number;
  afterCount: number;
  summary: string;
}

/** Compare a competency before and after a remediation block. */
export function compareReassessment(
  before: EvidenceRecord[],
  after: EvidenceRecord[],
  competencyId: CompetencyId,
  nowISO: string,
): Reassessment {
  const earlier = competencyView(competencyId, before, nowISO);
  const later = competencyView(competencyId, after, nowISO);
  const delta = later.score - earlier.score;
  const verdict = delta >= 5 ? 'improved' : delta <= -5 ? 'worse' : 'no change';
  return {
    competencyId,
    before: earlier.score,
    after: later.score,
    delta,
    verdict,
    beforeCount: earlier.evidenceCount,
    afterCount: later.evidenceCount,
    summary: `${earlier.title}: ${earlier.score}% before, ${later.score}% after (${delta >= 0 ? '+' : ''}${delta}), ${verdict}.`,
  };
}
