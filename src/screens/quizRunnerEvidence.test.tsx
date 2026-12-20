/**
 * Quiz runner — a finished quiz is evidence.
 *
 * Found during the Phase 7 end-to-end sync run: a completed quiz recorded a
 * score but wrote nothing to the evidence store, so the competency screen said
 * "No evidence recorded yet" and the instructor sync had nothing to push. The
 * exam centre, skills lab, virtual patient and hospital all wrote evidence;
 * the plain quiz path did not.
 *
 * This test renders the real screen, answers every question, and asserts the
 * evidence write: the competency of the set, the source, the set id and the
 * real percentage of the run.
 */
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import React from 'react';
import { Text } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import QuizRunnerScreen from './QuizRunnerScreen';
import { ProgressProvider } from '../state/ProgressContext';
import * as evidenceStore from '../state/evidence';
import { QUIZ_INDEX } from '../data/catalog-index';
import { competenciesForSet } from '../engine/competency';

const SET_ID = QUIZ_INDEX[0].id;

jest.mock('../content/repository', () => ({
  loadQuizSet: jest.fn(async (setId: string) => ({
    id: setId,
    title: 'Evidence test set',
    description: 'two questions',
    category: 'Fundamentals',
    questions: [
      {
        id: `${setId}-q1`,
        question: 'First?',
        options: ['a', 'b'],
        correctIndex: 0,
        explanation: 'because',
      },
      {
        id: `${setId}-q2`,
        question: 'Second?',
        options: ['a', 'b'],
        correctIndex: 1,
        explanation: 'because',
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

const recordEvidence = evidenceStore.recordEvidence as unknown as jest.Mock;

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
  // The screen mixes TouchableOpacity, Pressable and the kit's CTA, so match on
  // any node that carries an onPress and whose own text includes the label.
  const targets = (root as unknown as { findAll: (f: (n: Node) => boolean) => Node[] }).findAll(
    (node) => typeof node.props?.onPress === 'function',
  );
  const target = targets.find((node) =>
    textsOf(node.props.children).some((text) => text.includes(label)),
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
  // TouchableOpacity's opacity animation can otherwise outlive the Jest
  // environment and turn an all-pass run into a teardown ReferenceError.
  await TestRenderer.act(async () => {
    for (const renderer of renderers.splice(0)) renderer.unmount();
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
});

beforeEach(async () => {
  jest.clearAllMocks();
  await mockAsyncStorage.clear();
});

describe('QuizRunnerScreen evidence', () => {
  it('writes competency evidence when the last question is answered', async () => {
    const root = await render();
    expect(screenText(root)).toContain('Question 1 of 2');

    // Question 1: pick the right answer, check it, move on.
    await press(root, 'a');
    await press(root, 'Check answer');
    await press(root, 'Next');
    expect(screenText(root)).toContain('Question 2 of 2');

    // Question 2: pick the wrong answer and finish.
    await press(root, 'a');
    await press(root, 'Check answer');
    await press(root, 'See results');

    expect(recordEvidence).toHaveBeenCalledTimes(1);
    const written = recordEvidence.mock.calls[0][0] as Array<Record<string, unknown>>;
    const expected = competenciesForSet(SET_ID);
    expect(expected.length).toBeGreaterThan(0);
    expect(written.map((item) => item.competencyId).sort()).toEqual([...expected].sort());
    for (const item of written) {
      expect(item.source).toBe('question');
      expect(item.sourceId).toBe(SET_ID);
      // 1 of 2 correct: the percentage of the run, not a participation mark.
      expect(item.score).toBe(50);
    }
  });

  it('writes nothing while the quiz is still in progress', async () => {
    const root = await render();
    await press(root, 'a');
    await press(root, 'Check answer');
    expect(recordEvidence).not.toHaveBeenCalled();
  });
});
