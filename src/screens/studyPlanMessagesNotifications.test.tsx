/**
 * NurseVerse V3 — render smoke tests for the Study Plan / Messages /
 * Notifications build.
 *
 * Screens are rendered with react-test-renderer (no
 * @testing-library/react-native installed) under the real
 * ProgressProvider, with a stub navigation prop. Assertions are
 * text-based: each screen must render its title and every section of
 * its reference screen without crashing, from real (initially empty)
 * progress — no demo persona, no invented rows.
 */

// AsyncStorage mock FIRST (same pattern as src/__tests__/navigation.test.tsx).
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import React from 'react';
import { Text } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import StudyPlanScreen from './StudyPlanScreen';
import { MessagesDetail as MessagesScreen } from './MessagesScreen';
import NotificationsScreen from './NotificationsScreen';
import { ProgressProvider } from '../state/ProgressContext';

const stubNav = { goBack: () => {}, navigate: () => {} } as never;

function allText(root: {
  findAllByType: (t: unknown) => Array<{ props: { children?: unknown } }>;
}): string[] {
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
  return out;
}

async function renderWithProviders(element: React.ReactElement) {
  let renderer: { root: Parameters<typeof allText>[0]; unmount: () => void } | null = null;
  // Progress loads asynchronously; flush it so the plan is rendered, not the loading card.
  await TestRenderer.act(async () => {
    renderer = TestRenderer.create(<ProgressProvider>{element}</ProgressProvider>);
  });
  return renderer!;
}

describe('StudyPlanScreen', () => {
  it('renders every reference section from real progress', async () => {
    const r = await renderWithProviders(<StudyPlanScreen navigation={stubNav} />);
    const texts = allText(r.root);
    const joined = texts.join(' ');
    // Hero + status banner.
    expect(texts).toContain('Study Plan');
    expect(joined).toMatch(/Plan\. Learn\. Practice\. Succeed\./);
    // Stat tiles.
    expect(texts).toContain('Study Days');
    expect(texts).toContain('To Complete');
    expect(texts).toContain('Day Streak');
    // Weekly schedule + day chips + task rows for the selected day
    // (today by default, whichever day that is when the test runs).
    expect(texts).toContain('Weekly Study Schedule');
    // Day cards head with "Mon Dec 7" etc. (responsive stacked cards).
    expect(joined).toMatch(/Mon [A-Z][a-z]{2} \d+/);
    expect(joined).toMatch(/Sun [A-Z][a-z]{2} \d+/);
    expect(joined).toMatch(/Not Started/);
    // Upcoming tasks, goals, today's progress.
    expect(texts).toContain('Upcoming Tasks');
    expect(texts).toContain('Study Goals');
    expect(texts).toContain("Today's Progress");
    expect(texts).toContain('Complete Weekly Goal');
    expect(texts).toContain('Keep Streak');
    expect(joined).toMatch(/Small steps every day lead to big results\./);
    r.unmount();
  });

  it('renders the Level / Week view with picker, timeline and Next Week', async () => {
    const r = await renderWithProviders(
      <StudyPlanScreen navigation={stubNav} route={{ params: { weekOffset: 1, mode: 'week' } }} />,
    );
    const texts = allText(r.root);
    const joined = texts.join(' ');
    // Nested <Text> splits the title into parts when joined.
    expect(joined).toMatch(/Level\s+\d+\s+–\s+Week\s+2/);
    expect(texts).toContain('Overall Progress');
    expect(texts).toContain('Weeks Total');
    expect(texts).toContain('Completed');
    expect(texts).toContain('Remaining');
    expect(texts).toContain('Locked');
    expect(joined).toMatch(/Week 2 Plan/);
    expect(joined).toMatch(/Add to Calendar/);
    expect(joined).toMatch(/Next Week/);
    expect(joined).toMatch(/Consistency builds expertise\./);
    r.unmount();
  });
});

describe('NotificationsScreen', () => {
  it('renders real derived rows (due review + new tracks), mark-all-read and filters', async () => {
    const r = await renderWithProviders(<NotificationsScreen navigation={stubNav} />);
    const texts = allText(r.root);
    const joined = texts.join(' ');
    expect(texts).toContain('Mark all read');
    // Fresh progress: never-reviewed cards are due, and the 6 real
    // specialty tracks are unopened — both produce real rows.
    expect(joined).toMatch(/Review due:/);
    expect(joined).toMatch(/New specialty track:/);
    expect(joined).toMatch(/Mark all read/);
    expect(joined).toMatch(/All \(/);
    expect(joined).toMatch(/Reminders \(/);
    expect(joined).toMatch(/New Tracks \(/);
    // No invented people or community events.
    expect(joined).not.toMatch(/Dr\. Amina Khaled|Ahmed Tarek|liked your post/);
    r.unmount();
  });
});

describe('MessagesScreen', () => {
  it('renders the honest label, the three real threads and search', async () => {
    const r = await renderWithProviders(<MessagesScreen navigation={stubNav} />);
    const texts = allText(r.root);
    const joined = texts.join(' ');
    expect(texts).toContain('Messages');
    expect(joined).toMatch(/from your on-device coach and your own notes/);
    expect(joined).toMatch(/no chat with other people/i);
    expect(texts).toContain('Study Coach');
    expect(texts).toContain('NurseVerse');
    expect(texts).toContain('My Notes');
    // No invented contacts from the reference demo.
    expect(joined).not.toMatch(/Dr\. Amina Khaled|Ahmed Tarek|Study Group/);
    r.unmount();
  });
});
