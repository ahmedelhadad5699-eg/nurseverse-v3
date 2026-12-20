/**
 * Regression tests for the design/tech/education defect sweep:
 * - QuizOption must not announce the (unpicked) correct answer as
 *   "selected", and correct/incorrect is never colour-only (✓/✗ marker).
 * - SearchBar exposes a labelled 44pt clear control and does not let the
 *   keyboard autocorrect drug/Arabic queries.
 * - LessonRow clamps corrupt progress and does not nest a progressbar /
 *   header inside its button.
 * - useReducedMotion honours the browser prefers-reduced-motion setting.
 */
import React from 'react';
import { Pressable, Text, TextInput, TouchableOpacity, View } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import type { TestNode, TestRendererHandle } from '../test-utils/testTypes';
import QuizOption from './QuizOption';
import SearchBar from './SearchBar';
import LessonRow from './LessonRow';
import { useReducedMotion } from './phase2/LivePulse';
import FlashcardView from './FlashcardView';
import ProgressRing from './ProgressRing';
import Card from './Card';
import Chip from './Chip';
import SectionHeader from './SectionHeader';
import StatCard from './StatCard';
import { COLORS } from '../theme';

function render(node: React.ReactElement) {
  let renderer: TestRendererHandle | null = null;
  TestRenderer.act(() => {
    renderer = TestRenderer.create(node);
  });
  return renderer as unknown as TestRendererHandle;
}

describe('QuizOption semantics', () => {
  test('unpicked correct answer is not announced as selected, and shows ✓', () => {
    const { root, unmount } = render(
      <QuizOption letter="B" text="Give oxygen" state="correct" selected={false} disabled />,
    );
    const btn = root.findByType(Pressable);
    expect(btn.props.accessibilityState.selected).toBe(false);
    expect(btn.props.accessibilityLabel).toContain('correct answer');
    expect(btn.props.accessibilityLabel).not.toContain('your answer');
    const texts = root.findAllByType(Text).map((t: TestNode) => t.props.children);
    expect(texts).toContain('✓');
    unmount();
  });

  test('picked wrong answer is selected, labelled incorrect, and shows ✗', () => {
    const { root, unmount } = render(
      <QuizOption letter="A" text="Wait" state="incorrect" selected disabled />,
    );
    const btn = root.findByType(Pressable);
    expect(btn.props.accessibilityState.selected).toBe(true);
    expect(btn.props.accessibilityLabel).toContain('your answer, incorrect');
    const texts = root.findAllByType(Text).map((t: TestNode) => t.props.children);
    expect(texts).toContain('✗');
    unmount();
  });
});

describe('SearchBar', () => {
  test('clear control is labelled, 44pt, and clears; no autocorrect', () => {
    const onChangeText = jest.fn();
    const { root, unmount } = render(
      <SearchBar value="metformin" onChangeText={onChangeText} placeholder="Search a drug..." />,
    );
    const input = root.findByType(TextInput);
    expect(input.props.autoCorrect).toBe(false);
    expect(input.props.autoCapitalize).toBe('none');
    const clear = root.findByProps({ accessibilityLabel: 'Clear search' });
    const style = clear.props.style({ pressed: false });
    const flat = Object.assign({}, ...([] as unknown[]).concat(style as never).filter(Boolean));
    expect(flat.width).toBeGreaterThanOrEqual(44);
    expect(flat.height).toBeGreaterThanOrEqual(44);
    TestRenderer.act(() => clear.props.onPress());
    expect(onChangeText).toHaveBeenCalledWith('');
    unmount();
  });

  test('no clear control when the query is empty', () => {
    const { root, unmount } = render(<SearchBar value="" onChangeText={() => {}} />);
    expect(root.findAllByProps({ accessibilityLabel: 'Clear search' })).toHaveLength(0);
    unmount();
  });
});

