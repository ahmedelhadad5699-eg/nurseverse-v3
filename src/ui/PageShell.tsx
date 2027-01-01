import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import SideDrawer from '../components/SideDrawer';
import { useShellCounts } from '../state/useShellCounts';
import { contentAreaWidth, useDesktopSidebar } from '../components/shellLayout';
import { safeEdgePadding } from './safeArea';
import { Screen, UI } from './kit2';
import {
  COLORS,
  CONTENT_WIDTH,
  FONT_SCALE_CAP,
  NARROW_WIDTH,
  TOUCH,
  columnSidePadding,
  focusBorder,
  gutterForWidth,
  hubContentCapForWidth,
  pressFeedback,
  useResponsive,
} from '../theme';

// flexShrink 0: a long title / large system text must never squeeze the
// header buttons below the 44pt touch minimum (guardrails section 8).
const hb = {
  width: TOUCH.comfortable,
  height: TOUCH.comfortable,
  flexShrink: 0,
  borderRadius: 14,
  backgroundColor: COLORS.glass2,
  alignItems: 'center',
  justifyContent: 'center',
} as const;

/**
 * Header icon button with press feedback + visible keyboard focus.
 * PR2: 48dp (guardrails §8 comfortable target). `badge` is a real count;
 * the dot is drawn only above zero.
 */
