/**
 * ICU pathway on the specialty detail screen: 7 stages, real progress,
 * continue button and practice tools render for the ICU track only.
 */
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import React from 'react';
import { Text } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled type declarations.
import TestRenderer from 'react-test-renderer';
import SpecialtyDetailScreen from './SpecialtyDetailScreen';
import { ProgressProvider } from '../state/ProgressContext';

type Node = {
  props: Record<string, unknown> & { children?: unknown };
  findAllByType: (type: unknown) => Node[];
};

function allText(root: Node): string {
  const walk = (value: unknown, out: string[]): void => {
    if (typeof value === 'string' || typeof value === 'number') out.push(String(value));
    else if (Array.isArray(value)) value.forEach((v) => walk(v, out));
  };
  return root
    .findAllByType(Text)
    .flatMap((node) => {
      const out: string[] = [];
      walk(node.props.children, out);
      return out;
    })
    .join(' ');
}

async function renderTrack(trackId: string): Promise<string> {
  let renderer: { root: Node; unmount: () => void } | null = null;
  await TestRenderer.act(async () => {
    renderer = TestRenderer.create(
      <ProgressProvider>
        <SpecialtyDetailScreen
          navigation={{ navigate: jest.fn(), goBack: jest.fn() } as never}
          route={{ params: { trackId } } as never}
        />
      </ProgressProvider>,
    );
  });
  await TestRenderer.act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  const text = allText(renderer!.root);
  renderer!.unmount();
  return text;
}

describe('ICU pathway section', () => {
  jest.setTimeout(90000);
  it('renders 7 stages, 51-lesson progress and tools for ICU', async () => {
    const text = await renderTrack('icu');
    expect(text).toContain('ICU Pathway — 7 Stages');
    expect(text).toContain('51');
    expect(text).toContain('1 · Recognise & Respond');
    expect(text).toContain('7 · ICU Daily Care, Family & Mastery');
    expect(text).toContain('Continue: ABCDE Assessment in Critical Care');
    expect(text).toContain('Simulation Lab');
    expect(text).toContain('Drug Reference — ICU medicines');
  });

  it('does not render the pathway for other tracks', async () => {
    const text = await renderTrack('emerg');
    expect(text).not.toContain('ICU Pathway — 7 Stages');
  });
});
