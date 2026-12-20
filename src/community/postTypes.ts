/**
 * NurseVerse V3 — Community post types + polls + clinical-case template (v97).
 *
 * Beyond a generic social feed, nurses post in recognisable shapes:
 * a discussion, a de-identified clinical case, a question, a real poll,
 * study material, or an announcement. This module is pure logic only —
 * no storage, no network — so validation, percentages and filtering are
 * unit-testable and shared by the composer, the feed, PostCard and the
 * remote sync client.
 *
 * Honesty rules:
 * - Poll percentages are computed ONLY from vote counts handed in by the
 *   caller (real server rows, or this device's own recorded vote). This
 *   module never invents a count: zero votes in, zero percent out.
 * - The clinical-case template carries a de-identification warning:
 *   no patient names, record numbers, dates or other identifiers.
 *
 * Pre-migration resilience (db/schema-v5.9-post-types-polls.sql is NOT
 * applied yet): a non-discussion type is also encoded as a `type:<type>`
 * tag in forum_posts.tags, which already exists server-side, so other
 * clients can derive the type before the post_type column exists.
 * derivePostType() reads that tag (and a real post_type when present).
 */

export type PostType =
  'discussion' | 'clinical_case' | 'question' | 'poll' | 'study' | 'announcement';

export const POST_TYPES: readonly PostType[] = [
  'discussion',
  'clinical_case',
  'question',
  'poll',
  'study',
  'announcement',
];

export interface PostTypeMeta {
  type: PostType;
  labelAr: string;
  labelEn: string;
  /** Ionicons glyph name (rendered by ForumScreen/PostCard). */
  icon: string;
}

export const POST_TYPE_META: Record<PostType, PostTypeMeta> = {
  discussion: {
    type: 'discussion',
    labelAr: 'نقاش',
    labelEn: 'Discussion',
    icon: 'chatbubbles-outline',
  },
  clinical_case: {
    type: 'clinical_case',
    labelAr: 'حالة إكلينيكية',
    labelEn: 'Clinical case',
    icon: 'pulse-outline',
  },
  question: { type: 'question', labelAr: 'سؤال', labelEn: 'Question', icon: 'help-circle-outline' },
  poll: { type: 'poll', labelAr: 'استطلاع', labelEn: 'Poll', icon: 'bar-chart-outline' },
  study: { type: 'study', labelAr: 'مذاكرة', labelEn: 'Study', icon: 'book-outline' },
  announcement: {
    type: 'announcement',
    labelAr: 'إعلان',
    labelEn: 'Announcement',
    icon: 'megaphone-outline',
  },
};

export function isPostType(value: unknown): value is PostType {
  return typeof value === 'string' && (POST_TYPES as readonly string[]).includes(value);
}

/** Tag encoding that travels in the existing forum_posts.tags column. */
export const POST_TYPE_TAG_PREFIX = 'type:';

export function postTypeTag(type: PostType): string {
  return `${POST_TYPE_TAG_PREFIX}${type}`;
}

export function isPostTypeTag(tag: unknown): boolean {
  return (
    typeof tag === 'string' &&
    tag.trim().toLowerCase().startsWith(POST_TYPE_TAG_PREFIX) &&
    isPostType(tag.trim().toLowerCase().slice(POST_TYPE_TAG_PREFIX.length))
  );
}

interface PostTypeSource {
  tags?: readonly string[] | null;
  /** Server column (post-migration) or RemoteForumPost.postType. */
  postType?: unknown;
  post_type?: unknown;
}

/**
 * Derive a post's type from whatever is available, most authoritative
 * first: an explicit local-extras type, then a real post_type value,
 * then the `type:<type>` tag. Anything unknown is a plain discussion —
 * the historical default for every post written before v97.
 */
export function derivePostType(
  post: PostTypeSource | readonly string[] | null | undefined,
  extrasPostType?: unknown,
): PostType {
  if (isPostType(extrasPostType)) return extrasPostType;
  if (!post) return 'discussion';
  let tags: readonly string[];
  if (Array.isArray(post)) {
    tags = post as readonly string[];
  } else {
    const source = post as PostTypeSource;
    if (isPostType(source.postType)) return source.postType;
    if (isPostType(source.post_type)) return source.post_type;
    tags = source.tags ?? [];
  }
  for (const tag of tags) {
    if (typeof tag !== 'string') continue;
    const clean = tag.trim().toLowerCase();
    if (clean.startsWith(POST_TYPE_TAG_PREFIX)) {
      const candidate = clean.slice(POST_TYPE_TAG_PREFIX.length);
      if (isPostType(candidate)) return candidate;
    }
  }
  return 'discussion';
}

/** Tags with the internal type encoding removed (for display/topics). */
export function visibleTags(tags: readonly string[] | null | undefined): string[] {
  return (tags ?? []).filter((tag) => !isPostTypeTag(tag));
}

/* ------------------------------------------------------------------ */
/* Polls                                                               */
/* ------------------------------------------------------------------ */

