/**
 * Live workshops foundation (goal 13): typed model, partner gate,
 * honest copy, and the shipped closed state. No fake workshops,
 * dates, prices or partners exist; nothing renders while gated.
 */
import {
  PARTNER_PROGRAMS,
  PARTNER_REGISTRY,
  SHIPPED_PARTNER_FLAGS,
  WORKSHOP_REGISTRY,
  canRenderLiveWorkshop,
  programGateState,
  renderableLiveWorkshops,
  validateExpressionOfInterest,
  type LicensedPartner,
  type LiveWorkshop,
  type PartnerFlags,
} from './index';
import { isFeatureEnabled } from '../config/featureFlags';

const ARABIC = /[؀-ۿ]/;
const NOW = new Date('2026-12-06T12:00:00Z');
const ALL_ON: PartnerFlags = {
  b2bSponsorship: true,
  jobsBoard: true,
  insuranceLegal: true,
  liveWorkshops: true,
};

const verifiedTrainer: LicensedPartner = {
  id: 'partner-test-trainer',
  legalName: 'Test Training Hospital',
  program: 'live-workshops',
  licenceType: 'hospital training partner verification',
  licenceNumber: 'TEST-WS-001',
  jurisdiction: 'Ontario, Canada',
  verifiedAt: '2026-12-01',
};
const unverifiedTrainer: LicensedPartner = {
  ...verifiedTrainer,
  id: 'partner-test-trainer-unverified',
  verifiedAt: null,
};

const workshop: LiveWorkshop = {
  id: 'workshop-test-1',
  partnerId: verifiedTrainer.id,
  titleEn: 'Wound Care Practical',
  titleAr: 'تدريب عملي على العناية بالجروح',
  summaryEn: 'Hands-on wound assessment and dressing practice.',
  summaryAr: 'تدريب عملي على تقييم الجروح وتضميدها.',
  audienceEn: 'Ward nurses',
  audienceAr: 'ممرضو الأجنحة',
  deliveryMode: 'in-person',
  jurisdiction: 'Ontario, Canada',
  venueCity: 'Toronto',
  startsAt: '2027-01-15T09:00:00Z',
  endsAt: '2027-01-15T16:00:00Z',
  capacity: 20,
  accreditation: { status: 'not-accredited' },
  status: 'published',
};

describe('shipped state: honest and closed', () => {
  it('flag off, empty workshop registry, gate closed', () => {
    expect(isFeatureEnabled('liveWorkshops')).toBe(false);
    expect(WORKSHOP_REGISTRY).toEqual([]);
    expect(PARTNER_REGISTRY).toEqual([]);
    expect(programGateState('live-workshops')).toEqual({
      program: 'live-workshops',
      flagOn: false,
      hasLicensedPartner: false,
      open: false,
    });
    expect(renderableLiveWorkshops()).toEqual([]);
    expect(
      renderableLiveWorkshops([workshop], SHIPPED_PARTNER_FLAGS, [], NOW),
    ).toEqual([]);
  });

  it('workshop model carries no price or booking/payment field', () => {
    expect(Object.keys(workshop)).not.toContain('price');
    expect(Object.keys(workshop)).not.toContain('fee');
    expect(Object.keys(workshop)).not.toContain('bookingUrl');
  });
});

