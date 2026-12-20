/**
 * Remediation progress inside learner progress: legacy payloads load,
 * learner-marked steps + a measured exit snapshot save through
 * ProgressContext to AsyncStorage, a remount restores them, corrupted
 * entries are dropped without touching other progress, and reset clears.
 */
import React from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
// @ts-expect-error — react-test-renderer has no bundled type declarations.
import TestRenderer from 'react-test-renderer';
import { ProgressProvider, useProgress, type ProgressContextValue } from './ProgressContext';

const STORAGE_KEY = '@nurseverse/progress/v1';

let captured: ProgressContextValue | null = null;
function Probe() {
  captured = useProgress();
  return null;
}

async function flush() {
  await TestRenderer.act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

async function renderProvider() {
  let renderer: { unmount: () => void } | null = null;
  await TestRenderer.act(async () => {
    renderer = TestRenderer.create(
      <ProgressProvider>
        <Probe />
      </ProgressProvider>,
    );
  });
  await flush();
  return renderer!;
}

describe('remediation progress persistence', () => {
  beforeEach(async () => {
    captured = null;
    await AsyncStorage.clear();
  });

  it('legacy payload loads empty, then marks + exit snapshot save and reload', async () => {
    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        completedLessonIds: ['NV-L14-007'],
        quizBestScores: {},
        flashcardMastery: {},
      }),
    );
    const first = await renderProvider();
    expect(captured?.loaded).toBe(true);
    expect(captured?.remediationProgress).toEqual({});

    await TestRenderer.act(async () => {
      captured?.markRemediationStep('medication-safety', 'relearn');
      captured?.markRemediationStep('medication-safety', 'guided-questions');
      captured?.recordRemediationExitSnapshot('medication-safety', {
        retest: { pct: 70, totalQuestions: 10, confidentErrors: 1 },
        dueReviewRemaining: 3,
        masteryAfterPct: 55,
      });
    });
    await flush();

    const persisted = JSON.parse((await AsyncStorage.getItem(STORAGE_KEY)) as string);
    const saved = persisted.remediationProgress['medication-safety'];
    expect(saved.steps.relearn.source).toBe('learner-marked');
    expect(typeof saved.steps.relearn.completedAtISO).toBe('string');
    expect(saved.steps['guided-questions']).toBeDefined();
    expect(saved.exitSnapshot.retest).toEqual({
      pct: 70,
      totalQuestions: 10,
      confidentErrors: 1,
    });
    expect(saved.exitSnapshot.spacedRechecksPassed).toBeUndefined();
    expect(persisted.completedLessonIds).toContain('NV-L14-007');
    first.unmount();

    const second = await renderProvider();
    const restored = captured?.remediationProgress['medication-safety'];
    expect(restored?.steps.relearn?.source).toBe('learner-marked');
    expect(restored?.exitSnapshot?.dueReviewRemaining).toBe(3);

    // Unmarking persists too.
    await TestRenderer.act(async () => {
      captured?.markRemediationStep('medication-safety', 'relearn', false);
    });
    await flush();
    const afterUnmark = JSON.parse((await AsyncStorage.getItem(STORAGE_KEY)) as string);
    expect(afterUnmark.remediationProgress['medication-safety'].steps.relearn).toBeUndefined();
    second.unmount();
  });

  it('corrupted remediation entries are dropped, other progress survives', async () => {
    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        completedLessonIds: ['NV-L04-038'],
        quizBestScores: { 'quiz-x': 70 },
        flashcardMastery: {},
        remediationProgress: {
          'medication-safety': { steps: { relearn: { completedAtISO: 'junk' } } },
          assessment: {
            steps: {
              relearn: {
                completedAtISO: '2026-12-10T10:00:00.000Z',
                source: 'learner-marked',
              },
            },
            startedAtISO: '2026-12-10T10:00:00.000Z',
            updatedAtISO: '2026-12-10T10:00:00.000Z',
          },
        },
      }),
    );
    const renderer = await renderProvider();
    expect(captured?.completedLessonIds.has('NV-L04-038')).toBe(true);
    expect(captured?.quizBestScores['quiz-x']).toBe(70);
    expect(captured?.remediationProgress['medication-safety']).toBeUndefined();
    expect(captured?.remediationProgress.assessment?.steps.relearn).toBeDefined();
    renderer.unmount();
  });

  it('resetProgress clears remediation progress too', async () => {
    const renderer = await renderProvider();
    await TestRenderer.act(async () => {
      captured?.markRemediationStep('assessment', 'relearn');
    });
    expect(captured?.remediationProgress.assessment).toBeDefined();
    await TestRenderer.act(async () => {
      captured?.resetProgress();
    });
    expect(captured?.remediationProgress).toEqual({});
    renderer.unmount();
  });
});
