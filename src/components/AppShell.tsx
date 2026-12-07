import React, { useEffect } from 'react';
import { Text } from 'react-native';
import { Box, Hit, SIDEBAR_EDGE, useDesign, useRegisterShell } from './DesignCanvas';
import { useShellCounts } from '../state/useShellCounts';
import { COLORS, SHELL, cyanAlpha } from '../theme';

/**
 * The design's permanent left sidebar + bottom tab bar, as touch targets
 * and live text over the artwork. Coordinates are in the 758 x 1516 viewer
 * space of the 800 px wide designs (use DesignCanvas coordScale 1.0554).
 * Each screen's own background already shows the right highlighted item.
 *
 * Real data instead of the design's sample content:
 * - The artwork sidebar is cropped on phone (DesignCanvas) and the same
 *   menu — profile card, badges, log out — lives in SideDrawer, so this
 *   shell owns only the bottom tab targets over the artwork.
 * - The More tab carries the real unread-notifications badge (More is
 *   where Notifications lives), hidden at 0; no sample counts ship.
 * - The selected tab gets a translucent locked-cyan glow wash under its
 *   touch target, reinforcing the artwork's active state (§4/§13).
 */
export const SIDEBAR_ITEMS: { label: string; y: number; target: Target }[] = [
  { label: 'Home', y: 195, target: { tab: 'Home' } },
  { label: 'Learning Path', y: 243, target: { tab: 'Learn' } },
  { label: 'Levels & Courses', y: 293, target: { stack: 'Specialties' } },
  { label: 'Exams & Quizzes', y: 341, target: { tab: 'Quizzes' } },
  { label: 'Clinical Cases', y: 391, target: { stack: 'ClinicalCases' } },
  { label: 'Simulation Lab', y: 441, target: { stack: 'SimulationLab' } },
  { label: 'Store', y: 494, target: { stack: 'Store' } },
  { label: 'Forum', y: 549, target: { stack: 'Forum' } },
  { label: 'Doctor Channels', y: 600, target: { stack: 'DoctorChannels' } },
  { label: 'Challenges', y: 651, target: { stack: 'Challenges' } },
  { label: 'Community', y: 703, target: { stack: 'Community' } },
  { label: 'Library & Resources', y: 757, target: { stack: 'Library' } },
  { label: 'Messages', y: 813, target: { stack: 'Messages' } },
  { label: 'Notifications', y: 867, target: { stack: 'Notifications' } },
  { label: 'Settings', y: 922, target: { stack: 'Settings' } },
];
export const BOTTOM_TABS: { label: string; x: number; target: Target }[] = [
  { label: 'Home', x: 264, target: { tab: 'Home' } },
  { label: 'Learn', x: 366, target: { tab: 'Learn' } },
  { label: 'Store', x: 477, target: { stack: 'Store' } },
  { label: 'Forum', x: 586, target: { stack: 'Forum' } },
  { label: 'More', x: 699, target: { tab: 'More' } },
];
type Target = { tab: string } | { stack: string };

/** Viewer-space rects (x0,y0,x1,y1) to erase from a design background for the shell. */
export const SHELL_ERASE_RECTS: [number, number, number, number][] = [
  [160, 797, 196, 829], // Messages badge
  [160, 851, 196, 883], // Notifications badge
  [76, 1118, 168, 1158], // user card name + role
  [36, 1128, 59, 1147], // avatar initials (inside the circle)
];

/**
 * The sidebar art differs between the owner's designs (item spacing, which
 * items exist, user card position, bottom tabs). A layout says where each
 * touch target and live text sits for one design family. The default is the
 * Store design (01); others are measured per design in the same 758 x 1516
 * viewer space.
 */
export interface ShellLayout {
  items: { label: string; y: number }[];
  itemW: number;
  badges: { y: number }[];
  badgeX: number; // left edge of the badge circle
  badgeSize: number;
  badgeFont: number;
  initials: { x: number; y: number; w: number; h: number; size: number };
  name: { x: number; y: number; w: number; size: number };
  role: { y: number; size: number };
  card: { x: number; y: number; w: number; h: number };
  logout: { x: number; y: number; w: number; h: number };
  tabs: { label: string; x: number }[];
  tabY: number;
}
const TAB_TARGETS: Record<string, Target> = {
  Home: { tab: 'Home' },
  Learn: { tab: 'Learn' },
  Store: { stack: 'Store' },
  Forum: { stack: 'Forum' },
  Community: { stack: 'Community' },
  More: { tab: 'More' },
};
const ITEM_TARGETS: Record<string, Target> = Object.fromEntries(SIDEBAR_ITEMS.map((i) => [i.label, i.target])) as Record<string, Target>;
ITEM_TARGETS['Study Plan'] = { stack: 'StudyPlan' };

