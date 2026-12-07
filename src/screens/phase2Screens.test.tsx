/**
 * Phase 2 GUI screens — Skill Galaxy, Body Map, live-pulse Home and
 * the Home/More/Learning Path entry points. Interactions are pressed
 * through accessibility labels, the same targets a learner taps.
 */

import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import React from 'react';
import { Text } from 'react-native';
// @ts-ignore — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import SkillGalaxyScreen from './SkillGalaxyScreen';
import BodyMapScreen from './BodyMapScreen';
import HomeScreen from './HomeScreen';
import MoreScreen from './MoreScreen';
import LearningPathScreen from './LearningPathScreen';
import { LESSON_INDEX } from '../data/catalog-index';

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

async function render(element: React.ReactElement): Promise<{ root: Node; unmount: () => void }> {
  let renderer: { root: Node; unmount: () => void } | null = null;
  await TestRenderer.act(async () => {
    renderer = TestRenderer.create(element);
  });
  await TestRenderer.act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  return renderer!;
}

async function pressByLabel(root: Node, label: string): Promise<void> {
  const candidates = root.findAll(
    (node) =>
      node.props.accessibilityLabel === label && typeof node.props.onPress === 'function',
  );
  if (candidates.length === 0) throw new Error(`No pressable found for label: ${label}`);
  await TestRenderer.act(async () => {
    (candidates[0].props.onPress as () => void)();
  });
}

async function pressByLabelPrefix(root: Node, prefix: string): Promise<void> {
  const candidates = root.findAll(
    (node) =>
      typeof node.props.accessibilityLabel === 'string' &&
      (node.props.accessibilityLabel as string).startsWith(prefix) &&
      typeof node.props.onPress === 'function',
  );
  if (candidates.length === 0) throw new Error(`No pressable found for label prefix: ${prefix}`);
  await TestRenderer.act(async () => {
    (candidates[0].props.onPress as () => void)();
  });
}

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

beforeEach(async () => {
  await mockAsyncStorage.clear();
});

describe('SkillGalaxyScreen', () => {
  it('renders 18 real nodes and opens a recommended-later level anyway', async () => {
    const navigation = { navigate: jest.fn(), goBack: jest.fn() };
    const { root, unmount } = await render(
      <SkillGalaxyScreen navigation={navigation as never} />,
    );
    let text = allText(root);
    expect(text).toContain('Skill Galaxy');
    expect(text).toContain('0 of 18 levels lit');
    expect(text).toContain('Nursing Foundations & Professional Identity');
    expect(text).toContain('Core competencies');

    await pressByLabelPrefix(root, 'Level 2,');
    text = allText(root);
    expect(text).toContain('Recommended after Level 1');
    expect(text).toContain('guidance only');
    expect(text).toContain('Level 2 lessons');

    await pressByText(root, 'Start level');
    const firstLevel2 = LESSON_INDEX.find((lesson) => lesson.level === 2)!;
    expect(navigation.navigate).toHaveBeenCalledWith('LessonDetail', {
      lessonId: firstLevel2.id,
    });

    await pressByText(root, 'Practice quiz');
    expect(navigation.navigate).toHaveBeenCalledWith(
      'QuizRunner',
      expect.objectContaining({ setId: expect.any(String) }),
    );
    TestRenderer.act(() => unmount());
  });
});

