/**
 * Storage migration: the five storage contexts load/save through
 * reliability/safeStorage (loadValidated + saveJson).
 *
 * Guarantees under test:
 * - Keys and payload shapes are preserved (legacy payloads load as-is).
 * - A corrupt or wrong-shape payload falls back honestly AND is
 *   quarantined under '<key>/quarantine/v1' before the save effect can
 *   overwrite the only copy — no silent data loss.
 * - Secret-bearing payloads (profile PIN hash, owner PIN hash) are
 *   never quarantined: no second copy of a credential.
 * - Poisoned record fields are sanitized entry-by-entry; the rest of
 *   the learner's data survives.
 * - Quarantine keys are in the local-data inventory, so export and
 *   full erasure cover them.
 */
import React from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
// @ts-expect-error — react-test-renderer has no bundled type declarations.
import TestRenderer from 'react-test-renderer';
import { ProgressProvider, useProgress, type ProgressContextValue } from './ProgressContext';
import {
  ProfileProvider,
  useProfile,
  PROFILE_STORAGE_KEY,
  type ProfileContextValue,
} from './ProfileContext';
import { StoreProvider, useStore, STORE_STORAGE_KEY, type StoreContextValue } from './StoreContext';
import { ForumProvider, useForum, FORUM_STORAGE_KEY, type ForumContextValue } from './ForumContext';
const OWNER_STORAGE_KEY = '@nurseverse/owner/v1'; // legacy key
import { quarantineKey } from '../reliability/safeStorage';
import { eraseAllLocalData, RESET_STORAGE_KEYS } from './localData';
import { STORE_PRODUCTS } from '../data/store';

const PROGRESS_KEY = '@nurseverse/progress/v1';

