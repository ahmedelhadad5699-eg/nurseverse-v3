/**
 * Diabetic ketoacidosis (DKA) simulation (Phase 16) — reached
 * through the scenario picker on the existing CodeBlueSim route
 * (no navigation change), honestly labelled, playable through the
 * action palette, debrief links to real lessons, and the
 * completed run is saved into learner progress under 'dka'.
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

describe('DKA simulation via scenario picker', () => {
  jest.setTimeout(30000);

  it('picker switches to DKA with honest labelling and a playable palette', async () => {
    const nav = { navigate: jest.fn(), goBack: jest.fn() };
    const { root, unmount } = await render(
      <ProgressProvider>
        <CodeBlueSimScreen navigation={nav} />
      </ProgressProvider>,
    );
    await pressByLabel(root, 'DKA scenario');
    const text = allText(root);
    expect(text).toMatch(/Educational study simulation only/);
    expect(text).toMatch(/not VR/);
    expect(text).toMatch(/not a certification/);
    expect(text).toMatch(/not clinically approved/);
    expect(text).toMatch(/not a clinical protocol/);
    expect(text).toMatch(/10× real time/);
    expect(text).toMatch(/fruity-smelling breath/i);

    await pressByLabel(root, 'Start diabetic ketoacidosis scenario');
    expect(allText(root)).toMatch(/ABCDE/);
    await pressByLabel(root, 'ABCDE + dehydration and consciousness check');
    await pressByLabel(root, 'Capillary glucose AND ketones now');
    expect(allText(root)).toMatch(/ketones are raised/i);
    await pressByLabel(root, 'Venous blood gas + IV access and bloods (per protocol)');
    await pressByLabel(root, 'Escalate to senior / diabetes team (SBAR)');
    await pressByLabel(root, 'IV fluids as prescribed — start without delay');
    await pressByLabel(root, 'Review potassium result BEFORE insulin');
    await pressByLabel(root, 'Insulin infusion only as prescribed + pump check');
    await pressByLabel(root, 'Find the trigger: infection, missed insulin, new illness');
    await pressByLabel(root, 'Hourly glucose/ketones + cardiac monitoring + fluid balance');
    await pressByLabel(root, 'Structured handover to senior / diabetes / critical care');
    await pressByLabel(root, 'End scenario and see debrief');

    const debrief = allText(root);
    expect(debrief).toMatch(/Debrief/);
    expect(debrief).toMatch(/Saved to your learner progress on this device/);
    expect(debrief).toMatch(/attempts 1/);
    expect(debrief).toMatch(/Diabetic Ketoacidosis: Recognition and Nursing Care/);
    await pressByLabel(root, 'Diabetic Ketoacidosis: Recognition and Nursing Care');
    expect(nav.navigate).toHaveBeenCalledWith('LessonDetail', {
      lessonId: 'NV-L08-036',
    });
    unmount();
  });
});
