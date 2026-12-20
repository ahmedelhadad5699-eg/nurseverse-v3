/**
 * NurseVerse V3 — navigation smoke test.
 *
 * Goal: AppNavigator renders without crashing (the bottom-tab navigator
 * with the nested native stack, landing on the Home tab).
 *
 * @testing-library/react-native is NOT installed and must not be
 * installed for this task, so the render uses react-test-renderer,
 * which ships as a transitive dependency of jest-expo (18.3.1).
 * It has no TypeScript declarations installed (@types/react-test-renderer
 * is not a devDependency), so the import is intentionally suppressed with ts-expect-error.
 */

// AsyncStorage mock FIRST: The navigator (via ProgressContext) uses
// AsyncStorage, whose native module is null under Jest. Use the
// library's own official Jest mock:
// https://react-native-async-storage.github.io/async-storage/docs/advanced/jest
// This import must come before AppNavigator: the mock factory reads the
// binding when the AppNavigator import chain first requires AsyncStorage.
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import React from 'react';
import { Text } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled/installed type declarations; present at runtime via jest-expo (see header).
import TestRenderer from 'react-test-renderer';
import AppNavigator from '../navigation/AppNavigator';
import MoreScreen from '../screens/MoreScreen';
import { ALL_DECKS } from '../data/catalog';

/** Collect every rendered string from all <Text> nodes in the tree. */
function allRenderedText(root: {
  findAllByType: (t: unknown) => Array<{ props: { children?: unknown } }>;
}): string[] {
  const out: string[] = [];
  const walk = (node: unknown): void => {
    if (typeof node === 'string') {
      out.push(node);
    } else if (Array.isArray(node)) {
      node.forEach(walk);
    } else if (node && typeof node === 'object') {
      const props = (node as { props?: { children?: unknown } }).props;
      if (props && 'children' in props) walk(props.children);
    }
  };
  for (const textNode of root.findAllByType(Text)) {
    walk(textNode.props.children);
  }
  return out;
}

describe('AppNavigator', () => {
  it('exports a renderable component (module graph loads: all screens resolve)', () => {
    expect(typeof AppNavigator).toBe('function');
  });

  it('renders the Welcome splash when started without a signed-in profile', async () => {
    let renderer: {
      root: Parameters<typeof allRenderedText>[0];
      toJSON: () => unknown;
      unmount: () => void;
    } | null = null;
    await TestRenderer.act(async () => {
      renderer = TestRenderer.create(<AppNavigator initialRouteName="Welcome" />);
    });
    // A lazy screen resolves through a dynamic import, which settles on a
    // macrotask; give the Suspense boundary a real tick to flush.
    await TestRenderer.act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
    expect(renderer).not.toBeNull();
    expect(renderer!.toJSON()).not.toBeNull();
    const texts = allRenderedText(renderer!.root);
    expect(texts).toContain('Welcome to');
    expect(texts.some((t: string) => t.trim() === 'Get Started')).toBe(true);
    expect(texts).toContain('I Already Have an Account');
    TestRenderer.act(() => {
      renderer!.unmount();
    });
  });

  it('renders without crashing and lands on the Home tab', async () => {
    let renderer: {
      root: Parameters<typeof allRenderedText>[0];
      toJSON: () => unknown;
      unmount: () => void;
    } | null = null;
    await TestRenderer.act(async () => {
      renderer = TestRenderer.create(<AppNavigator />);
    });
    expect(renderer).not.toBeNull();
    expect(renderer!.toJSON()).not.toBeNull();

    const texts = allRenderedText(renderer!.root);
    // HomeScreen greeting (src/screens/HomeScreen.tsx) — real progress
    // data now; no hardcoded demo name.
    expect(texts).toContain('Welcome back,');
    expect(texts).toContain('Nurse');
    expect(texts).toContain('Up Next'); // "My Learning Progress" is part of the design artwork
    // Bottom-tab labels (src/navigation/AppNavigator.tsx).
    expect(texts).toContain('Home');
    expect(texts).toContain('Learn');
    expect(texts).toContain('Quizzes');
    expect(texts).toContain('Flashcards');
    expect(texts).toContain('Tools');
    expect(texts).toContain('More');

    // Unmount before the test ends: NavigationContainer / the tab bar
    // keep Animated timing loops alive, and without this they fire into
    // the torn-down Jest environment (worker crash noise after the run).
    TestRenderer.act(() => {
      renderer!.unmount();
    });
  });
});

describe('MoreScreen — no demo persona, no invented badges, no Soon rows', () => {
  it('opens the public certificate screen when a verification link supplies an id', async () => {
    let renderer: {
      root: Parameters<typeof allRenderedText>[0];
      toJSON: () => unknown;
      unmount: () => void;
    } | null = null;
    await TestRenderer.act(async () => {
      renderer = TestRenderer.create(<AppNavigator verifyId="NV-AAAA-AAAA" />);
    });
    const texts = allRenderedText(renderer!.root).join(' ');
    // The public record page, not the tabs: someone with no account opens this.
    expect(texts).toContain('Public record');
    expect(texts).not.toContain('Welcome back,');
    TestRenderer.act(() => {
      renderer!.unmount();
    });
  });

  it('shows real progress, the real deck count and links to real screens', () => {
    let renderer: { root: Parameters<typeof allRenderedText>[0]; unmount: () => void } | null =
      null;
    TestRenderer.act(() => {
      renderer = TestRenderer.create(<MoreScreen />);
    });
    const texts = allRenderedText(renderer!.root);
    const joined = texts.join(' ');
    // No demo persona from the reference screenshots.
    expect(joined).not.toContain('Sarah Ahmed');
    expect(joined).not.toContain('65%');
    expect(texts).toContain('Nurse');
    // Fresh (empty) progress: first lesson is Level 1, 0% complete.
    expect(joined).toContain('Level');
    expect(joined).toContain('% complete');
    // Real deck count from the catalog, not a stale hardcoded number.
    expect(texts).toContain(
      `${ALL_DECKS.length} starter decks + a deck for every lesson — flip, review and master`,
    );
    // No invented unread counts for screens that do not exist yet.
    expect(texts).not.toContain('3 new');
    expect(texts).not.toContain('5 new');
    // Integration: every row now navigates to a real screen — no
    // "Soon" badges anywhere in More.
    expect(texts).not.toContain('Soon');
    for (const title of [
      'Library & Resources',
      'Study Plan',
      'Clinical Cases',
      'Simulation Lab',
      'Challenges',
      'Doctor Channels',
      'Community',
      'Messages',
      'Notifications',
      'Profile',
      'Settings',
      'Settings & About',
    ]) {
      expect(texts).toContain(title);
    }
    TestRenderer.act(() => {
      renderer!.unmount();
    });
  });
});
