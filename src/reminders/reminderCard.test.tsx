/**
 * ReminderCard + OnboardingChecklist render tests (Phase 22):
 * honest permission copy, bilingual text, real step state.
 */
import React from 'react';
import { Text } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled type declarations.
import TestRenderer from 'react-test-renderer';
import ReminderCard from './ReminderCard';
import OnboardingChecklist from '../onboarding/OnboardingChecklist';
import { DEFAULT_SETTINGS } from '../state/settings';

function texts(root: {
  findAllByType: (t: unknown) => Array<{ props: { children?: unknown } }>;
}): string {
  const out: string[] = [];
  const walk = (node: unknown): void => {
    if (typeof node === 'string' || typeof node === 'number') out.push(String(node));
    else if (Array.isArray(node)) node.forEach(walk);
    else if (node && typeof node === 'object') {
      const props = (node as { props?: { children?: unknown } }).props;
      if (props && 'children' in props) walk(props.children);
    }
  };
  for (const n of root.findAllByType(Text)) walk(n.props.children);
  return out.join(' ');
}

async function render(element: React.ReactElement) {
  let renderer: { root: never; unmount: () => void } | null = null;
  await TestRenderer.act(async () => {
    renderer = TestRenderer.create(element);
  });
  return renderer!;
}

afterEach(() => {
  delete (globalThis as { Notification?: unknown }).Notification;
});

describe('ReminderCard', () => {
  it('states the local-only limit and unsupported state honestly', async () => {
    delete (globalThis as { Notification?: unknown }).Notification;
    const r = await render(<ReminderCard settings={{ ...DEFAULT_SETTINGS }} />);
    const joined = texts(r.root);
    expect(joined).toMatch(/Study reminders/);
    expect(joined).toMatch(/does not support system notifications/);
    expect(joined).toMatch(/no push server/);
    expect(joined).toMatch(/[\u0600-\u06FF]/); // Arabic underneath
    r.unmount();
  });

  it('offers the explicit enable tap only when permission is undecided', async () => {
    const ctor = jest.fn() as unknown as { permission: string; requestPermission: jest.Mock };
    ctor.permission = 'default';
    ctor.requestPermission = jest.fn(async () => 'granted');
    (globalThis as { Notification?: unknown }).Notification = ctor;
    const r = await render(<ReminderCard settings={{ ...DEFAULT_SETTINGS }} />);
    expect(texts(r.root)).toMatch(/Enable notifications/);
    expect(ctor.requestPermission).not.toHaveBeenCalled();
    r.unmount();
  });
});

describe('OnboardingChecklist', () => {
  it('shows the four real first steps for a new learner', async () => {
    const nav = jest.fn();
    const r = await render(
      <OnboardingChecklist diagnosticDone={false} completedLessonCount={0} onNavigate={nav} />,
    );
    const joined = texts(r.root);
    expect(joined).toMatch(/Start here/);
    expect(joined).toMatch(/NCLEX readiness/);
    expect(joined).toMatch(/first lesson/);
    expect(joined).toMatch(/study plan/);
    expect(joined).toMatch(/study reminders/);
    expect(joined).toMatch(/0 \/ 4/);
    r.unmount();
  });
});
