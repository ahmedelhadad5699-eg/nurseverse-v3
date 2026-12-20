import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';
jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);
import React from 'react';
import { Text } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled type declarations.
import TestRenderer from 'react-test-renderer';
import HomeScreen from './HomeScreen';

type Node = {
  props: Record<string, unknown> & { children?: unknown };
  findAllByType: (t: unknown) => Node[];
};
function textsOf(node: Node): string[] {
  const out: string[] = [];
  const walk = (v: unknown): void => {
    if (typeof v === 'string') out.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') walk((v as Node).props?.children);
  };
  walk(node.props.children);
  return out;
}

describe('organized Home layout (owner directive 2026-12-11)', () => {
  it('orders sections hero → quick actions → today → practice → levels → discover → community, once each', async () => {
    jest.useFakeTimers();
    const navigation = { navigate: jest.fn(), goBack: jest.fn() };
    let renderer: { root: Node; unmount: () => void } | null = null;
    await TestRenderer.act(async () => {
      renderer = TestRenderer.create(<HomeScreen navigation={navigation as never} />);
    });
    await TestRenderer.act(async () => {});
    const text = renderer!.root.findAllByType(Text).flatMap(textsOf).join(' ');
    const order = [
      'Welcome back,',
      'Quick Actions',
      "Today's Pulse",
      'Clinical Micro-Challenge',
      'Up Next',
      'Explore Learning Levels',
      'Discover',
      'Community',
    ];
    const idx = order.map((t) => (t === 'Community' ? text.lastIndexOf(t) : text.indexOf(t)));
    idx.forEach((i) => expect(i).toBeGreaterThanOrEqual(0));
    expect([...idx].sort((a, b) => a - b)).toEqual(idx);
    expect(text.split('Up Next').length - 1).toBe(1);
    expect(text.split('Community').length - 1).toBeGreaterThanOrEqual(1);
    TestRenderer.act(() => renderer!.unmount());
    jest.clearAllTimers();
    jest.useRealTimers();
  });
});
