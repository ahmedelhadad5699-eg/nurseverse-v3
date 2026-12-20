/**
 * NurseVerse V3 — partner-program foundation tests (Phase 5).
 * Covers the typed models, the licensed-partner gate (no listing can
 * render without a verified licensed partner and its flag), and the
 * on-device expression-of-interest form validation/storage.
 */
import {
  PARTNER_COMMON_RULES,
  PARTNER_PROGRAMS,
  PARTNER_REGISTRY,
  SHIPPED_PARTNER_FLAGS,
  canRenderInsuranceLegalInfo,
  canRenderJobPosting,
  canRenderSponsorPlacement,
  clearExpressionsOfInterest,
  createExpressionOfInterest,
  isLicensedPartner,
  loadExpressionsOfInterest,
  programGateState,
  renderableInsuranceLegalInfo,
  renderableJobPostings,
  renderableSponsorPlacements,
  saveExpressionOfInterest,
  validateExpressionOfInterest,
  type EoiStorageAdapter,
  type ExpressionOfInterestInput,
  type InsuranceLegalInfo,
  type JobPosting,
  type LicensedPartner,
  type PartnerFlags,
  type SponsorPlacement,
} from './index';

const ARABIC = /[؀-ۿ]/;
const NOW = new Date('2026-12-06T12:00:00Z');
const ALL_ON: PartnerFlags = {
  b2bSponsorship: true,
  jobsBoard: true,
  insuranceLegal: true,
  liveWorkshops: true,
};

const verifiedRecruiter: LicensedPartner = {
  id: 'partner-test-recruiter',
  legalName: 'Test Recruitment Inc.',
  program: 'jobs-board',
  licenceType: 'recruiter licence',
  licenceNumber: 'TEST-001',
  jurisdiction: 'Ontario, Canada',
  verifiedAt: '2026-12-01',
};
const unverifiedRecruiter: LicensedPartner = {
  ...verifiedRecruiter,
  id: 'partner-test-unverified',
  verifiedAt: null,
};
const verifiedSponsor: LicensedPartner = {
  ...verifiedRecruiter,
  id: 'partner-test-sponsor',
  program: 'b2b-sponsorship',
  licenceType: 'sponsorship agreement',
};
const verifiedInsurer: LicensedPartner = {
  ...verifiedRecruiter,
  id: 'partner-test-insurer',
  program: 'insurance-legal',
  licenceType: 'insurance broker licence',
};

const job: JobPosting = {
  id: 'job-test-1',
  partnerId: verifiedRecruiter.id,
  titleEn: 'Registered Nurse, Medical Unit',
  titleAr: 'ممرض مسجل، وحدة باطنة',
  employerName: 'Test Hospital',
  country: 'Canada',
  city: 'Toronto',
  settingEn: 'acute hospital',
  settingAr: 'مستشفى حاد',
  employmentType: 'full-time',
  licenceRequirementEn: 'Registered with the provincial nursing regulator',
  licenceRequirementAr: 'مسجل لدى الجهة التنظيمية للتمريض في المقاطعة',
  nurseFee: 0,
  postedAt: '2026-12-01',
  expiresAt: '2027-01-01',
  status: 'published',
};

const placement: SponsorPlacement = {
  id: 'placement-test-1',
  partnerId: verifiedSponsor.id,
  type: 'lesson-sponsorship',
  labelEn: 'Sponsored by Test Company',
  labelAr: 'برعاية شركة اختبار',
  disclosureEn: 'Test Company paid for this placement and did not control the content.',
  disclosureAr: 'دفعت شركة اختبار مقابل هذا الموضع ولم تتحكم في المحتوى.',
  startsAt: '2026-12-01',
  endsAt: '2027-01-01',
  status: 'active',
};

const insuranceInfo: InsuranceLegalInfo = {
  id: 'insurance-test-1',
  partnerId: verifiedInsurer.id,
  kind: 'professional-liability-insurance',
  titleEn: 'Professional liability cover',
  titleAr: 'تغطية المسؤولية المهنية',
  summaryEn: 'Cover offered by a licensed insurer in this jurisdiction.',
  summaryAr: 'تغطية تقدمها شركة تأمين مرخصة في هذا البلد.',
  jurisdiction: 'Ontario, Canada',
  status: 'published',
};

