import React from 'react';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import {
  COLORS,
  CONTENT_WIDTH,
  FONT_SIZE,
  SPACING,
  TOUCH,
  TYPE,
  pressFeedback,
  useResponsive,
} from '../theme';

interface ScreenShellProps {
  title: string;
  subtitle?: string;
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
 * content column caps at CONTENT_WIDTH.standard, so hub/list screens
 * stop stretching edge-to-edge on wide web windows.
 */
export default function ScreenShell({
  title,
  subtitle,
  showBack,
  onBack,
  rightAction,
  children,
  eyebrow,
  maxContentWidth = CONTENT_WIDTH.standard,
  contentStyle,
}: ScreenShellProps) {
  const { gutter, isTabletUp } = useResponsive(maxContentWidth);
  const column = { width: '100%' as const, maxWidth: maxContentWidth, alignSelf: 'center' as const };
  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <View style={[styles.headerInner, column, { paddingHorizontal: gutter }]}>
          <View style={styles.headerLeft}>
            {showBack && onBack ? (
              <Pressable
                onPress={onBack}
                style={({ pressed }) => [styles.backButton, pressFeedback(pressed, { small: true })]}
                accessibilityRole="button"
                accessibilityLabel="Go back"
              >
                <Text style={styles.backText}>{'‹ Back'}</Text>
              </Pressable>
            ) : null}
            {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
            <Text
              style={[styles.title, isTabletUp ? styles.titleWide : null]}
              accessibilityRole="header"
            >
              {title}
            </Text>
            {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
          </View>
          {rightAction ? <View style={styles.headerRight}>{rightAction}</View> : null}
        </View>
      </View>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingHorizontal: gutter }]}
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
    backgroundColor: COLORS.background,
  },
  header: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSoft,
  },
  headerInner: {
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
  },
  backButton: {
    minHeight: TOUCH.min,
    minWidth: TOUCH.min,
    justifyContent: 'center',
    alignSelf: 'flex-start',
    marginBottom: SPACING.xs,
    paddingVertical: SPACING.xs,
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
  scroll: {
    flex: 1,
  },
  content: {
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xxxl,
  },
});
