/**
 * NurseVerse V3 — render smoke tests for the Doctor Channels /
 * Community / Library build and the CLOSE fixes.
 *
 * Screens are rendered with react-test-renderer (no
 * @testing-library/react-native installed) under the real providers,
 * with a stub navigation prop. Assertions are text-based: each screen
 * must render its title, its honest real-data label, and its key
 * sections without crashing.
 */

// AsyncStorage mock FIRST (same pattern as src/__tests__/navigation.test.tsx).
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import React from 'react';
import { Text } from 'react-native';
// @ts-ignore — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import DoctorChannelsScreen, { DoctorChannelsDetail } from './DoctorChannelsScreen';
import { CommunityDetail as CommunityScreen } from './CommunityScreen';
import LibraryScreen, { LibraryBrowse } from './LibraryScreen';
import ForumScreen, { ForumDetail } from './ForumScreen';
import QuizzesScreen from './QuizzesScreen';
import LessonsScreen from './LessonsScreen';
import HomeScreen from './HomeScreen';
import StoreScreen, { StoreManage } from './StoreScreen';
import { ForumProvider } from '../state/ForumContext';
import { ProgressProvider } from '../state/ProgressContext';
import { StoreProvider } from '../state/StoreContext';
import { ProfileProvider } from '../state/ProfileContext';
import { OwnerProvider } from '../state/OwnerContext';
import OwnerScreen from './OwnerScreen';

const stubNav = { goBack: () => {}, navigate: () => {} } as never;

function allText(root: {
  findAllByType: (t: unknown) => Array<{ props: { children?: unknown } }>;
}): string[] {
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
  return out;
}

function renderWithProviders(element: React.ReactElement) {
  let renderer: { root: Parameters<typeof allText>[0]; unmount: () => void } | null = null;
  TestRenderer.act(() => {
    renderer = TestRenderer.create(
      <ProgressProvider>
        <ForumProvider>
          <StoreProvider>
            <ProfileProvider>
              <OwnerProvider>{element}</OwnerProvider>
            </ProfileProvider>
          </StoreProvider>
        </ForumProvider>
      </ProgressProvider>,
    );
  });
  return renderer!;
}

describe('New screens render', () => {
  it('DoctorChannelsScreen design view: real channels, no fake doctors', () => {
    const r = renderWithProviders(<DoctorChannelsScreen navigation={stubNav} />);
    const texts = allText(r.root);
    expect(texts).toContain('Critical Care (ICU)');
    expect(texts.join(' ')).toMatch(/not live doctors/);
    expect(texts.join(' ')).not.toMatch(/\d+(\.\d+)?[KM] subscribers/);
    r.unmount();
  });

  it('DoctorChannelsScreen detail: title, honest label, 16 real channels, no fake doctors', () => {
    const r = renderWithProviders(<DoctorChannelsDetail navigation={stubNav} />);
    const texts = allText(r.root);
    expect(texts).toContain('Doctor Channels');
    expect(texts).toContain('In-app educational channels');
    expect(texts).toContain('16 channels');
    expect(texts).toContain('Critical Care (ICU)');
    expect(texts).toContain('Foundations');
    // No fake subscriber counts (the honest note mentions the word
    // "subscribers" only to say none exist — check for a count, not the word).
    expect(texts.join(' ')).not.toMatch(/\d+(\.\d+)?K subscribers/);
    r.unmount();
  });

  it('LibraryScreen (design): real featured DKA content and no invented ratings or counts', () => {
    const r = renderWithProviders(<LibraryScreen navigation={stubNav} />);
    const texts = allText(r.root);
    expect(texts).toContain('Diabetic Ketoacidosis (DKA) — Nursing Care Plan');
    expect(texts.join(' ')).toMatch(/\d+\s+Lessons/);
    expect(texts.join(' ')).not.toMatch(/4\.8|12\.4K|\(1\.2k\)/);
    expect(texts).toContain('Care plan');
    r.unmount();
  });

  it('LibraryBrowse: title, 296 real items, featured DKA content', () => {
    const r = renderWithProviders(<LibraryBrowse navigation={stubNav} />);
    const texts = allText(r.root);
    expect(texts).toContain('Library & Resources');
    // Nested <Text> splits "Knowledge Builds Better Nurses" into parts.
    expect(texts.join(' ')).toMatch(/Knowledge Builds/);
    expect(texts).toContain('DKA: Diabetic Ketoacidosis');
    expect(texts.join(' ')).toMatch(/\d{3,}\s+real resources/);
    r.unmount();
  });

  it('CommunityScreen: title, groups, events, top contributors', () => {
    const r = renderWithProviders(<CommunityScreen navigation={stubNav} />);
    const texts = allText(r.root);
    expect(texts).toContain('Community');
    expect(texts).toContain('Popular Groups');
    expect(texts).toContain('Trending Topics');
    expect(texts).toContain('Upcoming Events');
    expect(texts).toContain('Top Contributors');
    expect(texts.join(' ')).toMatch(/Daily Challenge/);
    r.unmount();
  });
});

