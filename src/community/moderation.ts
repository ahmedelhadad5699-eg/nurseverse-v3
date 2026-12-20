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

import type { ForumPost } from '../data/types';
import { containsUnsafeTextControls } from '../security/contentSanitize';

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
  'fuck',
  'fucking',
  'shit',
  'bitch',
  'bastard',
  'asshole',
  'dickhead',
  'motherfucker',
  'whore',
  'slut',
  'nigger',
  'faggot',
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
  if (containsUnsafeTextControls(text)) {
    // Bidi overrides / invisible / control characters can make text
    // display as something it is not (trojan-source spoofing) and hide
    // content from moderation; legitimate Arabic needs none of them.
    errors.push(
      `${label} contains hidden or direction-changing characters that are not allowed. Please retype it as plain text.`,
    );
  }
  if (containsProfanity(text)) {
    errors.push(
      `${label} contains language that is not allowed in the community. Please rephrase.`,
    );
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
  /**
   * Recorded delivery proof, written only after a real server
   * round-trip. Absent on every report recorded so far — absence
   * means NOT proven sent (see reportDeliveryState below).
   */
  delivery?: ReportDeliveryProof;
}

export function isReportReason(value: unknown): value is ReportReason {
  return typeof value === 'string' && (REPORT_REASONS as readonly string[]).includes(value);
}

/** Pure helper: add/replace a report for a post (one report per post on this device). */
export function upsertReport(reports: PostReport[], report: PostReport): PostReport[] {
  return [...reports.filter((r) => r.postId !== report.postId), report];
}

/* ------------------------------------------------------------------ */
/* Local report queue: explicit delivery honesty + export              */
/*                                                                     */
/* The server report table (forum_reports, db/schema-v5.4) is written */
/* but not applied, and ForumContext records no per-report delivery   */
/* proof. So a report on this device is NEVER labelled "sent" here:   */
/* - a local-only post id cannot be sent at all ('not-sent');         */
/* - a remote post id with no recorded proof is 'delivery-unconfirmed'*/
/*   (a send may have been attempted; this device cannot prove it).   */
/* Only a future recorded proof (delivery.state === 'sent', written   */
/* after a real server round-trip) may claim delivery.                */
/* ------------------------------------------------------------------ */

export type ReportDeliveryState = 'not-sent' | 'delivery-unconfirmed' | 'sent';

export interface ReportDeliveryProof {
  state: ReportDeliveryState;
  /** ISO time of the attempt/confirmation, when recorded. */
  atISO?: string;
}

export const REPORT_REASON_AR: Record<ReportReason, string> = {
  'Spam or advertising': 'رسائل مزعجة أو إعلان',
  'Abusive or harassing': 'إساءة أو مضايقة',
  'Unsafe clinical advice': 'نصيحة سريرية غير آمنة',
  'Personal information': 'معلومات شخصية',
  Other: 'أخرى',
};

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Server rows have uuid ids; on-device posts ('user-…') do not. */
export function isRemotePostId(postId: string): boolean {
  return UUID_PATTERN.test((postId ?? '').trim());
}

/**
 * Delivery state for one report, from recorded proof only.
 * A 'sent' proof is honoured only for a remote post id with a valid
 * timestamp — anything weaker degrades to unconfirmed/not-sent.
 */
export function reportDeliveryState(report: PostReport): ReportDeliveryState {
  if (!isRemotePostId(report.postId)) return 'not-sent';
  const proof = report.delivery;
  if (
    proof?.state === 'sent' &&
    typeof proof.atISO === 'string' &&
    !Number.isNaN(Date.parse(proof.atISO))
  ) {
    return 'sent';
  }
  return 'delivery-unconfirmed';
}

export const REPORT_DELIVERY_LABEL: Record<ReportDeliveryState, { en: string; ar: string }> = {
  'not-sent': {
    en: 'Not sent — saved on this device only. No moderator has received this report.',
    ar: 'غير مُرسل — محفوظ على هذا الجهاز فقط. لم يصل هذا البلاغ إلى أي مشرف.',
  },
  'delivery-unconfirmed': {
    en: 'Delivery unconfirmed — this device has no proof a moderator received this report.',
    ar: 'التسليم غير مؤكد — لا يوجد على هذا الجهاز دليل أن مشرفاً استلم هذا البلاغ.',
  },
  sent: {
    en: 'Sent to the community server (recorded confirmation on this device).',
    ar: 'أُرسل إلى خادم المجتمع (تأكيد مسجل على هذا الجهاز).',
  },
};

export type ReportQueueStatus = 'open' | 'dismissed' | 'kept-hidden';

export interface ReportQueueItem {
  postId: string;
  /** Real title/author when the post is still on this device. */
  postTitle: string;
  author: string;
  postOnDevice: boolean;
  reason: ReportReason;
  reasonAr: string;
  reportedAtISO: string;
  status: ReportQueueStatus;
  hidden: boolean;
  delivery: ReportDeliveryState;
  deliveryLabelEn: string;
  deliveryLabelAr: string;
}

