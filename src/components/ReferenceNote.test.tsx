import React from 'react';
import { Text } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled type declarations.
import TestRenderer from 'react-test-renderer';
import ReferenceNote from './ReferenceNote';

function renderText(simKey: string): string {
  let renderer: {
    root: { findAllByType: (t: unknown) => Array<{ props: { children?: unknown } }> };
  };
  TestRenderer.act(() => {
    renderer = TestRenderer.create(<ReferenceNote simKey={simKey} />);
  });
  return renderer!.root
    .findAllByType(Text)
    .map((node) => String(node.props.children ?? ''))
    .join(' ');
}

test('mapped simulation shows its verified citation, EN + AR', () => {
  const text = renderText('sepsis');
  expect(text).toContain('NG51');
  expect(text).toContain('https://www.nice.org.uk/guidance/ng51');
  expect(text).toContain('not clinically approved');
  expect(text).toMatch(/[\u0600-\u06FF]/);
});

test('unmapped simulation says so instead of borrowing a guideline', () => {
  const text = renderText('opioid');
  expect(text).toContain('No verified document-level source');
  expect(text).not.toContain('https://');
});
