/**
 * Sepsis simulation — reached through the scenario picker on the
 * existing CodeBlueSim route (no navigation change), honestly
 * labelled, playable through the action palette, debrief links to
 * real lessons, and the completed run is saved into learner
 * progress.
 */
import React from 'react';
import { Text } from 'react-native';
// @ts-ignore — react-test-renderer has no bundled type declarations.
import TestRenderer from 'react-test-renderer';
import CodeBlueSimScreen from './CodeBlueSimScreen';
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

describe('Sepsis simulation via scenario picker', () => {
  jest.setTimeout(30000);

  it('picker switches to sepsis with honest labelling and a playable palette', async () => {
    const nav = { navigate: jest.fn(), goBack: jest.fn() };
    const { root, unmount } = await render(
      <ProgressProvider>
        <CodeBlueSimScreen navigation={nav} />
      </ProgressProvider>,
    );
    // Code Blue is the default scenario on the existing route.
    expect(allText(root)).toMatch(/Code Blue/);
    await pressByLabel(root, 'Sepsis scenario');
    const text = allText(root);
    expect(text).toMatch(/Educational simulation only/);
    expect(text).toMatch(/not VR/);
    expect(text).toMatch(/not a certification/);
    expect(text).toMatch(/not clinically approved/);
    expect(text).toMatch(/30× real time/);

    await pressByLabel(root, 'Start sepsis scenario');
    expect(allText(root)).toMatch(/Assess ABCDE/);
    await pressByLabel(root, 'Assess ABCDE + full vitals');
    await pressByLabel(root, 'Escalate to senior / rapid response (SBAR)');
    await pressByLabel(root, 'Give oxygen, titrate to local target');
    await pressByLabel(root, 'Blood cultures + lactate (before antibiotics if no delay)');
    await pressByLabel(root, 'Give prescribed antibiotics per local protocol');
    await pressByLabel(root, 'Give prescribed IV fluids + reassess');
    await pressByLabel(root, 'Monitor urine output + fluid balance');
    await pressByLabel(root, 'Identify the likely infection source');
    expect(allText(root)).toMatch(/Chest infection/);
    await pressByLabel(
      root,
      'Chest infection — cough, fever, fast breathing, low SpO₂',
    );
    await pressByLabel(root, 'Reassess vitals + response, re-escalate if worse');
    await pressByLabel(root, 'End scenario and see debrief');

    const debrief = allText(root);
    expect(debrief).toMatch(/Debrief/);
    expect(debrief).toMatch(/Saved to your learner progress on this device/);
    expect(debrief).toMatch(/attempts 1/);
    expect(debrief).toMatch(/Septic Shock: Early Recognition and the Sepsis Bundle/);
    await pressByLabel(root, 'Septic Shock: Early Recognition and the Sepsis Bundle');
    expect(nav.navigate).toHaveBeenCalledWith('LessonDetail', {
      lessonId: 'NV-L14-015',
    });
    unmount();
  });

  it('code blue run also saves into learner progress', async () => {
    const nav = { navigate: jest.fn(), goBack: jest.fn() };
    const { root, unmount } = await render(
      <ProgressProvider>
        <CodeBlueSimScreen navigation={nav} />
      </ProgressProvider>,
    );
    await pressByLabel(root, 'Start scenario');
    await pressByLabel(root, 'Check responsiveness, breathing & pulse');
    await pressByLabel(root, 'End scenario and see debrief');
    expect(allText(root)).toMatch(/Saved to your learner progress on this device/);
    unmount();
  });
});
