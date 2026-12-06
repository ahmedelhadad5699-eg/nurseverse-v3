/**
 * NurseVerse V3 — community moderation basics (Phase 3, goal 5).
 *
 * Pure, React-free validation used by ForumContext before anything is
 * stored. This is a first line of defence on the device only: it is NOT
 * a substitute for server-side moderation. The matching server rules
 * (length checks, report table, hidden flag) live in
 * db/schema-v5.4-community-competitions.sql, which Ahmed applies
 * manually; posts sync only when signed in and that backend is on,
 * otherwise they stay on this device.
 */

export const POST_TITLE_MAX = 120;
export const POST_BODY_MAX = 2000;
export const REPLY_BODY_MAX = 1000;
export const MAX_LINKS_PER_POST = 3;

export interface ValidationResult {
  ok: boolean;
  errors: string[];
}

/**
 * Small, explicit profanity list (English + Arabic). Deliberately short
 * and unambiguous: clinical terms must never be blocked, so words with a
 * legitimate nursing meaning are not listed. Matching is whole-word for
 * Latin script and substring for Arabic script (Arabic has no reliable
 * word-boundary regex in JS engines).
 */
const PROFANITY_EN = [
  'fuck', 'fucking', 'shit', 'bitch', 'bastard', 'asshole', 'dickhead',
  'motherfucker', 'whore', 'slut', 'nigger', 'faggot',
];
const PROFANITY_AR = ['كس أمك', 'ابن الشرموطة', 'شرموطة', 'عرص', 'خول', 'منيك'];

function normalize(text: string): string {
  // Collapse common leetspeak / separator tricks: f.u.c.k, sh1t, etc.
  return text
    .toLowerCase()
    .replace(/[0]/g, 'o')
    .replace(/[1!|]/g, 'i')
    .replace(/[3]/g, 'e')
    .replace(/[4@]/g, 'a')
    .replace(/[5$]/g, 's')
    .replace(/[7]/g, 't');
}

export function containsProfanity(text: string): boolean {
  if (!text) return false;
  const normalized = normalize(text);
  // Whole-word match on the normalized text, plus a separator-stripped
  // pass so "f u c k" / "f.u.c.k" are caught without flagging
  // innocent words that merely contain a listed substring.
  const words = normalized.split(/[^a-z]+/).filter(Boolean);
  const joined = words.join('');
  for (const word of PROFANITY_EN) {
    if (words.includes(word)) return true;
    if (joined.includes(word) && words.some((w) => w.length <= 2)) return true;
  }
  return PROFANITY_AR.some((phrase) => text.includes(phrase));
}

export function countLinks(text: string): number {
  const matches = text.match(/https?:\/\/|www\./gi);
  return matches ? matches.length : 0;
}

function checkCommon(text: string, label: string, max: number, errors: string[]): void {
  if (text.trim().length === 0) {
    errors.push(`${label} is required.`);
    return;
  }
  if (text.trim().length > max) {
    errors.push(`${label} must be ${max} characters or fewer (currently ${text.trim().length}).`);
  }
  if (containsProfanity(text)) {
    errors.push(`${label} contains language that is not allowed in the community. Please rephrase.`);
  }
}

/** Validate a new forum post. Empty/whitespace, over-limit, profane or link-spam posts fail. */
export function validatePost(title: string, body: string): ValidationResult {
  const errors: string[] = [];
  checkCommon(title ?? '', 'Title', POST_TITLE_MAX, errors);
  checkCommon(body ?? '', 'Post body', POST_BODY_MAX, errors);
  if (body && countLinks(body) > MAX_LINKS_PER_POST) {
    errors.push(`Post body may contain at most ${MAX_LINKS_PER_POST} links.`);
  }
  return { ok: errors.length === 0, errors };
}

/** Validate a reply body. */
export function validateReply(body: string): ValidationResult {
  const errors: string[] = [];
  checkCommon(body ?? '', 'Reply', REPLY_BODY_MAX, errors);
  if (body && countLinks(body) > MAX_LINKS_PER_POST) {
    errors.push(`Reply may contain at most ${MAX_LINKS_PER_POST} links.`);
  }
  return { ok: errors.length === 0, errors };
}

export const REPORT_REASONS = [
  'Spam or advertising',
  'Abusive or harassing',
  'Unsafe clinical advice',
  'Personal information',
  'Other',
] as const;

export type ReportReason = (typeof REPORT_REASONS)[number];

export interface PostReport {
  postId: string;
  reason: ReportReason;
  /** ISO timestamp the report was recorded on this device. */
  reportedAtISO: string;
}

export function isReportReason(value: unknown): value is ReportReason {
  return typeof value === 'string' && (REPORT_REASONS as readonly string[]).includes(value);
}

/** Pure helper: add/replace a report for a post (one report per post on this device). */
export function upsertReport(reports: PostReport[], report: PostReport): PostReport[] {
  return [...reports.filter((r) => r.postId !== report.postId), report];
}
