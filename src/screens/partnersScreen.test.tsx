/**
 * Phase 5 render test: with all partner-program flags shipped off, the
 * Partners screen shows the honest closed state — no invented sponsors,
 * jobs, products, prices or form — and MoreScreen carries no Partners
 * link while the flags are off.
 */
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import React from 'react';
import { Text } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import PartnersScreen from './PartnersScreen';
import MoreScreen from './MoreScreen';
import { ProfileProvider } from '../state/ProfileContext';
import { ProgressProvider } from '../state/ProgressContext';

const stubNav = { goBack: () => {}, navigate: () => {} } as never;

function allText(root: {
  findAllByType: (t: unknown) => Array<{ props: { children?: unknown } }>;
}): string {
  const out: string[] = [];
  const walk = (node: unknown): void => {
    if (typeof node === 'string' || typeof node === 'number') out.push(String(node));
    else if (Array.isArray(node)) node.forEach(walk);
    else if (node && typeof node === 'object') {
      const props = (node as { props?: { children?: unknown } }).props;
      if (props && 'children' in props) walk(props.children);
    }
  };
  for (const textNode of root.findAllByType(Text)) walk(textNode.props.children);
  return out.join(' ');
}

describe('PartnersScreen (flags shipped off)', () => {
  it('shows the honest closed state and no fake listings or form', async () => {
    let renderer: { root: Parameters<typeof allText>[0]; unmount: () => void } | null = null;
    await TestRenderer.act(async () => {
      renderer = TestRenderer.create(<PartnersScreen navigation={stubNav} />);
    });
    const text = allText(renderer!.root);
    expect(text).toMatch(/Not open yet/);
    expect(text).toMatch(/no partners, sponsors, jobs or products/);
    expect(text).toMatch(/never pay recruitment fees/);
    expect(text).not.toMatch(/Expression of interest/);
    expect(text).not.toMatch(/\$\d/);
    renderer!.unmount();
  });

  it('MoreScreen has no Partners link while all partner flags are off', async () => {
    let renderer: { root: Parameters<typeof allText>[0]; unmount: () => void } | null = null;
    await TestRenderer.act(async () => {
      renderer = TestRenderer.create(
        <ProgressProvider>
          <ProfileProvider>
            <MoreScreen navigation={stubNav} />
          </ProfileProvider>
        </ProgressProvider>,
      );
    });
    const text = allText(renderer!.root);
    expect(text).not.toMatch(/licensed partners only/);
    renderer!.unmount();
  });
});