describe('live-workshop gate', () => {
  it('renders only with flag on + verified partner + published future session', () => {
    expect(canRenderLiveWorkshop(workshop, ALL_ON, [verifiedTrainer], NOW)).toBe(true);
    expect(
      canRenderLiveWorkshop(workshop, { ...ALL_ON, liveWorkshops: false }, [verifiedTrainer], NOW),
    ).toBe(false);
    expect(canRenderLiveWorkshop(workshop, ALL_ON, [], NOW)).toBe(false);
    expect(canRenderLiveWorkshop(workshop, ALL_ON, [unverifiedTrainer], NOW)).toBe(false);
    // Partner verified for a different program does not open workshops.
    expect(
      canRenderLiveWorkshop(
        workshop,
        ALL_ON,
        [{ ...verifiedTrainer, program: 'jobs-board' }],
        NOW,
      ),
    ).toBe(false);
  });

  it('past, draft, cancelled and inverted-date sessions never render', () => {
    const registry = [verifiedTrainer];
    expect(
      canRenderLiveWorkshop(
        { ...workshop, startsAt: '2026-12-01T09:00:00Z', endsAt: '2026-12-01T16:00:00Z' },
        ALL_ON,
        registry,
        NOW,
      ),
    ).toBe(false);
    expect(canRenderLiveWorkshop({ ...workshop, status: 'draft' }, ALL_ON, registry, NOW)).toBe(false);
    expect(canRenderLiveWorkshop({ ...workshop, status: 'cancelled' }, ALL_ON, registry, NOW)).toBe(false);
    expect(
      canRenderLiveWorkshop({ ...workshop, endsAt: workshop.startsAt }, ALL_ON, registry, NOW),
    ).toBe(false);
    expect(
      canRenderLiveWorkshop({ ...workshop, startsAt: 'not-a-date' }, ALL_ON, registry, NOW),
    ).toBe(false);
  });

  it('CPD hours require a named accrediting body', () => {
    const registry = [verifiedTrainer];
    expect(
      canRenderLiveWorkshop(
        {
          ...workshop,
          accreditation: { status: 'accredited', accreditingBody: 'Test Board', cpdHours: 6 },
        },
        ALL_ON,
        registry,
        NOW,
      ),
    ).toBe(true);
    expect(
      canRenderLiveWorkshop(
        {
          ...workshop,
          accreditation: { status: 'accredited', accreditingBody: ' ', cpdHours: 6 },
        },
        ALL_ON,
        registry,
        NOW,
      ),
    ).toBe(false);
    expect(
      canRenderLiveWorkshop(
        {
          ...workshop,
          accreditation: { status: 'accredited', accreditingBody: 'Test Board', cpdHours: 0 },
        },
        ALL_ON,
        registry,
        NOW,
      ),
    ).toBe(false);
  });

  it('in-person needs a venue city; registration link must be https', () => {
    const registry = [verifiedTrainer];
    expect(
      canRenderLiveWorkshop({ ...workshop, venueCity: undefined }, ALL_ON, registry, NOW),
    ).toBe(false);
    expect(
      canRenderLiveWorkshop(
        { ...workshop, deliveryMode: 'live-online', venueCity: undefined },
        ALL_ON,
        registry,
        NOW,
      ),
    ).toBe(true);
    expect(
      canRenderLiveWorkshop(
        { ...workshop, registrationUrl: 'http://example.com/register' },
        ALL_ON,
        registry,
        NOW,
      ),
    ).toBe(false);
    expect(
      canRenderLiveWorkshop(
        { ...workshop, registrationUrl: 'https://example.com/register' },
        ALL_ON,
        registry,
        NOW,
      ),
    ).toBe(true);
  });
});

describe('workshop program copy', () => {
  const info = PARTNER_PROGRAMS.find((p) => p.id === 'live-workshops');

  it('exists, bilingual, and says plainly that nothing exists today', () => {
    expect(info).toBeDefined();
    for (const arabic of [info?.titleAr, info?.whatAr, info?.whoPaysAr, info?.gateAr]) {
      expect(arabic).toMatch(ARABIC);
    }
    expect(info?.gateEn).toMatch(/no workshops, dates, prices or partners/i);
    expect(info?.gateEn).toMatch(/not a guarantee of competence, certification, a job or a licence/i);
    expect(info?.whoPaysEn).toMatch(/never a recruitment fee/i);
  });

  it('copy invents no dates, prices or named partners', () => {
    const copy = JSON.stringify(info);
    expect(copy).not.toMatch(/\$\s?\d/);
    expect(copy).not.toMatch(/\b20\d\d-\d\d-\d\d\b/);
    expect(copy.toLowerCase()).not.toMatch(/book now|register now|limited seats/);
  });

  it('expression of interest accepts the workshops program (on-device only)', () => {
    const check = validateExpressionOfInterest({
      program: 'live-workshops',
      name: 'Test Nurse',
      email: 'nurse@example.com',
      countryOfResidence: 'Egypt',
      consentToContact: true,
    });
    expect(check.valid).toBe(true);
  });
});
