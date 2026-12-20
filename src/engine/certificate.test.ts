import {
  CERTIFICATE_DISCLAIMER,
  certificateView,
  checkRequirements,
  issueCertificate,
  parseVerifyHash,
  publicIdFor,
  revoke,
  supersede,
  verifyUrl,
  type CertificateDefinition,
} from './certificate';
import type { Passport, PassportBlock } from './passport';

const block = (over: Partial<PassportBlock>): PassportBlock => ({
  competencyId: 'patient-assessment' as PassportBlock['competencyId'],
  title: 'Patient assessment',
  state: 'competent',
  score: 76,
  confidence: 68,
  evidenceCount: 3,
  trend: 'improving',
  lastAt: '2026-12-01',
  missing: [],
  recent: [
    {
      evidenceId: 'ev-1',
      atISO: '2026-12-01',
      source: 'quiz',
      sourceId: 'q-set-1',
      score: 80,
      weight: 1,
      ageDays: 4,
      contribution: 40,
    },
    {
      evidenceId: 'ev-2',
      atISO: '2026-11-28',
      source: 'simulation',
      sourceId: 'vp-sepsis',
      score: 74,
      weight: 1.2,
      ageDays: 7,
      contribution: 36,
    },
  ],
  weakAreas: [],
  nextAction: 'Reassess',
  ...over,
});

const passport = (blocks: PassportBlock[], overall = 76): Passport => ({
  learnerName: 'E2E Reviewer',
  generatedAt: '2026-12-05T10:00:00Z',
  requirement: { minEvidence: 3, minSources: 2, minScore: 70, maxAgeDays: 45, strongScore: 85 },
  blocks,
  met: blocks
    .filter((b) => b.state === 'competent' || b.state === 'strong')
    .map((b) => b.competencyId),
  unmet: blocks
    .filter((b) => b.state !== 'competent' && b.state !== 'strong')
    .map((b) => b.competencyId),
  overall,
  statement: '',
  disclaimer: '',
});

const definition: CertificateDefinition = {
  id: 'cert-foundations',
  title: 'NurseVerse Foundations',
  version: '1.0',
  requirements: [{ competencyId: 'patient-assessment' as never, minimum: 'competent' }],
};

const learner = { id: 'learner-42', name: 'E2E Reviewer' };

describe('requirement checking', () => {
  it('passes when the competency meets the stated state', () => {
    const check = checkRequirements(passport([block({})]), definition);
    expect(check.ok).toBe(true);
    expect(check.results[0].met).toBe(true);
  });

  it('names exactly what is missing when it does not', () => {
    const check = checkRequirements(
      passport([block({ state: 'developing', score: 38, evidenceCount: 1 })]),
      definition,
    );
    expect(check.ok).toBe(false);
    expect(check.blockers[0]).toMatch(
      /Patient assessment is developing; the requirement is competent\./,
    );
  });

  it('treats a competency with no evidence as unmet, not as a pass', () => {
    const check = checkRequirements(
      passport([block({ state: 'not-started', score: 0, evidenceCount: 0 })]),
      definition,
    );
    expect(check.ok).toBe(false);
    expect(check.blockers[0]).toMatch(/without evidence/);
  });

  it('refuses when a required competency is absent from the passport', () => {
    const check = checkRequirements(passport([]), definition);
    expect(check.ok).toBe(false);
    expect(check.blockers[0]).toMatch(/not part of this passport/);
  });

  it('applies the overall floor when the definition sets one', () => {
    const check = checkRequirements(passport([block({})], 55), {
      ...definition,
      minimumOverall: 70,
    });
    expect(check.ok).toBe(false);
    expect(check.blockers.some((b) => /Overall score is 55%/.test(b))).toBe(true);
  });
});