describe('shipped state: honest and closed', () => {
  it('ships with an empty partner registry and all program flags off', () => {
    expect(PARTNER_REGISTRY).toEqual([]);
    expect(SHIPPED_PARTNER_FLAGS).toEqual({
      b2bSponsorship: false,
      jobsBoard: false,
      insuranceLegal: false,
      liveWorkshops: false,
    });
  });

  it('no program is open with shipped flags/registry', () => {
    for (const program of PARTNER_PROGRAMS) {
      const gate = programGateState(program.id);
      expect(gate.flagOn).toBe(false);
      expect(gate.hasLicensedPartner).toBe(false);
      expect(gate.open).toBe(false);
    }
  });

  it('nothing renders with shipped flags/registry, even well-formed items', () => {
    expect(renderableJobPostings([job], SHIPPED_PARTNER_FLAGS, [], NOW)).toEqual([]);
    expect(renderableSponsorPlacements([placement], SHIPPED_PARTNER_FLAGS, [], NOW)).toEqual([]);
    expect(renderableInsuranceLegalInfo([insuranceInfo], SHIPPED_PARTNER_FLAGS, [])).toEqual([]);
  });
});

describe('licensed-partner gate', () => {
  it('a flag alone is not enough: no verified partner, no listing', () => {
    expect(canRenderJobPosting(job, ALL_ON, [], NOW)).toBe(false);
    expect(canRenderSponsorPlacement(placement, ALL_ON, [], NOW)).toBe(false);
    expect(canRenderInsuranceLegalInfo(insuranceInfo, ALL_ON, [])).toBe(false);
    expect(programGateState('jobs-board', ALL_ON, []).open).toBe(false);
  });

  it('an unverified partner cannot render anything', () => {
    const unverifiedJob = { ...job, partnerId: unverifiedRecruiter.id };
    expect(isLicensedPartner(unverifiedRecruiter.id, 'jobs-board', [unverifiedRecruiter])).toBe(
      false,
    );
    expect(canRenderJobPosting(unverifiedJob, ALL_ON, [unverifiedRecruiter], NOW)).toBe(false);
  });

  it('a partner licensed for another program does not unlock this one', () => {
    expect(isLicensedPartner(verifiedSponsor.id, 'jobs-board', [verifiedSponsor])).toBe(false);
    const wrongProgramJob = { ...job, partnerId: verifiedSponsor.id };
    expect(canRenderJobPosting(wrongProgramJob, ALL_ON, [verifiedSponsor], NOW)).toBe(false);
  });

  it('verified partner + flag on renders; flag off blocks again', () => {
    expect(canRenderJobPosting(job, ALL_ON, [verifiedRecruiter], NOW)).toBe(true);
    expect(canRenderJobPosting(job, SHIPPED_PARTNER_FLAGS, [verifiedRecruiter], NOW)).toBe(false);
    expect(canRenderSponsorPlacement(placement, ALL_ON, [verifiedSponsor], NOW)).toBe(true);
    expect(canRenderInsuranceLegalInfo(insuranceInfo, ALL_ON, [verifiedInsurer])).toBe(true);
    expect(programGateState('jobs-board', ALL_ON, [verifiedRecruiter]).open).toBe(true);
  });

  it('a job charging the nurse any fee can never render', () => {
    const feeJob = { ...job, nurseFee: 500 } as unknown as JobPosting;
    expect(canRenderJobPosting(feeJob, ALL_ON, [verifiedRecruiter], NOW)).toBe(false);
  });

  it('draft, closed and expired items do not render', () => {
    expect(canRenderJobPosting({ ...job, status: 'draft' }, ALL_ON, [verifiedRecruiter], NOW)).toBe(
      false,
    );
    expect(
      canRenderJobPosting({ ...job, status: 'closed' }, ALL_ON, [verifiedRecruiter], NOW),
    ).toBe(false);
    expect(
      canRenderJobPosting({ ...job, expiresAt: '2026-12-05' }, ALL_ON, [verifiedRecruiter], NOW),
    ).toBe(false);
    expect(
      canRenderSponsorPlacement({ ...placement, status: 'ended' }, ALL_ON, [verifiedSponsor], NOW),
    ).toBe(false);
    expect(
      canRenderInsuranceLegalInfo({ ...insuranceInfo, status: 'withdrawn' }, ALL_ON, [
        verifiedInsurer,
      ]),
    ).toBe(false);
  });

  it('a sponsor placement without bilingual disclosure does not render', () => {
    expect(
      canRenderSponsorPlacement(
        { ...placement, disclosureEn: ' ' },
        ALL_ON,
        [verifiedSponsor],
        NOW,
      ),
    ).toBe(false);
    expect(
      canRenderSponsorPlacement({ ...placement, disclosureAr: '' }, ALL_ON, [verifiedSponsor], NOW),
    ).toBe(false);
  });
});

