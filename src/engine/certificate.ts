/**
 * Competency-based certification — Phase 7I.
 *
 * A certificate here is a claim with an audit trail, not a picture. It names the
 * learner and a stable learner id, the exact requirement it was judged against,
 * the evidence that satisfied each requirement at the moment it was issued, and
 * an issued-at that cannot move afterwards. The public id is derived from those
 * facts, so the same certificate always resolves to the same address, and a
 * later improvement produces a *new* certificate that supersedes the old one
 * rather than rewriting it.
 *
 * What a certificate never says: that the holder is licensed, registered or
 * accredited. NurseVerse issues platform records. Only a recognised institution
 * or regulator could make it anything more, and nothing in this module can claim
 * that on its own.
 */
import type { CompetencyId } from './competency';
import type { Passport, PassportBlock } from './passport';

export type CertificateState = 'competent' | 'strong';

export interface RequirementLine {
  competencyId: CompetencyId;
  /** The state the learner must have reached. */
  minimum: CertificateState;
}

export interface CertificateDefinition {
  id: string;
  title: string;
  version: string;
  /** Every line must be met. */
  requirements: RequirementLine[];
  /** Optional floor on the overall passport score, 0-100. */
  minimumOverall?: number;
}

export interface LearnerIdentity {
  /** Stable platform id. Survives a name change; never derived from the name. */
  id: string;
  name: string;
}

export interface CertificateRequirementResult extends RequirementLine {
  title: string;
  actualState: PassportBlock['state'];
  score: number;
  evidenceCount: number;
  evidenceIds: string[];
  met: boolean;
}

export type CertificateStatus = 'active' | 'superseded' | 'revoked';

export interface Certificate {
  /** Stable, public, derived from the facts below. */
  publicId: string;
  learnerId: string;
  learnerName: string;
  definitionId: string;
  definitionTitle: string;
  definitionVersion: string;
  issuedAt: string;
  status: CertificateStatus;
  supersededBy?: string;
  revokedReason?: string;
  requirements: CertificateRequirementResult[];
  overall: number;
  /** The evidence the certificate was judged on, in issue order. */
  evidenceIds: string[];
  disclaimer: string;
}

export const CERTIFICATE_DISCLAIMER =
  'Platform-issued, non-accredited certificate from NurseVerse. It records competencies demonstrated on this platform against the requirement named above. It awards no CPD/CME hours and is not a nursing licence, not a registration and not a regulatory credential, and it does not certify fitness to practise.';

const STATE_RANK: Record<PassportBlock['state'], number> = {
  'not-started': 0,
  developing: 1,
  competent: 2,
  strong: 3,
};

/** FNV-1a, 32 bit. Small, deterministic and dependency-free: the same facts give the same id. */
function hash32(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash >>> 0;
}

const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

function encode(value: number, length: number): string {
  let out = '';
  let n = value >>> 0;
  for (let i = 0; i < length; i += 1) {
    out += ALPHABET[n % ALPHABET.length];
    n = Math.floor(n / ALPHABET.length);
  }
  return out;
}

/**
 * The public id: derived from the learner, the requirement, its version and the
 * issue date. Two certificates that differ in any of those differ in the id, and
 * the same certificate re-rendered keeps its id.
 */
export function publicIdFor(input: {
  learnerId: string;
  definitionId: string;
  definitionVersion: string;
  issuedAt: string;
}): string {
  const seed = [input.learnerId, input.definitionId, input.definitionVersion, input.issuedAt].join(
    '|',
  );
  const a = hash32(seed);
  const b = hash32(`${seed}#nurseverse`);
  return `NV-${encode(a, 4)}-${encode(b, 4)}`;
}

export interface IssueCheck {
  ok: boolean;
  blockers: string[];
  results: CertificateRequirementResult[];
}

/** Whether this passport satisfies this definition right now, and exactly what is missing. */
export function checkRequirements(
  passport: Passport,
  definition: CertificateDefinition,
): IssueCheck {
  const blockers: string[] = [];
  const results: CertificateRequirementResult[] = definition.requirements.map((line) => {
    const block = passport.blocks.find((b) => b.competencyId === line.competencyId);
    const actualState = block?.state ?? 'not-started';
    const met = block ? STATE_RANK[actualState] >= STATE_RANK[line.minimum] : false;
    if (!met) {
      blockers.push(
        block
          ? `${block.title} is ${actualState === 'not-started' ? 'without evidence' : actualState}; the requirement is ${line.minimum}.`
          : `${line.competencyId} is not part of this passport.`,
      );
    }
    return {
      ...line,
      title: block?.title ?? line.competencyId,
      actualState,
      score: block?.score ?? 0,
      evidenceCount: block?.evidenceCount ?? 0,
      evidenceIds: block?.recent.map((row) => row.evidenceId) ?? [],
      met,
    };
  });
  if (definition.minimumOverall !== undefined && passport.overall < definition.minimumOverall) {
    blockers.push(
      `Overall score is ${passport.overall}%; the requirement is ${definition.minimumOverall}%.`,
    );
  }
  return { ok: blockers.length === 0, blockers, results };
}

