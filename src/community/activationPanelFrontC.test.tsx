/**
 * Front C panel surfaces: mentions, reputation/badges and the honest
 * report queue render from seeded REAL local forum data only.
 */
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import React from 'react';
import { Pressable, Text, TouchableOpacity } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled type declarations.
import TestRenderer from 'react-test-renderer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ActivationPanel from './ActivationPanel';
import { ForumProvider, FORUM_STORAGE_KEY } from '../state/ForumContext';
import { MENTION_READ_STORAGE_KEY } from './reputation';

const SEEDED = {
  userPosts: [
    {
      id: 'user-mona-1',
      author: 'Mona Adel',
      role: 'Nurse',
      timeAgo: 'Just now',
      title: 'PEEP weaning question',
      body: '@Ahmed Hassan how do you wean PEEP safely?',
      likes: 0,
      comments: 0,
      tags: [],
      mine: false,
    },
    {
      id: 'user-me-1',
      author: 'Ahmed Hassan',
      role: 'Member',
      timeAgo: 'Just now',
      title: 'My NCLEX plan',
      body: 'Thirty questions a day.',
      likes: 3,
      comments: 0,
      tags: [],
      mine: true,
    },
    {
      id: 'user-spam-1',
      author: 'Promo Bot',
      role: 'Member',
      timeAgo: 'Just now',
      title: 'Buy followers now',
      body: 'Spam body',
      likes: 0,
      comments: 0,
      tags: [],
      mine: false,
    },
  ],
  replies: {
    'user-me-1': [
      {
        id: 'r1',
        author: 'Mona Adel',
        body: 'Good plan, @Ahmed Hassan',
        timeAgo: 'Just now',
        likes: 0,
        mine: false,
      },
    ],
  },
  likedPostIds: [],
  joinedGroupIds: ['specialty:icu'],
  hiddenPostIds: ['user-spam-1'],
  reports: [
    {
      postId: 'user-spam-1',
      reason: 'Spam or advertising',
      reportedAtISO: '2026-12-11T09:00:00.000Z',
    },
  ],
  moderationStatus: {},
};

function allText(root: {
  findAllByType: (t: unknown) => Array<{ props: { children?: unknown } }>;
}): string {
  const out: string[] = [];
  const walk = (node: unknown): void => {
    if (typeof node === 'string' || typeof node === 'number') out.push(String(node));
    else if (Array.isArray(node)) node.forEach(walk);
    else if (node && typeof node === 'object') {
      const props = (node as { props?: { children?: unknown } }).props;
      if (props && 'children' in props) walk(props.children);
    }
  };
  for (const textNode of root.findAllByType(Text)) walk(textNode.props.children);
  return out.join(' ').replace(/\s+/g, ' ');
}

async function renderPanel() {
  await AsyncStorage.clear();
  await AsyncStorage.setItem(FORUM_STORAGE_KEY, JSON.stringify(SEEDED));
  let renderer: TestRenderer.ReactTestRenderer | null = null;
  await TestRenderer.act(async () => {
    renderer = TestRenderer.create(
      <ForumProvider>
        <ActivationPanel
          profile={{ name: 'Ahmed Hassan', country: 'Egypt' }}
          myPostCount={1}
          joinedGroupCount={1}
          followedCount={0}
          followableMemberCount={1}
          groups={[]}
          activityDays={[]}
          quizAttemptDatesISO={[]}
          onOpenProfile={() => undefined}
          onOpenForum={() => undefined}
          onToggleJoinGroup={() => undefined}
        />
      </ForumProvider>,
    );
  });
  await TestRenderer.act(async () => {});
  return renderer!;
}

describe('ActivationPanel Front C surfaces', () => {
  it('shows real mentions, reputation/badges and a not-sent report queue', async () => {
    const r = await renderPanel();
    const text = allText(r.root);
    // Mentions: post + reply from Mona Adel, both unread.
    expect(text).toMatch(/Mentions of you\s+—\s+2 unread/);
    expect(text).toMatch(/Mona Adel\s+mentioned you in a\s+post/);
    expect(text).toMatch(/Mona Adel\s+mentioned you in a\s+reply/);
    // Reputation from seeded+default real local activity = 39 (breakdown rendered).
    expect(text).toMatch(/Your community reputation —\s+39\s+points/);
    expect(text).toMatch(/First Post — earned/);
    expect(text).toMatch(/no rank or leaderboard/i);
    // Report queue: explicit not-sent honesty, never "sent to moderators".
    expect(text).toMatch(/Your report queue —\s+1\s+report\s+on this device/);
    expect(text).toMatch(/1 not sent/);
    expect(text).toMatch(/Not sent — saved on this device only/);
    expect(text).toMatch(/Export report queue/);
    expect(text).not.toMatch(/sent to moderators/i);

    // Mark all mentions read persists under the registered key.
    const target = r.root
      .findAllByType(TouchableOpacity)
      .concat(r.root.findAllByType(Pressable))
      .find((node: { props: Record<string, unknown> }) =>
        String(node.props.accessibilityLabel ?? '').includes('Mark all mentions'),
      );
    expect(target).toBeTruthy();
    await TestRenderer.act(async () => {
      (target.props.onPress as () => void)();
    });
    const stored = JSON.parse((await AsyncStorage.getItem(MENTION_READ_STORAGE_KEY)) as string);
    expect(stored).toEqual(
      expect.arrayContaining(['mention:post:user-mona-1', 'mention:reply:user-me-1:r1']),
    );
    expect(allText(r.root)).not.toMatch(/2 unread/);
    await TestRenderer.act(async () => {
      r.unmount();
    });
    await TestRenderer.act(async () => {
      await new Promise((res) => setTimeout(res, 100));
    });
  });
});
