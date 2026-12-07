/**
 * Facebook-like forum: render + interaction test over seeded REAL
 * local data (AsyncStorage), proving reactions/shares/threaded
 * comments/notifications/moderation surfaces work and no seed/demo
 * users or counts appear.
 */
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
// @ts-ignore — react-test-renderer has no bundled type declarations.
import TestRenderer from 'react-test-renderer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ForumDetail } from '../screens/ForumScreen';
import { CommunityDetail } from '../screens/CommunityScreen';
import { ForumProvider, FORUM_STORAGE_KEY } from '../state/ForumContext';
import { ProfileProvider } from '../state/ProfileContext';
import { ProgressProvider } from '../state/ProgressContext';

const stubNav = { goBack: () => {}, navigate: () => {} } as never;

const SEEDED = {
  userPosts: [
    {
      id: 'user-sara-1',
      author: 'Sara Nabil',
      role: 'Nurse',
      timeAgo: 'Just now',
      title: 'PEEP weaning question',
      body: 'How do you wean PEEP safely?',
      likes: 2,
      comments: 0,
      tags: ['specialty:icu', 'Ventilator'],
      mine: false,
    },
    {
      id: 'user-me-1',
      author: 'Ahmed',
      role: 'Member',
      timeAgo: 'Just now',
      title: 'My NCLEX plan',
      body: 'Thirty questions a day.',
      likes: 0,
      comments: 0,
      tags: [],
      mine: true,
    },
  ],
  replies: {
    'user-sara-1': [
      { id: 'r1', author: 'Ahmed', body: 'Check ABG first.', timeAgo: 'Just now', likes: 0, mine: true },
      { id: 'r2', author: 'Sara Nabil', body: 'Agreed, and watch SpO2.', timeAgo: 'Just now', likes: 0, mine: false },
    ],
  },
  replyParents: { r2: 'r1' },
  likedPostIds: [],
  joinedGroupIds: ['specialty:icu'],
  hiddenPostIds: [],
  reports: [],
  postExtras: {
    'user-sara-1': { imageUri: 'https://example.org/vent.png', imageAlt: 'Ventilator screen' },
  },
};

function allText(root: { findAllByType: (t: unknown) => Array<{ props: { children?: unknown } }> }): string {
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
  return out.join(' ');
}

async function render(element: React.ReactElement) {
  await AsyncStorage.setItem(FORUM_STORAGE_KEY, JSON.stringify(SEEDED));
  let renderer: { root: never; unmount: () => void } | null = null;
  await TestRenderer.act(async () => {
    renderer = TestRenderer.create(
      <ProgressProvider>
        <ForumProvider>
          <ProfileProvider>{element}</ProfileProvider>
        </ForumProvider>
      </ProgressProvider>,
    );
  });
  await TestRenderer.act(async () => {});
  return renderer!;
}

async function press(root: { findAllByType: (t: unknown) => Array<{ props: Record<string, unknown> }> }, labelPart: string) {
  const target = root
    .findAllByType(TouchableOpacity)
    .find((node) => String(node.props.accessibilityLabel ?? '').includes(labelPart));
  if (!target) throw new Error(`No pressable with label containing "${labelPart}"`);
  await TestRenderer.act(async () => {
    (target.props.onPress as () => void)();
  });
}

describe('Facebook-like forum', () => {
  it('Forum: feed, reactions, share, threaded comments, notifications, moderation', async () => {
    const r = await render(<ForumDetail navigation={stubNav} />);
    let text = allText(r.root);
    expect(text).toMatch(/PEEP weaning question/);
    expect(text).toMatch(/Sara Nabil/);
    expect(text).toMatch(/2\s+reaction/);
    expect(text).toMatch(/Image saved on this device/);
    expect(text).toMatch(/Notifications/);
    expect(text).toMatch(/Moderation/);
    expect(text).not.toMatch(/Mariam Adel|842/);

    // Reaction picker -> Love (queued honestly, counted once).
    await press(r.root, 'Choose a reaction for PEEP');
    text = allText(r.root);
    expect(text).toMatch(/Insightful/);
    expect(text).toMatch(/queued until the reactions table/);
    await press(r.root, 'React with Love');
    text = allText(r.root);
    expect(text).toMatch(/3\s+reaction/);
    expect(text).toMatch(/you:\s*Love/);

    // Threaded comments expand with a nested reply action.
    await press(r.root, 'comments on PEEP');
    text = allText(r.root);
    expect(text).toMatch(/Check ABG first/);
    expect(text).toMatch(/Agreed, and watch SpO2/);
    await press(r.root, 'Reply to Ahmed');
    expect(allText(r.root)).toMatch(/Replying to\s+Ahmed/);

    // Share reposts into the feed and records a notification.
    await press(r.root, 'Share PEEP');
    await press(r.root, 'Share now');
    text = allText(r.root);
    expect(text).toMatch(/Shared: PEEP weaning question/);
    expect(text).toMatch(/shared by you\s*1/);
    await press(r.root, 'Forum notifications');
    text = allText(r.root);
    expect(text).toMatch(/You shared a post/);
    r.unmount();
  });

  it('Community: people, follow, trending and unified search surfaces', async () => {
    const r = await render(<CommunityDetail navigation={stubNav} />);
    const text = allText(r.root);
    expect(text).toMatch(/Popular Groups/);
    expect(text).toMatch(/Trending Topics/);
    expect(text).toMatch(/People/);
    expect(text).toMatch(/Sara Nabil/);
    expect(text).toMatch(/Follow/);
    expect(text).toMatch(/Search posts, groups and people|PEEP weaning question/);
    expect(text).not.toMatch(/Mariam Adel|1200 members/);

    await press(r.root, 'Follow Sara Nabil');
    expect(allText(r.root)).toMatch(/Following/);
    r.unmount();
  });
});
