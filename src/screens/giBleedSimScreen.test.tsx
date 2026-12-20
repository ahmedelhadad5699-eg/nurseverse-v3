/**
 * Upper GI bleed simulation (Phase 23) — reached through the
 * scenario picker on the existing CodeBlueSim route (no navigation
 * change), honestly labelled, playable through the action palette,
 * debrief links to real lessons, and the completed run is saved
 * into learner progress under 'gi-bleed'.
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

describe('Upper GI bleed simulation via scenario picker', () => {
  jest.setTimeout(30000);

  it('picker switches to Upper GI Bleed with honest labelling and a playable palette', async () => {
    const nav = { navigate: jest.fn(), goBack: jest.fn() };
    const { root, unmount } = await render(
      <ProgressProvider>
        <CodeBlueSimScreen navigation={nav} />
      </ProgressProvider>,
    );
    await pressByLabel(root, 'Upper GI Bleed scenario');
    const text = allText(root);
    expect(text).toMatch(/Educational study simulation only/);
    expect(text).toMatch(/not VR/);
    expect(text).toMatch(/not a certification/);
    expect(text).toMatch(/not clinically approved/);
    expect(text).toMatch(/not a clinical protocol/);
    expect(text).toMatch(/10× real time/);
    expect(text).toMatch(/haematemesis|vomits blood/i);

    await pressByLabel(root, 'Start upper GI bleed scenario');
    expect(allText(root)).toMatch(/ABCDE/);
    await pressByLabel(root, 'ABCDE + call for help, stay with the patient');
    await pressByLabel(root, 'Two large-bore IV cannulae + bloods incl. group-and-crossmatch');
    expect(allText(root)).toMatch(/group-and-crossmatch/i);
    await pressByLabel(root, 'Notify / escalate to senior and endoscopy pathway (SBAR)');
    await pressByLabel(
      root,
      'IV fluids / blood products only as prescribed, with transfusion checks',
    );
    await pressByLabel(root, 'Nil by mouth + airway watch, suction ready if vomiting');
    await pressByLabel(root, 'Oxygen to the prescribed target + monitoring and urine-output chart');
    await pressByLabel(
      root,
      'Flag NSAID / anticoagulant / antiplatelet use; prescribed medicines exactly as prescribed',
    );
    await pressByLabel(root, 'Reassess vitals, ongoing bleeding and shock signs');
    await pressByLabel(
      root,
      'Prepare for endoscopy: consent check, NPO confirmed, access patent, monitored transfer',
    );
    await pressByLabel(
      root,
      'Structured handover: blood loss, vitals trend, access, bloods, fluids/blood given, plan',
    );
    await pressByLabel(root, 'Finish and see debrief');

    const debrief = allText(root);
    expect(debrief).toMatch(/Debrief/);
    expect(debrief).toMatch(/Saved to your learner progress on this device/);
    expect(debrief).toMatch(/attempts 1/);
    expect(debrief).toMatch(/Upper Gastrointestinal Bleeding: Recognition and Emergency Care/);
    await pressByLabel(root, 'Upper Gastrointestinal Bleeding: Recognition and Emergency Care');
    expect(nav.navigate).toHaveBeenCalledWith('LessonDetail', {
      lessonId: 'NV-L09-002',
    });
    unmount();
  });
});
