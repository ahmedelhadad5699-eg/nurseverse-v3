import React from 'react';
import { Text } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled type declarations.
import TestRenderer from 'react-test-renderer';
import { ReferencesBox } from './StudyPanels';
import { lessonReferenceSummary } from '../../content/referenceRegistry';

function renderText(element: React.ReactElement): string {
  let renderer: {
    root: { findAllByType: (t: unknown) => Array<{ props: { children?: unknown } }> };
  };
  TestRenderer.act(() => {
    renderer = TestRenderer.create(element);
  });
  return renderer!.root
    .findAllByType(Text)
    .map((node) => String(node.props.children ?? ''))
    .join(' ');
}

test('textbook-only lesson shows the book as background, never as verified', () => {
  const summary = lessonReferenceSummary({
    id: 't',
    title: 'Hygiene Care and Bed Bathing',
    unit: 'Fundamentals of Nursing Practice',
    references: ['Aligned to WHO guidance'],
  });
  const text = renderText(
    <ReferencesBox
      references={['Aligned to WHO guidance']}
      verifiedCitation={summary.verifiedCitation}
      verifiedLabelEn={summary.labelEn}
      verifiedLabelAr={summary.labelAr}
      textbookCitation={summary.textbookCitation}
      textbookLabelEn={summary.textbookLabelEn}
      textbookLabelAr={summary.textbookLabelAr}
    />,
  );
  expect(text).toContain('No verified document-level source');
  expect(text).toContain('Background textbook');
  expect(text).toContain('not a clinical guideline');
  expect(text).toContain('Clinical Nursing Skills');
  expect(text).toContain('https://openstax.org/details/books/clinical-nursing-skills');
  expect(text).toMatch(/[\u0600-\u06FF]/);
});

test('verified lesson still shows its guideline citation first-class', () => {
  const summary = lessonReferenceSummary({
    id: 'v',
    title: 'Sepsis: recognition and the first hour',
    references: [],
  });
  const text = renderText(
    <ReferencesBox
      references={[]}
      verifiedCitation={summary.verifiedCitation}
      verifiedLabelEn={summary.labelEn}
      verifiedLabelAr={summary.labelAr}
      textbookCitation={summary.textbookCitation}
      textbookLabelEn={summary.textbookLabelEn}
      textbookLabelAr={summary.textbookLabelAr}
    />,
  );
  expect(text).toContain('Verified document-level source');
  expect(text).toContain('NG51');
});
