/**
 * Shared structural types for react-test-renderer trees in tests.
 *
 * react-test-renderer ships no type declarations in this repo and
 * @types/react-test-renderer is not installed (free-only rule: no new
 * dependency for test typing), so renderer imports carry a
 * `@ts-expect-error` and the resulting tree is cast to these types
 * instead of `any`. Test-only: production code must not import this.
 *
 * Handler and style props are declared in the shape tests invoke them
 * (onPress/onFocus/... callable, Pressable style callable with a
 * pressed state and readable as a style record). That keeps existing
 * call sites compiling unchanged; a node selected for a handler that
 * does not actually carry it still throws at runtime, exactly as it
 * did when the tree was `any`. Every other prop stays `unknown`, so
 * assertions must narrow before use.
 */
import type { ReactElement } from 'react';

export type TestEventHandler = (...args: unknown[]) => unknown;

/** Pressable style: a style record, or a function of pressed state. */
export type TestStyle = Record<string, unknown> & ((state: { pressed: boolean }) => unknown);

export interface TestProps extends Record<string, unknown> {
  children?: unknown;
  accessibilityLabel: string;
  accessibilityState: Record<string, unknown>;
  accessibilityValue: Record<string, unknown>;
  style: TestStyle;
  onPress: TestEventHandler;
  onFocus: TestEventHandler;
  onBlur: TestEventHandler;
  onChangeText: TestEventHandler;
  onValueChange: TestEventHandler;
}

export interface TestNode {
  props: TestProps;
  children?: unknown[];
  type?: unknown;
  findAll: (predicate: (node: TestNode) => boolean) => TestNode[];
  findAllByType: (type: unknown) => TestNode[];
  findAllByProps: (props: Record<string, unknown>) => TestNode[];
  findByType: (type: unknown) => TestNode;
  findByProps: (props: Record<string, unknown>) => TestNode;
}

export interface TestRenderer {
  root: TestNode;
  update: (element: ReactElement) => void;
  unmount: () => void;
  toJSON: () => unknown;
}

/**
 * Alias for files that already bind the name `TestRenderer` to the
 * react-test-renderer default import.
 */
export type TestRendererHandle = TestRenderer;
