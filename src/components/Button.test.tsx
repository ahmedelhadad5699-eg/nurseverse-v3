/**
 * Shared primitive unification (Task B): Button is the one button,
 * Card variants are default/raised/selected, Chip stays >= 44pt.
 * Locks: variants + AA label contrast, sizes never below TOUCH.min,
 * disabled/loading block press and announce state, focus ring is a
 * reserved 2dp border (no layout shift), English label first with
 * Arabic underneath, selected is announced (never colour-only).
 */
import React from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import type { TestNode, TestRendererHandle } from '../test-utils/testTypes';
import Button from './Button';
import type { ButtonSize, ButtonVariant } from './Button';
import Card from './Card';
import Chip from './Chip';
import { COLORS, TOUCH, sharedStyles } from '../theme';

function render(node: React.ReactElement) {
  let renderer: TestRendererHandle | null = null;
  TestRenderer.act(() => {
    renderer = TestRenderer.create(node);
  });
  return renderer as unknown as TestRendererHandle;
}
const flat = (style: unknown) =>
  Object.assign({}, ...([] as unknown[]).concat(style as never).filter(Boolean));
const pressableStyle = (root: TestNode, pressed = false) =>
  flat(root.findByType(Pressable).props.style({ pressed }));
const labelStyle = (root: TestNode, label: string) =>
  flat(root.findAllByType(Text).find((t: TestNode) => t.props.children === label)!.props.style);

/** WCAG relative-luminance contrast for #RRGGBB pairs. */
function contrast(fg: string, bg: string): number {
  const lum = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [hi, lo] = [lum(fg), lum(bg)].sort((a, b) => b - a);
  return (hi + 0.05) / (lo + 0.05);
}

describe('Button variants', () => {
  const cases: Array<[ButtonVariant, string, string]> = [
    // variant, expected fill, expected label colour
    ['primary', COLORS.cyan, COLORS.onCyan],
    ['secondary', COLORS.surface, COLORS.cyan],
    ['ghost', 'transparent', COLORS.cyan],
    ['danger', COLORS.dangerButton, COLORS.white],
  ];
  test.each(cases)('%s: token fill/label, AA contrast, button role', (variant, fill, fg) => {
    const { root, unmount } = render(
      <Button variant={variant} label="Start quiz" onPress={() => {}} />,
    );
    const btn = root.findByType(Pressable);
    expect(btn.props.accessibilityRole).toBe('button');
    expect(btn.props.accessibilityLabel).toBe('Start quiz');
    expect(pressableStyle(root).backgroundColor).toBe(fill);
    expect(labelStyle(root, 'Start quiz').color).toBe(fg);
    // Ghost sits on the locked navy background; others on their fill.
    const ground = fill === 'transparent' ? COLORS.background : fill;
    expect(contrast(fg, ground)).toBeGreaterThanOrEqual(4.5);
    unmount();
  });

  test('fires onPress; fullWidth stretches', () => {
    const onPress = jest.fn();
    const { root, unmount } = render(<Button label="Go" fullWidth onPress={onPress} />);
    TestRenderer.act(() => root.findByType(Pressable).props.onPress());
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(pressableStyle(root).width).toBe('100%');
    unmount();
  });
});

describe('Button sizes keep the 44pt floor', () => {
  const sizes: Array<[ButtonSize, number]> = [
    ['sm', TOUCH.min],
    ['md', TOUCH.comfortable],
    ['lg', TOUCH.cta],
  ];
  test.each(sizes)('%s minHeight is %i (>= 44)', (size, minHeight) => {
    const { root, unmount } = render(<Button size={size} label="Go" onPress={() => {}} />);
    expect(pressableStyle(root).minHeight).toBe(minHeight);
    expect(pressableStyle(root).minHeight).toBeGreaterThanOrEqual(44);
    expect(pressableStyle(root).minWidth).toBeGreaterThanOrEqual(44);
    unmount();
  });
});