describe('BodyMapScreen', () => {
  it('taps a system, filters to questions/diseases, and navigates to real content', async () => {
    const navigation = { navigate: jest.fn(), goBack: jest.fn() };
    const { root, unmount } = await render(<BodyMapScreen navigation={navigation as never} />);
    let text = allText(root);
    expect(text).toContain('Body Map Explorer');
    expect(text).toContain('12 BODY SYSTEMS');
    expect(text).toContain('Cardiovascular');
    expect(text).toContain('Emergencies, Shock & Toxicology');

    await pressByLabelPrefix(root, 'Neurology. ');
    text = allText(root);
    expect(text).toContain('SELECTED SYSTEM');
    expect(text).toContain('الجهاز العصبي');

    await pressByLabel(root, 'Show questions for Neurology');
    text = allText(root);
    expect(text).toContain('Questions ·');
    expect(text).not.toContain('Diseases ·');
    await pressByLabelPrefix(root, 'Quiz: ');
    expect(navigation.navigate).toHaveBeenCalledWith(
      'QuizRunner',
      expect.objectContaining({ setId: expect.any(String) }),
    );

    await pressByLabel(root, 'Show diseases for Neurology');
    await pressByLabelPrefix(root, 'Disease: ');
    expect(navigation.navigate).toHaveBeenCalledWith(
      'DiseaseDetail',
      expect.objectContaining({ diseaseId: expect.any(String) }),
    );

    await pressByLabel(root, 'Show lessons for Neurology');
    await pressByLabelPrefix(root, 'Lesson: ');
    expect(navigation.navigate).toHaveBeenCalledWith(
      'LessonDetail',
      expect.objectContaining({ lessonId: expect.any(String) }),
    );
    TestRenderer.act(() => unmount());
  });

  it('taps an organ on the body map', async () => {
    const navigation = { navigate: jest.fn(), goBack: jest.fn() };
    const { root, unmount } = await render(<BodyMapScreen navigation={navigation as never} />);
    await pressByLabelPrefix(root, 'Brain — Neurology');
    expect(allText(root)).toContain('الجهاز العصبي');
    TestRenderer.act(() => unmount());
  });
});

describe('live-pulse Home', () => {
  it('shows ECG pulse, real daily missions and a working swipe micro-challenge', async () => {
    const navigation = { navigate: jest.fn(), goBack: jest.fn() };
    const { root, unmount } = await render(<HomeScreen navigation={navigation as never} />);
    let text = allText(root);
    expect(text).toContain("Today's Pulse");
    expect(text).toContain('نبض اليوم');
    expect(text).toContain('Clear your due reviews');
    expect(text).toContain('Find your NCLEX readiness');
    expect(text).toContain('Clinical Micro-Challenge');
    expect(text).toContain('CHALLENGE 1 OF 5');
    expect(text).toContain('PROPOSED ANSWER');

    // Tap alternative to the swipe gesture, with instant feedback.
    await pressByLabel(root, 'Correct answer — the proposed answer is correct');
    text = allText(root);
    expect(text).toMatch(/Correct call|Not quite/);
    expect(text).toContain('Open linked lesson');

    await pressByText(root, 'Next challenge');
    expect(allText(root)).toContain('CHALLENGE 2 OF 5');

    // Daily mission opens the real diagnostic.
    await pressByLabelPrefix(root, 'Find your NCLEX readiness');
    expect(navigation.navigate).toHaveBeenCalledWith('NclexDiagnostic', undefined);
    TestRenderer.act(() => unmount());
  });
});

describe('entry points', () => {
  it('More links to Skill Galaxy and Body Map', async () => {
    const navigation = { navigate: jest.fn(), goBack: jest.fn() };
    const { root, unmount } = await render(<MoreScreen navigation={navigation as never} />);
    await pressByLabel(root, 'Skill Galaxy');
    expect(navigation.navigate).toHaveBeenCalledWith('SkillGalaxy');
    await pressByLabel(root, 'Body Map Explorer');
    expect(navigation.navigate).toHaveBeenCalledWith('BodyMap');
    TestRenderer.act(() => unmount());
  });

  it('Learning Path links to Skill Galaxy and Body Map', async () => {
    const navigation = { navigate: jest.fn(), goBack: jest.fn(), setOptions: jest.fn() };
    const { root, unmount } = await render(
      <LearningPathScreen navigation={navigation as never} />,
    );
    await pressByLabel(root, 'Open Skill Galaxy competency map');
    expect(navigation.navigate).toHaveBeenCalledWith('SkillGalaxy');
    await pressByLabel(root, 'Open Body Map Explorer');
    expect(navigation.navigate).toHaveBeenCalledWith('BodyMap');
    TestRenderer.act(() => unmount());
  });
});
