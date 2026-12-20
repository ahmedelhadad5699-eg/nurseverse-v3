/**
 * Settings Web Vitals card: honest empty state, real measured values,
 * export/clear disabled when genuinely empty (no dead taps).
 */
import React from 'react';
import { Text } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled type declarations.
import TestRenderer from 'react-test-renderer';
import type { TestNode, TestRendererHandle } from '../test-utils/testTypes';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PerfVitalsCard from './PerfVitalsCard';
import { __resetPerfVitalsForTests, recordPerfVitalsSession } from './perfVitals';

async function renderCard() {
  let renderer: TestRendererHandle | null = null;
  await TestRenderer.act(async () => {
    renderer = TestRenderer.create(<PerfVitalsCard />);
  });
  return renderer as unknown as TestRendererHandle;
}

const texts = (root: TestNode): string =>
  root
    .findAllByType(Text)
    .map((t: TestNode) =>
      Array.isArray(t.props.children) ? t.props.children.join('') : String(t.props.children),
    )
    .join(' ');

beforeEach(async () => {
  __resetPerfVitalsForTests();
  await AsyncStorage.clear();
});

describe('PerfVitalsCard', () => {
  it('shows honest empty state and disabled export/clear', async () => {
    const { root } = await renderCard();
    const all = texts(root);
    // Jest has no document: the card must say web-only, not invent data.
    expect(all).toContain('measured in the web version only');
    expect(all).toContain('nothing is sent anywhere');
    expect(all).toContain('Not measured yet');
    expect(
      root.findByProps({ accessibilityLabel: 'Export the on-device performance records as JSON' })
        .props.disabled,
    ).toBe(true);
    expect(
      root.findByProps({ accessibilityLabel: 'Clear the on-device performance records' }).props
        .disabled,
    ).toBe(true);
  });

  it('shows real p75 values and ratings from recorded sessions', async () => {
    await recordPerfVitalsSession({
      at: '2026-12-11T08:00:00.000Z',
      release: '1.0.0',
      navigationType: 'navigate',
      lcpMs: 1800,
      cls: 0.05,
      inpMs: 120,
      fcpMs: 900,
      ttfbMs: 300,
      domContentLoadedMs: 1200,
      loadMs: 2000,
      longTaskCount: 3,
      longTaskTotalMs: 200,
      longTaskMaxMs: 90,
      interactionCount: 4,
    });
    const { root } = await renderCard();
    const all = texts(root);
    expect(all).toContain('1 session recorded');
    expect(all).toContain('1.80 s · Good'); // LCP p75
    expect(all).toContain('0.050 · Good'); // CLS p75
    expect(all).toContain('120 ms · Good'); // INP p75
    expect(all).toContain('3 long tasks total');
    expect(
      root.findByProps({ accessibilityLabel: 'Export the on-device performance records as JSON' })
        .props.disabled,
    ).toBe(false);
  });
});
