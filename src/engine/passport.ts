/**
 * Competency passport — Phase 7F.
 *
 * A longitudinal profile that can be defended: for every competency it states the
 * mastery state, the score, how much the evidence can be trusted, how many
 * results there are, which way it is moving, the recent evidence itself, the
 * activities where the learner is weakest, and the next action. Every claim links
 * back to a concrete record — competency → evidence → activity → result.
 *
 * The passport never calls a learner clinically competent unless the configured
 * evidence requirement is satisfied, and it says so in words on the document
 * itself. It is a platform record, not a licence and not a regulatory credential.
 */
import type { CompetencyId } from './competency';
import type { EvidenceRecord } from './evidence';
import { SOURCE_LABELS, type EvidenceSource } from './evidence';
import {
  DEFAULT_REQUIREMENT,
  competencyView,
  explainCompetency,
  type CompetencyView,
  type EvidenceRequirement,
  type ExplanationRow,
} from './curriculum';

export interface WeakArea {
  source: EvidenceSource;
  label: string;
  score: number;
  evidenceCount: number;
  evidenceIds: string[];
}

export interface PassportBlock {
  competencyId: CompetencyId;
  title: string;
  state: CompetencyView['state'];
  score: number;
  confidence: number;
  evidenceCount: number;
  trend: CompetencyView['trend'];
  lastAt: string | null;
  missing: string[];
  recent: ExplanationRow[];
  weakAreas: WeakArea[];
  nextAction: string;
}

export interface Passport {
  learnerName: string;
  generatedAt: string;
  requirement: EvidenceRequirement;
  blocks: PassportBlock[];
  /** Competencies that actually satisfy the requirement. */
  met: CompetencyId[];
  unmet: CompetencyId[];
  overall: number;
  /** Plain-language statement of what this document does and does not say. */
  statement: string;
  disclaimer: string;
}

const DISCLAIMER =
  'Platform-issued record from NurseVerse. It is not a nursing licence and not a regulatory credential, and it does not certify fitness to practise. A recognised institution or regulator would have to co-issue or accredit it before it could be represented as anything else.';

function nextActionFor(block: {
  missing: string[];
  state: CompetencyView['state'];
  title: string;
}): string {
  if (block.state === 'not-started') return `Start ${block.title}: nothing is recorded yet.`;
  if (block.state === 'strong')
    return `Keep ${block.title} current with an occasional simulation or shift.`;
  if (block.missing.length === 0) return `Reassess ${block.title} to confirm it holds.`;
  return `Work on ${block.title}: ${block.missing.join('; ')}.`;
}

/** The activity kinds where this competency is weakest, with the evidence behind them. */
function weakAreasOf(records: EvidenceRecord[], competencyId: CompetencyId, limit = 2): WeakArea[] {
  const mine = records.filter((record) => record.competencyId === competencyId);
  const bySource = new Map<EvidenceSource, EvidenceRecord[]>();
  for (const record of mine) {
    const list = bySource.get(record.source) ?? [];
    list.push(record);
    bySource.set(record.source, list);
  }
  return Array.from(bySource.entries())
    .map(([source, list]) => ({
      source,
      label: SOURCE_LABELS[source] ?? source,
      score: Math.round((100 * list.reduce((sum, record) => sum + record.score, 0)) / list.length),
      evidenceCount: list.length,
      evidenceIds: list.map((record) => record.id),
    }))
    .sort((a, b) => a.score - b.score)
    .slice(0, limit);
}

export function buildPassport(
  learnerName: string,
  records: EvidenceRecord[],
  nowISO: string,
  options: {
    requirement?: EvidenceRequirement;
    include?: CompetencyId[];
    nextActions?: Partial<Record<CompetencyId, string>>;
  } = {},
): Passport {
  const requirement = options.requirement ?? DEFAULT_REQUIREMENT;
  const ids = new Set<CompetencyId>(options.include ?? []);
  for (const record of records) ids.add(record.competencyId);

  const blocks: PassportBlock[] = Array.from(ids)
    .map((competencyId) => {
      const view = competencyView(competencyId, records, nowISO, requirement);
      const explained = explainCompetency(records, competencyId, nowISO, requirement);
      const base = {
        competencyId,
        title: view.title,
        state: view.state,
        score: view.score,
        confidence: view.confidence,
        evidenceCount: view.evidenceCount,
        trend: view.trend,
        lastAt: view.lastAt,
        missing: view.missing,
        recent: explained.rows.slice(0, 5),
        weakAreas: weakAreasOf(records, competencyId),
      };
      return { ...base, nextAction: options.nextActions?.[competencyId] ?? nextActionFor(base) };
    })
    .sort((a, b) => a.score - b.score);

  const met = blocks
    .filter((block) => block.state === 'competent' || block.state === 'strong')
    .map((block) => block.competencyId);
  const unmet = blocks
    .filter((block) => block.state !== 'competent' && block.state !== 'strong')
    .map((block) => block.competencyId);
  const overall =
    blocks.length === 0
      ? 0
      : Math.round(blocks.reduce((sum, block) => sum + block.score, 0) / blocks.length);

  const statement =
    blocks.length === 0
      ? 'No competency evidence has been recorded, so this passport makes no claim about clinical competence.'
      : met.length === 0
        ? `Not clinically competent: none of the ${blocks.length} competencies with evidence meets the configured requirement yet. ${unmet.length} still developing.`
        : `${met.length} of ${blocks.length} competencies with evidence meet the configured requirement; ${unmet.length} do not. Meeting the requirement is a platform record of practice, not a judgement of fitness to practise.`;

  return {
    learnerName,
    generatedAt: nowISO,
    requirement,
    blocks,
    met,
    unmet,
    overall,
    statement,
    disclaimer: DISCLAIMER,
  };
}

/** A single line per competency, for a report or a copy-paste summary. */
export function passportSummary(passport: Passport): string[] {
  return [
    `Competency passport — ${passport.learnerName} — generated ${passport.generatedAt.slice(0, 10)}`,
    passport.statement,
    ...passport.blocks.map(
      (block) =>
        `${block.title}: ${block.state} · ${block.score}% · confidence ${block.confidence}% · ${block.evidenceCount} result(s) · ${block.trend} · ${block.nextAction}`,
    ),
    passport.disclaimer,
  ];
}
