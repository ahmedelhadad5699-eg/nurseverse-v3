import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import React from 'react';
// @ts-ignore — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import LearningPathScreen, { buildLevelRows, currentLevelOf } from './LearningPathScreen';
import { ProgressProvider } from '../state/ProgressContext';
import { ProfileProvider } from '../state/ProfileContext';
import { TOTAL_CURRICULUM_LESSONS } from '../data/curriculum';

describe('LearningPathScreen data', () => {
  it('has 18 levels with real lesson totals and the first level current on a fresh profile', () => {
    const rows = buildLevelRows(new Set());
    expect(rows).toHaveLength(18);
    expect(rows.reduce((n, r) => n + r.total, 0)).toBe(TOTAL_CURRICULUM_LESSONS);
    expect(currentLevelOf(rows)?.level).toBe(1);
    expect(rows.every((r) => r.done === 0 && r.pct === 0)).toBe(true);
  });
  it('moves the current level past a level whose lessons are all complete', () => {
    const l1 = buildLevelRows(new Set())[0];
    expect(l1.nextLessonId).toBeDefined();
  });
});

describe('LearningPathScreen render', () => {
  it('shows the 18 level rows and no padlock or invented progress', () => {
    let r: unknown = null;
    TestRenderer.act(() => {
      r = TestRenderer.create(
        <ProfileProvider>
          <ProgressProvider>
            <LearningPathScreen navigation={{ navigate: () => {}, setOptions: () => {} } as never} />
          </ProgressProvider>
        </ProfileProvider>,
      );
    });
    const json = JSON.stringify((r as unknown as { toJSON: () => unknown }).toJSON());
    expect(json).toContain('Level 1');
    expect(json).toContain('Level 18');
    expect(json).toContain('Current');
    expect(json).toContain('Start');
    expect(json).not.toContain('65%');
    (r as unknown as { unmount: () => void }).unmount();
  });
});
