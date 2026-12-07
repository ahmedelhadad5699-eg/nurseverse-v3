import React from 'react';
import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import {
  COLORS,
  CONTENT_WIDTH,
  RADIUS,
  SPACING,
  STATUS,
  TYPE,
  pressFeedback,
  sharedStyles,
} from '../theme';

export type EmptyStateVariant = 'empty' | 'loading' | 'error';

interface EmptyStateProps {
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
  /** Additive: loading shows a spinner, error uses the danger status triplet
   *  (always with the title text — never color-only, guardrails §8). */
  variant?: EmptyStateVariant;
  icon?: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * Shared empty / loading / error surface: one glass card, capped width and
 * centered on tablet/desktop, full-width on phone. Every screen that shows
 * "nothing here yet" now reads as the same NurseVerse state.
 */
export default function EmptyState({
  title,
  message,
  actionLabel,
  onAction,
  variant = 'empty',
  icon,
  style,
  testID,
}: EmptyStateProps) {
  const isError = variant === 'error';
  const isLoading = variant === 'loading';
  return (
    <View
      testID={testID}
      style={[styles.container, isError ? styles.containerError : null, style]}
      accessibilityLiveRegion="polite"
      accessibilityState={isLoading ? { busy: true } : undefined}
    >
      {isLoading ? (
        <ActivityIndicator
          size="large"
          color={COLORS.cyan}
          style={styles.spinner}
          accessibilityLabel={title}
        />
      ) : icon ? (
        <View style={styles.icon} accessible={false} importantForAccessibility="no-hide-descendants">
          {icon}
        </View>
      ) : null}
      <Text style={[styles.title, isError ? { color: STATUS.danger.fg } : null]} accessibilityRole="header">
        {title}
      </Text>
      {message ? (
        <Text style={styles.message} accessibilityLiveRegion="polite">
          {message}
        </Text>
      ) : null}
      {actionLabel && onAction ? (
        <Pressable
          style={({ pressed }) => [
            sharedStyles.outlineButton,
            styles.action,
            pressFeedback(pressed, { small: true }),
          ]}
          onPress={onAction}
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
        >
          <Text style={sharedStyles.outlineButtonText}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    alignSelf: 'center',
    width: '100%',
    maxWidth: CONTENT_WIDTH.narrow,
    backgroundColor: COLORS.glass1,
    borderWidth: 1,
    borderColor: COLORS.borderSoft,
    borderRadius: RADIUS.card,
    paddingVertical: SPACING.xxxl,
    paddingHorizontal: SPACING.xl,
  },
  containerError: {
    backgroundColor: STATUS.danger.bg,
    borderColor: STATUS.danger.border,
  },
  spinner: { marginBottom: SPACING.lg },
  icon: { marginBottom: SPACING.md },
  title: { ...TYPE.h3, textAlign: 'center' },
  message: {
    ...TYPE.muted,
    textAlign: 'center',
    marginTop: SPACING.sm,
  },
  action: { marginTop: SPACING.lg },
});
