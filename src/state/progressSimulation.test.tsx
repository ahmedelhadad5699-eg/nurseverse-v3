/**
 * Simulation results inside learner progress: legacy payloads load,
 * completed runs save through ProgressContext to AsyncStorage, a
 * remount reloads them, and a corrupted simulation field is dropped
 * without touching the rest of the learner's progress.
 */
import React from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
// @ts-ignore — react-test-renderer has no bundled type declarations.
import TestRenderer from 'react-test-renderer';
import {
  ProgressProvider,
  useProgress,
  type ProgressContextValue,
} from './ProgressContext';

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

describe('simulation progress persistence', () => {
  beforeEach(async () => {
    captured = null;
    await AsyncStorage.clear();
  });

  it('legacy payload without simulationProgress loads, then saves and reloads results', async () => {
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
    expect(captured?.completedLessonIds.has('NV-L14-007')).toBe(true);
    expect(captured?.simulationProgress).toEqual({});

    await TestRenderer.act(async () => {
      captured?.recordSimulationResult({
        scenarioId: 'sepsis',
        score: 95,
        maxScore: 100,
        outcome: 'stabilising',
        completedAtISO: '2026-12-06T11:00:00.000Z',
        durationSeconds: 1200,
      });
      captured?.recordSimulationResult({
        scenarioId: 'code-blue',
        score: 80,
        maxScore: 100,
        outcome: 'rosc',
        completedAtISO: '2026-12-06T11:05:00.000Z',
        durationSeconds: 300,
      });
    });
    await flush();

    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    const persisted = JSON.parse(raw as string);
    expect(persisted.simulationProgress.sepsis.attempts).toBe(1);
    expect(persisted.simulationProgress.sepsis.bestScore).toBe(95);
    expect(persisted.simulationProgress['code-blue'].lastOutcome).toBe('rosc');
    // Existing progress is preserved alongside the new field.
    expect(persisted.completedLessonIds).toContain('NV-L14-007');
    first.unmount();

    const second = await renderProvider();
    expect(captured?.simulationProgress.sepsis?.attempts).toBe(1);
    expect(captured?.simulationProgress['code-blue']?.bestScore).toBe(80);
    second.unmount();
  });

  it('corrupted simulation entries are dropped, other progress survives', async () => {
    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        completedLessonIds: ['NV-L04-038'],
        quizBestScores: { 'quiz-x': 70 },
        flashcardMastery: {},
        simulationProgress: {
          sepsis: { attempts: 'many', bestScore: 'high' },
          'code-blue': {
            attempts: 2,
            bestScore: 90,
            bestMaxScore: 100,
            lastScore: 60,
            lastMaxScore: 100,
            lastOutcome: 'no-rosc',
            lastCompletedAtISO: '2026-12-06T10:00:00.000Z',
            lastDurationSeconds: 400,
          },
        },
      }),
    );
    const renderer = await renderProvider();
    expect(captured?.completedLessonIds.has('NV-L04-038')).toBe(true);
    expect(captured?.quizBestScores['quiz-x']).toBe(70);
    expect(captured?.simulationProgress.sepsis).toBeUndefined();
    expect(captured?.simulationProgress['code-blue']?.attempts).toBe(2);
    expect(captured?.simulationProgress['code-blue']?.bestScore).toBe(90);
    renderer.unmount();
  });

  it('resetProgress clears simulation results too', async () => {
    const renderer = await renderProvider();
    await TestRenderer.act(async () => {
      captured?.recordSimulationResult({
        scenarioId: 'sepsis',
        score: 50,
        maxScore: 100,
        outcome: 'not-stabilised',
        completedAtISO: '2026-12-06T11:00:00.000Z',
        durationSeconds: 5400,
      });
    });
    expect(captured?.simulationProgress.sepsis?.attempts).toBe(1);
    await TestRenderer.act(async () => {
      captured?.resetProgress();
    });
    expect(captured?.simulationProgress).toEqual({});
    renderer.unmount();
  });
});