describe('program information copy', () => {
  it('covers goals 9, 14, 11 and 13 in English with Arabic underneath', () => {
    expect(PARTNER_PROGRAMS.map((p) => p.id)).toEqual([
      'b2b-sponsorship',
      'jobs-board',
      'insurance-legal',
      'live-workshops',
    ]);
    for (const program of PARTNER_PROGRAMS) {
      for (const arabic of [program.titleAr, program.whatAr, program.whoPaysAr, program.gateAr]) {
        expect(arabic).toMatch(ARABIC);
      }
      expect(program.whoPaysEn.length).toBeGreaterThan(40);
      expect(program.gateEn).toMatch(/licensed|verified|no sponsor/i);
    }
  });

  it('states the Ontario recruitment-fee ban and promises nothing', () => {
    const jobs = PARTNER_PROGRAMS.find((p) => p.id === 'jobs-board');
    expect(jobs?.whoPaysEn).toMatch(/Ontario/);
    expect(jobs?.whoPaysEn).toMatch(/never pays a recruitment fee/);
    const allCopy = JSON.stringify({ PARTNER_PROGRAMS, PARTNER_COMMON_RULES }).toLowerCase();
    expect(allCopy).not.toMatch(/guaranteed (job|visa|licence|license|pass|placement)/);
    expect(allCopy).not.toMatch(/we guarantee/);
    expect(PARTNER_COMMON_RULES.linesEn.join(' ')).toMatch(/never pay recruitment fees/);
  });

  it('insurance/legal model carries no price field', () => {
    expect(Object.keys(insuranceInfo)).not.toContain('price');
    expect(Object.keys(insuranceInfo)).not.toContain('premium');
  });
});

describe('expression of interest form', () => {
  const valid: ExpressionOfInterestInput = {
    program: 'jobs-board',
    name: 'Test Nurse',
    email: 'nurse@example.com',
    countryOfResidence: 'Egypt',
    targetCountry: 'Canada',
    specialty: 'Critical care',
    yearsExperience: '5',
    message: 'Interested when a licensed partner opens.',
    consentToContact: true,
  };

  it('accepts a complete, consented entry and stamps it on-device-only', () => {
    expect(validateExpressionOfInterest(valid).valid).toBe(true);
    const entry = createExpressionOfInterest(valid, NOW);
    expect(entry.program).toBe('jobs-board');
    expect(entry.yearsExperience).toBe(5);
    expect(entry.consentToContact).toBe(true);
    expect(entry.storage).toBe('on-device-only');
    expect(entry.createdAt).toBe(NOW.toISOString());
  });

  it('rejects missing consent, bad email, missing program and country', () => {
    const check = validateExpressionOfInterest({
      ...valid,
      program: '',
      email: 'not-an-email',
      countryOfResidence: ' ',
      consentToContact: false,
    });
    expect(check.valid).toBe(false);
    expect(check.errors.program?.en).toBeTruthy();
    expect(check.errors.email?.ar).toMatch(ARABIC);
    expect(check.errors.countryOfResidence).toBeTruthy();
    expect(check.errors.consentToContact).toBeTruthy();
    expect(() => createExpressionOfInterest({ ...valid, consentToContact: false })).toThrow();
  });

  it('rejects out-of-range or fractional years and over-long messages', () => {
    for (const yearsExperience of ['-1', '61', '2.5', 'five']) {
      expect(validateExpressionOfInterest({ ...valid, yearsExperience }).valid).toBe(false);
    }
    expect(validateExpressionOfInterest({ ...valid, yearsExperience: '0' }).valid).toBe(true);
    expect(validateExpressionOfInterest({ ...valid, yearsExperience: '' }).valid).toBe(true);
    expect(validateExpressionOfInterest({ ...valid, message: 'x'.repeat(501) }).valid).toBe(false);
  });

  it('round-trips through on-device storage and clears', async () => {
    const store = new Map<string, string>();
    const adapter: EoiStorageAdapter = {
      getItem: async (key) => store.get(key) ?? null,
      setItem: async (key, value) => {
        store.set(key, value);
      },
      removeItem: async (key) => {
        store.delete(key);
      },
    };
    expect(await loadExpressionsOfInterest(adapter)).toEqual([]);
    const entry = createExpressionOfInterest(valid, NOW);
    await saveExpressionOfInterest(entry, adapter);
    const loaded = await loadExpressionsOfInterest(adapter);
    expect(loaded).toHaveLength(1);
    expect(loaded[0].email).toBe('nurse@example.com');
    await clearExpressionsOfInterest(adapter);
    expect(await loadExpressionsOfInterest(adapter)).toEqual([]);
  });

  it('corrupt or foreign stored data loads as empty, never as entries', async () => {
    const adapter: EoiStorageAdapter = {
      getItem: async () => '[{"id":1}, {"bogus":true}]',
      setItem: async () => undefined,
    };
    expect(await loadExpressionsOfInterest(adapter)).toEqual([]);
    const broken: EoiStorageAdapter = {
      getItem: async () => 'not json',
      setItem: async () => undefined,
    };
    expect(await loadExpressionsOfInterest(broken)).toEqual([]);
  });
});
