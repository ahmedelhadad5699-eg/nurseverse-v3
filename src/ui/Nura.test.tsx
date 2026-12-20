import React from 'react';
import { AccessibilityInfo, Animated } from 'react-native';
// @ts-ignore — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import { Nura, NURA_STATES } from './Nura';
import type { NuraState } from './Nura';

type Renderer = {
  root: {
    findByProps: (props: Record<string, unknown>) => { props: Record<string, any> };
    findAll: (
      fn: (node: { props: Record<string, any> }) => boolean,
    ) => { props: Record<string, any> }[];
  };
  unmount: () => void;
  update: (element: React.ReactElement) => void;
};

function render(element: React.ReactElement): Renderer {
  let renderer: Renderer | undefined;
  TestRenderer.act(() => {
    renderer = TestRenderer.create(element) as Renderer;
  });
  return renderer as Renderer;
}

const PHRASE: Record<NuraState, string> = {
  welcome: 'welcoming you',
  idle: 'ready to learn',
  happy: 'happy',
  joyful: 'joyful',
  encouraging: 'encouraging you',
  sad: 'sad with you',
  celebrating: 'celebrating',
  thinking: 'thinking',
  reading: 'reading with you',
  teaching: 'teaching you',
  laptop: 'studying with you',
  sleeping: 'sleeping',
};

describe('Nura mascot', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it.each(NURA_STATES)('renders the %s state as a labelled image', (state) => {
    const r = render(<Nura state={state} size={96} />);
    const root = r.root.findByProps({ testID: 'nura' });
    expect(root.props.accessibilityRole).toBe('image');
    expect(root.props.accessibilityLabel).toContain('Nura');
    expect(root.props.accessibilityLabel).toContain(PHRASE[state]);
    // Owner character-sheet pose artwork is present as an image.
    expect(
      r.root.findAll(
        (n) => n.props && n.props.source !== undefined && n.props.resizeMode === 'contain',
      ).length,
    ).toBeGreaterThan(0);
    TestRenderer.act(() => r.unmount());
  });

  it('is a button with a tap label when tappable, and reports the tap', () => {
    const onPress = jest.fn();
    const r = render(<Nura state="idle" tapCycle onPress={onPress} />);
    const root = r.root.findByProps({ testID: 'nura' });
    expect(root.props.accessibilityRole).toBe('button');
    expect(root.props.accessibilityLabel).toContain('Tap to say hello');
    TestRenderer.act(() => {
      root.props.onPress();
    });
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(onPress).toHaveBeenCalledWith('happy');
    // Tap cycle visibly changed her state (label follows the artwork).
    const after = r.root.findByProps({ testID: 'nura' });
    expect(after.props.accessibilityLabel).toContain('happy');
    TestRenderer.act(() => r.unmount());
  });

  it('cycles through states on repeated taps and a controlled state resets it', () => {
    const r = render(<Nura state="idle" tapCycle />);
    const tap = () =>
      TestRenderer.act(() => {
        r.root.findByProps({ testID: 'nura' }).props.onPress();
      });
    tap();
    expect(r.root.findByProps({ testID: 'nura' }).props.accessibilityLabel).toContain('happy');
    tap();
    expect(r.root.findByProps({ testID: 'nura' }).props.accessibilityLabel).toContain('joyful');
    tap();
    expect(r.root.findByProps({ testID: 'nura' }).props.accessibilityLabel).toContain(
      'celebrating',
    );
    // A new controlled state (next quiz answer) wins over the tap cycle.
    TestRenderer.act(() => {
      r.update(<Nura state="encouraging" tapCycle />);
    });
    expect(r.root.findByProps({ testID: 'nura' }).props.accessibilityLabel).toContain(
      'encouraging you',
    );
    TestRenderer.act(() => r.unmount());
  });

  it('decorative mode hides her from assistive tech (quiz feedback text speaks)', () => {
    const r = render(<Nura state="encouraging" size={60} decorative />);
    const root = r.root.findByProps({ testID: 'nura' });
    expect(root.props.accessible).toBe(false);
    expect(root.props.accessibilityLabel).toBeUndefined();
    expect(root.props.importantForAccessibility).toBe('no-hide-descendants');
    TestRenderer.act(() => r.unmount());
  });

  it('respects reduced motion: no looping animation is started', async () => {
    jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(true as never);
    const loopSpy = jest.spyOn(Animated, 'loop');
    const r = render(<Nura state="celebrating" size={120} />);
    // Flush the isReduceMotionEnabled promise + state update.
    await TestRenderer.act(async () => {
      await Promise.resolve();
    });
    expect(loopSpy).not.toHaveBeenCalled();
    expect(r.root.findByProps({ testID: 'nura' }).props.accessibilityLabel).toContain(
      'celebrating',
    );
    TestRenderer.act(() => r.unmount());
  });

  it('honours an explicit accessibility label and size', () => {
    const r = render(
      <Nura
        state="thinking"
        size={140}
        accessibilityLabel="Nura is thinking about the simulation"
      />,
    );
    const root = r.root.findByProps({ testID: 'nura' });
    expect(root.props.accessibilityLabel).toBe('Nura is thinking about the simulation');
    expect(root.props.style).toEqual(
      expect.arrayContaining([expect.objectContaining({ width: 140, height: 140 })]),
    );
    TestRenderer.act(() => r.unmount());
  });
});