export const POLL_OPTIONS_MIN = 2;
export const POLL_OPTIONS_MAX = 6;
export const POLL_OPTION_MAX_LENGTH = 80;

export interface PollValidation {
  ok: boolean;
  /** Arabic, user-facing — the composer shows these verbatim. */
  errors: string[];
  /** Trimmed options (only meaningful when ok). */
  options: string[];
}

/**
 * A real poll needs 2–6 distinct, non-empty options of at most 80
 * characters each — the same limits db/schema-v5.9 enforces server-side,
 * so the client never sends a row the server must refuse.
 */
export function validatePollOptions(
  rawOptions: readonly string[] | null | undefined,
): PollValidation {
  const options = (rawOptions ?? []).map((option) => (option ?? '').trim());
  const errors: string[] = [];
  if (options.length < POLL_OPTIONS_MIN || options.length > POLL_OPTIONS_MAX) {
    errors.push(`الاستطلاع يحتاج من ${POLL_OPTIONS_MIN} إلى ${POLL_OPTIONS_MAX} اختيارات.`);
  }
  if (options.some((option) => option.length === 0)) {
    errors.push('كل اختيار في الاستطلاع لازم يكون مكتوباً — لا تترك اختياراً فارغاً.');
  }
  if (options.some((option) => option.length > POLL_OPTION_MAX_LENGTH)) {
    errors.push(`كل اختيار في الاستطلاع بحد أقصى ${POLL_OPTION_MAX_LENGTH} حرفاً.`);
  }
  const seen = new Set<string>();
  let duplicate = false;
  for (const option of options) {
    const key = option.toLowerCase();
    if (key && seen.has(key)) duplicate = true;
    seen.add(key);
  }
  if (duplicate) errors.push('اختيارات الاستطلاع لازم تكون مختلفة — فيه اختيار مكرر.');
  return { ok: errors.length === 0, errors, options };
}

export interface PollResult {
  label: string;
  votes: number;
  /** 0–100, one decimal. 0 when nobody has voted — never invented. */
  percent: number;
}

/**
 * Percentages from real counts only. `votes` is either an array aligned
 * with `options` or a record keyed by option index (the local-extras
 * shape). Negative/non-finite counts are treated as 0, not trusted.
 */
export function pollResults(
  options: readonly (string | { label: string })[],
  votes: readonly number[] | Record<number, number> | null | undefined,
): PollResult[] {
  const counts = options.map((_, index) => {
    const raw = Array.isArray(votes) ? votes[index] : votes?.[index];
    return typeof raw === 'number' && Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 0;
  });
  const total = counts.reduce((sum, count) => sum + count, 0);
  return options.map((option, index) => ({
    label: typeof option === 'string' ? option : option.label,
    votes: counts[index],
    percent: total > 0 ? Math.round((counts[index] / total) * 1000) / 10 : 0,
  }));
}

export function pollTotalVotes(results: readonly PollResult[]): number {
  return results.reduce((sum, result) => sum + result.votes, 0);
}

/* ------------------------------------------------------------------ */
/* Clinical-case template                                              */
/* ------------------------------------------------------------------ */

export const CLINICAL_CASE_WARNING_AR =
  'تنبيه خصوصية: لا تكتب أي بيانات تعرّف بالمريض — لا اسم، لا رقم ملف، لا تاريخ دخول، لا صورة بها بيانات. غيّر أي تفاصيل نادرة قد تدل على الشخص.';

/**
 * Body scaffold for a de-identified clinical case. The warning is part
 * of the scaffold itself so it survives into the published post unless
 * the author deliberately deletes it, and the sections prompt for the
 * assessment/intervention/outcome shape nurses actually discuss.
 */
export function clinicalCaseTemplate(): string {
  return [
    `⚠️ ${CLINICAL_CASE_WARNING_AR}`,
    '',
    'الحالة باختصار (العمر التقريبي والجنس فقط):',
    '…',
    '',
    'الشكوى الرئيسية وبدايتها:',
    '…',
    '',
    'العلامات الحيوية والتقييم (ABCDE):',
    '…',
    '',
    'الفحوصات والأدوية ذات الصلة:',
    '…',
    '',
    'ما تم عمله حتى الآن:',
    '…',
    '',
    'سؤالي للمجتمع:',
    '…',
  ].join('\n');
}

/* ------------------------------------------------------------------ */
/* Feed filtering                                                      */
/* ------------------------------------------------------------------ */

export type PostTypeFilter = PostType | 'all';

/**
 * Filter posts by type. `extrasById` (ForumContext.postExtras) wins over
 * the tag encoding for posts whose type only exists on this device.
 */
export function filterPostsByType<T extends PostTypeSource & { id?: string }>(
  posts: readonly T[],
  filter: PostTypeFilter,
  extrasById?: Record<string, { postType?: unknown } | undefined>,
): T[] {
  if (filter === 'all') return [...posts];
  return posts.filter(
    (post) =>
      derivePostType(post, post.id ? extrasById?.[post.id]?.postType : undefined) === filter,
  );
}
