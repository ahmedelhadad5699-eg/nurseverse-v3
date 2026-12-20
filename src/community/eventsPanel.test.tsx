/**
 * FRONT B: StudySessionsPanel render + interaction over real
 * on-device storage. Proves create → upcoming list → leave/join →
 * delete works, the empty state is honest, and no attendee count or
 * invented session ever appears.
 */
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import React from 'react';
import { Text, TextInput, TouchableOpacity } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled type declarations.
import TestRenderer from 'react-test-renderer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StudySessionsPanel } from './ForumPanels';
import { STUDY_SESSIONS_STORAGE_KEY, parseStudySessions } from './events';

function allText(root: TestRenderer.ReactTestInstance): string {
  const out: string[] = [];
  const walk = (node: unknown): void => {
    if (typeof node === 'string' || typeof node === 'number') out.push(String(node));
    else if (Array.isArray(node)) node.forEach(walk);
  };
  root
    .findAllByType(Text)
    .forEach((node: TestRenderer.ReactTestInstance) => walk(node.props.children));
  return out.join(' ');
}

async function renderPanel() {
  let renderer: TestRenderer.ReactTestRenderer;
  await TestRenderer.act(async () => {
    renderer = TestRenderer.create(<StudySessionsPanel groups={[]} />);
  });
  // Flush the AsyncStorage load effect.
  await TestRenderer.act(async () => {});
  return renderer!;
}

function pressByLabel(root: TestRenderer.ReactTestInstance, label: string) {
  const target = root
    .findAllByType(TouchableOpacity)
    .find((node: TestRenderer.ReactTestInstance) => node.props.accessibilityLabel === label);
  if (!target) throw new Error(`No button with label: ${label}`);
  return TestRenderer.act(async () => {
    target.props.onPress();
  });
}

beforeEach(async () => {
  await AsyncStorage.clear();
});

describe('StudySessionsPanel', () => {
  it('shows an honest empty state with no invented sessions or counts', async () => {
    const renderer = await renderPanel();
    const text = allText(renderer.root);
    expect(text).toContain('Study sessions');
    expect(text).toContain('No upcoming study sessions');
    expect(text).toContain('saved on this device only');
    expect(text).toContain('no attendee list or count');
    expect(text).toMatch(/[\u0600-\u06FF]/);
    renderer.unmount();
  });

  it('creates a session, lists it upcoming, leaves/rejoins and deletes it', async () => {
    const renderer = await renderPanel();
    const root = renderer.root;

    const topicInput = root
      .findAllByType(TextInput)
      .find(
        (node: TestRenderer.ReactTestInstance) =>
          node.props.accessibilityLabel === 'Study session topic',
      );
    expect(topicInput).toBeDefined();
    await TestRenderer.act(async () => {
      topicInput!.props.onChangeText('DKA fluids revision');
    });
    // Date/time inputs are prefilled (tomorrow 19:00) — a form
    // default, not a session, until Create is pressed.
    await pressByLabel(root, 'Create study session on this device');
    await TestRenderer.act(async () => {});

    let text = allText(root);
    expect(text).toContain('DKA fluids revision');
    expect(text).toContain('1 upcoming');
    expect(text).toContain('Calendar .ics');
    expect(text).toContain('Share invite');
    const stored = parseStudySessions(await AsyncStorage.getItem(STUDY_SESSIONS_STORAGE_KEY));
    expect(stored).toHaveLength(1);
    expect(stored[0]).toMatchObject({ topic: 'DKA fluids revision', joined: true });

    await pressByLabel(root, 'Leave study session DKA fluids revision');
    await TestRenderer.act(async () => {});
    text = allText(root);
    expect(text).toContain('not joined');
    expect(
      parseStudySessions(await AsyncStorage.getItem(STUDY_SESSIONS_STORAGE_KEY))[0]?.joined,
    ).toBe(false);

    await pressByLabel(root, 'Join study session DKA fluids revision');
    await TestRenderer.act(async () => {});
    expect(allText(root)).toContain('Joined ✓ — leave');

    await pressByLabel(root, 'Delete study session DKA fluids revision');
    await TestRenderer.act(async () => {});
    expect(allText(root)).toContain('No upcoming study sessions');
    expect(parseStudySessions(await AsyncStorage.getItem(STUDY_SESSIONS_STORAGE_KEY))).toEqual([]);
    renderer.unmount();
  });

  it('rejects an empty topic with a bilingual error and stores nothing', async () => {
    const renderer = await renderPanel();
    await pressByLabel(renderer.root, 'Create study session on this device');
    await TestRenderer.act(async () => {});
    const text = allText(renderer.root);
    expect(text).toContain('Give the session a topic');
    expect(await AsyncStorage.getItem(STUDY_SESSIONS_STORAGE_KEY)).toBeNull();
    renderer.unmount();
  });
});
