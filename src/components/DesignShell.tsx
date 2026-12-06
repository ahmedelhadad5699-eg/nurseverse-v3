import React, { useEffect } from 'react';
import { Text } from 'react-native';
import { Box, DText, Hit, SIDEBAR_EDGE, useDesign, useRegisterShell } from './DesignCanvas';
import { initials, useProfileOptional } from '../state/ProfileContext';
import { useShellCounts } from '../state/useShellCounts';

/**
 * Per-design sidebar + bottom bar overlay. The mockups do not share one
 * geometry (item spacing and tab sets differ), so every screen passes the
 * true design-pixel positions it measured from its own image.
 * Coordinates are true design px (use DesignCanvas coordScale 1).
 */
export interface ShellTarget { tab?: string; stack?: string }
export interface DesignShellConfig {
  items: (ShellTarget & { y: number })[];
  tabs: (ShellTarget & { x: number; label: string })[];
  sidebarW: number;
  itemH: number;
  badgeX: number;
  badgeYs: number[];
  badgeR: number;
  user: { nameX: number; nameY: number; roleY: number; avatarX: number; avatarY: number; w: number; cardY: number; cardH: number; size: number };
  logoutY: number;
  tabY: number;
  tabH: number;
  current: string;
}
interface Nav {
  navigate: (name: string, params?: object) => void;
  setOptions?: (o: object) => void;
  getParent?: () => { setOptions?: (o: object) => void } | undefined;
}

export default function DesignShell({ navigation, cfg }: { navigation?: Nav; cfg: DesignShellConfig }) {
  const { u } = useDesign();
  const { profile, signOut } = useProfileOptional();
  const { unread } = useShellCounts();
  useRegisterShell({ edge: SIDEBAR_EDGE[cfg.current] ?? 0, navigation, current: cfg.current });
  useEffect(() => {
    navigation?.setOptions?.({ headerShown: false });
    const parent = navigation?.getParent?.();
    parent?.setOptions?.({ tabBarStyle: { display: 'none' } });
    return () => parent?.setOptions?.({ tabBarStyle: undefined });
  }, [navigation]);
  const go = (t: ShellTarget) => {
    if (!navigation) return;
    if (t.tab) navigation.navigate('Main', { screen: t.tab });
    else if (t.stack && t.stack !== cfg.current) navigation.navigate(t.stack);
  };
  const name = profile?.name ?? 'Guest';
  const r = cfg.badgeR;
  const U = cfg.user;
  return (
    <>
      {cfg.tabs.map((t) => (
        <Hit key={t.label} x={t.x - 45} y={cfg.tabY} w={90} h={cfg.tabH} onPress={() => go(t)} label={`${t.label} tab`} selected={cfg.current === t.label || cfg.current === t.stack || cfg.current === t.tab} />
      ))}
    </>
  );
}