export const STORE_LAYOUT: ShellLayout = {
  items: SIDEBAR_ITEMS.map((i) => ({ label: i.label, y: i.y })),
  itemW: 204,
  badges: [{ y: 813 }, { y: 867 }],
  badgeX: 162,
  badgeSize: 30,
  badgeFont: 15,
  initials: { x: 34, y: 1126, w: 26, h: 22, size: 13 },
  name: { x: 78, y: 1118, w: 96, size: 12 },
  role: { y: 1139, size: 10 },
  card: { x: 14, y: 1106, w: 182, h: 64 },
  logout: { x: 14, y: 1176, w: 120, h: 42 },
  tabs: BOTTOM_TABS.map((t) => ({ label: t.label, x: t.x })),
  tabY: 1448,
};

/** Design 04 (Notifications): compact sidebar, no Challenges item, Community tab. */
export const NOTIF_LAYOUT: ShellLayout = {
  items: [
    ['Home', 163], ['Learning Path', 205], ['Levels & Courses', 245], ['Exams & Quizzes', 285],
    ['Clinical Cases', 325], ['Simulation Lab', 365], ['Store', 406], ['Forum', 447],
    ['Doctor Channels', 489], ['Community', 532], ['Library & Resources', 576],
    ['Messages', 620], ['Notifications', 668], ['Settings', 716],
  ].map(([label, y]) => ({ label: label as string, y: y as number })),
  itemW: 172,
  badges: [{ y: 620 }, { y: 668 }],
  badgeX: 137,
  badgeSize: 23,
  badgeFont: 12,
  initials: { x: 28, y: 897, w: 24, h: 18, size: 11 },
  name: { x: 68, y: 892, w: 92, size: 11 },
  role: { y: 909, size: 9 },
  card: { x: 12, y: 880, w: 150, h: 54 },
  logout: { x: 12, y: 947, w: 100, h: 36 },
  tabs: [['Home', 229], ['Learn', 323], ['Store', 413], ['Forum', 500], ['Community', 600], ['More', 700]].map(([label, x]) => ({ label: label as string, x: x as number })),
  tabY: 1410,
};

interface Nav {
  navigate: (name: string, params?: object) => void;
  setOptions?: (o: object) => void;
  getParent?: () => { setOptions?: (o: object) => void } | undefined;
}

function go(nav: Nav | undefined, t: Target, current?: string) {
  if (!nav) return;
  if ('tab' in t) nav.navigate('Main', { screen: t.tab });
  else if (t.stack !== current) nav.navigate(t.stack);
}

export default function AppShell({ navigation, current, hideTabBar = false, layout = STORE_LAYOUT }: { navigation?: Nav; current?: string; hideTabBar?: boolean; layout?: ShellLayout }) {
  const { u } = useDesign();
  const { unread } = useShellCounts();
  useRegisterShell({ edge: SIDEBAR_EDGE[current ?? ''] ?? 0, cropBottom: current === 'Home' ? 132 : undefined, navigation, current });
  useEffect(() => {
    navigation?.setOptions?.({ headerShown: false });
    if (hideTabBar) {
      const parent = navigation?.getParent?.();
      parent?.setOptions?.({ tabBarStyle: { display: 'none' } });
      return () => parent?.setOptions?.({ tabBarStyle: undefined });
    }
    return undefined;
  }, [navigation, hideTabBar]);

  const L = layout;
  // One real unread count, drawn once as a pill on the More tab (the tab
  // that leads to Notifications). Wider counts grow into a pill centred
  // near the tab's top-right corner; hidden entirely at 0.
  const moreTab = L.tabs.find((t) => t.label === 'More');
  const badgeLabel = unread > 99 ? '99+' : String(unread);
  const badgeW = Math.max(L.badgeSize, L.badgeFont * (0.9 + 0.62 * badgeLabel.length) + 6);
  // Keep the pill inside the 758-wide artwork space even for "99+".
  const badgeX = moreTab ? Math.min(moreTab.x + 14, 758 - badgeW - 4) : 0;
  return (
    <>
      {L.tabs.map((t) =>
        current === t.label ? (
          <Box
            key={`glow-${t.label}`}
            x={t.x - 36}
            y={L.tabY + 2}
            w={72}
            h={56}
            style={{
              borderRadius: 20,
              backgroundColor: cyanAlpha(0.14),
              borderWidth: 1,
              borderColor: cyanAlpha(0.45),
              pointerEvents: 'none',
            }}
          />
        ) : null,
      )}
      {L.tabs.map((t) => (
        <Hit
          key={t.label}
          x={t.x - 44}
          y={L.tabY}
          w={88}
          h={68}
          onPress={() => go(navigation, TAB_TARGETS[t.label], current)}
          label={t.label === 'More' && unread > 0 ? `More tab, ${unread} unread notifications` : `${t.label} tab`}
          selected={current === t.label}
        />
      ))}
      {unread > 0 && moreTab ? (
        <Box
          x={badgeX}
          y={L.tabY}
          w={badgeW}
          h={L.badgeSize}
          style={{
            borderRadius: 999,
            backgroundColor: SHELL.badge,
            borderWidth: 1,
            borderColor: cyanAlpha(0.55),
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <Text
            accessible={false}
            importantForAccessibility="no-hide-descendants"
            style={{ color: COLORS.white, fontSize: u(L.badgeFont), fontWeight: '800' }}
          >
            {badgeLabel}
          </Text>
        </Box>
      ) : null}
    </>
  );
}