describe('Button disabled / loading / selected', () => {
  test('disabled: announced, dimmed by token, press blocked by Pressable', () => {
    const { root, unmount } = render(<Button label="Go" disabled onPress={() => {}} />);
    const btn = root.findByType(Pressable);
    expect(btn.props.disabled).toBe(true);
    expect(btn.props.accessibilityState.disabled).toBe(true);
    expect(pressableStyle(root).opacity).toBeLessThan(1);
    unmount();
  });

  test('loading: spinner, busy announced, press blocked, label kept', () => {
    const { root, unmount } = render(<Button label="Downloading…" loading onPress={() => {}} />);
    const btn = root.findByType(Pressable);
    expect(btn.props.disabled).toBe(true);
    expect(btn.props.accessibilityState).toMatchObject({ disabled: true, busy: true });
    expect(root.findAllByType(ActivityIndicator)).toHaveLength(1);
    expect(root.findAllByType(Text).map((t: TestNode) => t.props.children)).toContain(
      'Downloading…',
    );
    unmount();
  });

  test('selected secondary: cyan wash + announced selected', () => {
    const { root, unmount } = render(
      <Button
        variant="secondary"
        size="sm"
        label="Sure"
        labelAr="متأكد"
        selected
        onPress={() => {}}
      />,
    );
    expect(root.findByType(Pressable).props.accessibilityState.selected).toBe(true);
    expect(pressableStyle(root).backgroundColor).toBe(COLORS.cyanDim);
    expect(pressableStyle(root).borderColor).toBe(COLORS.cyan);
    unmount();
  });
});

describe('Button focus ring + bilingual label', () => {
  test('border width reserved; focus paints a contrasting ring', () => {
    const { root, unmount } = render(<Button variant="secondary" label="Go" onPress={() => {}} />);
    expect(pressableStyle(root).borderWidth).toBe(2);
    TestRenderer.act(() => root.findByType(Pressable).props.onFocus());
    const focused = pressableStyle(root);
    expect(focused.borderWidth).toBe(2);
    expect(focused.borderColor).toBe(COLORS.cyan);
    TestRenderer.act(() => root.findByType(Pressable).props.onBlur());
    expect(pressableStyle(root).borderColor).toBe(COLORS.borderInteractive);
    unmount();
  });

  test('primary focus ring is white on the cyan fill (cyan would vanish)', () => {
    const { root, unmount } = render(<Button label="Go" onPress={() => {}} />);
    TestRenderer.act(() => root.findByType(Pressable).props.onFocus());
    expect(pressableStyle(root).borderColor).toBe(COLORS.white);
    unmount();
  });

  test('English first, Arabic underneath RTL, both in the a11y label', () => {
    const { root, unmount } = render(
      <Button variant="secondary" label="Sure" labelAr="متأكد" onPress={() => {}} />,
    );
    const texts = root.findAllByType(Text).map((t: TestNode) => t.props.children);
    expect(texts.indexOf('Sure')).toBeLessThan(texts.indexOf('متأكد'));
    expect(labelStyle(root, 'متأكد').writingDirection).toBe('rtl');
    expect(root.findByType(Pressable).props.accessibilityLabel).toBe('Sure / متأكد');
    unmount();
  });
});

describe('Card canonical variants', () => {
  test('default / raised / selected map to the shared token styles', () => {
    const plain = render(
      <Card>
        <Text>a</Text>
      </Card>,
    );
    expect(flat(plain.root.findByType(View).props.style).backgroundColor).toBe(
      flat(sharedStyles.card).backgroundColor,
    );
    plain.unmount();

    const raised = render(
      <Card variant="raised">
        <Text>a</Text>
      </Card>,
    );
    expect(flat(raised.root.findByType(View).props.style).backgroundColor).toBe(COLORS.surface2);
    raised.unmount();

    const selected = render(
      <Card variant="selected">
        <Text>a</Text>
      </Card>,
    );
    const sel = flat(selected.root.findByType(View).props.style);
    expect(sel.backgroundColor).toBe(COLORS.surface);
    expect(sel.borderColor).toBe(flat(sharedStyles.cardGlow).borderColor);
    selected.unmount();
  });

  test('pressable selected card announces selected + keeps 44pt floor', () => {
    const { root, unmount } = render(
      <Card selected onPress={() => {}} accessibilityLabel="Level 1">
        <Text>a</Text>
      </Card>,
    );
    const btn = root.findByType(Pressable);
    expect(btn.props.accessibilityState.selected).toBe(true);
    expect(flat(btn.props.style({ pressed: false })).minHeight).toBeGreaterThanOrEqual(44);
    unmount();
  });
});

describe('Chip touch floor', () => {
  test('pressable chip is >= 44pt and announces selected', () => {
    const { root, unmount } = render(<Chip label="All" selected onPress={() => {}} />);
    const chip = root.findByType(Pressable);
    expect(flat(chip.props.style({ pressed: false })).minHeight).toBeGreaterThanOrEqual(44);
    expect(chip.props.accessibilityState.selected).toBe(true);
    unmount();
  });
});