async function flush() {
  await TestRenderer.act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

async function render(element: React.ReactElement) {
  let renderer: { unmount: () => void } | null = null;
  await TestRenderer.act(async () => {
    renderer = TestRenderer.create(element);
  });
  await flush();
  await flush();
  return renderer!;
}

beforeEach(async () => {
  await AsyncStorage.clear();
});

describe('progress context migration', () => {
  let captured: ProgressContextValue | null = null as ProgressContextValue | null;
  function Probe() {
    captured = useProgress();
    return null;
  }
  beforeEach(() => {
    captured = null;
  });

  it('legacy payload loads from the same key; poisoned fields are sanitized, rest survives', async () => {
    await AsyncStorage.setItem(
      PROGRESS_KEY,
      JSON.stringify({
        completedLessonIds: ['NV-L01-001', 42],
        quizBestScores: { q1: 90, q2: '90', q3: null },
        flashcardMastery: { d1: { known: 3, total: 5 }, d2: { known: 'x', total: 5 } },
        activityDays: ['2026-12-01', 42],
      }),
    );
    const renderer = await render(
      <ProgressProvider>
        <Probe />
      </ProgressProvider>,
    );
    expect(captured?.loaded).toBe(true);
    expect(Array.from(captured?.completedLessonIds ?? [])).toEqual(['NV-L01-001']);
    expect(captured?.quizBestScores).toEqual({ q1: 90 });
    expect(captured?.flashcardMastery).toEqual({ d1: { known: 3, total: 5 } });
    expect(captured?.activityDays).toEqual(['2026-12-01']);
    expect(await AsyncStorage.getItem(quarantineKey(PROGRESS_KEY))).toBeNull();
    renderer.unmount();
  });

  it('corrupt payload falls back and is quarantined before the save effect overwrites it', async () => {
    const corrupt = '{"completedLessonIds":["NV-L01-001"';
    await AsyncStorage.setItem(PROGRESS_KEY, corrupt);
    const renderer = await render(
      <ProgressProvider>
        <Probe />
      </ProgressProvider>,
    );
    expect(captured?.loaded).toBe(true);
    expect(captured?.completedLessonIds.size).toBe(0);
    // The only copy of the learner's data survives in quarantine even
    // though the save effect has since written the fallback state.
    expect(await AsyncStorage.getItem(quarantineKey(PROGRESS_KEY))).toBe(corrupt);
    renderer.unmount();
  });

  it('wrong-shape (array) payload is quarantined, not trusted as a record', async () => {
    await AsyncStorage.setItem(PROGRESS_KEY, '["NV-L01-001"]');
    const renderer = await render(
      <ProgressProvider>
        <Probe />
      </ProgressProvider>,
    );
    expect(captured?.completedLessonIds.size).toBe(0);
    expect(await AsyncStorage.getItem(quarantineKey(PROGRESS_KEY))).toBe('["NV-L01-001"]');
    renderer.unmount();
  });
});

describe('store and forum context migration', () => {
  it('valid store payload loads from the same key', async () => {
    const productId = STORE_PRODUCTS[0].id;
    await AsyncStorage.setItem(
      STORE_STORAGE_KEY,
      JSON.stringify({ cart: { [productId]: 2 }, library: [productId], wishlist: [] }),
    );
    let captured: StoreContextValue | null = null as StoreContextValue | null;
    function Probe() {
      captured = useStore();
      return null;
    }
    const renderer = await render(
      <StoreProvider>
        <Probe />
      </StoreProvider>,
    );
    expect(captured?.loaded).toBe(true);
    expect(captured?.cart).toEqual({ [productId]: 2 });
    expect(captured?.library).toEqual([productId]);
    renderer.unmount();
  });

  it('corrupt store and forum payloads are quarantined with honest fallback', async () => {
    await AsyncStorage.setItem(STORE_STORAGE_KEY, '{broken-store');
    await AsyncStorage.setItem(FORUM_STORAGE_KEY, '{broken-forum');
    let store: StoreContextValue | null = null as StoreContextValue | null;
    let forum: ForumContextValue | null = null as ForumContextValue | null;
    function StoreProbe() {
      store = useStore();
      return null;
    }
    function ForumProbe() {
      forum = useForum();
      return null;
    }
    const renderer = await render(
      <StoreProvider>
        <ForumProvider>
          <StoreProbe />
          <ForumProbe />
        </ForumProvider>
      </StoreProvider>,
    );
    expect(store?.loaded).toBe(true);
    expect(store?.cart).toEqual({});
    expect(forum?.loaded).toBe(true);
    expect(forum?.userPosts).toEqual([]);
    expect(await AsyncStorage.getItem(quarantineKey(STORE_STORAGE_KEY))).toBe('{broken-store');
    expect(await AsyncStorage.getItem(quarantineKey(FORUM_STORAGE_KEY))).toBe('{broken-forum');
    renderer.unmount();
  });
});

describe('secret-bearing contexts never quarantine', () => {
  it('corrupt profile payload falls back with no second copy of the credential', async () => {
    await AsyncStorage.setItem(PROFILE_STORAGE_KEY, '{"profile":{"localPinHash":"abc');
    let captured: ProfileContextValue | null = null as ProfileContextValue | null;
    function Probe() {
      captured = useProfile();
      return null;
    }
    const renderer = await render(
      <ProfileProvider>
        <Probe />
      </ProfileProvider>,
    );
    expect(captured?.loaded).toBe(true);
    expect(captured?.profile).toBeNull();
    expect(await AsyncStorage.getItem(quarantineKey(PROFILE_STORAGE_KEY))).toBeNull();
    renderer.unmount();
  });

  it('bare legacy profile still loads (shape preserved)', async () => {
    await AsyncStorage.setItem(
      PROFILE_STORAGE_KEY,
      JSON.stringify({
        name: 'Test Nurse',
        role: 'Nurse',
        academic: {},
        createdAtISO: '2026-01-01T00:00:00.000Z',
      }),
    );
    let captured: ProfileContextValue | null = null as ProfileContextValue | null;
    function Probe() {
      captured = useProfile();
      return null;
    }
    const renderer = await render(
      <ProfileProvider>
        <Probe />
      </ProfileProvider>,
    );
    expect(captured?.profile?.name).toBe('Test Nurse');
    expect(captured?.signedIn).toBe(false);
    renderer.unmount();
  });
});

describe('quarantine keys in the local-data inventory', () => {
  it('progress/store/forum quarantine keys are inventoried; profile/legacy-owner are not', () => {
    expect(RESET_STORAGE_KEYS).toContain(quarantineKey(PROGRESS_KEY));
    expect(RESET_STORAGE_KEYS).toContain(quarantineKey(STORE_STORAGE_KEY));
    expect(RESET_STORAGE_KEYS).toContain(quarantineKey(FORUM_STORAGE_KEY));
    expect(RESET_STORAGE_KEYS).not.toContain(quarantineKey(PROFILE_STORAGE_KEY));
    expect(RESET_STORAGE_KEYS).not.toContain(quarantineKey(OWNER_STORAGE_KEY));
  });

  it('full erasure removes quarantine copies too', async () => {
    await AsyncStorage.setItem(quarantineKey(PROGRESS_KEY), '{broken');
    await eraseAllLocalData();
    expect(await AsyncStorage.getItem(quarantineKey(PROGRESS_KEY))).toBeNull();
  });
});