/**
 * The on-device moderation queue, newest first, one item per post
 * (latest report wins). Invalid rows are dropped, never repaired
 * into fake reports. Post bodies are deliberately not carried into
 * the queue/export (they may contain sensitive clinical detail).
 */
export function buildReportQueue(
  reports: PostReport[],
  posts: ForumPost[],
  hiddenPostIds: string[],
  statusByPostId: Record<string, ReportQueueStatus>,
): ReportQueueItem[] {
  const byId = new Map(posts.map((p) => [p.id, p]));
  const latest = new Map<string, PostReport>();
  for (const report of reports ?? []) {
    if (!report || typeof report.postId !== 'string' || !report.postId) continue;
    if (!isReportReason(report.reason)) continue;
    if (
      typeof report.reportedAtISO !== 'string' ||
      Number.isNaN(Date.parse(report.reportedAtISO))
    ) {
      continue;
    }
    const prev = latest.get(report.postId);
    if (!prev || report.reportedAtISO >= prev.reportedAtISO) latest.set(report.postId, report);
  }
  return Array.from(latest.values())
    .sort((a, b) => b.reportedAtISO.localeCompare(a.reportedAtISO))
    .map((report) => {
      const post = byId.get(report.postId);
      const delivery = reportDeliveryState(report);
      const status = statusByPostId?.[report.postId];
      return {
        postId: report.postId,
        postTitle: post?.title ?? '(post no longer on this device)',
        author: post?.author ?? 'Unknown',
        postOnDevice: Boolean(post),
        reason: report.reason,
        reasonAr: REPORT_REASON_AR[report.reason],
        reportedAtISO: report.reportedAtISO,
        status: status === 'dismissed' || status === 'kept-hidden' ? status : 'open',
        hidden: (hiddenPostIds ?? []).includes(report.postId),
        delivery,
        deliveryLabelEn: REPORT_DELIVERY_LABEL[delivery].en,
        deliveryLabelAr: REPORT_DELIVERY_LABEL[delivery].ar,
      };
    });
}

export interface ReportQueueSummary {
  total: number;
  open: number;
  keptHidden: number;
  dismissed: number;
  notSent: number;
  deliveryUnconfirmed: number;
  sent: number;
  hidden: number;
  postMissing: number;
}

export function summarizeReportQueue(queue: ReportQueueItem[]): ReportQueueSummary {
  const summary: ReportQueueSummary = {
    total: queue.length,
    open: 0,
    keptHidden: 0,
    dismissed: 0,
    notSent: 0,
    deliveryUnconfirmed: 0,
    sent: 0,
    hidden: 0,
    postMissing: 0,
  };
  for (const item of queue) {
    if (item.status === 'open') summary.open += 1;
    if (item.status === 'kept-hidden') summary.keptHidden += 1;
    if (item.status === 'dismissed') summary.dismissed += 1;
    if (item.delivery === 'not-sent') summary.notSent += 1;
    if (item.delivery === 'delivery-unconfirmed') summary.deliveryUnconfirmed += 1;
    if (item.delivery === 'sent') summary.sent += 1;
    if (item.hidden) summary.hidden += 1;
    if (!item.postOnDevice) summary.postMissing += 1;
  }
  return summary;
}

export interface ReportQueueExport {
  app: 'NurseVerse V3';
  kind: 'community-report-queue';
  exportedAtISO: string;
  noteEn: string;
  noteAr: string;
  summary: ReportQueueSummary;
  reports: ReportQueueItem[];
}

/**
 * Export document for the local queue — the honest hand-off path
 * while no server report table receives these: the learner can save
 * or share this file themselves. It states plainly that exporting is
 * not sending, and excludes post bodies.
 */
export function buildReportQueueExport(
  queue: ReportQueueItem[],
  exportedAtISO: string = new Date().toISOString(),
): ReportQueueExport {
  const valid = Number.isNaN(Date.parse(exportedAtISO)) ? new Date().toISOString() : exportedAtISO;
  return {
    app: 'NurseVerse V3',
    kind: 'community-report-queue',
    exportedAtISO: valid,
    noteEn:
      'Reports recorded on this device. Exporting this file does not send it anywhere. ' +
      'Items marked not-sent or delivery-unconfirmed have not been proven received by a moderator. ' +
      'Post bodies are excluded on purpose.',
    noteAr:
      'بلاغات مسجلة على هذا الجهاز. تصدير هذا الملف لا يرسله إلى أي مكان. ' +
      'العناصر غير المُرسلة أو غير المؤكدة التسليم لم يثبت استلام مشرف لها. نصوص المنشورات مستبعدة عمداً.',
    summary: summarizeReportQueue(queue),
    reports: queue,
  };
}

export function reportQueueExportFilename(now: Date = new Date()): string {
  const valid = Number.isFinite(now.getTime()) ? now : new Date();
  return `nurseverse-report-queue-${valid.toISOString().slice(0, 10)}.json`;
}
