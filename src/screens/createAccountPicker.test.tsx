/**
 * Country -> college picker on Create Account steps 1 and 2 (owner requests
 * 2026-12-07 and 2026-12-11): choose a country, that country's colleges appear, search
 * filters in English/Arabic, changing country clears the college, and
 * "Other / not listed" falls back to free text. The review step shows
 * both choices.
 */
import React from 'react';
import { Pressable, Text, TextInput } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled type declarations.
import TestRenderer from 'react-test-renderer';
import CreateAccountScreen, { graduationYears } from './CreateAccountScreen';
import { ProfileProvider } from '../state/ProfileContext';

type Node = {
  props: Record<string, unknown> & { children?: unknown };
  findAllByType: (t: unknown) => Node[];
};

function renderScreen(): Node {
  let renderer: { root: Node } | null = null;
  TestRenderer.act(() => {
    renderer = TestRenderer.create(
      <ProfileProvider>
        <CreateAccountScreen navigation={undefined} />
      </ProfileProvider>,
    );
  });
  return renderer!.root;
}

function pressByLabel(root: Node, labelPart: string) {
  const target = root
    .findAllByType(Pressable)
    .find((n) => String(n.props.accessibilityLabel ?? '').includes(labelPart));
  if (!target) throw new Error(`No pressable with label containing: ${labelPart}`);
  TestRenderer.act(() => {
    (target.props.onPress as () => void)();
  });
}

function pressCta(root: Node, label: string) {
  const target = root.findAllByType(Pressable).find((n) => n.props.accessibilityLabel === label);
  if (!target) throw new Error(`No CTA labelled: ${label}`);
  TestRenderer.act(() => {
    (target.props.onPress as () => void)();
  });
}

function typeInto(root: Node, placeholderPart: string, value: string) {
  const target = root
    .findAllByType(TextInput)
    .find((n) => String(n.props.placeholder ?? '').includes(placeholderPart));
  if (!target) throw new Error(`No input with placeholder containing: ${placeholderPart}`);
  TestRenderer.act(() => {
    (target.props.onChangeText as (v: string) => void)(value);
  });
}

function allText(root: Node): string {
  const out: string[] = [];
  const walk = (node: unknown): void => {
    if (typeof node === 'string' || typeof node === 'number') out.push(String(node));
    else if (Array.isArray(node)) node.forEach(walk);
    else if (node && typeof node === 'object') {
      const props = (node as Node).props;
      if (props && 'children' in props) walk(props.children);
    }
  };
  root.findAllByType(Text).forEach((n) => walk(n.props.children));
  return out.join(' | ');
}

function goToStep2(root: Node) {
  typeInto(root, 'Full Name', 'Test Student');
  typeInto(root, 'Gmail Address', 'student@gmail.com');
  typeInto(root, 'Password (8+', 'password123');
  typeInto(root, 'Confirm Password', 'password123');
  pressCta(root, 'Create Account');
  expect(allText(root)).toContain('Choose your country');
}

describe('graduation years (owner request 2026-12-11)', () => {
  it('includes years before the current year, back to 1970', () => {
    const years = graduationYears(2026);
    expect(years[0]).toBe('2032');
    expect(years).toContain('2026');
    expect(years).toContain('2025');
    expect(years).toContain('2000');
    expect(years[years.length - 1]).toBe('1970');
  });
});

describe('Create Account country -> college picker', () => {
  it('is visible on step 1: Egypt opens only Egyptian colleges', () => {
    const root = renderScreen();
    expect(allText(root)).toContain('Choose your country');
    pressByLabel(root, 'Country: Choose your country');
    pressByLabel(root, 'Egypt. مصر');
    expect(allText(root)).toContain('Faculty of Nursing, Mansoura University');
    expect(allText(root)).toContain('Faculty of Nursing, Nahda University');
    expect(allText(root)).not.toContain('Faculty of Nursing, University of Jordan');
    pressByLabel(root, 'Faculty of Nursing, Mansoura University');
    expect(allText(root)).toContain('Faculty of Nursing, Mansoura University');
  });

  it('shows the chosen country colleges, searches, and reviews both', () => {
    const root = renderScreen();
    goToStep2(root);

    // College is locked until a country is chosen; tapping it opens countries.
    pressByLabel(root, 'University or college: Choose your country first');
    expect(allText(root)).toContain('Egypt');
    expect(allText(root)).toContain('مصر');

    // Picking Egypt flows straight into Egypt's college list.
    pressByLabel(root, 'Egypt. مصر');
    expect(allText(root)).toContain('Faculty of Nursing, Mansoura University');
    expect(allText(root)).toContain('كلية التمريض – جامعة المنصورة');

    // Arabic search narrows the list.
    typeInto(root, 'Search college', 'طنطا');
    expect(allText(root)).toContain('Faculty of Nursing, Tanta University');
    expect(allText(root)).not.toContain('Mansoura University');

    pressByLabel(root, 'Faculty of Nursing, Tanta University');
    expect(allText(root)).toContain('Faculty of Nursing, Tanta University');

    // Through role step to review: country + college both shown, bilingual.
    pressCta(root, 'Next');
    pressCta(root, 'Next');
    const review = allText(root);
    expect(review).toContain('Egypt — مصر');
    expect(review).toContain('Faculty of Nursing, Tanta University');
    expect(review).toContain('كلية التمريض – جامعة طنطا');
  });

  it('changing country clears the college; Other gives free text', () => {
    const root = renderScreen();
    goToStep2(root);

    pressByLabel(root, 'Country: Choose your country');
    pressByLabel(root, 'Egypt. مصر');
    pressByLabel(root, 'Faculty of Nursing, Cairo University');
    expect(allText(root)).toContain('Faculty of Nursing, Cairo University');

    // Switch to Jordan: Cairo college must be gone, Jordan list appears.
    pressByLabel(root, 'Country: Egypt');
    pressByLabel(root, 'Jordan. الأردن');
    expect(allText(root)).toContain('Faculty of Nursing, University of Jordan');
    expect(allText(root)).not.toContain('Faculty of Nursing, Cairo University');

    // Other / not listed -> free-text field, typed name is kept.
    pressByLabel(root, 'Other / not listed');
    typeInto(root, 'Type your university or college name', 'My Own Nursing College');
    expect(allText(root)).toContain('Other / not listed');

    pressCta(root, 'Next');
    pressCta(root, 'Next');
    const review = allText(root);
    expect(review).toContain('Jordan — الأردن');
    expect(review).toContain('My Own Nursing College');
  });
});
