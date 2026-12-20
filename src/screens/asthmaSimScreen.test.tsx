/**
 * Acute asthma exacerbation simulation (Phase 17) — reached
 * through the scenario picker on the existing CodeBlueSim route
 * (no navigation change), honestly labelled, playable through the
 * action palette, debrief links to real lessons, and the
 * completed run is saved into learner progress under 'asthma'.
 */
import React from 'react';
import { Text } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled type declarations.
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

describe('Asthma simulation via scenario picker', () => {
  jest.setTimeout(30000);

  it('picker switches to Asthma with honest labelling and a playable palette', async () => {
    const nav = { navigate: jest.fn(), goBack: jest.fn() };
    const { root, unmount } = await render(
      <ProgressProvider>
        <CodeBlueSimScreen navigation={nav} />
      </ProgressProvider>,
    );
    await pressByLabel(root, 'Asthma scenario');
    const text = allText(root);
    expect(text).toMatch(/Educational study simulation only/);
    expect(text).toMatch(/not VR/);
    expect(text).toMatch(/not a certification/);
    expect(text).toMatch(/not clinically approved/);
    expect(text).toMatch(/not a clinical protocol/);
    expect(text).toMatch(/10× real time/);
    expect(text).toMatch(/short phrases/i);

    await pressByLabel(root, 'Start acute asthma exacerbation scenario');
    expect(allText(root)).toMatch(/ABCDE/);
    await pressByLabel(root, 'ABCDE + sit upright, loosen tight clothing');
    await pressByLabel(root, 'SpO2 + respiratory assessment now');
    expect(allText(root)).toMatch(/significant exacerbation/i);
    await pressByLabel(root, 'Peak flow if able — never delay treatment for it');
    await pressByLabel(root, 'Prescribed bronchodilator via spacer/nebuliser as prescribed');
    await pressByLabel(root, 'Reassess response: breathing, speech, SpO2, wheeze');
    await pressByLabel(root, 'Escalate to senior / respiratory team (SBAR)');
    await pressByLabel(root, 'Prescribed steroids as prescribed — do not delay');
    await pressByLabel(root, 'Trigger + allergy review: infection, smoke, missed preventer');
    await pressByLabel(root, 'Inhaler technique check + written action plan education');
    await pressByLabel(root, 'Structured handover to senior / respiratory team');
    await pressByLabel(root, 'End scenario and see debrief');

    const debrief = allText(root);
    expect(debrief).toMatch(/Debrief/);
    expect(debrief).toMatch(/Saved to your learner progress on this device/);
    expect(debrief).toMatch(/attempts 1/);
    expect(debrief).toMatch(/Asthma: Assessment and Acute Exacerbation Care/);
    await pressByLabel(root, 'Asthma: Assessment and Acute Exacerbation Care');
    expect(nav.navigate).toHaveBeenCalledWith('LessonDetail', {
      lessonId: 'NV-L08-013',
    });
    unmount();
  });
});
