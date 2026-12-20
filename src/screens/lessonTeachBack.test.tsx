// Teach-back card in LessonDetail summary: real prompts from the
// lesson's objectives/sections, working controls, local-only ticks.
import React from 'react';
// @ts-ignore — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LessonDetailScreen from './LessonDetailScreen';
import { ProgressProvider } from '../state/ProgressContext';
import { registerLevel } from '../content/repository';
import { teachBackStorageKey } from '../engine/teachBack';
import type { Lesson } from '../data/types';

type Node = { props: Record<string, any> };
type Renderer = {
  root: { findAll: (fn: (node: Node) => boolean) => Node[] };
  toJSON: () => unknown;
  unmount: () => void;
};

const fixture: Lesson = {
  id: 'test-lesson-teachback',
  level: 9,
  levelName: 'Test Level',
  unit: 'Test Unit',
  title: 'Teach Back Fixture',
  subtitle: 'Sub',
  subtitleAr: 'عنوان فرعي',
  durationMin: 10,
  summary: 'Fixture summary.',
  learningObjectives: ['Assess a surgical wound', 'Spot infection early'],
  sections: [
    {
      title: 'What to assess',
      titleAr: 'ما يجب تقييمه',
      bodyEn: 'Assess the wound at every observation round.',
      bodyAr: 'قيّم الجرح في كل جولة ملاحظة.',
      keyPoints: ['Always assess before you redress'],
      keyPointsAr: ['قيّم دائماً قبل تغيير الضمادة'],
    },
  ],
};

function pressByTestId(renderer: Renderer, testID: string) {
  const node = renderer.root
    .findAll((n) => n.props.testID === testID && typeof n.props.onPress === 'function')
    .at(0);
  expect(node).toBeTruthy();
  TestRenderer.act(() => node?.props.onPress());
}

function pressByLabel(renderer: Renderer, label: string) {
  const node = renderer.root
    .findAll((n) => n.props.accessibilityLabel === label && typeof n.props.onPress === 'function')
    .at(0);
  expect(node).toBeTruthy();
  TestRenderer.act(() => node?.props.onPress());
}

describe('LessonDetail teach-back card', () => {
  it('shows objective then section prompts, compares, ticks and persists locally', async () => {
    registerLevel(98, { lessons: [fixture], quizzes: [] });
    let renderer: Renderer | undefined;
    await TestRenderer.act(async () => {
      renderer = TestRenderer.create(
        <ProgressProvider>
          <LessonDetailScreen
            navigation={{ navigate: jest.fn(), goBack: jest.fn() } as never}
            route={{ params: { lessonId: fixture.id } } as never}
          />
        </ProgressProvider>,
      ) as Renderer;
    });
    const r = renderer as Renderer;
    pressByLabel(r, 'Go to Summary & study sheet');

    let text = JSON.stringify(r.toJSON());
    expect(text).toContain('TEACH IT BACK');
    expect(text).toContain('Assess a surgical wound');
    expect(text).toContain('Prompt 1 of 3');
    // Key points stay hidden until the learner has explained first.
    expect(text).not.toContain('COMPARE WITH THE LESSON');

    pressByTestId(r, 'teach-back-done-toggle');
    text = JSON.stringify(r.toJSON());
    expect(text).toContain('1 of 3 explained');
    expect(text).toContain('Explained — tap to undo');

    pressByTestId(r, 'teach-back-next');
    pressByTestId(r, 'teach-back-next');
    text = JSON.stringify(r.toJSON());
    expect(text).toContain('Prompt 3 of 3');
    expect(text).toContain('What to assess');
    expect(text).toContain('ما يجب تقييمه');

    pressByTestId(r, 'teach-back-compare');
    text = JSON.stringify(r.toJSON());
    expect(text).toContain('COMPARE WITH THE LESSON');
    expect(text).toContain('Always assess before you redress');
    expect(text).toContain('قيّم دائماً قبل تغيير الضمادة');

    // Only the tick persists, on-device under the teach-back key.
    await TestRenderer.act(async () => {});
    const stored = await AsyncStorage.getItem(teachBackStorageKey(fixture.id));
    expect(stored).toContain(`${fixture.id}:objective:0`);
    r.unmount();
  });
});
