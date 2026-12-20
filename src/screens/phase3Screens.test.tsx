/**
 * Phase 3 render tests (goals 5, 6, 3/12): community/forum show no
 * invented users or counts, competitions panel renders its real
 * mechanics with honest empty states, and the store shows no fake
 * ratings/badges and no premium promise.
 */

// AsyncStorage mock FIRST (same pattern as newScreens.test.tsx).
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import React from 'react';
import { Text } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import { CommunityDetail } from './CommunityScreen';
import { ForumDetail } from './ForumScreen';
import { StoreManage } from './StoreScreen';
import CompetitionPanel from '../competitions/CompetitionPanel';
import { ChallengesManage } from './ChallengesScreen';
import { ForumProvider } from '../state/ForumContext';
import { ProgressProvider } from '../state/ProgressContext';
import { StoreProvider } from '../state/StoreContext';
import { ProfileProvider } from '../state/ProfileContext';
import { SPECIALTY_TRACKS } from '../data/specialties';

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
            <ProfileProvider>{element}</ProfileProvider>
          </StoreProvider>
        </ForumProvider>
      </ProgressProvider>,
    );
  });
  return renderer!;
}

const SEED_NAMES =
  /Mariam Adel|Omar Ali|Aya Mohammed|Lina Mostafa|Fatma Hassan|Ahmed Tarek|Laila Hassan|Sara Nabil/;

describe('Phase 3 community (goal 5)', () => {
  it('Community: specialty groups from real tracks, no seed users/counts, competitions entry', async () => {
    const r = renderWithProviders(<CommunityDetail navigation={stubNav} />);
    const texts = allText(r.root);
    const joined = texts.join(' ');
    expect(texts).toContain('Popular Groups');
    expect(texts).toContain('Trending Topics');
    expect(texts).toContain('Top Contributors');
    expect(texts).toContain(SPECIALTY_TRACKS[0].name);
    expect(joined).toMatch(/University Competitions/);
    expect(joined).toMatch(/No posts yet/);
    expect(joined).not.toMatch(SEED_NAMES);
    expect(joined).not.toMatch(/842|1\.2K|1200 members/);
    await TestRenderer.act(async () => {
      await new Promise((res) => setTimeout(res, 50));
    });
    TestRenderer.act(() => {
      r.unmount();
    });
  });

  it('Forum: honest empty state, no seed users, real stats only', async () => {
    const r = renderWithProviders(<ForumDetail navigation={stubNav} />);
    const texts = allText(r.root);
    const joined = texts.join(' ');
    expect(texts).toContain('Top Contributors');
    expect(joined).toMatch(/No posts yet/);
    expect(joined).toMatch(/sample posts with invented authors are not shown/i);
    expect(joined).not.toMatch(SEED_NAMES);
    expect(joined).not.toMatch(/842|187|312/);
    await TestRenderer.act(async () => {
      await new Promise((res) => setTimeout(res, 50));
    });
    TestRenderer.act(() => {
      r.unmount();
    });
  });
});

describe('Phase 3 competitions (goal 6)', () => {
  it('panel renders create/join, timed round gate and empty leaderboard', async () => {
    const r = renderWithProviders(<CompetitionPanel />);
    // Let the AsyncStorage load resolve.
    await TestRenderer.act(async () => {});
    const texts = allText(r.root);
    const joined = texts.join(' ');
    expect(joined).toMatch(/University Competitions/);
    expect(joined).toMatch(/Create a team/);
    expect(joined).toMatch(/Join with a code/);
    expect(joined).toMatch(/No team yet/);
    expect(joined).toMatch(/No recorded scores yet/);
    expect(joined).toMatch(/no rival teams or scores are invented/i);
    await TestRenderer.act(async () => {
      await new Promise((res) => setTimeout(res, 50));
    });
    TestRenderer.act(() => {
      r.unmount();
    });
  });

  it('Challenges screen wires the competitions panel in (no dead entry)', async () => {
    const r = renderWithProviders(<ChallengesManage navigation={stubNav} />);
    await TestRenderer.act(async () => {});
    const joined = allText(r.root).join(' ');
    expect(joined).toMatch(/University Competitions/);
    expect(joined).toMatch(/Leaderboard/);
    expect(joined).not.toMatch(/Nour Mohamed/);
    await TestRenderer.act(async () => {
      await new Promise((res) => setTimeout(res, 50));
    });
    TestRenderer.act(() => {
      r.unmount();
    });
  });
});

describe('Phase 3 store (goals 3/12)', () => {
  it('no fake ratings/badges, reference prices flagged, premium honestly unavailable', async () => {
    const r = renderWithProviders(<StoreManage navigation={stubNav} />);
    const texts = allText(r.root);
    const joined = texts.join(' ');
    // Phase 4: fake-discount Special Offers removed; 24-type reference
    // catalog + premium plan + self-tracked CPD instead.
    expect(joined).not.toMatch(/Special Offers/);
    expect(joined).toMatch(/Reference Catalog \(24\)/);
    expect(joined).toMatch(/Reference — not for sale/);
    expect(joined).toMatch(/not offers, brands, ratings or stock/i);
    expect(joined).toMatch(/Free — available now/);
    expect(joined).toMatch(/Premium — planned, not yet available/);
    expect(joined).toMatch(/CPD hours — self-tracked/);
    expect(joined).toMatch(/not accredited/i);
    expect(joined).toMatch(/Premium is not available yet/);
    expect(joined).toMatch(/no subscription to buy/i);
    expect(joined).not.toMatch(/Best Seller|4\.8 \(124\)|4\.9 \(208\)/);
    await TestRenderer.act(async () => {
      await new Promise((res) => setTimeout(res, 50));
    });
    TestRenderer.act(() => {
      r.unmount();
    });
  });
});
