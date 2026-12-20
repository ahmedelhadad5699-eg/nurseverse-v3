/**
 * Quiz runner — confidence calibration wiring.
 *
 * Rating "Guessing" and answering correctly must surface fragile-
 * knowledge feedback and, at the end, a Confidence check card plus a
 * Smart Review queue entry — a guessed-correct answer is not mastery.
 * Rating is optional: the evidence suite covers the unrated flow.
 */
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import React from 'react';
import { Text } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import QuizRunnerScreen from './QuizRunnerScreen';
import { ProgressProvider } from '../state/ProgressContext';
import { QUIZ_INDEX } from '../data/catalog-index';

const SET_ID = QUIZ_INDEX[0].id;

jest.mock('../content/repository', () => ({
  loadQuizSet: jest.fn(async (setId: string) => ({
    id: setId,
    title: 'Confidence test set',
    description: 'two questions',
    category: 'Fundamentals',
    questions: [
      {
        id: `${setId}-q1`,
        question: 'First?',
        options: ['a', 'b'],
        correctIndex: 0,
        explanation: 'because',
        explanationAr: 'لأن',
      },
      {
        id: `${setId}-q2`,
        question: 'Second?',
        options: ['a', 'b'],
        correctIndex: 0,
        explanation: 'because',
        explanationAr: 'لأن',
      },
    ],
  })),
  loadAllContent: jest.fn(async () => ({ lessons: [], quizzes: [] })),
}));

jest.mock('../state/evidence', () => ({
  recordEvidence: jest.fn(async () => []),
  loadEvidence: jest.fn(async () => []),
  saveEvidence: jest.fn(async () => undefined),
  clearEvidence: jest.fn(async () => undefined),
}));

type Node = { props: Record<string, unknown>; findAllByType: (t: unknown) => Node[] };

function textsOf(children: unknown): string[] {
  const out: string[] = [];
  const walk = (node: unknown): void => {
    if (typeof node === 'string' || typeof node === 'number') out.push(String(node));
    else if (Array.isArray(node)) node.forEach(walk);
    else if (node && typeof node === 'object') {
      const props = (node as { props?: { children?: unknown } }).props;
      if (props && 'children' in props) walk(props.children);
    }
  };
  walk(children);
  return out;
}

function screenText(root: Node): string {
  return root
    .findAllByType(Text)
    .map((node) => textsOf(node.props.children).join(''))
    .join(' | ');
}

async function press(root: Node, label: string): Promise<void> {
  const targets = (root as unknown as { findAll: (f: (n: Node) => boolean) => Node[] }).findAll(
    (node) => typeof node.props?.onPress === 'function',
  );
  const target = targets.find((node) =>
    textsOf(node.props.children).some((text) => text === label),
  );
  if (!target) throw new Error(`No control labelled ${label}. Screen: ${screenText(root)}`);
  await TestRenderer.act(async () => {
    (target.props.onPress as () => void)();
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

const renderers: Array<{ root: Node; unmount: () => void }> = [];

async function render(): Promise<Node> {
  let renderer: { root: Node; unmount: () => void } | null = null;
  await TestRenderer.act(async () => {
    renderer = TestRenderer.create(
      <ProgressProvider>
        <QuizRunnerScreen
          navigation={{ goBack: () => {}, navigate: () => {} } as never}
          route={{ params: { setId: SET_ID } } as never}
        />
      </ProgressProvider>,
    );
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  const mounted = renderer as unknown as { root: Node; unmount: () => void };
  renderers.push(mounted);
  return mounted.root;
}

afterEach(async () => {
  await TestRenderer.act(async () => {
    for (const renderer of renderers.splice(0)) renderer.unmount();
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
});

beforeEach(async () => {
  jest.clearAllMocks();
  await mockAsyncStorage.clear();
});

describe('QuizRunnerScreen confidence calibration', () => {
  it('guessed-correct gets fragile feedback, a confidence card and a review entry', async () => {
    const root = await render();
    expect(screenText(root)).toContain('How sure are you? (optional)');

    // Q1: guess, answer correctly.
    await press(root, 'a');
    await press(root, 'Guessing');
    await press(root, 'Check answer');
    expect(screenText(root)).toContain('not learned yet');

    await press(root, 'Next question');
    // Q2: sure, answer correctly.
    await press(root, 'a');
    await press(root, 'Sure');
    await press(root, 'Check answer');
    expect(screenText(root)).toContain('solid knowledge');
    await press(root, 'See results');

    const text = screenText(root);
    expect(text).toContain('Confidence check');
    expect(text).toContain('1 guessed right');
    expect(text).toContain('guessed right)');
    expect(text).toContain('Smart Review');
  });
});
