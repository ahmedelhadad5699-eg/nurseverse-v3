/**
 * NurseVerse V3 — licensed-partner gate logic (Phase 5 foundations).
 *
 * An item (sponsor placement, job posting, insurance/legal info,
 * live workshop) may
 * render ONLY when all of these hold:
 *   1. the program's feature flag is on,
 *   2. its partnerId resolves to a LicensedPartner for that program
 *      whose licence has been verified (verifiedAt set), and
 *   3. the item itself is in a live state (active/published, in date,
 *      and — for jobs — nurseFee exactly 0).
 *
 * The shipped registry is empty: NurseVerse has no licensed partner
 * today, so every filter below returns an empty list with the shipped
 * flags and registry. That is the honest state, not a placeholder.
 */
import { FEATURE_FLAGS } from '../config/featureFlags';
import { isSafePublicHttpsUrl } from '../security/urlSafety';
import type {
  InsuranceLegalInfo,
  JobPosting,
  LicensedPartner,
  LiveWorkshop,
  PartnerProgramId,
  SponsorPlacement,
} from './types';

/** No licensed partners yet. Add entries only after licence verification + owner approval. */
export const PARTNER_REGISTRY: LicensedPartner[] = [];

export interface PartnerFlags {
  b2bSponsorship: boolean;
  jobsBoard: boolean;
  insuranceLegal: boolean;
  liveWorkshops: boolean;
}

export const SHIPPED_PARTNER_FLAGS: PartnerFlags = {
  b2bSponsorship: FEATURE_FLAGS.b2bSponsorship,
  jobsBoard: FEATURE_FLAGS.jobsBoard,
  insuranceLegal: FEATURE_FLAGS.insuranceLegal,
  liveWorkshops: FEATURE_FLAGS.liveWorkshops,
};

const FLAG_FOR_PROGRAM: Record<PartnerProgramId, keyof PartnerFlags> = {
  'b2b-sponsorship': 'b2bSponsorship',
  'jobs-board': 'jobsBoard',
  'insurance-legal': 'insuranceLegal',
  'live-workshops': 'liveWorkshops',
};

/**
 * No live workshops exist. Add entries only for a verified hospital /
 * training partner with a real venue, instructor and date, plus
 * owner approval — never invented workshops, dates or prices.
 */
export const WORKSHOP_REGISTRY: LiveWorkshop[] = [];

export function isLicensedPartner(
  partnerId: string,
  program: PartnerProgramId,
  registry: LicensedPartner[] = PARTNER_REGISTRY,
): boolean {
  return registry.some(
    (partner) =>
      partner.id === partnerId &&
      partner.program === program &&
      partner.verifiedAt !== null &&
      partner.licenceNumber.trim().length > 0,
  );
}

export interface ProgramGateState {
  program: PartnerProgramId;
  flagOn: boolean;
  hasLicensedPartner: boolean;
  /** True only when the program may show real partner items. */
  open: boolean;
}

export function programGateState(
  program: PartnerProgramId,
  flags: PartnerFlags = SHIPPED_PARTNER_FLAGS,
  registry: LicensedPartner[] = PARTNER_REGISTRY,
): ProgramGateState {
  const flagOn = flags[FLAG_FOR_PROGRAM[program]];
  const hasLicensedPartner = registry.some(
    (partner) => partner.program === program && partner.verifiedAt !== null,
  );
  return { program, flagOn, hasLicensedPartner, open: flagOn && hasLicensedPartner };
}

function withinDates(startsAt: string, endsAt: string, now: Date): boolean {
  const start = Date.parse(startsAt);
  const end = Date.parse(endsAt);
  if (Number.isNaN(start) || Number.isNaN(end)) return false;
  const t = now.getTime();
  return t >= start && t <= end;
}

export function canRenderSponsorPlacement(
  placement: SponsorPlacement,
  flags: PartnerFlags = SHIPPED_PARTNER_FLAGS,
  registry: LicensedPartner[] = PARTNER_REGISTRY,
  now: Date = new Date(),
): boolean {
  return (
    flags.b2bSponsorship &&
    placement.status === 'active' &&
    placement.disclosureEn.trim().length > 0 &&
    placement.disclosureAr.trim().length > 0 &&
    withinDates(placement.startsAt, placement.endsAt, now) &&
    isLicensedPartner(placement.partnerId, 'b2b-sponsorship', registry)
  );
}

