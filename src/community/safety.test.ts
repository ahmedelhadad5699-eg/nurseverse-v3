/**
 * Community safety (block/mute + guidelines): pure logic, persistence
 * through the safe-storage pattern, and honesty of the guideline copy.
 * No fake users: fixtures are local test posts only, never shipped.
 */
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import React from 'react';
import { Pressable, Text, TouchableOpacity } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled type declarations.
import TestRenderer from 'react-test-renderer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { ForumPost, ForumReply } from '../data/types';
import { ForumDetail } from '../screens/ForumScreen';
import { ForumProvider, FORUM_STORAGE_KEY } from '../state/ForumContext';
import { ProfileProvider } from '../state/ProfileContext';
import { ProgressProvider } from '../state/ProgressContext';
import type { StorageLike } from '../reliability/safeStorage';
import { quarantineKey } from '../reliability/safeStorage';
import {
  COMMUNITY_GUIDELINES,
  COMMUNITY_SAFETY_STORAGE_KEY,
  SAFETY_ENTRIES_MAX,
  SAFETY_PANEL_NOTE_EN,
  canBlockOrMuteAuthor,
  createSafetyStore,
  emptySafetyState,
  filterPostsBySafety,
  filterRepliesBySafety,
  loadSafetyState,
  parseSafetyState,
  removeSafetyEntry,
  safetyKindFor,
  saveSafetyState,
  upsertSafetyEntry,
  type CommunitySafetyState,
  type SafetyEntry,
} from './safety';

const post = (id: string, author: string, mine = false): ForumPost => ({
  id,
  author,
  role: 'Nurse',
  timeAgo: 'Just now',
  title: `Post ${id}`,
  body: 'Body',
  likes: 0,
  comments: 0,
  tags: [],
  mine,
});

const reply = (id: string, author: string, mine = false): ForumReply => ({
  id,
  author,
  body: 'Reply',
  timeAgo: 'Just now',
  likes: 0,
  mine,
});

const entry = (authorKey: string, kind: SafetyEntry['kind']): SafetyEntry => ({
  authorKey,
  authorName: authorKey.replace('name:', ''),
  kind,
  createdAtISO: '2026-12-11T09:00:00.000Z',
});

function fakeStorage(
  initial: Record<string, string> = {},
): StorageLike & { data: Map<string, string> } {
  const data = new Map(Object.entries(initial));
  return {
    data,
    getItem: async (key) => data.get(key) ?? null,
    setItem: async (key, value) => {
      data.set(key, value);
    },
    removeItem: async (key) => {
      data.delete(key);
    },
  };
}

describe('parseSafetyState', () => {
  it('rejects invalid top-level shapes', () => {
    expect(parseSafetyState(null)).toBeUndefined();
    expect(parseSafetyState([])).toBeUndefined();
    expect(parseSafetyState({ entries: 'nope' })).toBeUndefined();
  });

  it('drops bad entries, keeps good ones, last duplicate wins', () => {
    const parsed = parseSafetyState({
      entries: [
        entry('name:sara nabil', 'muted'),
        entry('name:sara nabil', 'blocked'),
        entry('me', 'blocked'),
        {
          authorKey: 'name:x',
          authorName: 'X',
          kind: 'banned',
          createdAtISO: '2026-12-11T09:00:00.000Z',
        },
        {
          authorKey: 'name:y',
          authorName: '  ',
          kind: 'muted',
          createdAtISO: '2026-12-11T09:00:00.000Z',
        },
        { authorKey: 'name:z', authorName: 'Z', kind: 'muted', createdAtISO: 'not-a-date' },
        'garbage',
      ],
    });
    expect(parsed?.entries).toEqual([entry('name:sara nabil', 'blocked')]);
    expect(parsed?.loaded).toBe(true);
  });

  it('caps the entry list', () => {
    const entries = Array.from({ length: SAFETY_ENTRIES_MAX + 25 }, (_, i) =>
      entry(`name:author ${i}`, 'muted'),
    );
    expect(parseSafetyState({ entries })?.entries).toHaveLength(SAFETY_ENTRIES_MAX);
  });
});

describe('upsert / remove / kind lookup', () => {
  it('mute upgrades to block in place, unblock removes', () => {
    let state: CommunitySafetyState = emptySafetyState();
    state = upsertSafetyEntry(state, entry('name:sara nabil', 'muted'));
    state = upsertSafetyEntry(state, entry('name:sara nabil', 'blocked'));
    expect(state.entries).toHaveLength(1);
    expect(safetyKindFor(state, 'name:sara nabil')).toBe('blocked');
    state = removeSafetyEntry(state, 'name:sara nabil');
    expect(state.entries).toHaveLength(0);
    expect(safetyKindFor(state, 'name:sara nabil')).toBeUndefined();
    expect(safetyKindFor(state, null)).toBeUndefined();
  });

  it('refuses to store self or unidentifiable keys', () => {
    const state = emptySafetyState();
    expect(upsertSafetyEntry(state, entry('me', 'blocked')).entries).toHaveLength(0);
    expect(upsertSafetyEntry(state, entry('name:', 'blocked')).entries).toHaveLength(0);
  });
});

