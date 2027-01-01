import React, { useEffect, useState } from 'react';
import {
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { initials, useProfileOptional } from '../state/ProfileContext';
import { safeEdgePadding } from '../ui/safeArea';
import { useShellCounts } from '../state/useShellCounts';
import {
  SHELL,
  COLORS,
  FONT_SCALE_CAP,
  FONT_SIZE,
  SPACING,
  RADIUS,
  TOUCH,
  drawerWidthForWidth,
  focusBorder,
} from '../theme';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { signOutEverywhere } from '../student/account';
import { DESKTOP_SIDEBAR_WIDTH, useDesktopSidebar } from './shellLayout';

type Target = { tab: string } | { stack: string };
const MENU: { label: string; target: Target; key: string; icon: keyof typeof Ionicons.glyphMap }[] =
  [
    { label: 'Home', target: { tab: 'Home' }, key: 'Home', icon: 'home-outline' },
    { label: 'Learning Path', target: { tab: 'Learn' }, key: 'Learn', icon: 'book-outline' },
    {
      label: 'Levels & Courses',
      target: { stack: 'Specialties' },
      key: 'Specialties',
      icon: 'layers-outline',
    },
    {
      // PR2: Quizzes left the tab bar, so the drawer opens it as a stack route.
      label: 'Exams & Quizzes',
      target: { stack: 'Quizzes' },
      key: 'Quizzes',
      icon: 'help-circle-outline',
    },
    {
      label: 'Clinical Cases',
      target: { stack: 'ClinicalCases' },
      key: 'ClinicalCases',
      icon: 'medkit-outline',
    },
    {
      label: 'Simulation Lab',
      target: { stack: 'SimulationLab' },
      key: 'SimulationLab',
      icon: 'flask-outline',
    },
    {
      label: 'Study Plan',
      target: { stack: 'StudyPlan' },
      key: 'StudyPlan',
      icon: 'calendar-outline',
    },
    { label: 'Store', target: { stack: 'Store' }, key: 'Store', icon: 'storefront-outline' },
    { label: 'Forum', target: { stack: 'Forum' }, key: 'Forum', icon: 'chatbubbles-outline' },
    {
      label: 'Doctor Channels',
      target: { stack: 'DoctorChannels' },
      key: 'DoctorChannels',
      icon: 'videocam-outline',
    },
    {
      label: 'Challenges',
      target: { stack: 'Challenges' },
      key: 'Challenges',
      icon: 'trophy-outline',
    },
    {
      label: 'Community',
      target: { stack: 'Community' },
      key: 'Community',
      icon: 'people-outline',
    },
    {
      label: 'Library & Resources',
      target: { stack: 'Library' },
      key: 'Library',
      icon: 'library-outline',
    },
    { label: 'Messages', target: { stack: 'Messages' }, key: 'Messages', icon: 'mail-outline' },
    {
      label: 'Notifications',
      target: { stack: 'Notifications' },
      key: 'Notifications',
      icon: 'notifications-outline',
    },
    { label: 'Settings', target: { stack: 'Settings' }, key: 'Settings', icon: 'settings-outline' },
  ];

/** The shell menu in order (guardrails §4). Exported for the navigation tests. */
export const SHELL_MENU = MENU;

export const SHELL_LABEL: Record<string, string> = Object.fromEntries(
  MENU.map((m) => [m.key, m.label]),
);

type Nav = { navigate: (name: string, params?: object) => void };

interface Props {
  open: boolean;
  onClose: () => void;
  navigation?: Nav;
  current?: string;
}

/**
 * The one shell menu (guardrails §4: drawer menu = sidebar menu), shared
 * verbatim by the phone/tablet slide-in drawer and the desktop persistent
 * sidebar so items, active state, unread badge, profile card and Log Out
 * can never diverge. `onClose` is drawer-only: the persistent sidebar has
 * no close button and no Escape handling.
 */
function ShellMenu({
  navigation,
  current,
  onClose,
}: {
  navigation?: Nav;
  current?: string;
  onClose?: () => void;
}) {
  const { height } = useWindowDimensions();
  // Short landscape phones: compact brand block so the menu keeps room.
  const compactHeight = height < 500;
  // Desktop sidebar at common 768-900px heights: compact rows (still
  // >=44 touch) so all 16 items + profile fit without a clipped badge.
  const compactRows = height < 980;
  const { profile, signOut } = useProfileOptional();
  const insets = useSafeAreaInsets();
  const [focusedKey, setFocusedKey] = useState<string | null>(null);
  const focusProps = (key: string) => ({
    onFocus: () => setFocusedKey(key),
    onBlur: () => setFocusedKey(null),
  });
  const { unread } = useShellCounts();
  const name = profile?.name ?? 'Guest';
  const go = (t: Target, key: string) => {
    onClose?.();
    if (!navigation) return;
    if ('tab' in t) navigation.navigate('Main', { screen: t.tab });
    else if (key !== current) navigation.navigate(t.stack);
  };
  return (
    <>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingLeft: safeEdgePadding(SPACING.xl, insets.left),
          paddingRight: SPACING.sm,
          paddingBottom: SPACING.sm,
        }}
      >
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text
            style={{
              color: COLORS.white,
              fontSize: compactHeight ? FONT_SIZE.lg : FONT_SIZE.xl,
              fontWeight: '800',
            }}
            numberOfLines={1}
            maxFontSizeMultiplier={FONT_SCALE_CAP.chrome}
          >
            NurseVerse V3
          </Text>
          <Text
            style={{ color: COLORS.mutedDark, fontSize: FONT_SIZE.xs, letterSpacing: 1 }}
            numberOfLines={1}
            maxFontSizeMultiplier={FONT_SCALE_CAP.chrome}
          >
            GLOBAL NURSING EDUCATION
          </Text>
        </View>
        {onClose ? (
          <TouchableOpacity
            onPress={onClose}
            {...focusProps('close')}
            accessibilityRole="button"
            accessibilityLabel="Close menu"
            hitSlop={4}
            style={{
              width: TOUCH.min,
              height: TOUCH.min,
              flexShrink: 0,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: RADIUS.md,
              ...focusBorder(focusedKey === 'close'),
            }}
          >
            <Ionicons
              name="close"
              size={22}
              color={SHELL.muted}
              accessible={false}
              importantForAccessibility="no-hide-descendants"
            />
          </TouchableOpacity>
        ) : null}
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: SPACING.sm }}>
        {MENU.map((m) => {
          const active = m.key === current;
          const badge = m.label === 'Notifications' && unread > 0;
          return (
            <TouchableOpacity
              key={m.label}
              onPress={() => go(m.target, m.key)}
              {...focusProps(m.key)}
              accessibilityRole="button"
              accessibilityLabel={badge ? `${m.label}, ${unread} unread` : m.label}
              accessibilityState={{ selected: active }}
              aria-current={active ? 'page' : undefined}
              style={{
                // Inset active/focus pill (guardrails: cyan wash pill),
                // clear of both drawer edges; reserved 1px border so
                // focus never shifts layout.
                minHeight: compactRows ? TOUCH.min : TOUCH.comfortable,
                flexDirection: 'row',
                alignItems: 'center',
                gap: SPACING.md,
                paddingVertical: compactRows ? SPACING.xs : SPACING.sm,
                marginLeft: safeEdgePadding(SPACING.sm, insets.left),
                marginRight: SPACING.sm,
                marginVertical: 1,
                paddingLeft: SPACING.md,
                paddingRight: SPACING.md,
                borderRadius: RADIUS.pill,
                borderWidth: 1,
                borderColor: focusedKey === m.key ? SHELL.accent : 'transparent',
                backgroundColor: active || focusedKey === m.key ? SHELL.accentSoft : 'transparent',
              }}
            >
              <Ionicons
                name={m.icon}
                size={20}
                color={active ? SHELL.accent : SHELL.muted}
                style={{ flexShrink: 0 }}
                accessible={false}
                importantForAccessibility="no-hide-descendants"
              />
              <Text
                style={{
                  flex: 1,
                  minWidth: 0,
                  color: active ? SHELL.accent : SHELL.text,
                  fontSize: FONT_SIZE.md,
                  fontWeight: active ? '700' : '500',
                }}
                maxFontSizeMultiplier={FONT_SCALE_CAP.title}
              >
                {m.label}
              </Text>
              {badge ? (
                <View
                  style={{
                    minWidth: 24,
                    minHeight: 24,
                    flexShrink: 0,
                    marginLeft: SPACING.sm,
                    borderRadius: RADIUS.pill,
                    backgroundColor: SHELL.badge,
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingHorizontal: SPACING.sm,
                    paddingVertical: 2,
                  }}
                >
                  <Text
                    style={{ color: COLORS.white, fontSize: FONT_SIZE.sm, fontWeight: '700' }}
                    maxFontSizeMultiplier={FONT_SCALE_CAP.chrome}
                  >
                    {unread > 99 ? '99+' : unread}
                  </Text>
                </View>
              ) : null}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
      <View
        style={{
          borderTopWidth: 1,
          borderTopColor: SHELL.drawerDivider,
          paddingLeft: safeEdgePadding(SPACING.lg, insets.left),
          paddingRight: SPACING.lg,
          paddingTop: SPACING.sm,
          paddingBottom: safeEdgePadding(SPACING.sm, insets.bottom),
          flexShrink: 0,
        }}
      >
        <View
          accessible
          accessibilityRole="text"
          accessibilityLabel="DREAM STUDY ACHIEVE"
          style={{
            borderRadius: RADIUS.md,
            borderWidth: 1,
            borderColor: SHELL.accentSoft,
            paddingVertical: SPACING.xs,
            paddingHorizontal: SPACING.sm,
            marginBottom: SPACING.xs,
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              color: SHELL.accent,
              fontSize: FONT_SIZE.sm,
              fontWeight: '700',
              letterSpacing: 1,
            }}
            maxFontSizeMultiplier={FONT_SCALE_CAP.title}
          >
            DREAM STUDY ACHIEVE
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => {
            onClose?.();
            navigation?.navigate('Profile');
          }}
          {...focusProps('profile')}
          accessibilityRole="button"
          accessibilityLabel="Profile"
          accessibilityState={{ selected: current === 'Profile' }}
          aria-current={current === 'Profile' ? 'page' : undefined}
          style={{
            minHeight: TOUCH.min,
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: SPACING.xs,
            borderRadius: RADIUS.md,
            paddingHorizontal: SPACING.xs,
            ...focusBorder(focusedKey === 'profile'),
          }}
        >
          <View
            style={{
              width: 34,
              height: 34,
              flexShrink: 0,
              borderRadius: 17,
              borderWidth: 2,
              borderColor: SHELL.accent,
              backgroundColor: COLORS.surface3,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text
              style={{ color: COLORS.white, fontWeight: '700' }}
              maxFontSizeMultiplier={FONT_SCALE_CAP.chrome}
            >
              {initials(name)}
            </Text>
          </View>
          <View style={{ marginLeft: SPACING.md, flex: 1, minWidth: 0 }}>
            <Text
              style={{ color: COLORS.white, fontWeight: '700' }}
              numberOfLines={1}
              maxFontSizeMultiplier={FONT_SCALE_CAP.title}
            >
              {name}
            </Text>
            <Text
              style={{ color: SHELL.muted, fontSize: FONT_SIZE.sm }}
              numberOfLines={1}
              maxFontSizeMultiplier={FONT_SCALE_CAP.title}
            >
              {profile?.role ?? 'Local profile'}
            </Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            onClose?.();
            signOut();
            void signOutEverywhere();
            navigation?.navigate('SignIn');
          }}
          {...focusProps('logout')}
          accessibilityRole="button"
          accessibilityLabel="Log Out"
          style={{
            minHeight: TOUCH.min,
            justifyContent: 'center',
            paddingVertical: SPACING.xs,
            borderRadius: RADIUS.md,
            paddingHorizontal: SPACING.xs,
            ...focusBorder(focusedKey === 'logout'),
          }}
        >
          <Text
            style={{ color: SHELL.logout, fontSize: FONT_SIZE.md, fontWeight: '600' }}
            maxFontSizeMultiplier={FONT_SCALE_CAP.title}
          >
            Log Out
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

/**
 * Desktop (web >=1024) persistent left sidebar: same ShellMenu as the
 * drawer, always visible, content shifts right of it (AppNavigator row).
 * No close/Escape — it is chrome, not a dialog.
 */
export function PersistentSidebar({ navigation, current }: { navigation?: Nav; current?: string }) {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  return (
    <View
      role="navigation"
      aria-label="Primary"
      style={{
        width: DESKTOP_SIDEBAR_WIDTH,
        flexShrink: 0,
        alignSelf: 'stretch',
        backgroundColor: SHELL.drawerBg,
        borderRightWidth: 1,
        borderRightColor: SHELL.drawerBorder,
        paddingTop: safeEdgePadding(height < 500 ? SPACING.md : SPACING.xxl, insets.top),
      }}
    >
      <ShellMenu navigation={navigation} current={current} />
    </View>
  );
}

/** Opaque slide-in menu. Hidden until the menu button is tapped; closes on selection or a tap outside. */
export default function SideDrawer({ open, onClose, navigation, current }: Props) {
  const { width, height } = useWindowDimensions();
  const drawerWidth = drawerWidthForWidth(width);
  const compactHeight = height < 500;
  // Desktop web: the persistent sidebar replaces the drawer, so it never
  // overlays it (also covers resizing up while the drawer is open).
  const desktop = useDesktopSidebar();
  // Full-height modal (statusBarTranslucent): drawer ground bleeds to
  // the edges, brand/menu/footer content clears notch, landscape
  // notch and home indicator.
  const insets = useSafeAreaInsets();
  const reducedMotion = useReducedMotion();
  // Web: Escape closes the drawer (native back already routes through
  // Modal onRequestClose). Listener exists only while open.
  useEffect(() => {
    if (!open || desktop || Platform.OS !== 'web') return;
    const doc = (
      globalThis as {
        document?: {
          addEventListener?: (t: string, f: (e: { key?: string }) => void) => void;
          removeEventListener?: (t: string, f: (e: { key?: string }) => void) => void;
        };
      }
    ).document;
    if (!doc?.addEventListener) return;
    const onKey = (e: { key?: string }) => {
      if (e.key === 'Escape') onClose();
    };
    doc.addEventListener('keydown', onKey);
    return () => doc.removeEventListener?.('keydown', onKey);
  }, [open, desktop, onClose]);
  if (desktop) return null;
  return (
    <Modal
      visible={open}
      transparent
      animationType={reducedMotion ? 'none' : 'fade'}
      onRequestClose={onClose}
      statusBarTranslucent
      accessibilityViewIsModal
      supportedOrientations={['portrait', 'landscape']}
    >
      <View style={{ flex: 1, flexDirection: 'row' }}>
        <View
          style={{
            width: drawerWidth,
            backgroundColor: SHELL.drawerBg,
            borderRightWidth: 1,
            borderRightColor: SHELL.drawerBorder,
            paddingTop: safeEdgePadding(compactHeight ? SPACING.md : SPACING.xxl, insets.top),
          }}
        >
          <ShellMenu navigation={navigation} current={current} onClose={onClose} />
        </View>
        <Pressable
          style={{ flex: 1, minWidth: 56, backgroundColor: SHELL.scrim }}
          onPress={onClose}
          accessible={false}
          focusable={false}
          importantForAccessibility="no-hide-descendants"
        />
      </View>
    </Modal>
  );
}
