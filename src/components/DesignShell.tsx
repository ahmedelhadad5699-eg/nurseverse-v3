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
        ? (() => {
            // The app has one real unread count (the derived notification
            // set), so it is drawn once, on the Notifications row - the last
            // badge position - instead of twice. One digit keeps the design's
            // circle; more digits grow it into a pill centred on the same
            // point so the count never clips.
            const y = cfg.badgeYs[cfg.badgeYs.length - 1];
            const label = unread > 99 ? '99+' : String(unread);
            const w = Math.max(2 * r, r * (1.1 + 0.62 * label.length));
            return (
              <Box x={cfg.badgeX - w / 2} y={y - r} w={w} h={2 * r} style={{ borderRadius: 999, backgroundColor: '#1565E8', alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: '#fff', fontSize: u(r * 0.95), fontWeight: '700' }}>{label}</Text>
              </Box>
            );
          })()
        : null}
      <Box x={12} y={U.cardY - 5} w={cfg.sidebarW - 22} h={U.cardH + 10} style={{ borderRadius: u(U.cardH * 0.28), backgroundColor: '#0A2B4C', borderWidth: Math.max(1, u(1.5)), borderColor: 'rgba(70,190,235,0.45)' }} />
      <Box x={U.avatarX + 6 - U.cardH * 0.4} y={U.avatarY - U.cardH * 0.4} w={U.cardH * 0.8} h={U.cardH * 0.8} style={{ borderRadius: 999, borderWidth: Math.max(1, u(2)), borderColor: '#19E6F4', backgroundColor: '#0B3556', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: '#fff', fontSize: u(U.size), fontWeight: '700' }}>{initials(name)}</Text>
      </Box>
      <Box x={cfg.sidebarW - 38} y={U.cardY + U.cardH / 2 - 12} w={16} h={24} style={{ alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: '#EAF4FF', fontSize: u(U.size * 1.5) }}>›</Text>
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
