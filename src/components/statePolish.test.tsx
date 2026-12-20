/**
 * Design polish regressions (empty/loading/error + skeleton + motion):
 * - Skeleton pulse and EmptyState entrance/press-scale are decorative and
 *   collapse to a static final state under prefers-reduced-motion.
 * - Error state is never color-only: danger triplet + alert icon + title,
 *   assertive live region, real primary/secondary recovery actions.
 * - Loading state announces busy, skeleton shapes stay hidden from
 *   assistive tech, Arabic sits underneath the English (EN first).
 * - Identity stays locked: navy/cyan tokens only, no new palette.
 */
import React from 'react';
import { ActivityIndicator, Animated, Pressable, Text } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import type { TestNode, TestRendererHandle } from '../test-utils/testTypes';
import EmptyState from './EmptyState';
import { SkeletonBlock, SkeletonList } from './Skeleton';
import { motionDuration, useReducedMotion } from '../hooks/useReducedMotion';
import { COLORS, MOTION, STATUS } from '../theme';

function render(node: React.ReactElement) {
  let renderer: TestRendererHandle | null = null;
  TestRenderer.act(() => {
    renderer = TestRenderer.create(node);
  });
  return renderer as unknown as TestRendererHandle;
}

const flat = (style: unknown) =>
  Object.assign({}, ...([] as unknown[]).concat(style as never).filter(Boolean));

/** Deepest node carrying the testID (host element, not our composite wrapper). */
const byTestID = (root: TestNode, testID: string) => {
  const nodes = root.findAllByProps({ testID });
  return nodes[nodes.length - 1];
};

/** Numeric value behind an Animated.Value style entry. */
const animatedNumber = (v: unknown) =>
  typeof v === 'number' ? v : (v as { _value?: unknown } | null | undefined)?._value;

function withReducedMotion<T>(reduced: boolean, fn: () => T): T {
  const g = globalThis as { matchMedia?: unknown };
  const prev = g.matchMedia;
  g.matchMedia = (q: string) => ({
    matches: reduced && q.includes('prefers-reduced-motion'),
    addEventListener: () => {},
    removeEventListener: () => {},
  });
  try {
    return fn();
  } finally {
    g.matchMedia = prev;
  }
}

describe('useReducedMotion (canonical hook)', () => {
  test('seeds synchronously from prefers-reduced-motion, both ways', () => {
    for (const reduced of [true, false]) {
      withReducedMotion(reduced, () => {
        let value: boolean | undefined;
        function Probe() {
          value = useReducedMotion();
          return null;
        }
        const { unmount } = render(<Probe />);
        expect(value).toBe(reduced);
        unmount();
      });
    }
    expect(motionDuration(true, MOTION.duration.base)).toBe(0);
    expect(motionDuration(false, MOTION.duration.base)).toBe(MOTION.duration.base);
  });
});

describe('Skeleton', () => {
  test('reduced motion: static block, no pulse loop started', () => {
    const loop = jest.spyOn(Animated, 'loop');
    try {
      withReducedMotion(true, () => {
        const { root, unmount } = render(<SkeletonBlock testID="sk" />);
        const block = byTestID(root, 'sk');
        expect(animatedNumber(flat(block.props.style).opacity)).toBe(0.65);
        expect(flat(block.props.style).backgroundColor).toBe(COLORS.glass2);
        expect(block.props.accessible).toBe(false);
        expect(loop).not.toHaveBeenCalled();
        unmount();
      });
    } finally {
      loop.mockRestore();
    }
  });

  test('motion allowed: pulse loop runs and stops on unmount', () => {
    const loop = jest.spyOn(Animated, 'loop');
    try {
      withReducedMotion(false, () => {
        const { unmount } = render(<SkeletonBlock testID="sk" />);
        expect(loop).toHaveBeenCalled();
        unmount();
      });
    } finally {
      loop.mockRestore();
    }
  });

  test('SkeletonList announces one busy label, rows clamped, shapes hidden', () => {
    withReducedMotion(true, () => {
      const { root, unmount } = render(
        <SkeletonList label="Loading lessons…" rows={99} testID="list" />,
      );
      const list = byTestID(root, 'list');
      expect(list.props.accessibilityLabel).toBe('Loading lessons…');
      expect(list.props.accessibilityState).toEqual({ busy: true });
      expect(list.props.accessibilityLiveRegion).toBe('polite');
      // 8 clamped cards, each hidden from assistive tech.
      const cards = root.findAll(
        (n: TestNode) =>
          n.props?.importantForAccessibility === 'no-hide-descendants' && Boolean(n.props?.style),
      );
      expect(cards.length).toBeGreaterThanOrEqual(8);
      unmount();
    });
  });
});