export function canRenderJobPosting(
  posting: JobPosting,
  flags: PartnerFlags = SHIPPED_PARTNER_FLAGS,
  registry: LicensedPartner[] = PARTNER_REGISTRY,
  now: Date = new Date(),
): boolean {
  return (
    flags.jobsBoard &&
    posting.status === 'published' &&
    // Runtime belt-and-braces behind the literal `nurseFee: 0` type:
    // data arriving from anywhere else still cannot charge the nurse.
    (posting.nurseFee as number) === 0 &&
    withinDates(posting.postedAt, posting.expiresAt, now) &&
    isLicensedPartner(posting.partnerId, 'jobs-board', registry)
  );
}

export function canRenderInsuranceLegalInfo(
  info: InsuranceLegalInfo,
  flags: PartnerFlags = SHIPPED_PARTNER_FLAGS,
  registry: LicensedPartner[] = PARTNER_REGISTRY,
): boolean {
  return (
    flags.insuranceLegal &&
    info.status === 'published' &&
    info.jurisdiction.trim().length > 0 &&
    isLicensedPartner(info.partnerId, 'insurance-legal', registry)
  );
}

export function renderableSponsorPlacements(
  placements: SponsorPlacement[],
  flags: PartnerFlags = SHIPPED_PARTNER_FLAGS,
  registry: LicensedPartner[] = PARTNER_REGISTRY,
  now: Date = new Date(),
): SponsorPlacement[] {
  return placements.filter((p) => canRenderSponsorPlacement(p, flags, registry, now));
}

export function renderableJobPostings(
  postings: JobPosting[],
  flags: PartnerFlags = SHIPPED_PARTNER_FLAGS,
  registry: LicensedPartner[] = PARTNER_REGISTRY,
  now: Date = new Date(),
): JobPosting[] {
  return postings.filter((p) => canRenderJobPosting(p, flags, registry, now));
}

export function renderableInsuranceLegalInfo(
  infos: InsuranceLegalInfo[],
  flags: PartnerFlags = SHIPPED_PARTNER_FLAGS,
  registry: LicensedPartner[] = PARTNER_REGISTRY,
): InsuranceLegalInfo[] {
  return infos.filter((info) => canRenderInsuranceLegalInfo(info, flags, registry));
}

export function canRenderLiveWorkshop(
  workshop: LiveWorkshop,
  flags: PartnerFlags = SHIPPED_PARTNER_FLAGS,
  registry: LicensedPartner[] = PARTNER_REGISTRY,
  now: Date = new Date(),
): boolean {
  const starts = Date.parse(workshop.startsAt);
  const ends = Date.parse(workshop.endsAt);
  if (Number.isNaN(starts) || Number.isNaN(ends)) return false;
  // CPD hours may only be claimed with a named accrediting body
  // (runtime belt-and-braces behind the discriminated-union type).
  const accreditationOk =
    workshop.accreditation.status === 'not-accredited' ||
    (workshop.accreditation.accreditingBody.trim().length > 0 &&
      Number.isFinite(workshop.accreditation.cpdHours) &&
      workshop.accreditation.cpdHours > 0);
  return (
    flags.liveWorkshops &&
    workshop.status === 'published' &&
    // Only future sessions render; a past date is never bookable.
    starts > now.getTime() &&
    ends > starts &&
    workshop.titleEn.trim().length > 0 &&
    workshop.titleAr.trim().length > 0 &&
    workshop.summaryEn.trim().length > 0 &&
    workshop.summaryAr.trim().length > 0 &&
    workshop.jurisdiction.trim().length > 0 &&
    (workshop.deliveryMode === 'live-online' || (workshop.venueCity ?? '').trim().length > 0) &&
    (workshop.capacity === undefined ||
      (Number.isInteger(workshop.capacity) && workshop.capacity > 0)) &&
    // Safe https only: startsWith('https://') would accept a
    // credential-spoof URL like https://partner.example@evil.example/.
    (workshop.registrationUrl === undefined || isSafePublicHttpsUrl(workshop.registrationUrl)) &&
    accreditationOk &&
    isLicensedPartner(workshop.partnerId, 'live-workshops', registry)
  );
}

export function renderableLiveWorkshops(
  workshops: LiveWorkshop[] = WORKSHOP_REGISTRY,
  flags: PartnerFlags = SHIPPED_PARTNER_FLAGS,
  registry: LicensedPartner[] = PARTNER_REGISTRY,
  now: Date = new Date(),
): LiveWorkshop[] {
  return workshops.filter((w) => canRenderLiveWorkshop(w, flags, registry, now));
}
