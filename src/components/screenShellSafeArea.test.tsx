/**
 * ScreenShell header must clear the notch: design padding (SPACING.lg)
 * + device inset, and stay pixel-identical at zero inset.
 */
import React from 'react';
import { StyleSheet, Text } from 'react-native';
// @ts-expect-error - no @types/react-test-renderer in this repo
import TestRenderer, { act } from 'react-test-renderer';
import type { TestNode, TestRendererHandle } from '../test-utils/testTypes';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import ScreenShell from './ScreenShell';
import { SPACING } from '../theme';

function renderHeaderPaddings(insets: {
  top: number;
  bottom: number;
  left: number;
  right: number;
}) {
  let renderer!: TestRendererHandle;
  act(() => {
    renderer = TestRenderer.create(
      <SafeAreaInsetsContext.Provider value={insets}>
        <ScreenShell title="Safe area">
          <Text>body</Text>
        </ScreenShell>
      </SafeAreaInsetsContext.Provider>,
    );
  });
  const styles = renderer!.root
    .findAll((node: TestNode) => Boolean(node.props?.style))
    .map((node: TestNode) => StyleSheet.flatten(node.props.style))
    .filter(Boolean) as Record<string, unknown>[];
  act(() => renderer!.unmount());
  return styles;
}

describe('ScreenShell safe area', () => {
  it('header paddingTop is design-only at zero inset', () => {
    const styles = renderHeaderPaddings({ top: 0, bottom: 0, left: 0, right: 0 });
    expect(styles.some((s) => s.paddingTop === SPACING.lg)).toBe(true);
  });

  it('header clears a Dynamic Island inset (59) on top of design padding', () => {
    const styles = renderHeaderPaddings({ top: 59, bottom: 34, left: 0, right: 0 });
    expect(styles.some((s) => s.paddingTop === SPACING.lg + 59)).toBe(true);
  });

  it('landscape notch grows only the side it is on', () => {
    const styles = renderHeaderPaddings({ top: 0, bottom: 21, left: 47, right: 0 });
    const header = styles.find(
      (s) => s.paddingTop === SPACING.lg && typeof s.paddingLeft === 'number',
    );
    expect(header).toBeTruthy();
    expect((header!.paddingLeft as number) - (header!.paddingRight as number)).toBe(47);
  });
});