export interface IssueInput {
  learner: LearnerIdentity;
  definition: CertificateDefinition;
  passport: Passport;
  issuedAt: string;
}

export type IssueResult =
  { ok: true; certificate: Certificate } | { ok: false; blockers: string[] };

/** Issue a certificate. Refuses on any unmet requirement — there is no override here. */
export function issueCertificate(input: IssueInput): IssueResult {
  const check = checkRequirements(input.passport, input.definition);
  if (!check.ok) return { ok: false, blockers: check.blockers };
  if (!input.learner.id.trim() || !input.learner.name.trim()) {
    return { ok: false, blockers: ['A certificate needs a learner id and a name.'] };
  }
  const evidenceIds = Array.from(new Set(check.results.flatMap((r) => r.evidenceIds))).sort();
  return {
    ok: true,
    certificate: {
      publicId: publicIdFor({
        learnerId: input.learner.id,
        definitionId: input.definition.id,
        definitionVersion: input.definition.version,
        issuedAt: input.issuedAt,
      }),
      learnerId: input.learner.id,
      learnerName: input.learner.name,
      definitionId: input.definition.id,
      definitionTitle: input.definition.title,
      definitionVersion: input.definition.version,
      issuedAt: input.issuedAt,
      status: 'active',
      requirements: check.results,
      overall: input.passport.overall,
      evidenceIds,
      disclaimer: CERTIFICATE_DISCLAIMER,
    },
  };
}

/**
 * Mark an older certificate as superseded by a newer one. The issued facts stay
 * exactly as they were: only the status and the pointer change, and the record
 * keeps its own issued-at, so the old document can still be read as it was.
 */
export function supersede(previous: Certificate, next: Certificate): Certificate {
  if (previous.publicId === next.publicId) return previous;
  return { ...previous, status: 'superseded', supersededBy: next.publicId };
}

export function revoke(certificate: Certificate, reason: string): Certificate {
  if (!reason.trim()) return certificate;
  return { ...certificate, status: 'revoked', revokedReason: reason.trim() };
}

/** The address that resolves to the read-only view, with no account needed. */
export function verifyUrl(base: string, publicId: string): string {
  const trimmed = base.replace(/\/+$/, '');
  return `${trimmed}/#/verify/${publicId}`;
}

export interface CertificateView {
  publicId: string;
  headline: string;
  learnerName: string;
  learnerId: string;
  definition: string;
  issuedAt: string;
  status: CertificateStatus;
  statusNote: string;
  rows: { label: string; value: string }[];
  evidenceCount: number;
  disclaimer: string;
  verifyUrlExample: string;
}

/** What an employer sees at the public address: the record, its evidence and its limits. */
export function certificateView(
  certificate: Certificate,
  base = 'https://ahmedelhadad5699-eg.nurseverse.app',
): CertificateView {
  const rows = certificate.requirements.map((line) => ({
    label: line.title,
    value: `${line.actualState} · ${line.score}% · ${line.evidenceCount} recorded ${line.evidenceCount === 1 ? 'result' : 'results'} · requirement: ${line.minimum}`,
  }));
  const statusNote =
    certificate.status === 'active'
      ? 'This certificate is current.'
      : certificate.status === 'superseded'
        ? `A later certificate (${certificate.supersededBy}) supersedes this one. This record is kept as it was issued.`
        : `This certificate was withdrawn: ${certificate.revokedReason ?? 'no reason recorded'}.`;
  return {
    publicId: certificate.publicId,
    headline: `${certificate.definitionTitle} — ${certificate.learnerName}`,
    learnerName: certificate.learnerName,
    learnerId: certificate.learnerId,
    definition: `${certificate.definitionTitle} v${certificate.definitionVersion}`,
    issuedAt: certificate.issuedAt,
    status: certificate.status,
    statusNote,
    rows,
    evidenceCount: certificate.evidenceIds.length,
    disclaimer: certificate.disclaimer,
    verifyUrlExample: verifyUrl(base, certificate.publicId),
  };
}

/** The public id in a verification address, or null when the address is not one. */
export function parseVerifyHash(hash: string): string | null {
  const match = /^#\/verify\/([A-Z0-9-]+)$/.exec(hash.trim());
  return match ? match[1] : null;
}
