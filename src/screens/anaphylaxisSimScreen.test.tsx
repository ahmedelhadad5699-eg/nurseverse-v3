/**
 * Anaphylaxis simulation — reached through the scenario picker on
 * the existing CodeBlueSim route (no navigation change), honestly
 * labelled, playable through the action palette, debrief links to
 * real lessons, and the completed run is saved into learner
 * progress. Also covers the Analytics screen surfacing real
 * persisted simulation results and its honest empty state.
 */
import React from 'react';
import { Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
// @ts-expect-error — react-test-renderer has no bundled type declarations.
import TestRenderer from 'react-test-renderer';
import CodeBlueSimScreen from './CodeBlueSimScreen';
import AnalyticsScreen from './AnalyticsScreen';
import { ProgressProvider } from '../state/ProgressContext';

type Node = {
  props: Record<string, unknown> & { children?: unknown };
  findAll: (predicate: (node: Node) => boolean) => Node[];
  findAllByType: (type: unknown) => Node[];
};

function allText(root: Node): string {
  const out: string[] = [];
  const walk = (value: unknown): void => {
    if (typeof value === 'string') out.push(value);
    else if (Array.isArray(value)) value.forEach(walk);
  };
  root.findAllByType(Text).forEach((node) => walk(node.props.children));
  return out.join(' ');
}

async function render(element: React.ReactElement) {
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
  const target = root.findAll(
    (node) => node.props.accessibilityLabel === label && typeof node.props.onPress === 'function',
  )[0];
  expect(target).toBeDefined();
  await TestRenderer.act(async () => {
    (target.props.onPress as () => void)();
  });
}

describe('Anaphylaxis simulation via scenario picker', () => {
  jest.setTimeout(30000);

  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it('picker switches to anaphylaxis with honest labelling and a playable palette', async () => {
    const nav = { navigate: jest.fn(), goBack: jest.fn() };
    const { root, unmount } = await render(
      <ProgressProvider>
        <CodeBlueSimScreen navigation={nav} />
      </ProgressProvider>,
    );
    await pressByLabel(root, 'Anaphylaxis scenario');
    const text = allText(root);
    expect(text).toMatch(/Educational simulation only/);
    expect(text).toMatch(/not VR/);
    expect(text).toMatch(/not a certification/);
    expect(text).toMatch(/not clinically approved/);
    expect(text).toMatch(/6× real time/);

    await pressByLabel(root, 'Start anaphylaxis scenario');
    expect(allText(root)).toMatch(/Assess ABCDE/);
    await pressByLabel(root, 'Assess ABCDE + full vitals');
    await pressByLabel(root, 'Stop the trigger');
    expect(allText(root)).toMatch(/Stop the IV antibiotic infusion/);
    await pressByLabel(root, 'Stop the IV antibiotic infusion (keep the IV access)');
    await pressByLabel(root, 'Call for help / emergency team (SBAR)');
    await pressByLabel(root, 'Give IM adrenaline (anterolateral thigh) — first-line');
    await pressByLabel(root, 'Position safely — lie flat, legs raised');
    await pressByLabel(root, 'Give oxygen, titrate to local target');
    await pressByLabel(root, 'IV access + prescribed IV fluids');
    await pressByLabel(root, 'Adjuncts only after adrenaline (antihistamine / steroid)');
    await pressByLabel(root, 'Reassess, observe, document allergy + hand over');
    await pressByLabel(root, 'End scenario and see debrief');

    const debrief = allText(root);
    expect(debrief).toMatch(/Debrief/);
    expect(debrief).toMatch(/Saved to your learner progress on this device/);
    expect(debrief).toMatch(/attempts 1/);
    expect(debrief).toMatch(/Anaphylactic Shock and Anaphylaxis Management/);
    await pressByLabel(root, 'Anaphylactic Shock and Anaphylaxis Management');
    expect(nav.navigate).toHaveBeenCalledWith('LessonDetail', {
      lessonId: 'NV-L14-016',
    });
    unmount();
  });
});

describe('Analytics simulation results', () => {
  jest.setTimeout(30000);

  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it('shows an honest empty state when no simulation attempts are recorded', async () => {
    const nav = { navigate: jest.fn(), goBack: jest.fn() };
    const { root, unmount } = await render(
      <ProgressProvider>
        <AnalyticsScreen navigation={nav as never} />
      </ProgressProvider>,
    );
    const text = allText(root);
    expect(text).toMatch(/Simulation results/);
    expect(text).toMatch(/No simulation attempts recorded yet on this device/);
    expect(text).not.toMatch(/attempts ·/);
    unmount();
  });

  it('surfaces real persisted attempts, best/latest and per-scenario breakdown', async () => {
    await AsyncStorage.setItem(
      '@nurseverse/progress/v1',
      JSON.stringify({
        completedLessonIds: [],
        quizBestScores: {},
        flashcardMastery: {},
        simulationProgress: {
          'code-blue': {
            attempts: 2,
            bestScore: 90,
            bestMaxScore: 100,
            lastScore: 60,
            lastMaxScore: 100,
            lastOutcome: 'no-rosc',
            lastCompletedAtISO: '2026-12-06T12:00:00.000Z',
            lastDurationSeconds: 420,
          },
          anaphylaxis: {
            attempts: 1,
            bestScore: 100,
            bestMaxScore: 100,
            lastScore: 100,
            lastMaxScore: 100,
            lastOutcome: 'stabilising',
            lastCompletedAtISO: '2026-12-06T13:00:00.000Z',
            lastDurationSeconds: 360,
          },
        },
      }),
    );
    const nav = { navigate: jest.fn(), goBack: jest.fn() };
    const { root, unmount } = await render(
      <ProgressProvider>
        <AnalyticsScreen navigation={nav as never} />
      </ProgressProvider>,
    );
    const text = allText(root);
    expect(text).toMatch(/Simulation results/);
    expect(text).toMatch(/3 attempts · 2 of 11 scenarios attempted · best 100%/);
    expect(text).toMatch(/Latest: Anaphylaxis — 100\/100 \(100%\)/);
    expect(text).toMatch(/2 attempts · best 90\/100 \(90%\) · latest 60\/100 \(60%\)/);
    expect(text).toMatch(/Not attempted yet/);
    expect(text).toMatch(/not a certification/);
    unmount();
  });
});
