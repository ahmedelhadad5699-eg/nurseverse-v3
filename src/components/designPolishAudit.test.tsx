/**
 * Design polish audit regressions (Chip/QuizOption/SearchBar/SectionHeader/
 * StatCard/Card/FlashcardView/Skeleton): selected & disabled states are
 * never colour/opacity-only, Arabic mirrors the whole control, focus stays
 * visible on a selected card, and corrupt skeleton sizes cannot collapse.
 */
import React from 'react';
import { Pressable, Text, TouchableOpacity, View } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import type { TestNode, TestRendererHandle } from '../test-utils/testTypes';
import Chip from './Chip';
import QuizOption from './QuizOption';
import SearchBar from './SearchBar';
import SectionHeader from './SectionHeader';
import StatCard from './StatCard';
import Card from './Card';
import FlashcardView from './FlashcardView';
import { SkeletonBlock } from './Skeleton';
import { COLORS, FONT_SIZE } from '../theme';

function render(node: React.ReactElement) {
  let renderer: TestRendererHandle | null = null;
  TestRenderer.act(() => {
    renderer = TestRenderer.create(node);
  });
  return renderer as unknown as TestRendererHandle;
}
const flat = (style: unknown): Record<string, unknown> =>
  Array.isArray(style)
    ? Object.assign({}, ...style.map(flat))
    : style && typeof style === 'object'
      ? (style as Record<string, unknown>)
      : {};
/** Deepest node carrying the props (host element, not composite wrapper). */
const deepest = (root: TestNode, props: Record<string, unknown>) => {
  const nodes = root.findAllByProps(props);
  return nodes[nodes.length - 1];
};
const texts = (root: TestNode) => root.findAllByType(Text).map((t: TestNode) => t.props.children);

describe('selected/disabled are not colour-only', () => {
  test('selected Chip shows ✓ + heavier label; Arabic chip mirrors the row', () => {
    const { root, unmount } = render(<Chip label="All" selected onPress={() => {}} />);
    expect(texts(root)).toContain('✓');
    const label = root.findAllByType(Text).find((t: TestNode) => t.props.children === 'All');
    expect(flat(label!.props.style).fontWeight).toBe('800');
    unmount();
    const ar = render(<Chip label="الكل" selected onPress={() => {}} />);
    const style = flat(ar.root.findByType(Pressable).props.style({ pressed: false }));
    expect(style.flexDirection).toBe('row-reverse');
    expect(style.minHeight).toBeGreaterThanOrEqual(44);
    ar.unmount();
  });

  test('label-only selected/disabled Chip announces state, dashed when disabled', () => {
    const { root, unmount } = render(<Chip label="NCLEX" selected disabled />);
    const chip = deepest(root, { accessibilityLabel: 'NCLEX, selected, disabled' });
    expect(flat(chip.props.style).borderStyle).toBe('dashed');
    unmount();
  });

  test('QuizOption selected shows ● (not ✓); disabled default is dashed, verdict is not', () => {
    const sel = render(<QuizOption letter="A" text="Wait" state="selected" onPress={() => {}} />);
    expect(texts(sel.root)).toContain('●');
    expect(texts(sel.root)).not.toContain('✓');
    sel.unmount();
    const dis = render(<QuizOption letter="A" text="Wait" disabled onPress={() => {}} />);
    expect(flat(dis.root.findByType(Pressable).props.style({ pressed: false })).borderStyle).toBe(
      'dashed',
    );
    dis.unmount();
    const verdict = render(
      <QuizOption letter="A" text="Wait" state="correct" selected disabled onPress={() => {}} />,
    );
    expect(
      flat(verdict.root.findByType(Pressable).props.style({ pressed: false })).borderStyle,
    ).toBeUndefined();
    verdict.unmount();
  });

  test('selected Card: full-cyan 2dp ring, white focus ring (cyan-on-cyan was invisible)', () => {
    const { root, unmount } = render(
      <Card selected onPress={() => {}} accessibilityLabel="Open">
        <Text>Open</Text>
      </Card>,
    );
    const before = flat(root.findByType(Pressable).props.style({ pressed: false }));
    expect(before.borderColor).toBe(COLORS.cyan);
    expect(before.borderWidth).toBe(2);
    TestRenderer.act(() => root.findByType(Pressable).props.onFocus());
    const after = flat(root.findByType(Pressable).props.style({ pressed: false }));
    expect(after.borderColor).toBe(COLORS.white);
    expect(after.borderWidth).toBe(2);
    unmount();
    const plain = render(
      <Card selected accessibilityLabel="Chosen">
        <Text>Chosen</Text>
      </Card>,
    );
    const plainStyle = flat(deepest(plain.root, { accessibilityLabel: 'Chosen' }).props.style);
    expect(plainStyle.borderWidth).toBe(2);
    expect(plainStyle.borderColor).toBe(COLORS.cyan);
    plain.unmount();
  });
});

