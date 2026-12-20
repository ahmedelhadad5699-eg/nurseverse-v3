/**
 * NCLEX readiness diagnostic screen — intro honesty copy, a full
 * 30-question run to results + study plan, waitlist validation/save,
 * and the More-screen entry point.
 */

// AsyncStorage mock FIRST (same pattern as src/__tests__/navigation.test.tsx).
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

// react-native-svg's fabric components crash under this Jest environment
// (the pre-existing navigation test fails the same way via kit2). Stub the
// decorative SVG primitives so the screen logic itself is what is tested.
jest.mock('react-native-svg', () => {
  const ReactMock = require('react');
  const { View } = require('react-native');
  const Stub = (props: { children?: unknown }) =>
    ReactMock.createElement(View, props, props?.children);
  return {
    __esModule: true,
    default: Stub,
    Circle: Stub,
    Defs: Stub,
    LinearGradient: Stub,
    Path: Stub,
    Stop: Stub,
  };
});

import React from 'react';
import { Text, TextInput } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import NclexDiagnosticScreen from './NclexDiagnosticScreen';
import MoreScreen from './MoreScreen';
import { DIAGNOSTIC_QUESTIONS } from '../diagnostic/questions';
import { PATHWAY_PLAN_KEY } from '../diagnostic/pathway';
import { DIAGNOSTIC_RESULT_KEY } from '../diagnostic/logic';

type Node = {
  props: Record<string, unknown> & { children?: unknown };
  findAll: (predicate: (node: Node) => boolean) => Node[];
  findAllByType: (type: unknown) => Node[];
};

function textsOf(node: Node): string[] {
  const out: string[] = [];
  const walk = (value: unknown): void => {
    if (typeof value === 'string') out.push(value);
    else if (Array.isArray(value)) value.forEach(walk);
    else if (value && typeof value === 'object') {
      const props = (value as Node).props;
      if (props && 'children' in props) walk(props.children);
    }
  };
  walk(node.props.children);
  return out;
}

function allText(root: Node): string {
  return root
    .findAllByType(Text)
    .flatMap((node) => textsOf(node))
    .join(' ');
}

/** Press the smallest pressable whose subtree contains the exact text. */
async function pressByText(root: Node, text: string): Promise<void> {
  const candidates = root
    .findAll(
      (node) =>
        typeof node.props.onPress === 'function' &&
        !node.props.disabled &&
        textsOf(node).includes(text),
    )
    .sort((a, b) => textsOf(a).length - textsOf(b).length);
  if (candidates.length === 0) throw new Error(`No pressable found for text: ${text}`);
  await TestRenderer.act(async () => {
    (candidates[0].props.onPress as () => void)();
  });
}

async function pressByLabel(root: Node, label: string): Promise<void> {
  const candidates = root.findAll(
    (node) => node.props.accessibilityLabel === label && typeof node.props.onPress === 'function',
  );
  if (candidates.length === 0) throw new Error(`No pressable found for label: ${label}`);
  await TestRenderer.act(async () => {
    (candidates[0].props.onPress as () => void)();
  });
}

async function render(element: React.ReactElement): Promise<{ root: Node; unmount: () => void }> {
  let renderer: { root: Node; unmount: () => void } | null = null;
  await TestRenderer.act(async () => {
    renderer = TestRenderer.create(element);
  });
  // Flush AsyncStorage load effects.
  await TestRenderer.act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  return renderer!;
}

beforeEach(async () => {
  await mockAsyncStorage.clear();
});

