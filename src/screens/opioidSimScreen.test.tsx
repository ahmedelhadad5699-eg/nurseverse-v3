/**
 * Opioid overdose simulation (Phase 20) — reached through the
 * scenario picker on the existing CodeBlueSim route (no navigation
 * change), honestly labelled, playable through the action palette,
 * debrief links to real lessons, and the completed run is saved
 * into learner progress under 'opioid'.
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

describe('Opioid overdose simulation via scenario picker', () => {
  jest.setTimeout(30000);

  it('picker switches to Opioid Overdose with honest labelling and a playable palette', async () => {
    const nav = { navigate: jest.fn(), goBack: jest.fn() };
    const { root, unmount } = await render(
      <ProgressProvider>
        <CodeBlueSimScreen navigation={nav} />
      </ProgressProvider>,
    );
    await pressByLabel(root, 'Opioid Overdose scenario');
    const text = allText(root);
    expect(text).toMatch(/Educational study simulation only/);
    expect(text).toMatch(/not VR/);
    expect(text).toMatch(/not a certification/);
    expect(text).toMatch(/not clinically approved/);
    expect(text).toMatch(/not a clinical protocol/);
    expect(text).toMatch(/10× real time/);
    expect(text).toMatch(/pinpoint pupils/i);

    await pressByLabel(root, 'Start opioid overdose scenario');
    expect(allText(root)).toMatch(/ABCDE/);
    await pressByLabel(root, 'ABCDE + call for help, stay with the patient');
    await pressByLabel(root, 'Open/position the airway, suction secretions if needed');
    expect(allText(root)).toMatch(/Airway opened/i);
    await pressByLabel(root, 'Ventilate with bag-valve mask + oxygen');
    await pressByLabel(
      root,
      'Naloxone exactly as local protocol directs, titrated to adequate breathing',
    );
    await pressByLabel(root, 'Reassess breathing, SpO2 and consciousness');
    await pressByLabel(root, 'Notify / escalate to senior or prescriber (SBAR)');
    await pressByLabel(root, 'Continued observation + monitoring for recurrence');
    await pressByLabel(root, 'Cause review + harm-reduction education and treatment referral');
    await pressByLabel(
      root,
      'Structured handover: findings, treatment, response, observation plan',
    );
    await pressByLabel(root, 'Finish and see debrief');

    const debrief = allText(root);
    expect(debrief).toMatch(/Debrief/);
    expect(debrief).toMatch(/Saved to your learner progress on this device/);
    expect(debrief).toMatch(/attempts 1/);
    expect(debrief).toMatch(/Opioid Overdose: Recognition and Naloxone Administration/);
    await pressByLabel(root, 'Opioid Overdose: Recognition and Naloxone Administration');
    expect(nav.navigate).toHaveBeenCalledWith('LessonDetail', {
      lessonId: 'NV-L14-025',
    });
    unmount();
  });
});