describe('canBlockOrMuteAuthor', () => {
  it('only identifiable authors other than the learner', () => {
    expect(canBlockOrMuteAuthor(post('1', 'Sara Nabil'))).toBe(true);
    expect(canBlockOrMuteAuthor(post('2', 'Ahmed', true))).toBe(false);
    expect(canBlockOrMuteAuthor(post('3', 'You'))).toBe(false);
    // Generic backend label may be many people — never blockable.
    expect(canBlockOrMuteAuthor(post('4', 'NurseVerse member'))).toBe(false);
    expect(canBlockOrMuteAuthor(post('5', '   '))).toBe(false);
  });
});

describe('feed and reply filtering', () => {
  const posts = [
    post('1', 'Sara Nabil'),
    post('2', 'Omar Adel'),
    post('3', 'Ahmed', true),
    post('4', 'NurseVerse member'),
  ];
  const state: CommunitySafetyState = {
    ...emptySafetyState(),
    entries: [entry('name:sara nabil', 'blocked'), entry('name:omar adel', 'muted')],
  };

  it('blocked and muted posts leave the feed; mine and generic stay', () => {
    expect(filterPostsBySafety(posts, state).map((p) => p.id)).toEqual(['3', '4']);
    expect(filterPostsBySafety(posts, emptySafetyState())).toBe(posts);
  });

  it('only blocked authors\u2019 replies are hidden; muted replies stay', () => {
    const replies = [
      reply('r1', 'Sara Nabil'),
      reply('r2', 'Omar Adel'),
      reply('r3', 'Ahmed', true),
    ];
    expect(filterRepliesBySafety(replies, state).map((r) => r.id)).toEqual(['r2', 'r3']);
  });
});

describe('persistence via safe storage', () => {
  it('round-trips through storage under its own key', async () => {
    const storage = fakeStorage();
    const state: CommunitySafetyState = {
      ...emptySafetyState(),
      entries: [entry('name:sara nabil', 'blocked')],
    };
    expect(await saveSafetyState(storage, state)).toBe(true);
    expect(storage.data.has(COMMUNITY_SAFETY_STORAGE_KEY)).toBe(true);
    const loaded = await loadSafetyState(storage);
    expect(loaded.entries).toEqual(state.entries);
    expect(loaded.loaded).toBe(true);
  });

  it('corrupt payload falls back to empty and writes no quarantine copy', async () => {
    const storage = fakeStorage({ [COMMUNITY_SAFETY_STORAGE_KEY]: '{broken' });
    const loaded = await loadSafetyState(storage);
    expect(loaded.entries).toEqual([]);
    expect(loaded.loaded).toBe(true);
    // Quarantine stays off until the key joins the local-data inventory.
    expect(storage.data.has(quarantineKey(COMMUNITY_SAFETY_STORAGE_KEY))).toBe(false);
  });

  it('store persists block, a fresh store reloads it, clear unblocks', async () => {
    const storage = fakeStorage();
    const store = createSafetyStore(() => storage);
    await store.ensureLoaded();
    store.set('blocked', 'name:sara nabil', 'Sara Nabil');
    expect(safetyKindFor(store.getState(), 'name:sara nabil')).toBe('blocked');
    // Let the fire-and-forget persist settle.
    await Promise.resolve();
    await Promise.resolve();

    const reopened = createSafetyStore(() => storage);
    await reopened.ensureLoaded();
    expect(safetyKindFor(reopened.getState(), 'name:sara nabil')).toBe('blocked');
    reopened.clear('name:sara nabil');
    expect(reopened.getState().entries).toHaveLength(0);
  });

  it('store refuses self/generic keys and blank names', async () => {
    const store = createSafetyStore(() => fakeStorage());
    await store.ensureLoaded();
    store.set('blocked', 'me', 'You');
    store.set('muted', 'name:sara nabil', '   ');
    expect(store.getState().entries).toHaveLength(0);
  });

  it('save failure is surfaced, entries stay in memory', async () => {
    const failing: StorageLike = {
      getItem: async () => null,
      setItem: async () => {
        throw new Error('quota');
      },
    };
    const store = createSafetyStore(() => failing);
    await store.ensureLoaded();
    store.set('muted', 'name:sara nabil', 'Sara Nabil');
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    expect(store.getState().entries).toHaveLength(1);
    expect(store.getState().saveFailed).toBe(true);
  });
});