describe('NclexDiagnosticScreen', () => {
  it('shows honest intro copy, categories and the waitlist', async () => {
    const navigation = { navigate: jest.fn(), goBack: jest.fn() };
    const { root, unmount } = await render(
      <NclexDiagnosticScreen navigation={navigation as never} />,
    );
    const text = allText(root);
    expect(text).toContain('Where does your NCLEX preparation really stand?');
    expect(text).toContain('Educational readiness estimate only');
    expect(text).toContain('not an official NCLEX predictor');
    expect(text).toContain('does not guarantee');
    expect(text).toContain('Safe & Effective Care Environment');
    expect(text).toContain('Physiological Adaptation & Clinical Judgment');
    expect(text).toContain('Start the diagnostic');
    expect(text).toContain('NCLEX pathway waitlist');
    expect(text).toContain('saved only on this device');
    expect(text).not.toContain('guaranteed job');
    TestRenderer.act(() => unmount());
  });

  it('runs all 30 questions to a score, weakness breakdown and study plan', async () => {
    const navigation = { navigate: jest.fn(), goBack: jest.fn() };
    const { root, unmount } = await render(
      <NclexDiagnosticScreen navigation={navigation as never} />,
    );
    await pressByText(root, 'Start the diagnostic');
    expect(allText(root)).toContain('Question 1 of 30');
    // English first, Arabic underneath: stem and every option.
    const first = DIAGNOSTIC_QUESTIONS[0];
    const q1Text = allText(root);
    expect(q1Text).toContain(first.stem);
    expect(q1Text).toContain(first.stemAr);
    for (const optionAr of first.optionsAr) expect(q1Text).toContain(optionAr);

    for (let i = 0; i < DIAGNOSTIC_QUESTIONS.length; i += 1) {
      const q = DIAGNOSTIC_QUESTIONS[i];
      // Answer the first question wrong, the rest right: 29/30.
      const pick = i === 0 ? q.options[(q.correctIndex + 1) % 4] : q.options[q.correctIndex];
      await pressByText(root, pick);
      await pressByText(root, 'Check answer');
      const afterCheck = allText(root);
      expect(afterCheck).toContain(i === 0 ? 'Not quite' : 'Correct');
      expect(afterCheck).toContain(q.rationaleAr);
      await pressByText(
        root,
        i === DIAGNOSTIC_QUESTIONS.length - 1 ? 'See my results' : 'Next question',
      );
    }

    const results = allText(root);
    expect(results).toContain('29/30 correct');
    expect(results).toContain('Weakness breakdown — weakest first');
    // Safe & Effective Care is weakest (4/5) after the one deliberate miss.
    expect(results).toContain('Step 1 · Safe & Effective Care Environment');
    expect(results).toContain('Your study plan — start with Step 1');
    expect(results).toContain('Retake the diagnostic');

    // A study-plan lesson row navigates to the real lesson.
    const lessonButtons = root.findAll(
      (node) =>
        typeof node.props.accessibilityLabel === 'string' &&
        (node.props.accessibilityLabel as string).startsWith('Open lesson: '),
    );
    expect(lessonButtons.length).toBeGreaterThan(0);
    await TestRenderer.act(async () => {
      (lessonButtons[0].props.onPress as () => void)();
    });
    expect(navigation.navigate).toHaveBeenCalledWith(
      'LessonDetail',
      expect.objectContaining({ lessonId: expect.stringMatching(/^NV-L\d\d-\d\d\d$/) }),
    );

    // Retake returns to question 1.
    await pressByText(root, 'Retake the diagnostic');
    expect(allText(root)).toContain('Question 1 of 30');
    TestRenderer.act(() => unmount());
  });

  it('ignores a pre-v2 stored result rather than re-grading old option indexes', async () => {
    await mockAsyncStorage.setItem(
      DIAGNOSTIC_RESULT_KEY,
      JSON.stringify({
        correct: 30,
        total: 30,
        pct: 100,
        answers: Object.fromEntries(DIAGNOSTIC_QUESTIONS.map((q) => [q.id, 1])),
        completedAt: '2026-12-06T10:00:00.000Z',
      }),
    );
    const navigation = { navigate: jest.fn(), goBack: jest.fn() };
    const { root, unmount } = await render(
      <NclexDiagnosticScreen navigation={navigation as never} />,
    );
    const text = allText(root);
    expect(text).not.toContain('Your last result');
    expect(text).toContain('Start the diagnostic');
    expect(await mockAsyncStorage.getItem(DIAGNOSTIC_RESULT_KEY)).toBeNull();
    TestRenderer.act(() => unmount());
  });

  it('validates the waitlist, then saves it locally', async () => {
    const navigation = { navigate: jest.fn(), goBack: jest.fn() };
    const { root, unmount } = await render(
      <NclexDiagnosticScreen navigation={navigation as never} />,
    );

    await pressByText(root, 'Save to waitlist (on this device)');
    let text = allText(root);
    expect(text).toContain('Enter your current country.');
    expect(text).toContain('Choose your English level.');
    expect(text).toContain('Choose your target destination.');

    const inputs = root.findAllByType(TextInput);
    const countryInput = inputs.find((n) => n.props.accessibilityLabel === 'Current country');
    const yearsInput = inputs.find(
      (n) => n.props.accessibilityLabel === 'Years of nursing experience',
    );
    expect(countryInput).toBeTruthy();
    expect(yearsInput).toBeTruthy();
    await TestRenderer.act(async () => {
      (countryInput!.props.onChangeText as (t: string) => void)('Egypt');
      (yearsInput!.props.onChangeText as (t: string) => void)('4');
    });
    await pressByLabel(root, 'English level: Upper-intermediate (B2)');
    await pressByLabel(root, 'Target destination: Canada');
    await pressByText(root, 'Save to waitlist (on this device)');

    text = allText(root);
    expect(text).toContain('Saved on this device');
    expect(text).toContain('Egypt');
    expect(text).toContain('aiming for Canada');
    expect(text).toContain('Update waitlist details (on this device)');
    TestRenderer.act(() => unmount());
  });
});

