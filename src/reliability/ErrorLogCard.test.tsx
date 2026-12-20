/**
 * Settings error-log card: real count, honest off-by-default opt-in,
 * export/clear disabled when the log is genuinely empty (no dead taps).
 */
import React from 'react';
import { Switch, Text } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled type declarations.
import TestRenderer from 'react-test-renderer';
import type { TestNode, TestRendererHandle } from '../test-utils/testTypes';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ErrorLogCard from './ErrorLogCard';
import { __resetErrorLogForTests, recordError } from './errorLog';

async function renderCard() {
  let renderer: TestRendererHandle | null = null;
  await TestRenderer.act(async () => {
    renderer = TestRenderer.create(<ErrorLogCard />);
  });
  return renderer as unknown as TestRendererHandle;
}

const texts = (root: TestNode): string =>
  root
    .findAllByType(Text)
    .map((t: TestNode) => String(t.props.children))
    .join(' ');

beforeEach(async () => {
  __resetErrorLogForTests();
  await AsyncStorage.clear();
});

describe('ErrorLogCard', () => {
  it('shows honest empty state, reporting off, export/clear disabled', async () => {
    const { root } = await renderCard();
    const all = texts(root);
    expect(all).toContain('No crashes recorded on this device.');
    expect(all).toContain('nothing is sent anywhere unless you switch reporting on');
    expect(root.findByType(Switch).props.value).toBe(false);
    const exportBtn = root.findByProps({
      accessibilityLabel: 'Export the on-device error log as JSON',
    });
    expect(exportBtn.props.disabled).toBe(true);
  });

  it('shows the real recorded count after a crash', async () => {
    await recordError(new TypeError('settings crash'), { source: 'error-boundary' });
    await recordError(new TypeError('settings crash'), { source: 'error-boundary' });
    const { root } = await renderCard();
    expect(texts(root)).toContain('2 crashes recorded');
    expect(texts(root)).toContain('last TypeError');
  });

  it('refuses to enable external reporting without a valid endpoint', async () => {
    const { root } = await renderCard();
    await TestRenderer.act(async () => {
      root.findByType(Switch).props.onValueChange(true);
    });
    expect(root.findByType(Switch).props.value).toBe(false);
    expect(texts(root)).toContain('Reporting stays off');
  });
});