function HeaderButton({
  icon,
  label,
  onPress,
  badge = 0,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  badge?: number;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <Pressable
      onPress={onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={4}
      style={({ pressed }) => [hb, focusBorder(focused), pressFeedback(pressed, { small: true })]}
    >
      <Ionicons name={icon} size={22} color={UI.text} />
      {badge > 0 ? (
        <View style={badgeStyle} accessible={false}>
          <Text style={badgeText} maxFontSizeMultiplier={1}>
            {badge > 9 ? '9+' : String(badge)}
          </Text>
        </View>
      ) : null}
    </Pressable>
  );
}

const badgeStyle = {
  position: 'absolute',
  top: 4,
  end: 4,
  minWidth: 18,
  height: 18,
  borderRadius: 9,
  paddingHorizontal: 4,
  backgroundColor: COLORS.cyan,
  alignItems: 'center',
  justifyContent: 'center',
} as const;

const badgeText = {
  color: COLORS.background,
  fontSize: 11,
  fontWeight: '800',
} as const;

/**
 * Phase 21 desktop root-cause fix: PageShell (20 screens) stretched
 * edge-to-edge on wide web windows while ScreenShell already capped
 * its column — same app, two different desktop behaviours. Both
 * shells now share one rule: a centred column capped at
 * hubContentCapForWidth (standard on phone, wide from tablet up so a
 * ~980px desktop-mode viewport fills instead of centring at 760/960),
 * phone gutter/title unchanged, wider gutter
 * and title on tablet/desktop. Pure so the rule is unit-testable.
 */
export function pageShellLayout(
  width: number,
  wide = false,
): {
  maxWidth: number;
  gutter: number;
  /** Padding that centres the capped column; == gutter until the cap bites. */
  sidePadding: number;
  titleSize: number;
} {
  const w = Number.isFinite(width) && width > 0 ? width : 0;
  const cap = wide ? CONTENT_WIDTH.wide : hubContentCapForWidth(w);
  return {
    maxWidth: cap,
    gutter: gutterForWidth(w),
    sidePadding: columnSidePadding(w, cap),
    titleSize: w >= 768 ? 28 : w > 0 && w < NARROW_WIDTH ? 20 : 22,
  };
}

/** v5 page: menu button, title, optional right action, optional subtitle, scrolling body, side drawer. */
export default function PageShell({
  title,
  subtitle,
  navigation,
  current,
  back,
  right,
  wide,
  children,
}: {
  title: string;
  subtitle?: string;
  navigation?: unknown;
  current?: string;
  back?: boolean;
  /** Desktop business screens: widen column to CONTENT_WIDTH.wide. */
  wide?: boolean;
  right?: { icon: keyof typeof Ionicons.glyphMap; label: string; onPress: () => void };
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const nav = navigation as
    | { goBack?: () => void; navigate?: (name: string, params?: object) => void }
    | undefined;
  // Real unread count (same source as the drawer's Notifications item).
  const { unread } = useShellCounts();
  const { width } = useResponsive();
  // Desktop: persistent sidebar replaces the drawer/hamburger and the
  // capped column centres in the remaining content area.
  const desktop = useDesktopSidebar();
  const layout = pageShellLayout(contentAreaWidth(width), wide);
  const insets = useSafeAreaInsets();
  // Header (title/subtitle/actions) is fixed outside the ScrollView so
  // menu/back/right actions stay reachable while the body scrolls;
  // same side/top geometry as before, body keeps its 16dp top gap.
  const sideLeft = safeEdgePadding(layout.sidePadding, insets.left);
  const sideRight = safeEdgePadding(layout.sidePadding, insets.right);
  return (
    <Screen>
      <View
        style={{
          paddingLeft: sideLeft,
          paddingRight: sideRight,
          paddingTop: safeEdgePadding(layout.gutter, insets.top),
          width: '100%',
          minWidth: 0,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          {back ? (
            <HeaderButton icon="chevron-back" label="Back" onPress={() => nav?.goBack?.()} />
          ) : desktop ? null : (
            <HeaderButton icon="menu" label="Open menu" onPress={() => setOpen(true)} />
          )}
          <Text
            style={{
              color: UI.text,
              fontSize: layout.titleSize,
              lineHeight: Math.ceil(layout.titleSize * 1.25),
              fontWeight: '800',
              flex: 1,
              minWidth: 0,
            }}
            numberOfLines={2}
            maxFontSizeMultiplier={FONT_SCALE_CAP.title}
            accessibilityRole="header"
          >
            {title}
          </Text>
          {right ? (
            <HeaderButton icon={right.icon} label={right.label} onPress={right.onPress} />
          ) : null}
          {nav?.navigate ? (
            <HeaderButton
              icon="search-outline"
              label="Search features"
              onPress={() => nav.navigate?.('Main', { screen: 'More' })}
            />
          ) : null}
          {nav?.navigate && current !== 'Notifications' ? (
            <HeaderButton
              icon="notifications-outline"
              label={unread > 0 ? `Notifications, ${unread} unread` : 'Notifications'}
              onPress={() => nav.navigate?.('Notifications')}
              badge={unread}
            />
          ) : null}
        </View>
        {subtitle ? (
          <Text
            style={{ color: UI.muted, fontSize: 13, lineHeight: 20, marginTop: 8 }}
            maxFontSizeMultiplier={FONT_SCALE_CAP.subtitle}
          >
            {subtitle}
          </Text>
        ) : null}
      </View>
      <ScrollView
        style={{ flex: 1, width: '100%' }}
        contentContainerStyle={{
          // Deterministic centring: side padding grows past the cap so
          // the column never exceeds maxWidth on desktop/ultrawide.
          // Bottom scroll padding unchanged (tab bar eats that inset).
          paddingLeft: sideLeft,
          paddingRight: sideRight,
          paddingTop: 16,
          paddingBottom: 32,
          width: '100%',
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ width: '100%', minWidth: 0 }}>{children}</View>
      </ScrollView>
      <SideDrawer
        open={open}
        onClose={() => setOpen(false)}
        navigation={navigation as never}
        current={(current ?? title) as never}
      />
    </Screen>
  );
}

/** v5 frame for a self-scrolling body: header row + drawer, body fills the rest. */
export function DetailFrame({
  title,
  navigation,
  current,
  wide,
  children,
}: {
  title: string;
  navigation?: unknown;
  current?: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const { width } = useResponsive();
  const desktop = useDesktopSidebar();
  const layout = pageShellLayout(contentAreaWidth(width), wide);
  const insets = useSafeAreaInsets();
  return (
    <Screen>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
          paddingLeft: safeEdgePadding(layout.gutter, insets.left),
          paddingRight: safeEdgePadding(layout.gutter, insets.right),
          paddingTop: safeEdgePadding(layout.gutter, insets.top),
          paddingBottom: 6,
          width: '100%',
          minWidth: 0,
          maxWidth: layout.maxWidth,
          alignSelf: 'center',
        }}
      >
        {desktop ? null : (
          <HeaderButton icon="menu" label="Open menu" onPress={() => setOpen(true)} />
        )}
        <Text
          style={{ color: UI.muted, fontSize: 14, fontWeight: '700', flex: 1, minWidth: 0 }}
          numberOfLines={1}
          maxFontSizeMultiplier={FONT_SCALE_CAP.chrome}
        >{`NurseVerse · ${title}`}</Text>
      </View>
      <View
        style={{
          flex: 1,
          width: '100%',
          minWidth: 0,
          maxWidth: layout.maxWidth,
          alignSelf: 'center',
        }}
      >
        {children}
      </View>
      <SideDrawer
        open={open}
        onClose={() => setOpen(false)}
        navigation={navigation as never}
        current={(current ?? title) as never}
      />
    </Screen>
  );
}
