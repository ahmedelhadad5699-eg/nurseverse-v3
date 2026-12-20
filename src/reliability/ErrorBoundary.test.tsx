/**
 * Reliability: a render crash is contained with an honest bilingual
 * fallback + working retry, instead of white-screening the whole app.
 */
import React from 'react';
import { Pressable, Text } from 'react-native';
// @ts-ignore — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import ErrorBoundary from './ErrorBoundary';
import { COLORS } from '../theme';

let shouldThrow = true;
function Boom(): React.ReactElement {
  if (shouldThrow) throw new Error('render exploded');
  return <Text>recovered</Text>;
}

function render(node: React.ReactElement) {
  let renderer: { root: any; update: (n: React.ReactElement) => void; unmount: () => void } | null =
    null;
  TestRenderer.act(() => {
    renderer = TestRenderer.create(node);
  });
  return renderer as unknown as {
    root: any;
    update: (n: React.ReactElement) => void;
    unmount: () => void;
  };
}

const texts = (root: any): string[] =>
  root.findAllByType(Text).map((t: any) => String(t.props.children));

describe('ErrorBoundary', () => {
  let consoleError: jest.SpyInstance;
  beforeEach(() => {
    shouldThrow = true;
    consoleError = jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });
  afterEach(() => consoleError.mockRestore());

  it('renders children untouched when nothing throws', () => {
    shouldThrow = false;
    const { root } = render(
      <ErrorBoundary>
        <Boom />
      </ErrorBoundary>,
    );
    expect(texts(root)).toContain('recovered');
  });

  it('contains a crash: bilingual fallback, identity navy, no error details leaked', () => {
    const onError = jest.fn();
    const { root } = render(
      <ErrorBoundary onError={onError}>
        <Boom />
      </ErrorBoundary>,
    );
    const all = texts(root).join(' ');
    expect(all).toContain('Something went wrong on this screen');
    expect(all).toContain('حدث خطأ في هذه الشاشة');
    expect(all).not.toContain('render exploded');
    expect(onError).toHaveBeenCalledTimes(1);
    const fallback = root.findByProps({ testID: 'nv-error-boundary' });
    const style = Object.assign({}, ...([] as unknown[]).concat(fallback.props.style));
    expect(style.backgroundColor).toBe(COLORS.background); // locked #04101F
  });

  it('retry remounts children and recovers', () => {
    const { root } = render(
      <ErrorBoundary>
        <Boom />
      </ErrorBoundary>,
    );
    shouldThrow = false;
    TestRenderer.act(() => {
      root.findByType(Pressable).props.onPress();
    });
    expect(texts(root)).toContain('recovered');
  });

  it('resetKeys change auto-recovers (e.g. navigating away)', () => {
    const { root, update } = render(
      <ErrorBoundary resetKeys={['screen-a']}>
        <Boom />
      </ErrorBoundary>,
    );
    expect(texts(root).join(' ')).toContain('Something went wrong');
    shouldThrow = false;
    TestRenderer.act(() => {
      update(
        <ErrorBoundary resetKeys={['screen-b']}>
          <Boom />
        </ErrorBoundary>,
      );
    });
    expect(texts(root)).toContain('recovered');
  });

  it('a throwing onError logger cannot crash the fallback', () => {
    const { root } = render(
      <ErrorBoundary
        onError={() => {
          throw new Error('logger down');
        }}
      >
        <Boom />
      </ErrorBoundary>,
    );
    expect(texts(root).join(' ')).toContain('Try again');
  });
});