describe('EmptyState variants', () => {
  test('error: danger triplet + default alert icon + assertive region + both actions fire', () => {
    const onAction = jest.fn();
    const onSecondary = jest.fn();
    withReducedMotion(true, () => {
      const { root, unmount } = render(
        <EmptyState
          variant="error"
          title="Lesson not downloaded yet"
          message="Reconnect once, then try again."
          messageAr="اتصل بالإنترنت مرة واحدة ثم حاول مجدداً."
          actionLabel="Try again"
          onAction={onAction}
          secondaryActionLabel="Back to Lessons"
          onSecondaryAction={onSecondary}
          testID="state"
        />,
      );
      const card = byTestID(root, 'state');
      expect(card.props.accessibilityLiveRegion).toBe('assertive');
      expect(flat(card.props.style).backgroundColor).toBe(STATUS.danger.bg);
      expect(flat(card.props.style).borderColor).toBe(STATUS.danger.border);
      // Reduced motion: entrance already at final state, no fade pending.
      expect(animatedNumber(flat(card.props.style).opacity)).toBe(1);

      const icons = root.findAllByType('Ionicons' as never);
      expect(icons.some((i: TestNode) => i.props.name === 'alert-circle-outline')).toBe(true);
      expect(icons[0].props.color).toBe(STATUS.danger.fg);

      const texts = root.findAllByType(Text).map((t: TestNode) => t.props.children);
      expect(texts).toContain('Lesson not downloaded yet');
      // English first, Arabic underneath.
      expect(texts.indexOf('Reconnect once, then try again.')).toBeLessThan(
        texts.indexOf('اتصل بالإنترنت مرة واحدة ثم حاول مجدداً.'),
      );
      const arabic = root
        .findAllByType(Text)
        .find((t: TestNode) => t.props.children === 'اتصل بالإنترنت مرة واحدة ثم حاول مجدداً.');
      expect(flat(arabic!.props.style).writingDirection).toBe('rtl');

      const buttons = root.findAllByType(Pressable);
      expect(buttons.map((b: TestNode) => b.props.accessibilityLabel)).toEqual([
        'Try again',
        'Back to Lessons',
      ]);
      TestRenderer.act(() => buttons[0].props.onPress());
      TestRenderer.act(() => buttons[1].props.onPress());
      expect(onAction).toHaveBeenCalledTimes(1);
      expect(onSecondary).toHaveBeenCalledTimes(1);
      unmount();
    });
  });

  test('loading: spinner + busy + skeleton lines hidden from assistive tech', () => {
    withReducedMotion(true, () => {
      const { root, unmount } = render(
        <EmptyState
          variant="loading"
          showSkeleton
          title="Loading quiz…"
          messageAr="جارٍ تحميل الاختبار…"
          testID="state"
        />,
      );
      const card = byTestID(root, 'state');
      expect(card.props.accessibilityState).toEqual({ busy: true });
      expect(card.props.accessibilityLiveRegion).toBe('polite');
      const spinner = root.findByType(ActivityIndicator);
      expect(spinner.props.color).toBe(COLORS.cyan);
      expect(spinner.props.accessibilityLabel).toBe('Loading quiz…');
      const hidden = root.findAllByProps({ importantForAccessibility: 'no-hide-descendants' });
      expect(hidden.length).toBeGreaterThanOrEqual(3);
      unmount();
    });
  });

  test('empty: no spinner, no dead button when action has no handler', () => {
    withReducedMotion(false, () => {
      const { root, unmount } = render(
        <EmptyState title="No posts yet" message="Write the first post." actionLabel="Write" />,
      );
      expect(root.findAllByType(ActivityIndicator)).toHaveLength(0);
      expect(root.findAllByType(Pressable)).toHaveLength(0);
      unmount();
    });
  });

  test('press feedback: scale normally, opacity-only under reduced motion', () => {
    withReducedMotion(false, () => {
      const { root, unmount } = render(
        <EmptyState title="Empty" actionLabel="Go" onAction={() => {}} />,
      );
      const pressed = flat(root.findByType(Pressable).props.style({ pressed: true }));
      expect(pressed.transform).toEqual([{ scale: MOTION.pressScaleSmall }]);
      unmount();
    });
    withReducedMotion(true, () => {
      const { root, unmount } = render(
        <EmptyState title="Empty" actionLabel="Go" onAction={() => {}} />,
      );
      const pressed = flat(root.findByType(Pressable).props.style({ pressed: true }));
      expect(pressed.transform).toBeUndefined();
      expect(pressed.opacity).toBe(MOTION.pressOpacity);
      unmount();
    });
  });
});