describe('LessonRow', () => {
  test('clamps out-of-range progress and nests no progressbar in the button', () => {
    const { root, unmount } = render(
      <LessonRow title="Hand hygiene" progress={1.7} status="Completed" onPress={() => {}} />,
    );
    const labelled = root.findAll(
      (n: TestNode) =>
        n.props?.accessibilityRole === 'button' &&
        typeof n.props?.accessibilityLabel === 'string' &&
        n.props.accessibilityLabel.includes('Hand hygiene'),
    );
    expect(labelled.length).toBeGreaterThan(0);
    expect(labelled[0].props.accessibilityLabel).toContain('100% complete');
    expect(root.findAllByProps({ accessibilityRole: 'progressbar' })).toHaveLength(0);
    expect(root.findAllByProps({ accessibilityRole: 'header' })).toHaveLength(0);
    unmount();
  });
});

describe('useReducedMotion', () => {
  test('honours browser prefers-reduced-motion synchronously', () => {
    const g = globalThis as { matchMedia?: unknown };
    const prev = g.matchMedia;
    g.matchMedia = (q: string) => ({
      matches: q.includes('prefers-reduced-motion'),
      addEventListener: () => {},
      removeEventListener: () => {},
    });
    try {
      let value: boolean | undefined;
      function Probe() {
        value = useReducedMotion();
        return null;
      }
      const { unmount } = render(<Probe />);
      expect(value).toBe(true);
      unmount();
    } finally {
      g.matchMedia = prev;
    }
  });
});

describe('FlashcardView Arabic underneath', () => {
  test('screen-reader label includes the Arabic sub on both sides', () => {
    const { root, unmount } = render(
      <FlashcardView
        front="Normal potassium?"
        frontSub="البوتاسيوم الطبيعي؟"
        back="3.5-5.0 mEq/L"
        backSub="من ٣٫٥ إلى ٥"
      />,
    );
    const btn = root.findByType(TouchableOpacity);
    expect(btn.props.accessibilityLabel).toContain('البوتاسيوم الطبيعي؟');
    TestRenderer.act(() => btn.props.onPress());
    expect(root.findByType(TouchableOpacity).props.accessibilityLabel).toContain('من ٣٫٥ إلى ٥');
    unmount();
  });
});

describe('ProgressRing corrupt progress', () => {
  test('NaN progress announces 0%, never NaN%', () => {
    const { root, unmount } = render(<ProgressRing progress={Number.NaN} />);
    const ring = root.findByProps({ accessibilityRole: 'progressbar' });
    expect(ring.props.accessibilityLabel).toContain('0%');
    expect(ring.props.accessibilityValue.now).toBe(0);
    unmount();
  });
});

