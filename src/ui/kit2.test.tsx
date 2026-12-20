import React from 'react';
import { TextInput } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import type { TestRendererHandle } from '../test-utils/testTypes';
import * as kit2 from './kit2';
import { Input } from './kit2';

function render(node: React.ReactElement) {
  let renderer: TestRendererHandle | null = null;
  TestRenderer.act(() => {
    renderer = TestRenderer.create(node);
  });
  return renderer as unknown as TestRendererHandle;
}

describe('kit2 Input', () => {
  it('passes autoComplete/textContentType/returnKeyType through', () => {
    const { root, unmount } = render(
      <Input
        icon="mail-outline"
        value=""
        onChangeText={() => {}}
        placeholder="Email"
        autoComplete="email"
        textContentType="emailAddress"
        returnKeyType="next"
      />,
    );
    const field = root.findByType(TextInput);
    expect(field.props.autoComplete).toBe('email');
    expect(field.props.textContentType).toBe('emailAddress');
    expect(field.props.returnKeyType).toBe('next');
    expect(field.props['aria-invalid']).toBeUndefined();
    unmount();
  });
  it('error marks the field invalid for assistive tech', () => {
    const { root, unmount } = render(
      <Input
        icon="lock-closed-outline"
        value=""
        onChangeText={() => {}}
        placeholder="Password"
        secure
        autoComplete="current-password"
        textContentType="password"
        returnKeyType="done"
        error="Password is required"
      />,
    );
    const field = root.findByType(TextInput);
    expect(field.props['aria-invalid']).toBe(true);
    expect(field.props.accessibilityState).toEqual({ invalid: true });
    unmount();
  });
});

describe('kit2 dead exports removed', () => {
  it('Top/Tabs2/StateView/Skeleton are gone (zero uses verified)', () => {
    const k = kit2 as Record<string, unknown>;
    expect(k.Top).toBeUndefined();
    expect(k.Tabs2).toBeUndefined();
    expect(k.StateView).toBeUndefined();
    expect(k.Skeleton).toBeUndefined();
  });
});
