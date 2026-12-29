import React, { useState } from 'react';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { safeEdgePadding } from '../ui/safeArea';
import { HalfCircles } from '../ui/kit2';
import {
  COLORS,
  CONTENT_WIDTH,
  FONT_SCALE_CAP,
  FONT_SIZE,
  RADIUS,
  SPACING,
  TOUCH,
  TYPE,
  columnSidePadding,
  focusBorder,
  hubContentCapForWidth,
  pressFeedback,
  useResponsive,
} from '../theme';
import { contentAreaWidth } from './shellLayout';

interface ScreenShellProps {
  title: string;
  /** Arabic title under the English title (identity: EN first, AR underneath). */
  titleAr?: string;
  subtitle?: string;
  subtitleAr?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightAction?: ReactNode;
  children: ReactNode;
  /** Additive: small cyan eyebrow above the title, content cap override,
   *  extra content-container style. Defaults keep phone layout identical
   *  and center a capped column on tablet/desktop. */
  eyebrow?: string;
  maxContentWidth?: number;
  contentStyle?: StyleProp<ViewStyle>;
}

/**
 * Scrollable screen wrapper with a header (title + optional back button).
 * Pure presentational — navigation is handled by the caller via onBack.
 * Responsive: gutter and title scale up on tablet/desktop while the
 * content column caps at hubContentCapForWidth (wide from tablet up), so hub/list screens
 * stop stretching edge-to-edge on wide web windows.
 */
export default function ScreenShell({
  title,
  titleAr,
  subtitle,
  subtitleAr,
  showBack,
  onBack,
  rightAction,
  children,
  eyebrow,
  maxContentWidth,
  contentStyle,
}: ScreenShellProps) {
  const { width, isTabletUp } = useResponsive(maxContentWidth ?? CONTENT_WIDTH.wide);
  // Default hub/list cap widens from tablet up; explicit caps (reading
  // screens at 720) are honoured exactly as passed.
  const cap = maxContentWidth ?? hubContentCapForWidth(contentAreaWidth(width));
  const [backFocused, setBackFocused] = useState(false);
  // One side padding for header AND body: previously the header padded
  // inside its capped column while the body padded outside it, so on
  // desktop the title sat a gutter away from the content edge.
  const sidePadding = columnSidePadding(contentAreaWidth(width), cap);
  // Header touches the top/side hardware edges: design padding + inset
  // (zero on desktop web, notch-clear on phone/PWA). Body bottom keeps
  // its scroll padding only — tab screens already sit above the tab
  // bar, which consumes the bottom inset.
  const insets = useSafeAreaInsets();
  const edgePadding = {
    paddingTop: safeEdgePadding(SPACING.lg, insets.top),
    paddingLeft: safeEdgePadding(sidePadding, insets.left),
    paddingRight: safeEdgePadding(sidePadding, insets.right),
  };
  const column = {
    width: '100%' as const,
    minWidth: 0,
    maxWidth: cap,
    alignSelf: 'center' as const,
  };
  return (
    <View style={styles.root}>
      <HalfCircles />
      <View style={styles.header}>
        <View style={[styles.headerInner, edgePadding]}>
          <View style={styles.headerLeft}>
            {showBack && onBack ? (
              <Pressable
                onPress={onBack}
                onFocus={() => setBackFocused(true)}
                onBlur={() => setBackFocused(false)}
                style={({ pressed }) => [
                  styles.backButton,
                  focusBorder(backFocused),
                  pressFeedback(pressed, { small: true }),
                ]}
                hitSlop={4}
                accessibilityRole="button"
                accessibilityLabel="Go back"
              >
                <Text style={styles.backText} maxFontSizeMultiplier={FONT_SCALE_CAP.chrome}>
                  {'‹ Back'}
                </Text>
              </Pressable>
            ) : null}
            {eyebrow ? (
              <Text style={styles.eyebrow} maxFontSizeMultiplier={FONT_SCALE_CAP.chrome}>
                {eyebrow}
              </Text>
            ) : null}
            <Text
              style={[styles.title, isTabletUp ? styles.titleWide : null]}
              maxFontSizeMultiplier={FONT_SCALE_CAP.title}
              accessibilityRole="header"
            >
              {title}
            </Text>
            {titleAr ? (
              <Text style={styles.titleAr} maxFontSizeMultiplier={FONT_SCALE_CAP.subtitle}>
                {titleAr}
              </Text>
            ) : null}
            {subtitle ? (
              <Text style={styles.subtitle} maxFontSizeMultiplier={FONT_SCALE_CAP.subtitle}>
                {subtitle}
              </Text>
            ) : null}
            {subtitleAr ? (
              <Text style={styles.subtitleAr} maxFontSizeMultiplier={FONT_SCALE_CAP.subtitle}>
                {subtitleAr}
              </Text>
            ) : null}
          </View>
          {rightAction ? <View style={styles.headerRight}>{rightAction}</View> : null}
        </View>
      </View>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingLeft: edgePadding.paddingLeft, paddingRight: edgePadding.paddingRight },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[column, contentStyle]}>{children}</View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    width: '100%',
    minWidth: 0,
    overflow: 'hidden',
    backgroundColor: COLORS.background,
  },
  header: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSoft,
  },
  headerInner: {
    width: '100%',
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  headerLeft: {
    flex: 1,
    minWidth: 0,
  },
  headerRight: {
    marginLeft: SPACING.md,
    // Shrink (never push the title off-screen) on narrow phones; the
    // action's own min touch size is its responsibility.
    flexShrink: 1,
    minWidth: 0,
    maxWidth: '50%',
  },
  backButton: {
    minHeight: TOUCH.min,
    minWidth: TOUCH.min,
    justifyContent: 'center',
    alignSelf: 'flex-start',
    marginBottom: SPACING.xs,
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    marginLeft: -SPACING.sm,
    borderRadius: RADIUS.sm,
  },
  backText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '600',
  },
  eyebrow: {
    ...TYPE.eyebrow,
    marginBottom: SPACING.xs,
  },
  title: {
    ...TYPE.h2,
  },
  titleWide: {
    ...TYPE.h1,
  },
  subtitle: {
    ...TYPE.muted,
    marginTop: SPACING.xs,
  },
  titleAr: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xxs,
  },
  subtitleAr: {
    ...TYPE.muted,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xxs,
  },
  scroll: {
    flex: 1,
  },
  content: {
    width: '100%',
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xxxl,
  },
});
