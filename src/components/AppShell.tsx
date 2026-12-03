import React, { useEffect } from 'react';
import { Text } from 'react-native';
import { Box, DText, Hit, useDesign } from './DesignCanvas';
import { useProfileOptional, initials } from '../state/ProfileContext';
import { useShellCounts } from '../state/useShellCounts';

/**
 * The design's permanent left sidebar + bottom tab bar, as touch targets
 * and live text over the artwork. Coordinates are in the 758 x 1516 viewer
 * space of the 800 px wide designs (use DesignCanvas coordScale 1.0554).
 * Each screen's own background already shows the right highlighted item.
 *
 * Real data instead of the design's sample content:
 * - The user card shows the signed-in local profile name and role.
 * - Messages and Notifications badges show the real unread count and are
 *   hidden at 0 (the badge art is erased from the background).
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

export default function AppShell({ navigation, current, hideTabBar = false }: { navigation?: Nav; current?: string; hideTabBar?: boolean }) {
  const { u } = useDesign();
  const { profile, signOut } = useProfileOptional();
  const { unread } = useShellCounts();
  useEffect(() => {
    navigation?.setOptions?.({ headerShown: false });
    if (hideTabBar) {
      const parent = navigation?.getParent?.();
      parent?.setOptions?.({ tabBarStyle: { display: 'none' } });
      return () => parent?.setOptions?.({ tabBarStyle: undefined });
    }
    return undefined;
  }, [navigation, hideTabBar]);

  const badge = (y: number) =>
    unread > 0 ? (
      <Box x={162} y={y - 15} w={30} h={30} style={{ borderRadius: 999, backgroundColor: '#1565E8', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: '#FFFFFF', fontSize: u(15), fontWeight: '700' }}>{unread > 99 ? '99+' : String(unread)}</Text>
      </Box>
    ) : null;
  const name = profile?.name ?? 'Guest';
  const role = profile?.role ?? 'Local profile';
  return (
    <>
      {SIDEBAR_ITEMS.map((it) => (
        <Hit key={it.label} x={0} y={it.y - 24} w={204} h={48} onPress={() => go(navigation, it.target, current)} label={it.label} />
      ))}
      {badge(813)}
      {badge(867)}
      <Box x={34} y={1126} w={26} h={22} style={{ alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: '#FFFFFF', fontSize: u(13), fontWeight: '700' }}>{initials(name)}</Text>
      </Box>
      <DText x={78} y={1118} w={96} size={12} weight="700">{name.length > 15 ? name.slice(0, 14) + '…' : name}</DText>
      <DText x={78} y={1139} w={96} size={10} color="#9FC0E0">{role}</DText>
      <Hit x={14} y={1106} w={182} h={64} onPress={() => navigation?.navigate('Profile')} label="Profile" />
      <Hit x={14} y={1176} w={120} h={42} onPress={() => { signOut(); navigation?.navigate('SignIn'); }} label="Log Out" />
      {BOTTOM_TABS.map((t) => (
        <Hit key={t.label} x={t.x - 50} y={1448} w={100} h={68} onPress={() => go(navigation, t.target, current)} label={`${t.label} tab`} />
      ))}
    </>
  );
}
