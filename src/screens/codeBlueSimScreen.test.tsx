/**
 * Code Blue simulation screen — renders with honest labelling, every
 * action button works, and the debrief links to real lessons.
 * Interactions are pressed through accessibility labels.
 */

import React from 'react';
import { Text } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled type declarations.
import TestRenderer from 'react-test-renderer';
import CodeBlueSimScreen from './CodeBlueSimScreen';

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

describe('CodeBlueSimScreen', () => {
  jest.setTimeout(30000);
  it('shows the educational disclaimer and starts the scenario', async () => {
    const nav = { navigate: jest.fn(), goBack: jest.fn() };
    const { root, unmount } = await render(<CodeBlueSimScreen navigation={nav} />);
    expect(allText(root)).toMatch(/Educational simulation only/);
    expect(allText(root)).toMatch(/not a certification/);
    await pressByLabel(root, 'Start scenario');
    expect(allText(root)).toMatch(/Check responsiveness, breathing and pulse/);
    unmount();
  });

  it('action buttons drive the engine and debrief links to real lessons', async () => {
    const nav = { navigate: jest.fn(), goBack: jest.fn() };
    const { root, unmount } = await render(<CodeBlueSimScreen navigation={nav} />);
    await pressByLabel(root, 'Start scenario');
    await pressByLabel(root, 'Check responsiveness, breathing & pulse');
    await pressByLabel(root, 'Call for help / activate code team');
    await pressByLabel(root, 'Start chest compressions');
    await pressByLabel(root, 'Attach monitor / defibrillator pads');
    expect(allText(root)).toMatch(/Ventricular fibrillation/);
    await pressByLabel(root, 'Deliver shock (defibrillate)');
    await pressByLabel(root, 'Check reversible causes (Hs & Ts)');
    expect(allText(root)).toMatch(/Hypokalemia/);
    await pressByLabel(root, 'End scenario and see debrief');
    const text = allText(root);
    expect(text).toMatch(/Debrief/);
    expect(text).toMatch(/Basic Life Support: High-Quality CPR and AED Use/);
    await pressByLabel(root, 'Basic Life Support: High-Quality CPR and AED Use');
    expect(nav.navigate).toHaveBeenCalledWith('LessonDetail', { lessonId: 'NV-L14-007' });
    unmount();
  });
});
