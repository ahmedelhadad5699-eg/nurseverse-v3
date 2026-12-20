import { containsUnsafeTextControls, sanitizeUserText } from './contentSanitize';
import { validatePost, validateReply } from '../community/moderation';
import { remotePostToForumPost, remoteReplyToForumReply } from '../community/remote';

describe('sanitizeUserText', () => {
  it('strips bidi overrides, invisibles and controls', () => {
    expect(sanitizeUserText('pay\u202Eevil\u202C now')).toBe('payevil now');
    expect(sanitizeUserText('a\u200Bb\uFEFFc\u2060d\u0007e')).toBe('abcde');
    expect(sanitizeUserText('x\u061Cy\u200Ez')).toBe('xyz');
  });

  it('keeps legitimate Arabic, ZWNJ and emoji ZWJ sequences', () => {
    expect(sanitizeUserText('المريض مستقر')).toBe('المريض مستقر');
    expect(sanitizeUserText('می\u200Cخواهم')).toBe('می\u200Cخواهم');
    expect(sanitizeUserText('👩\u200D⚕️')).toBe('👩\u200D⚕️');
  });

  it('caps length, single-lines titles, normalises CRLF, tolerates junk', () => {
    expect(sanitizeUserText('a'.repeat(50), { maxLength: 10 })).toHaveLength(10);
    expect(sanitizeUserText('line1\nline2\ttab', { singleLine: true })).toBe('line1 line2 tab');
    expect(sanitizeUserText('a\r\nb\rc')).toBe('a\nb\nc');
    expect(sanitizeUserText(undefined)).toBe('');
    expect(sanitizeUserText(42)).toBe('');
    expect(sanitizeUserText(null)).toBe('');
  });

  it('containsUnsafeTextControls flags spoofing characters only', () => {
    expect(containsUnsafeTextControls('normal text نص عادي')).toBe(false);
    expect(containsUnsafeTextControls('bad\u202Etext')).toBe(true);
    expect(containsUnsafeTextControls(undefined)).toBe(false);
  });
});

describe('UGC wiring', () => {
  it('composer validation rejects bidi/control spoofing', () => {
    expect(validatePost('Title\u202E', 'body').ok).toBe(false);
    expect(validateReply('see\u200Bthis').ok).toBe(false);
    expect(validatePost('سؤال عن المريض', 'الحالة مستقرة').ok).toBe(true);
  });

  it('remote ingest sanitizes and caps server rows that bypassed the composer', () => {
    const post = remotePostToForumPost({
      id: 'p1',
      authorId: 'u1',
      mine: false,
      groupSlug: null,
      title: `T\u202E${'x'.repeat(500)}`,
      body: `B\u200B${'y'.repeat(5000)}`,
      hidden: false,
      createdAtISO: new Date().toISOString(),
      likeCount: 0,
      likedByMe: false,
      postType: 'discussion',
    });
    expect(post.title).not.toContain('\u202E');
    expect(post.title.length).toBeLessThanOrEqual(120);
    expect(post.body).not.toContain('\u200B');
    expect(post.body.length).toBeLessThanOrEqual(2000);

    const reply = remoteReplyToForumReply({
      id: 'r1',
      postId: 'p1',
      authorId: 'u1',
      mine: false,
      body: `R\u0007${'z'.repeat(3000)}`,
      hidden: false,
      createdAtISO: new Date().toISOString(),
    });
    expect(reply.body).not.toContain('\u0007');
    expect(reply.body.length).toBeLessThanOrEqual(1000);
  });
});
