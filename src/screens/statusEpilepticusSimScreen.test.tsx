/**
 * Status epilepticus simulation (Phase 24) — reached through the
 * scenario picker on the existing CodeBlueSim route (no navigation
 * change), honestly labelled, playable through the action palette,
 * debrief links to real lessons, and the completed run is saved
 * into learner progress under 'status-epilepticus'.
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

describe('Status epilepticus simulation via scenario picker', () => {
  jest.setTimeout(30000);

  it('picker switches to Status Epilepticus with honest labelling and a playable palette', async () => {
    const nav = { navigate: jest.fn(), goBack: jest.fn() };
    const { root, unmount } = await render(
      <ProgressProvider>
        <CodeBlueSimScreen navigation={nav} />
      </ProgressProvider>,
    );
    await pressByLabel(root, 'Status Epilepticus scenario');
    const text = allText(root);
    expect(text).toMatch(/Educational study simulation only/);
    expect(text).toMatch(/not VR/);
    expect(text).toMatch(/not a certification/);
    expect(text).toMatch(/not clinically approved/);
    expect(text).toMatch(/not a clinical protocol/);
    expect(text).toMatch(/10× real time/);
    expect(text).toMatch(/tonic-clonic/i);

    await pressByLabel(root, 'Start status epilepticus scenario');
    expect(allText(root)).toMatch(/Protect from injury/);
    await pressByLabel(
      root,
      'Protect from injury, cushion the head, time the seizure, call for help, stay',
    );
    await pressByLabel(
      root,
      'Airway care + oxygen to the prescribed target, suction ready, monitor SpO₂',
    );
    expect(allText(root)).toMatch(/glucose/i);
    await pressByLabel(root, 'Capillary glucose check — look for a reversible cause');
    await pressByLabel(root, 'IV access + bloods as directed');
    await pressByLabel(root, 'Notify / escalate to senior and critical-care pathway (SBAR)');
    await pressByLabel(
      root,
      'Prescribed emergency anti-seizure medicine exactly as prescribed / per local protocol; watch breathing after',
    );
    await pressByLabel(
      root,
      'Reassess: still convulsing? breathing, vitals, timing — escalate again if it continues',
    );
    await pressByLabel(
      root,
      'When convulsions stop: recovery position, airway watch, post-ictal and neuro monitoring',
    );
    await pressByLabel(
      root,
      'Flag possible causes for the prescriber: missed anti-seizure medicines, illness, triggers, witness account',
    );
    await pressByLabel(
      root,
      'Structured handover: seizure duration, glucose, medicine given, vitals trend, response, plan',
    );
    await pressByLabel(root, 'Finish and see debrief');

    const debrief = allText(root);
    expect(debrief).toMatch(/Debrief/);
    expect(debrief).toMatch(/Saved to your learner progress on this device/);
    expect(debrief).toMatch(/attempts 1/);
    expect(debrief).toMatch(/Status Epilepticus: Emergency Assessment and Management/);
    await pressByLabel(root, 'Status Epilepticus: Emergency Assessment and Management');
    expect(nav.navigate).toHaveBeenCalledWith('LessonDetail', {
      lessonId: 'NV-L14-035',
    });
    unmount();
  });
});
