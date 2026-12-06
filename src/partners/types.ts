/**
 * NurseVerse V3 — partner-program data models (Phase 5 foundations).
 *
 * Goals 9 (B2B sponsorship), 14 (international jobs board) and 11
 * (professional insurance / legal support) all sit behind a
 * licensed-partner gate: accreditation, insurance and recruitment need
 * licensed partners (owner decision, 2026-12-06, AGENTS.md). These are
 * the typed shapes those programs will use when a real licensed partner
 * exists. There are NO partner, sponsor, job or product instances in
 * the app today — the registry in gates.ts is empty, the feature flags
 * are off, and nothing in this module invents listings, prices or fees.
 *
 * Hard rules encoded in the types:
 * - A job posting can only exist with `nurseFee: 0`. Ontario law (the
 *   Employment Protection for Foreign Nationals Act) prohibits
 *   recruiters and employers from charging foreign workers recruitment
 *   fees, and NurseVerse never charges nurses recruitment fees anywhere,
 *   disguised or otherwise.
 * - Every renderable item references a `partnerId` that must resolve to
 *   a verified LicensedPartner for that program (see gates.ts).
 * - No field carries a promise: there is no "guaranteed job / visa /
 *   licence / pass" anywhere in these models, and copy must never add
 *   one.
 */

export type PartnerProgramId = 'b2b-sponsorship' | 'jobs-board' | 'insurance-legal';

/**
 * A real organisation licensed for one program in one jurisdiction.
 * `verifiedAt` is the date NurseVerse checked the licence with the
 * issuing body; an unverified partner can never render anything.
 */
export interface LicensedPartner {
  id: string;
  legalName: string;
  program: PartnerProgramId;
  /** e.g. 'recruiter licence', 'insurance broker licence', 'law firm'. */
  licenceType: string;
  licenceNumber: string;
  /** Jurisdiction that issued the licence, e.g. 'Ontario, Canada'. */
  jurisdiction: string;
  /** ISO date the licence was verified; null = not yet verified. */
  verifiedAt: string | null;
}

/** Where a sponsor placement may appear. Sponsors pay NurseVerse; learners never pay. */
export type SponsorPlacementType =
  | 'lesson-sponsorship'
  | 'competition-sponsorship'
  | 'community-sponsorship'
  | 'cpd-program-sponsorship';

export interface SponsorPlacement {
  id: string;
  partnerId: string;
  type: SponsorPlacementType;
  /** Shown to learners exactly as written; sponsorship is always disclosed. */
  labelEn: string;
  labelAr: string;
  /** Plain-language disclosure of who paid and what they did not control. */
  disclosureEn: string;
  disclosureAr: string;
  startsAt: string; // ISO date
  endsAt: string; // ISO date
  status: 'draft' | 'active' | 'ended';
}

export type EmploymentType = 'full-time' | 'part-time' | 'contract';

/**
 * A job posting from a licensed recruitment partner or employer.
 * `nurseFee` is the literal type 0: the schema cannot represent a fee
 * charged to the nurse, in Ontario or anywhere else.
 */
export interface JobPosting {
  id: string;
  partnerId: string;
  titleEn: string;
  titleAr: string;
  employerName: string;
  country: string;
  city?: string;
  /** Care setting, e.g. 'acute hospital', 'long-term care'. */
  settingEn: string;
  settingAr: string;
  employmentType: EmploymentType;
  /** Licence/registration the role requires, stated plainly. */
  licenceRequirementEn: string;
  licenceRequirementAr: string;
  languageRequirementEn?: string;
  languageRequirementAr?: string;
  /** Always 0 — see module header. The employer/partner pays, never the nurse. */
  nurseFee: 0;
  postedAt: string; // ISO date
  expiresAt: string; // ISO date
  /** Application route owned by the licensed partner, if any. */
  applicationUrl?: string;
  status: 'draft' | 'published' | 'closed';
}

export type InsuranceLegalKind = 'professional-liability-insurance' | 'legal-support';

/**
 * Information about a licensed partner's insurance or legal-support
 * offering. Deliberately has NO price/premium field: any premium is set
 * by the licensed insurer and paid to them, and NurseVerse shows no
 * price until a real partner publishes one. NurseVerse does not sell
 * insurance and does not give legal advice.
 */
export interface InsuranceLegalInfo {
  id: string;
  partnerId: string;
  kind: InsuranceLegalKind;
  titleEn: string;
  titleAr: string;
  summaryEn: string;
  summaryAr: string;
  /** Where the cover/service applies; insurance and law are jurisdiction-specific. */
  jurisdiction: string;
  status: 'draft' | 'published' | 'withdrawn';
}

/**
 * A learner's expression of interest in a partner program. Stored on
 * this device only (see eoi.ts) — it is not sent anywhere, creates no
 * application, and promises nothing. It exists so a learner can record
 * interest locally and so demand can be counted honestly if/when a
 * licensed partner opens a program with the learner's consent.
 */
export interface ExpressionOfInterest {
  id: string;
  program: PartnerProgramId;
  name: string;
  email: string;
  countryOfResidence: string;
  targetCountry?: string;
  specialty?: string;
  yearsExperience?: number;
  message?: string;
  /** Must be true; the form cannot be saved without explicit consent. */
  consentToContact: true;
  createdAt: string; // ISO timestamp
  storage: 'on-device-only';
}
