/**
 * Owner gate: a device that is not the verified owner must see only a
 * generic refusal — no console name, no PIN setup to claim it with.
 */
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);
jest.mock('../state/ownerAccess', () => ({
  currentOwnerIdentity: jest.fn(async () => null),
  ownerActionsFor: jest.fn(() => []),
}));

import React from 'react';
import { Text } from 'react-native';
// @ts-ignore — react-test-renderer has no bundled type declarations.
import TestRenderer from 'react-test-renderer';
import { ForumProvider } from '../state/ForumContext';
import { ProgressProvider } from '../state/ProgressContext';
import { StoreProvider } from '../state/StoreContext';
import { ProfileProvider } from '../state/ProfileContext';
import { OwnerProvider } from '../state/OwnerContext';
import OwnerScreen from './OwnerScreen';

const stubNav = { goBack: () => {}, navigate: () => {} } as never;

function allText(root: {
  findAllByType: (t: unknown) => Array<{ props: { children?: unknown } }>;
}): string[] {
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
  return out;
}

it('unauthorized device gets a generic refusal that reveals nothing', async () => {
  let renderer: { root: Parameters<typeof allText>[0]; unmount: () => void } | null = null;
  await TestRenderer.act(async () => {
    renderer = TestRenderer.create(
      <ProgressProvider>
        <ForumProvider>
          <StoreProvider>
            <ProfileProvider>
              <OwnerProvider>
                <OwnerScreen navigation={stubNav} />
              </OwnerProvider>
            </ProfileProvider>
          </StoreProvider>
        </ForumProvider>
      </ProgressProvider>,
    );
  });
  const texts = allText(renderer!.root);
  expect(texts).toContain('Not available');
  expect(texts.join(' ')).not.toMatch(/Owner|Admin|PIN|console/i);
  renderer!.unmount();
});
