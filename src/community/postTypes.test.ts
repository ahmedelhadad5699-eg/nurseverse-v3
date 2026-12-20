/**
 * v97 post types: pure-logic contract — labels for all six types,
 * poll validation limits (mirroring db/schema-v5.9), percentages from
 * real counts only, the de-identified clinical-case scaffold, type
 * derivation from the pre-migration `type:` tag, and feed filtering.
 */
import {
  CLINICAL_CASE_WARNING_AR,
  POST_TYPES,
  POST_TYPE_META,
  clinicalCaseTemplate,
  derivePostType,
  filterPostsByType,
  isPostType,
  pollResults,
  pollTotalVotes,
  postTypeTag,
  validatePollOptions,
  visibleTags,
} from './postTypes';

describe('post type metadata', () => {
  it('covers exactly the six types with Arabic + English labels and icons', () => {
    expect(POST_TYPES).toEqual([
      'discussion',
      'clinical_case',
      'question',
      'poll',
      'study',
      'announcement',
    ]);
    for (const type of POST_TYPES) {
      const meta = POST_TYPE_META[type];
      expect(meta.type).toBe(type);
      expect(meta.labelAr.length).toBeGreaterThan(0);
      expect(meta.labelEn.length).toBeGreaterThan(0);
      expect(meta.icon.length).toBeGreaterThan(0);
    }
    expect(POST_TYPE_META.poll.labelAr).toBe('استطلاع');
    expect(POST_TYPE_META.clinical_case.labelAr).toBe('حالة إكلينيكية');
  });

  it('isPostType rejects anything outside the list', () => {
    expect(isPostType('poll')).toBe(true);
    expect(isPostType('Poll')).toBe(false);
    expect(isPostType('')).toBe(false);
    expect(isPostType(undefined)).toBe(false);
    expect(isPostType(3)).toBe(false);
  });
});

describe('derivePostType (pre-migration tag fallback)', () => {
  it('reads the type: tag other clients receive before post_type exists', () => {
    expect(derivePostType({ tags: ['NCLEX', postTypeTag('poll')] })).toBe('poll');
    expect(derivePostType(['type:clinical_case'])).toBe('clinical_case');
    expect(derivePostType({ tags: ['type:question'] })).toBe('question');
  });

  it('prefers local extras, then a real post_type, then the tag', () => {
    expect(derivePostType({ tags: ['type:poll'] }, 'study')).toBe('study');
    expect(derivePostType({ tags: ['type:poll'], post_type: 'question' })).toBe('question');
    expect(derivePostType({ tags: ['type:poll'], postType: 'announcement' })).toBe('announcement');
  });

  it('defaults unknown/missing to discussion (every pre-v97 post)', () => {
    expect(derivePostType({ tags: ['NCLEX'] })).toBe('discussion');
    expect(derivePostType({ tags: ['type:bogus'] })).toBe('discussion');
    expect(derivePostType(null)).toBe('discussion');
    expect(derivePostType(undefined)).toBe('discussion');
    expect(derivePostType({})).toBe('discussion');
  });

  it('visibleTags hides only the internal type encoding', () => {
    expect(visibleTags(['NCLEX', 'type:poll', 'specialty:icu'])).toEqual([
      'NCLEX',
      'specialty:icu',
    ]);
    expect(visibleTags(undefined)).toEqual([]);
  });
});

describe('validatePollOptions', () => {
  it('accepts 2–6 unique non-empty options and trims them', () => {
    const result = validatePollOptions(['  نعم ', 'لا', 'أحياناً']);
    expect(result.ok).toBe(true);
    expect(result.errors).toEqual([]);
    expect(result.options).toEqual(['نعم', 'لا', 'أحياناً']);
    expect(validatePollOptions(['a', 'b', 'c', 'd', 'e', 'f']).ok).toBe(true);
  });

  it('rejects fewer than 2 or more than 6 options, in Arabic', () => {
    expect(validatePollOptions(['واحد']).ok).toBe(false);
    expect(validatePollOptions([]).ok).toBe(false);
    expect(validatePollOptions(undefined).ok).toBe(false);
    const tooMany = validatePollOptions(['1', '2', '3', '4', '5', '6', '7']);
    expect(tooMany.ok).toBe(false);
    expect(tooMany.errors.join(' ')).toMatch(/الاستطلاع/);
  });

  it('rejects empty, duplicate (case-insensitive) and over-80-char options', () => {
    expect(validatePollOptions(['نعم', '  ']).ok).toBe(false);
    expect(validatePollOptions(['Yes', 'yes']).ok).toBe(false);
    expect(validatePollOptions(['نعم', 'نعم']).ok).toBe(false);
    expect(validatePollOptions(['x'.repeat(80), 'y']).ok).toBe(true);
    expect(validatePollOptions(['x'.repeat(81), 'y']).ok).toBe(false);
  });
});

describe('pollResults — real counts only', () => {
  it('computes percentages from array and record vote shapes', () => {
    expect(pollResults(['نعم', 'لا'], [3, 1])).toEqual([
      { label: 'نعم', votes: 3, percent: 75 },
      { label: 'لا', votes: 1, percent: 25 },
    ]);
    const fromRecord = pollResults(['أ', 'ب', 'ج'], { 0: 1, 2: 2 });
    expect(fromRecord.map((r) => r.percent)).toEqual([33.3, 0, 66.7]);
    expect(pollTotalVotes(fromRecord)).toBe(3);
  });

  it('zero votes means zero percent — never an invented split', () => {
    expect(pollResults(['أ', 'ب'], [])).toEqual([
      { label: 'أ', votes: 0, percent: 0 },
      { label: 'ب', votes: 0, percent: 0 },
    ]);
    expect(pollResults(['أ', 'ب'], undefined).every((r) => r.percent === 0)).toBe(true);
    // Corrupt counts are not trusted into a fake result.
    expect(pollResults(['أ', 'ب'], [-5, Number.NaN]).every((r) => r.votes === 0)).toBe(true);
  });

  it('accepts option objects (remote poll rows)', () => {
    expect(pollResults([{ label: 'IV' }, { label: 'IM' }], [1, 0])[0]).toEqual({
      label: 'IV',
      votes: 1,
      percent: 100,
    });
  });
});

describe('clinicalCaseTemplate', () => {
  it('carries the de-identification warning and assessment scaffold', () => {
    const template = clinicalCaseTemplate();
    expect(template).toContain(CLINICAL_CASE_WARNING_AR);
    expect(template).toMatch(/لا اسم/);
    expect(template).toMatch(/ABCDE/);
    expect(template).toMatch(/سؤالي للمجتمع/);
  });
});

describe('filterPostsByType', () => {
  const posts = [
    { id: '1', tags: ['NCLEX'] },
    { id: '2', tags: ['type:poll'] },
    { id: '3', tags: ['type:clinical_case', 'ICU'] },
    { id: '4', tags: [] },
  ];

  it('all returns everything; a type returns only its posts', () => {
    expect(filterPostsByType(posts, 'all')).toHaveLength(4);
    expect(filterPostsByType(posts, 'poll').map((p) => p.id)).toEqual(['2']);
    expect(filterPostsByType(posts, 'discussion').map((p) => p.id)).toEqual(['1', '4']);
    expect(filterPostsByType(posts, 'study')).toEqual([]);
  });

  it('local extras type wins over the tag (on-device posts)', () => {
    const extras = { '4': { postType: 'question' } };
    expect(filterPostsByType(posts, 'question', extras).map((p) => p.id)).toEqual(['4']);
    expect(filterPostsByType(posts, 'discussion', extras).map((p) => p.id)).toEqual(['1']);
  });
});
