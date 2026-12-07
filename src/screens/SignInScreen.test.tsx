/**
 * Sign-in auth surface: Google is a real, enabled OAuth row; Facebook is
 * honestly gated (Meta app not Live for the public) with the accurate
 * reason on tap; layout is a centred max-width column so it adapts from
 * a 320px phone to desktop without stretching or overflowing.
 */
import React from 'react';
import { Text } from 'react-native';
// @ts-ignore — react-test-renderer has no bundled type declarations.
import TestRenderer from 'react-test-renderer';
import SignInScreen from './SignInScreen';

type Node = {
  props: Record<string, unknown> & { children?: unknown; style?: unknown };
  findAll: (predicate: (node: Node) => boolean) => Node[];
  findAllByType: (type: unknown) => Node[];
};

function allText(root: Node): string {
  const out: string[] = [];
  const walk = (value: unknown): void => {
    if (typeof value === 'string') out.push(value);
    else if (Array.isArray(value)) value.forEach(walk);
  };
  root.findAllByType(Text).forEach((node) => walk(node.props.children));
  return out.join(' ');
}

async function render() {
  let renderer: { root: Node; unmount: () => void } | null = null;
  await TestRenderer.act(async () => {
    renderer = TestRenderer.create(<SignInScreen navigation={{ navigate: jest.fn() } as never} />);
  });
  await TestRenderer.act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  return renderer!;
}

describe('SignInScreen social rows', () => {
  jest.setTimeout(30000);

  it('shows Google ready and Facebook honestly gated with the Meta reason', async () => {
    const { root, unmount } = await render();
    const labels = root
      .findAll((node) => typeof node.props.accessibilityLabel === 'string')
      .map((node) => node.props.accessibilityLabel as string);
    expect(labels).toContain('Continue with Google');
    expect(labels.some((label) => /Continue with Facebook.*coming soon/i.test(label))).toBe(true);
    expect(allText(root)).toMatch(/Pending Meta public approval/);
    expect(allText(root)).toMatch(/Coming soon/);

    const facebook = root.findAll(
      (node) =>
        typeof node.props.accessibilityLabel === 'string' &&
        (node.props.accessibilityLabel as string).startsWith('Continue with Facebook') &&
        typeof node.props.onPress === 'function',
    )[0];
    expect(facebook).toBeDefined();
    await TestRenderer.act(async () => {
      (facebook.props.onPress as () => void)();
    });
    expect(allText(root)).toMatch(/waiting for Meta to approve/);
    unmount();
  });

  it('uses a centred max-width column and >=44pt provider touch targets', async () => {
    const { root, unmount } = await render();
    const styles = root
      .findAll((node) => node.props.style !== undefined)
      .map((node) => node.props.style);
    const flat = JSON.stringify(styles);
    expect(flat).toContain('"maxWidth":560');
    // Provider rows resolve their style function to a >=44pt minHeight.
    const providerRows = root.findAll(
      (node) =>
        typeof node.props.accessibilityLabel === 'string' &&
        (node.props.accessibilityLabel as string).startsWith('Continue with') &&
        typeof node.props.onPress === 'function',
    );
    expect(providerRows.length).toBeGreaterThanOrEqual(2);
    providerRows.forEach((row) => {
      const styleFn = row.props.style as (state: { pressed: boolean }) => { minHeight?: number };
      expect(styleFn({ pressed: false }).minHeight).toBeGreaterThanOrEqual(44);
    });
    unmount();
  });
});
