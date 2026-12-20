import React, { useEffect } from 'react';
import { Hit, SIDEBAR_EDGE, useRegisterShell } from './DesignCanvas';
import { TOUCH } from '../theme';

/**
 * Per-design bottom-bar overlay for artwork screens. The mockups do not
 * share one geometry (tab sets differ), so every screen passes the true
 * design-pixel positions it measured from its own image. Coordinates are
 * true design px (use DesignCanvas coordScale 1). The sidebar itself is
 * the shared drawer (guardrails §4: drawer menu = sidebar menu), registered
 * via useRegisterShell; this component only overlays the visible tab bar.
 * The full config shape is kept so existing screens pass it unchanged.
 */
export interface ShellTarget {
  tab?: string;
  stack?: string;
}
export interface DesignShellConfig {
  items: (ShellTarget & { y: number })[];
  tabs: (ShellTarget & { x: number; label: string })[];
  sidebarW: number;
  itemH: number;
  badgeX: number;
  badgeYs: number[];
  badgeR: number;
  user: {
    nameX: number;
    nameY: number;
    roleY: number;
    avatarX: number;
    avatarY: number;
    w: number;
    cardY: number;
    cardH: number;
    size: number;
  };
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

export default function DesignShell({
  navigation,
  cfg,
}: {
  navigation?: Nav;
  cfg: DesignShellConfig;
}) {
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
  // Tab band height in design px (floor only — design px are not pt).
  // The rendered >= 44pt guarantee (guardrails §8) comes from Hit's
  // hitSlop expansion at the canvas effective scale. Width stays the
  // measured 90 design px.
  const tabH = Math.max(cfg.tabH, TOUCH.min);
  return (
    <>
      {cfg.tabs.map((t) => (
        <Hit
          key={t.label}
          x={t.x - 45}
          y={cfg.tabY}
          w={90}
          h={tabH}
          onPress={() => go(t)}
          label={`${t.label} tab`}
          selected={cfg.current === t.label || cfg.current === t.stack || cfg.current === t.tab}
        />
      ))}
    </>
  );
}