describe('design-to-10 component polish', () => {
  const flat = (style: unknown) =>
    Object.assign({}, ...([] as unknown[]).concat(style as never).filter(Boolean));

  test('selected Chip focus ring is white (cyan on cyan was invisible), 44pt floor', () => {
    const { root, unmount } = render(<Chip label="A" selected onPress={() => {}} />);
    const chip = root.findByType(Pressable);
    const before = flat(chip.props.style({ pressed: false }));
    expect(before.minWidth).toBeGreaterThanOrEqual(44);
    expect(before.minHeight).toBeGreaterThanOrEqual(44);
    expect(before.borderWidth).toBe(2);
    TestRenderer.act(() => chip.props.onFocus());
    const after = flat(root.findByType(Pressable).props.style({ pressed: false }));
    expect(after.borderColor).toBe(COLORS.white);
    expect(after.borderWidth).toBe(2);
    unmount();
  });

  test('QuizOption default border is interactive-strength; focus is white, not verdict-erasing cyan', () => {
    const { root, unmount } = render(
      <QuizOption letter="A" text="Give oxygen" state="correct" selected onPress={() => {}} />,
    );
    const opt = root.findByType(Pressable);
    TestRenderer.act(() => opt.props.onFocus());
    expect(flat(root.findByType(Pressable).props.style({ pressed: false })).borderColor).toBe(
      COLORS.white,
    );
    unmount();
    const plain = render(<QuizOption letter="B" text="Wait" onPress={() => {}} />);
    const style = flat(plain.root.findByType(Pressable).props.style({ pressed: false }));
    expect(style.borderColor).toBe(COLORS.borderInteractive);
    expect(style.borderWidth).toBe(2);
    expect(style.minHeight).toBeGreaterThanOrEqual(44);
    plain.unmount();
  });

  test('SearchBar Arabic query is RTL, input is 16px, boundary is interactive-strength', () => {
    const { root, unmount } = render(
      <SearchBar value="ميتفورمين" onChangeText={() => {}} placeholder="ابحث عن دواء" />,
    );
    const input = root.findByType(TextInput);
    const inputStyle = flat(input.props.style);
    expect(inputStyle.writingDirection).toBe('rtl');
    expect(inputStyle.textAlign).toBe('right');
    expect(inputStyle.fontSize).toBeGreaterThanOrEqual(16);
    const container = flat(root.findAllByType(View)[0].props.style);
    expect(container.borderColor).toBe(COLORS.borderInteractive);
    expect(container.borderWidth).toBe(2);
    unmount();
  });

  test('plain Card keeps its accessibility label; pressable Card reserves focus width', () => {
    const plain = render(
      <Card accessibilityLabel="Hand hygiene, 100% complete">
        <Text>Hand hygiene</Text>
      </Card>,
    );
    expect(
      plain.root.findByProps({ accessibilityLabel: 'Hand hygiene, 100% complete' }),
    ).toBeTruthy();
    plain.unmount();
    const { root, unmount } = render(
      <Card onPress={() => {}} accessibilityLabel="Open">
        <Text>Open</Text>
      </Card>,
    );
    const card = root.findByType(Pressable);
    expect(flat(card.props.style({ pressed: false })).borderWidth).toBe(2);
    expect(flat(card.props.style({ pressed: false })).minWidth).toBeGreaterThanOrEqual(44);
    TestRenderer.act(() => card.props.onFocus());
    expect(flat(root.findByType(Pressable).props.style({ pressed: false })).borderColor).toBe(
      COLORS.cyan,
    );
    unmount();
  });

  test('SectionHeader Arabic title mirrors row, drops letter-spacing, chevron flips', () => {
    const { root, unmount } = render(
      <SectionHeader title="دروس اليوم" actionLabel="عرض الكل" onAction={() => {}} />,
    );
    const title = root.findAllByType(Text).find((t: TestNode) => t.props.children === 'دروس اليوم');
    const titleStyle = flat(title!.props.style);
    expect(titleStyle.writingDirection).toBe('rtl');
    expect(titleStyle.letterSpacing).toBe(0);
    const texts = root.findAllByType(Text).map((t: TestNode) => t.props.children);
    expect(texts.some((t: unknown) => typeof t === 'string' && t.startsWith('‹'))).toBe(true);
    unmount();
  });

  test('StatCard long value steps font down instead of ellipsising on web', () => {
    const { root, unmount } = render(<StatCard label="Lessons" value="1,250" />);
    const value = root.findAllByType(Text).find((t: TestNode) => t.props.children === '1,250');
    expect(flat(value!.props.style).fontSize).toBeLessThan(22);
    unmount();
  });

  test('ProgressRing unfilled track is glassStrong, not near-invisible surface3', () => {
    const { root, unmount } = render(<ProgressRing progress={0} size={64} thickness={6} />);
    const colors = root
      .findAllByType(View)
      .map((v: TestNode) => flat(v.props.style).backgroundColor)
      .filter(Boolean);
    expect(colors).toContain(COLORS.glassStrong);
    expect(colors).not.toContain(COLORS.surface3);
    unmount();
  });
});