describe('Arabic RTL mirroring', () => {
  test('SearchBar Arabic query mirrors container so clear trails at the left', () => {
    const { root, unmount } = render(
      <SearchBar value="ميتفورمين" onChangeText={() => {}} placeholder="ابحث عن دواء" />,
    );
    const container = flat(root.findAllByType(View)[0].props.style);
    expect(container.flexDirection).toBe('row-reverse');
    expect(Number(container.paddingRight)).toBeGreaterThan(Number(container.paddingLeft));
    unmount();
    const en = render(<SearchBar value="metformin" onChangeText={() => {}} />);
    expect(flat(en.root.findAllByType(View)[0].props.style).flexDirection).toBe('row');
    en.unmount();
  });

  test('SectionHeader Arabic title flips the action chevron even for an English label', () => {
    const { root, unmount } = render(
      <SectionHeader title="دروس اليوم" actionLabel="See all" onAction={() => {}} />,
    );
    expect(texts(root).some((t: unknown) => typeof t === 'string' && t.startsWith('‹'))).toBe(true);
    unmount();
  });
});

describe('320px / corrupt-input guards', () => {
  test('StatCard very long value steps below md instead of ellipsising', () => {
    const { root, unmount } = render(<StatCard label="Questions" value="1,250,000" />);
    const value = root.findAllByType(Text).find((t: TestNode) => t.props.children === '1,250,000');
    expect(flat(value!.props.style).fontSize).toBe(FONT_SIZE.sm);
    unmount();
  });

  test('SkeletonBlock NaN width/radius fall back instead of collapsing', () => {
    const { root, unmount } = render(
      <SkeletonBlock testID="sk" width={Number.NaN} radius={Number.NaN} />,
    );
    const nodes = root.findAllByProps({ testID: 'sk' });
    const style = flat(nodes[nodes.length - 1].props.style);
    expect(style.width).toBe('100%');
    expect(Number.isFinite(style.borderRadius)).toBe(true);
    unmount();
  });

  test('FlashcardView flipped card top edge is full cyan, focus ring is white 2dp', () => {
    const { root, unmount } = render(
      <FlashcardView front="Normal potassium?" back="3.5-5.0 mEq/L" />,
    );
    TestRenderer.act(() => root.findByType(TouchableOpacity).props.onPress());
    const cardStyles = root.findAllByType(View).map((v: TestNode) => flat(v.props.style));
    expect(
      cardStyles.some(
        (s: Record<string, unknown>) =>
          s.borderTopColor === COLORS.cyan && s.borderColor === COLORS.cyan,
      ),
    ).toBe(true);
    TestRenderer.act(() => root.findByType(TouchableOpacity).props.onFocus());
    const focused = root.findAllByType(View).map((v: TestNode) => flat(v.props.style));
    expect(
      focused.some(
        (s: Record<string, unknown>) => s.borderColor === COLORS.white && s.borderWidth === 2,
      ),
    ).toBe(true);
    unmount();
  });
});
