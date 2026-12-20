/**
 * NurseVerse V3 — Smart Review screen render test.
 *
 * Renders the real screen under the real ProgressProvider (react-test-renderer;
 * @testing-library/react-native is not installed) with a stub navigation prop.
 * The second test seeds stored progress with two due review items so the queue
 * path is exercised too.
 */

// AsyncStorage mock FIRST (same pattern as src/__tests__/navigation.test.tsx).
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import React from 'react';
import { Text } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ReviewScreen from './ReviewScreen';
import { ProgressProvider } from '../state/ProgressContext';
import { ALL_QUIZ_SETS } from '../data/catalog';
import { QUIZ_LEVEL } from '../data/catalog-index';
import { registerLevel } from '../content/repository';
import { dayString } from '../agents/studyCoach';

const stubNav = { goBack: () => {}, navigate: () => {} } as never;

function allText(root: {
  findAllByType: (t: unknown) => Array<{ props: { children?: unknown } }>;
}): string[] {
  const out: string[] = [];
  const walk = (node: unknown): void => {
    if (typeof node === 'string' || typeof node === 'number') out.push(String(node));
    else if (Array.isArray(node)) node.forEach(walk);
    else if (node && typeof node === 'object') {
      const props = (node as { props?: { children?: unknown } }).props;
      if (props && 'children' in props) walk(props.children);
    }
  };
  for (const textNode of root.findAllByType(Text)) walk(textNode.props.children);
  return out;
}

async function renderScreen(): Promise<{
  root: Parameters<typeof allText>[0];
  unmount: () => void;
}> {
  let renderer: { root: Parameters<typeof allText>[0]; unmount: () => void } | null = null;
  await TestRenderer.act(async () => {
    renderer = TestRenderer.create(
      <ProgressProvider>
        <ReviewScreen navigation={stubNav} />
      </ProgressProvider>,
    );
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  return renderer as unknown as { root: Parameters<typeof allText>[0]; unmount: () => void };
}

describe('ReviewScreen', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it('shows the honest empty state when nothing has been missed yet', async () => {
    const renderer = await renderScreen();
    const text = allText(renderer.root).join(' | ');
    expect(text).toContain('Smart Review');
    expect(text).toContain('due now');
    expect(text).toContain('scheduled');
    expect(text).toContain('day streak');
    expect(text).toContain('No mistakes to review yet');
    expect(text).toContain('How the schedule works');
    renderer.unmount();
  });

  it('lists due questions from stored review items and offers a session', async () => {
    const today = dayString(new Date());
    const setId = ALL_QUIZ_SETS[0].id;
    registerLevel(QUIZ_LEVEL[setId] ?? 1, { lessons: [], quizzes: [ALL_QUIZ_SETS[0]] });
    const question = ALL_QUIZ_SETS[0].questions[0];
    await AsyncStorage.setItem(
      '@nurseverse/progress/v1',
      JSON.stringify({
        completedLessonIds: [],
        quizBestScores: {},
        flashcardMastery: {},
        activityDays: [today],
        quizAttempts: {},
        cardReviews: {},
        reviewItems: {
          [question.id]: {
            questionId: question.id,
            setId,
            misses: 2,
            streak: 0,
            dueDay: today,
            lastSeenDay: today,
          },
        },
      }),
    );

    const renderer = await renderScreen();
    const text = allText(renderer.root).join(' | ');
    expect(text).toContain('Start review');
    expect(text).toContain('Due now');
    expect(text).toContain('missed 2 times');
    expect(text).toContain(ALL_QUIZ_SETS[0].title);
    renderer.unmount();
  });
});
