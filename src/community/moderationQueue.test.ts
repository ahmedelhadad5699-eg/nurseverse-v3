/**
 * Local report queue honesty: a report is never labelled "sent"
 * without recorded proof; export states that exporting is not sending
 * and excludes post bodies.
 */
import type { ForumPost } from '../data/types';
import {
  buildReportQueue,
  buildReportQueueExport,
  reportDeliveryState,
  reportQueueExportFilename,
  summarizeReportQueue,
  type PostReport,
} from './moderation';

const REMOTE_ID = '123e4567-e89b-12d3-a456-426614174000';

const post = (overrides: Partial<ForumPost> = {}): ForumPost => ({
  id: 'user-1',
  author: 'Mona Adel',
  role: 'Nurse',
  timeAgo: 'Just now',
  title: 'Reported title',
  body: 'Sensitive body that must not be exported',
  likes: 0,
  comments: 0,
  tags: [],
  ...overrides,
});

const report = (overrides: Partial<PostReport> = {}): PostReport => ({
  postId: 'user-1',
  reason: 'Spam or advertising',
  reportedAtISO: '2026-12-11T09:00:00.000Z',
  ...overrides,
});

describe('reportDeliveryState', () => {
  it('local-only posts are explicitly not sent', () => {
    expect(reportDeliveryState(report())).toBe('not-sent');
    expect(
      reportDeliveryState(
        report({ delivery: { state: 'sent', atISO: '2026-12-11T09:05:00.000Z' } }),
      ),
    ).toBe('not-sent');
  });

  it('remote posts without recorded proof are delivery-unconfirmed, never sent', () => {
    expect(reportDeliveryState(report({ postId: REMOTE_ID }))).toBe('delivery-unconfirmed');
    expect(reportDeliveryState(report({ postId: REMOTE_ID, delivery: { state: 'sent' } }))).toBe(
      'delivery-unconfirmed',
    );
    expect(
      reportDeliveryState(
        report({ postId: REMOTE_ID, delivery: { state: 'sent', atISO: 'not-a-date' } }),
      ),
    ).toBe('delivery-unconfirmed');
  });

  it('only a remote post with a timestamped sent proof counts as sent', () => {
    expect(
      reportDeliveryState(
        report({
          postId: REMOTE_ID,
          delivery: { state: 'sent', atISO: '2026-12-11T09:05:00.000Z' },
        }),
      ),
    ).toBe('sent');
  });
});

describe('buildReportQueue', () => {
  it('joins real posts, newest first, latest report per post wins, junk dropped', () => {
    const queue = buildReportQueue(
      [
        report({ reportedAtISO: '2026-12-11T08:00:00.000Z', reason: 'Other' }),
        report({ reportedAtISO: '2026-12-11T10:00:00.000Z', reason: 'Personal information' }),
        report({ postId: REMOTE_ID, reportedAtISO: '2026-12-11T09:00:00.000Z' }),
        report({ postId: 'gone', reportedAtISO: '2026-12-11T07:00:00.000Z' }),
        {
          postId: 'bad',
          reason: 'Nope',
          reportedAtISO: '2026-12-11T11:00:00.000Z',
        } as unknown as PostReport,
        report({ postId: 'bad-date', reportedAtISO: 'yesterday' }),
      ],
      [post(), post({ id: REMOTE_ID, title: 'Remote title' })],
      ['user-1'],
      { [REMOTE_ID]: 'kept-hidden' },
    );
    expect(queue.map((q) => q.postId)).toEqual(['user-1', REMOTE_ID, 'gone']);
    expect(queue[0]).toMatchObject({
      postTitle: 'Reported title',
      author: 'Mona Adel',
      reason: 'Personal information',
      status: 'open',
      hidden: true,
      delivery: 'not-sent',
      postOnDevice: true,
    });
    expect(queue[0].deliveryLabelEn).toMatch(/Not sent/);
    expect(queue[1]).toMatchObject({ status: 'kept-hidden', delivery: 'delivery-unconfirmed' });
    expect(queue[2]).toMatchObject({ postOnDevice: false, author: 'Unknown' });
    expect(summarizeReportQueue(queue)).toEqual({
      total: 3,
      open: 2,
      keptHidden: 1,
      dismissed: 0,
      notSent: 2,
      deliveryUnconfirmed: 1,
      sent: 0,
      hidden: 1,
      postMissing: 1,
    });
  });

  it('empty queue summarizes to zeros', () => {
    expect(buildReportQueue([], [], [], {})).toEqual([]);
    expect(summarizeReportQueue([]).total).toBe(0);
  });
});

describe('report queue export', () => {
  it('states exporting is not sending and excludes post bodies', () => {
    const queue = buildReportQueue([report()], [post()], ['user-1'], {});
    const doc = buildReportQueueExport(queue, '2026-12-11T12:00:00.000Z');
    expect(doc.kind).toBe('community-report-queue');
    expect(doc.noteEn).toMatch(/does not send/i);
    expect(doc.summary).toMatchObject({ total: 1, notSent: 1, sent: 0 });
    expect(JSON.stringify(doc)).not.toContain('Sensitive body');
    expect(reportQueueExportFilename(new Date('2026-12-11T12:00:00Z'))).toBe(
      'nurseverse-report-queue-2026-12-11.json',
    );
    expect(reportQueueExportFilename(new Date('not-a-date'))).toMatch(
      /^nurseverse-report-queue-\d{4}-\d{2}-\d{2}\.json$/,
    );
  });
});