describe('issuing', () => {
  it('refuses to issue on unmet requirements', () => {
    const result = issueCertificate({
      learner,
      definition,
      passport: passport([block({ state: 'developing' })]),
      issuedAt: '2026-12-05T10:00:00Z',
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.blockers.length).toBeGreaterThan(0);
  });

  it('carries the learner, the requirement, the evidence and an immutable issued-at', () => {
    const result = issueCertificate({
      learner,
      definition,
      passport: passport([block({})]),
      issuedAt: '2026-12-05T10:00:00Z',
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const cert = result.certificate;
    expect(cert.learnerName).toBe('E2E Reviewer');
    expect(cert.learnerId).toBe('learner-42');
    expect(cert.issuedAt).toBe('2026-12-05T10:00:00Z');
    expect(cert.evidenceIds).toEqual(['ev-1', 'ev-2']);
    expect(cert.disclaimer).toBe(CERTIFICATE_DISCLAIMER);
    expect(cert.disclaimer).toMatch(/not a nursing licence/);
  });

  it('gives the same facts the same public id, and different facts a different one', () => {
    const a = publicIdFor({
      learnerId: 'l1',
      definitionId: 'd1',
      definitionVersion: '1.0',
      issuedAt: '2026-12-05',
    });
    const b = publicIdFor({
      learnerId: 'l1',
      definitionId: 'd1',
      definitionVersion: '1.0',
      issuedAt: '2026-12-05',
    });
    const c = publicIdFor({
      learnerId: 'l1',
      definitionId: 'd1',
      definitionVersion: '1.0',
      issuedAt: '2026-12-06',
    });
    expect(a).toBe(b);
    expect(a).not.toBe(c);
    expect(a).toMatch(/^NV-[A-Z2-9]{4}-[A-Z2-9]{4}$/);
  });

  it('refuses an issue with no learner identity', () => {
    const result = issueCertificate({
      learner: { id: ' ', name: '' },
      definition,
      passport: passport([block({})]),
      issuedAt: '2026-12-05',
    });
    expect(result.ok).toBe(false);
  });
});

describe('lifecycle', () => {
  const issued = issueCertificate({
    learner,
    definition,
    passport: passport([block({})]),
    issuedAt: '2026-12-05T10:00:00Z',
  });
  const cert = issued.ok ? issued.certificate : null;

  it('supersedes without touching the issued facts', () => {
    const next = { ...cert!, publicId: 'NV-NEXT-0001', issuedAt: '2027-01-05T10:00:00Z' };
    const older = supersede(cert!, next);
    expect(older.status).toBe('superseded');
    expect(older.supersededBy).toBe('NV-NEXT-0001');
    expect(older.issuedAt).toBe(cert!.issuedAt);
    expect(older.learnerName).toBe(cert!.learnerName);
  });

  it('a supersede of itself is a no-op', () => {
    expect(supersede(cert!, cert!).status).toBe('active');
  });

  it('revokes only with a reason', () => {
    expect(revoke(cert!, '  ').status).toBe('active');
    expect(revoke(cert!, 'Issued in error').revokedReason).toBe('Issued in error');
  });
});

describe('the public view', () => {
  const issued = issueCertificate({
    learner,
    definition,
    passport: passport([block({})]),
    issuedAt: '2026-12-05T10:00:00Z',
  });
  const cert = issued.ok ? issued.certificate : null;

  it('reads as a record with its limits, not as a licence', () => {
    const view = certificateView(cert!);
    expect(view.headline).toMatch(/NurseVerse Foundations — E2E Reviewer/);
    expect(view.rows[0].value).toMatch(
      /competent · 76% · 3 recorded results · requirement: competent/,
    );
    expect(view.disclaimer).toMatch(/not a nursing licence/);
    expect(view.statusNote).toMatch(/current/);
  });

  it('explains a superseded record without rewriting it', () => {
    const view = certificateView(supersede(cert!, { ...cert!, publicId: 'NV-NEXT-0001' }));
    expect(view.statusNote).toMatch(/NV-NEXT-0001\) supersedes this one/);
  });

  it('builds an address that needs no account and parses it back', () => {
    const url = verifyUrl('https://example.test/nurseverse-v3/', cert!.publicId);
    expect(url).toBe(`https://example.test/nurseverse-v3/#/verify/${cert!.publicId}`);
    expect(parseVerifyHash(`#/verify/${cert!.publicId}`)).toBe(cert!.publicId);
    expect(parseVerifyHash('#/somewhere')).toBeNull();
  });
});