describe('community guidelines copy', () => {
  it('every rule is bilingual, English first fields present', () => {
    expect(COMMUNITY_GUIDELINES.length).toBeGreaterThanOrEqual(5);
    for (const rule of COMMUNITY_GUIDELINES) {
      expect(rule.titleEn.trim()).not.toBe('');
      expect(rule.bodyEn.trim()).not.toBe('');
      expect(rule.titleAr).toMatch(/[\u0600-\u06FF]/);
      expect(rule.bodyAr).toMatch(/[\u0600-\u06FF]/);
    }
    expect(new Set(COMMUNITY_GUIDELINES.map((r) => r.id)).size).toBe(COMMUNITY_GUIDELINES.length);
  });

  it('makes no fake moderation claims and states the real limits', () => {
    const all = COMMUNITY_GUIDELINES.map((r) => `${r.titleEn} ${r.bodyEn}`).join(' ');
    // "no guaranteed removal time" is the honest negation, not a claim.
    expect(all).not.toMatch(
      /24\/7|within \d+ hours|(?<!no )guaranteed removal|moderators will remove/i,
    );
    expect(all).toMatch(/no round-the-clock moderation/i);
    expect(all).toMatch(/on this device only/i);
    expect(all).toMatch(/patient-identifiable/i);
    expect(SAFETY_PANEL_NOTE_EN).toMatch(/this device only/i);
    expect(SAFETY_PANEL_NOTE_EN).toMatch(/do not notify/i);
  });
});

describe('Forum safety panel + block flow (rendered, real local data)', () => {
  const allText = (root: {
    findAllByType: (t: unknown) => Array<{ props: { children?: unknown } }>;
  }): string => {
    const out: string[] = [];
    const walk = (node: unknown): void => {
      if (typeof node === 'string' || typeof node === 'number') out.push(String(node));
      else if (Array.isArray(node)) node.forEach(walk);
      else if (node && typeof node === 'object') {
        const props = (node as { props?: { children?: unknown } }).props;
        if (props && 'children' in props) walk(props.children);
      }
    };
    for (const textNode of root.findAllByType(Text)) walk(textNode.props.children);
    return out.join(' ');
  };

  const press = async (
    root: { findAllByType: (t: unknown) => Array<{ props: Record<string, unknown> }> },
    labelPart: string,
  ) => {
    const target = root
      .findAllByType(TouchableOpacity)
      .concat(root.findAllByType(Pressable))
      .find((node) => String(node.props.accessibilityLabel ?? '').includes(labelPart));
    if (!target) throw new Error(`No pressable with label containing "${labelPart}"`);
    await TestRenderer.act(async () => {
      (target.props.onPress as () => void)();
    });
  };

  it('guidelines panel renders; block hides the post; unblock restores it', async () => {
    await AsyncStorage.clear();
    await AsyncStorage.setItem(
      FORUM_STORAGE_KEY,
      JSON.stringify({
        userPosts: [
          {
            id: 'user-sara-1',
            author: 'Sara Nabil',
            role: 'Nurse',
            timeAgo: 'Just now',
            title: 'PEEP weaning question',
            body: 'How do you wean PEEP safely?',
            likes: 0,
            comments: 0,
            tags: [],
            mine: false,
          },
        ],
        replies: {},
        replyParents: {},
        likedPostIds: [],
        joinedGroupIds: [],
        hiddenPostIds: [],
        reports: [],
        postExtras: {},
      }),
    );
    let renderer: { root: never; unmount: () => void } | null = null;
    await TestRenderer.act(async () => {
      renderer = TestRenderer.create(
        React.createElement(
          ProgressProvider,
          null,
          React.createElement(
            ForumProvider,
            null,
            React.createElement(
              ProfileProvider,
              null,
              React.createElement(ForumDetail, {
                navigation: { goBack: () => {}, navigate: () => {} } as never,
              }),
            ),
          ),
        ),
      );
    });
    await TestRenderer.act(async () => {});
    const root = renderer!.root as never as Parameters<typeof allText>[0] &
      Parameters<typeof press>[0];

    expect(allText(root)).toMatch(/PEEP weaning question/);

    await press(root, 'Community safety and guidelines');
    let text = allText(root);
    expect(text).toMatch(/Community safety & guidelines/);
    expect(text).toMatch(/Never post patient-identifiable information/);
    expect(text).toMatch(/No blocked or muted authors on this device/);

    await press(root, 'خيارات المنشور');
    await press(root, 'Block Sara Nabil');
    expect(allText(root)).toMatch(/hidden on this device only/);
    await press(root, 'Confirm block Sara Nabil');
    text = allText(root);
    expect(text).not.toMatch(/PEEP weaning question/);
    expect(text).toMatch(/Sara Nabil\s+·\s+Blocked/);
    // Persisted under the safety key, not the forum key.
    const stored = JSON.parse((await AsyncStorage.getItem(COMMUNITY_SAFETY_STORAGE_KEY)) as string);
    expect(stored.entries).toHaveLength(1);
    expect(stored.entries[0].kind).toBe('blocked');

    await press(root, 'Unblock Sara Nabil');
    expect(allText(root)).toMatch(/PEEP weaning question/);
    expect(allText(root)).toMatch(/No blocked or muted authors on this device/);
    await TestRenderer.act(async () => {
      renderer!.unmount();
    });
    await TestRenderer.act(async () => {
      await new Promise((res) => setTimeout(res, 650));
    });
  });
});
