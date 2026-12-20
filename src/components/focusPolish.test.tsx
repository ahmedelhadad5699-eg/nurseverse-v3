/**
 * Design polish regressions (focus visibility + locked-badge contrast):
 * - Artwork Hit targets are invisible until focused; keyboard focus must
 *   paint the identity-cyan ring (reserved width, no layout shift).
 * - kit2 CTA reserves its focus border instead of growing on focus.
 * - A locked Badge dims only its disc; its label stays full-strength
 *   muted (AA), never 0.45-opacity text (~4.18:1).
 */
import React from 'react';
import { Pressable, Text, TouchableOpacity, View } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import type { TestNode, TestRendererHandle } from '../test-utils/testTypes';
import { Hit } from './DesignCanvas';
import { Badge, CTA } from '../ui/kit2';
import { COLORS } from '../theme';

function render(node: React.ReactElement) {
  let renderer: TestRendererHandle | null = null;
  TestRenderer.act(() => {
    renderer = TestRenderer.create(node);
  });
  return renderer as unknown as TestRendererHandle;
}
const flat = (style: unknown) =>
  Object.assign({}, ...([] as unknown[]).concat(style as never).filter(Boolean));

describe('artwork Hit focus ring', () => {
  test('transparent reserved border unfocused, cyan on focus, label kept', () => {
    const { root, unmount } = render(
      <Hit x={0} y={0} w={90} h={44} label="Home tab" onPress={() => {}} />,
    );
    const hit = root.findByType(TouchableOpacity);
    expect(hit.props.accessibilityLabel).toBe('Home tab');
    expect(flat(hit.props.style).borderWidth).toBe(2);
    expect(flat(hit.props.style).borderColor).toBe('transparent');
    TestRenderer.act(() => hit.props.onFocus());
    const focused = root.findByType(TouchableOpacity);
    expect(flat(focused.props.style).borderColor).toBe(COLORS.cyan);
    expect(flat(focused.props.style).borderWidth).toBe(2);
    unmount();
  });
});

describe('kit2 CTA focus reserve', () => {
  test('primary CTA border width is constant across focus', () => {
    const { root, unmount } = render(<CTA label="Continue" onPress={() => {}} />);
    const btn = root.findByType(Pressable);
    const before = flat(btn.props.style({ pressed: false }));
    expect(before.borderWidth).toBe(2);
    expect(before.borderColor).toBe('transparent');
    TestRenderer.act(() => btn.props.onFocus());
    const after = flat(root.findByType(Pressable).props.style({ pressed: false }));
    expect(after.borderWidth).toBe(2);
    expect(after.borderColor).toBe(COLORS.cyan);
    unmount();
  });
});

describe('locked Badge label contrast', () => {
  test('label is muted full-strength, container not dimmed, state announced', () => {
    const { root, unmount } = render(
      <Badge icon="star" label="First quiz" on={false} c1={COLORS.warning} c2={COLORS.streak} />,
    );
    const labelled = root.findByProps({ accessibilityLabel: 'First quiz, locked' });
    expect(flat(labelled.props.style).opacity).toBeUndefined();
    const label = root.findAllByType(Text).find((t: TestNode) => t.props.children === 'First quiz');
    expect(flat(label!.props.style).color).toBe(COLORS.muted);
    // Disc still reads locked (dimmed) — state is not colour/opacity-only:
    // lock icon + ", locked" label carry it.
    const views = root.findAllByType(View);
    expect(views.length).toBeGreaterThan(0);
    unmount();
  });
});
