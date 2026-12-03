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
 * is not a devDependency), so the import is intentionally @ts-ignored.
 */

// AsyncStorage mock FIRST: LessonsScreen (via ProgressContext) uses
// AsyncStorage, whose native module is null under Jest. Use the
// library's own official Jest mock:
// https://react-native-async-storage.github.io/async-storage/docs/advanced/jest
// This import must come before AppNavigator: the mock factory reads the
// binding when the AppNavigator import chain first requires AsyncStorage.
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import React from 'react';
import { Text } from 'react-native';
// @ts-ignore — react-test-renderer has no bundled/installed type declarations;
// it is present at runtime via jest-expo. See the header comment.
import TestRenderer from 'react-test-renderer';
import AppNavigator from '../navigation/AppNavigator';

/** Collect every rendered string from all <Text> nodes in the tree. */
function allRenderedText(root: { findAllByType: (t: unknown) => Array<{ props: { children?: unknown } }> }): string[] {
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

  it('renders without crashing and lands on the Home tab', () => {
    let renderer: { root: Parameters<typeof allRenderedText>[0]; toJSON: () => unknown; unmount: () => void } | null = null;
    TestRenderer.act(() => {
      renderer = TestRenderer.create(<AppNavigator />);
    });
    expect(renderer).not.toBeNull();
    expect(renderer!.toJSON()).not.toBeNull();

    const texts = allRenderedText(renderer!.root);
    // HomeScreen greeting (src/screens/HomeScreen.tsx) — real progress
    // data now; no hardcoded demo name.
    expect(texts).toContain('Welcome back,');
    expect(texts).toContain('Nurse');
    expect(texts).toContain('My Learning Progress');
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
