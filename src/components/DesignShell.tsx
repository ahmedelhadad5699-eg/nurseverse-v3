import React, { useEffect } from 'react';
import { Text } from 'react-native';
import { Box, DText, Hit, useDesign } from './DesignCanvas';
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
      {cfg.items.map((it) => (
        <Hit key={it.y} x={0} y={it.y - cfg.itemH / 2} w={cfg.sidebarW} h={cfg.itemH} onPress={() => go(it)} label={it.stack ?? it.tab ?? ''} />
      ))}
      {unread > 0
        ? cfg.badgeYs.map((y) => (
            <Box key={y} x={cfg.badgeX - r} y={y - r} w={2 * r} h={2 * r} style={{ borderRadius: 999, backgroundColor: '#1565E8', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#fff', fontSize: u(r * 0.95), fontWeight: '700' }}>{unread > 99 ? '99+' : String(unread)}</Text>
            </Box>
          ))
        : null}
      <Box x={U.avatarX - 16} y={U.avatarY - 12} w={32} h={24} style={{ alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: '#fff', fontSize: u(U.size), fontWeight: '700' }}>{initials(name)}</Text>
      </Box>
      <DText x={U.nameX} y={U.nameY} w={U.w} size={U.size} weight="700">{name.length > 13 ? `${name.slice(0, 12)}…` : name}</DText>
      <DText x={U.nameX} y={U.roleY} w={U.w} size={U.size - 2.5} color="#9FC0E0">{profile?.role ?? 'Local profile'}</DText>
      <Hit x={8} y={U.cardY} w={cfg.sidebarW - 10} h={U.cardH} onPress={() => navigation?.navigate('Profile')} label="Profile" />
      <Hit x={8} y={cfg.logoutY - 24} w={cfg.sidebarW - 40} h={48} onPress={() => { signOut(); navigation?.navigate('SignIn'); }} label="Log Out" />
      {cfg.tabs.map((t) => (
        <Hit key={t.label} x={t.x - 45} y={cfg.tabY} w={90} h={cfg.tabH} onPress={() => go(t)} label={`${t.label} tab`} />
      ))}
    </>
  );
}