describe('Gulf exam tracks and study pathway (phase 4)', () => {
  it('shows honest Gulf tracks and expands SCFHS details', async () => {
    const navigation = { navigate: jest.fn(), goBack: jest.fn() };
    const { root, unmount } = await render(
      <NclexDiagnosticScreen navigation={navigation as never} />,
    );
    let text = allText(root);
    expect(text).toContain('Gulf exam tracks — information only');
    expect(text).toContain('SCFHS — Saudi Arabia');
    expect(text).toContain('DHA — Dubai');
    expect(text).toContain('DOH — Abu Dhabi');
    expect(text).toContain('check the official regulator');
    expect(text).not.toContain('guaranteed');

    await pressByLabel(root, 'Show SCFHS — Saudi Arabia track details');
    text = allText(root);
    expect(text).toContain('What this exam is');
    expect(text).toContain('Who requires it');
    expect(text).toContain('Typical process steps');
    expect(text).toContain('Mumaris Plus');
    expect(text).toContain('not an official exam blueprint');
    expect(text).toContain('does not by itself give you a licence, a job or a visa');
    TestRenderer.act(() => unmount());
  });

  it('builds a multi-week pathway after the diagnostic and persists ticked tasks', async () => {
    const navigation = { navigate: jest.fn(), goBack: jest.fn() };
    const { root, unmount } = await render(
      <NclexDiagnosticScreen navigation={navigation as never} />,
    );
    await pressByText(root, 'Start the diagnostic');
    for (let i = 0; i < DIAGNOSTIC_QUESTIONS.length; i += 1) {
      const q = DIAGNOSTIC_QUESTIONS[i];
      // Miss every pharmacology question: 25/30 = 83% is still strong, so
      // also miss psychosocial to land in a multi-week band (20/30 = 67%).
      const miss = q.category === 'pharmacology' || q.category === 'psychosocial';
      const pick = miss ? q.options[(q.correctIndex + 1) % 4] : q.options[q.correctIndex];
      await pressByText(root, pick);
      await pressByText(root, 'Check answer');
      await pressByText(
        root,
        i === DIAGNOSTIC_QUESTIONS.length - 1 ? 'See my results' : 'Next question',
      );
    }

    let text = allText(root);
    expect(text).toContain('20/30 correct');
    expect(text).toContain('Your 4-week study pathway');
    expect(text).toContain('Week 1 ·');
    expect(text).toContain('0/13 tasks done');
    expect(text).toContain('Re-test: retake the diagnostic on');

    // The plan was persisted on-device.
    const stored = await mockAsyncStorage.getItem(PATHWAY_PLAN_KEY);
    expect(stored).toBeTruthy();
    expect(JSON.parse(stored as string).weeks).toHaveLength(4);

    // Tick the first pathway task; progress updates and persists.
    const checkboxes = root.findAll(
      (node) =>
        typeof node.props.accessibilityLabel === 'string' &&
        (node.props.accessibilityLabel as string).startsWith('Mark done: ') &&
        typeof node.props.onPress === 'function',
    );
    expect(checkboxes.length).toBeGreaterThan(0);
    await TestRenderer.act(async () => {
      (checkboxes[0].props.onPress as () => void)();
    });
    text = allText(root);
    expect(text).toContain('1/13 tasks done');
    const updated = JSON.parse((await mockAsyncStorage.getItem(PATHWAY_PLAN_KEY)) as string);
    expect(updated.completedTaskIds).toHaveLength(1);
    TestRenderer.act(() => unmount());
  });
});

describe('MoreScreen entry point', () => {
  it('links to the NCLEX readiness diagnostic', async () => {
    const navigation = { navigate: jest.fn(), goBack: jest.fn() };
    const { root, unmount } = await render(<MoreScreen navigation={navigation as never} />);
    expect(allText(root)).toContain('NCLEX Readiness Diagnostic');
    await pressByLabel(root, 'NCLEX Readiness Diagnostic');
    expect(navigation.navigate).toHaveBeenCalledWith('NclexDiagnostic');
    TestRenderer.act(() => unmount());
  });
});
