/**
 * Owner request 2026-12-11: in Challenges, the university is chosen from
 * the nursing colleges of the country the learner registered with.
 */
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled type declarations.
import TestRenderer from 'react-test-renderer';
import type { TestNode, TestRendererHandle } from '../test-utils/testTypes';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CompetitionPanel from './CompetitionPanel';
import { ProfileProvider, PROFILE_STORAGE_KEY } from '../state/ProfileContext';

function allText(root: TestNode): string {
  const out: string[] = [];
  const walk = (node: unknown): void => {
    if (typeof node === 'string' || typeof node === 'number') out.push(String(node));
    else if (Array.isArray(node)) node.forEach(walk);
    else if (node && typeof node === 'object') {
      const props = (node as { props?: { children?: unknown } }).props;
      if (props && 'children' in props) walk(props.children);
    }
  };
  for (const n of root.findAllByType(Text)) walk(n.props.children);
  return out.join(' ');
}

describe('CompetitionPanel college picker', () => {
  it('offers only the registered country colleges (Egypt)', async () => {
    await AsyncStorage.setItem(
      PROFILE_STORAGE_KEY,
      JSON.stringify({
        profile: {
          name: 'Ahmed Elhadad',
          country: 'Egypt',
          role: 'Other',
          academic: {},
          createdAtISO: '2026-12-11T00:00:00.000Z',
        },
        signedIn: true,
      }),
    );
    let renderer!: TestRendererHandle;
    await TestRenderer.act(async () => {
      renderer = TestRenderer.create(
        <ProfileProvider>
          <CompetitionPanel />
        </ProfileProvider>,
      );
    });
    await TestRenderer.act(async () => {});
    expect(allText(renderer.root)).toMatch(
      /Nursing colleges in\s+Egypt\s+— your registered country/,
    );

    const selector = renderer.root
      .findAllByType(TouchableOpacity)
      .find((n: TestNode) => n.props.accessibilityLabel === 'Choose your nursing college in Egypt');
    expect(selector).toBeTruthy();
    await TestRenderer.act(async () => {
      selector!.props.onPress();
    });
    const joined = allText(renderer.root);
    expect(joined).toMatch(/Faculty of Nursing, Mansoura University/);
    expect(joined).toMatch(/كلية التمريض – جامعة المنصورة/);
    expect(joined).not.toMatch(/King Saud University/);
    expect(joined).toMatch(/Other \/ not listed/);
    renderer.unmount();
  });
});