describe('CLOSE screens render with their fixes', () => {
  it('ForumScreen shows Top Contributors from real activity', () => {
    const r = renderWithProviders(<ForumDetail navigation={stubNav} />);
    expect(allText(r.root)).toContain('Top Contributors');
    r.unmount();
    const d = renderWithProviders(<ForumScreen navigation={stubNav} />);
    const t = allText(d.root).join(' ');
    expect(t).toMatch(/[Dd]emo|[Ss]ample/);
    expect(t).not.toMatch(/842|1\.2K/);
    d.unmount();
    const r2 = renderWithProviders(<ForumScreen navigation={stubNav} />);
    r2.unmount();
  });

  it('QuizzesScreen shows real states and the Exams/Practice/By Level tabs', () => {
    const r = renderWithProviders(<QuizzesScreen navigation={stubNav} />);
    const texts = allText(r.root);
    // The "Exams & Quizzes" title is part of the design artwork, not live text.
    for (const tab of ['All', 'Quizzes', 'Exams', 'Practice', 'By Level']) {
      expect(texts).toContain(tab);
    }
    expect(texts).toContain('Not started');
    r.unmount();
  });

  it('LessonsScreen shows the Current-Level card and per-level progress', () => {
    const r = renderWithProviders(<LessonsScreen navigation={stubNav} />);
    const texts = allText(r.root);
    expect(texts).toContain('Learning Path');
    expect(texts).toContain('Your Journey · 18 Levels');
    expect(texts).toContain('My Progress');
    r.unmount();
  });

  it('LessonsScreen lists all 18 curriculum levels with correct lesson counts', () => {
    const r = renderWithProviders(<LessonsScreen navigation={stubNav} />);
    const texts = allText(r.root);
    expect(texts).toContain('Level 1 · Fundamentals of Nursing Practice');
    expect(texts).toContain('Level 15 · Emergency, Trauma & Critical Care');
    expect(texts).toContain('Level 18 · Advanced, Global & Professional Nursing Practice');
    // Per-level totals are the lessons that actually open in each level.
    expect(texts.join(' ')).toMatch(/0\/32 lessons/);
    expect(texts.join(' ')).toMatch(/0\/45 lessons/);
    expect(texts.join(' ')).toMatch(/0\/44 lessons/);
    expect(texts.join(' ')).toMatch(/0 of 751 lessons/);
    // Each level offers its indexed lessons on demand (collapsed by default).
    expect(texts.join(' ')).toMatch(/Show all 30 indexed lessons/);
    expect(texts.join(' ')).toMatch(/Show all 44 indexed lessons/);
    r.unmount();
  });

  it('HomeScreen shows the search bar and Up Next without invented dates', () => {
    const r = renderWithProviders(<HomeScreen navigation={stubNav} />);
    const texts = allText(r.root);
    expect(texts).toContain('Welcome back,');
    expect(texts).toContain('Up Next');
    expect(texts).not.toContain('Upcoming Exams');
    r.unmount();
  });

  it('OwnerScreen gives an unverified device only a generic refusal', () => {
    const r = renderWithProviders(<OwnerScreen navigation={stubNav} />);
    const texts = allText(r.root);
    // No server owner identity on this device: nothing reveals the
    // console exists, and there is no PIN setup to claim it with.
    expect(texts).toContain('Not available');
    expect(texts.join(' ')).not.toMatch(/Owner Console|Create the owner PIN/);
    expect(texts).not.toContain('Platform content');
    expect(texts).not.toContain('Data management');
    r.unmount();
  });

  it('StoreScreen shows wishlist hearts and the reference catalog', () => {
    const r = renderWithProviders(<StoreManage navigation={stubNav} />);
    const texts = allText(r.root);
    expect(texts).toContain('Store');
    expect(texts.join(' ')).toMatch(/Reference Catalog \(24\)/);
    expect(texts.join(' ')).not.toMatch(/Special Offers/);
    expect(texts.join(' ')).toMatch(/Wishlist \(0\)/);
    r.unmount();
  });
});

describe('Store design screen', () => {
  it('renders the design store with a real cart badge hook and shell targets', () => {
    const r = renderWithProviders(<StoreScreen navigation={stubNav} />);
    const labels: string[] = [];
    (r.root as unknown as { findAll: (f: (n: { props: Record<string, unknown> }) => boolean) => unknown }).findAll((n) => {
      if (typeof n.props.accessibilityLabel === 'string') labels.push(n.props.accessibilityLabel);
      return false;
    });
    // v5 store: native shell with the menu button; products come from the real catalogue.
    expect(labels).toContain('Open menu');
  });
});
