import React, { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { ActivityIndicator, Animated, StyleSheet, Text, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, CONTENT_WIDTH, MOTION, RADIUS, SPACING, STATUS, TYPE } from '../theme';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { SkeletonBlock } from './Skeleton';
import Button from './Button';

export type EmptyStateVariant = 'empty' | 'loading' | 'error';

const HAS_ARABIC = /[\u0600-\u06FF]/;

interface EmptyStateProps {
  title: string;
  message?: string;
  /** Arabic explanation under the English message (identity: EN first, AR underneath). */
  messageAr?: string;
  actionLabel?: string;
  onAction?: () => void;
  /** Second, quieter recovery path (e.g. Retry + Back). Rendered only with its handler. */
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  /** loading shows a spinner, error uses the danger status triplet plus a
   *  default alert icon (never color-only, guardrails §8). */
  variant?: EmptyStateVariant;
  icon?: ReactNode;
  /** Loading only: skeleton lines under the message so the card previews
   *  the shape of the content that is coming. */
  showSkeleton?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * Shared empty / loading / error surface: one glass card, capped width and
 * centered on tablet/desktop, full-width on phone. Every screen that shows
 * "nothing here yet" reads as the same NurseVerse state.
 *
 * Micro-interactions are decorative and reduced-motion safe: the entrance
 * fade/rise and the press scale collapse to the final/static state when
 * the OS or browser asks for reduced motion (guardrails §8/§13).
 */
export default function EmptyState({
  title,
  message,
  messageAr,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  variant = 'empty',
  icon,
  showSkeleton = false,
  style,
  testID,
}: EmptyStateProps) {
  const reducedMotion = useReducedMotion();
  const isError = variant === 'error';
  const isLoading = variant === 'loading';

  const entrance = useRef(new Animated.Value(reducedMotion ? 1 : 0)).current;
  useEffect(() => {
    if (reducedMotion) {
      entrance.setValue(1);
      return undefined;
    }
    const anim = Animated.timing(entrance, {
      toValue: 1,
      duration: MOTION.duration.base,
      useNativeDriver: true,
    });
    anim.start();
    return () => anim.stop();
  }, [entrance, reducedMotion]);

  const hasPrimary = Boolean(actionLabel && onAction);
  const hasSecondary = Boolean(secondaryActionLabel && onSecondaryAction);

  return (
    <Animated.View
      testID={testID}
      style={[
        styles.container,
        isError ? styles.containerError : null,
        {
          opacity: entrance,
          transform: [
            {
              translateY: entrance.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }),
            },
          ],
        },
        style,
      ]}
      accessibilityLiveRegion={isError ? 'assertive' : 'polite'}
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
        <View
          style={styles.icon}
          accessible={false}
          importantForAccessibility="no-hide-descendants"
        >
          {icon}
        </View>
      ) : isError ? (
        <View
          style={[styles.icon, styles.iconError]}
          accessible={false}
          importantForAccessibility="no-hide-descendants"
        >
          <Ionicons name="alert-circle-outline" size={34} color={STATUS.danger.fg} />
        </View>
      ) : null}
      <Text
        style={[
          styles.title,
          HAS_ARABIC.test(title) ? styles.rtl : null,
          isError ? { color: STATUS.danger.fg } : null,
        ]}
        accessibilityRole="header"
      >
        {title}
      </Text>
      {message ? (
        <Text style={[styles.message, HAS_ARABIC.test(message) ? styles.rtl : null]}>
          {message}
        </Text>
      ) : null}
      {messageAr ? <Text style={styles.messageAr}>{messageAr}</Text> : null}
      {isLoading && showSkeleton ? (
        <View
          style={styles.skeleton}
          accessible={false}
          importantForAccessibility="no-hide-descendants"
        >
          <SkeletonBlock height={14} width="88%" />
          <SkeletonBlock height={14} width="72%" delayMs={90} style={styles.skeletonGap} />
          <SkeletonBlock height={14} width="48%" delayMs={180} style={styles.skeletonGap} />
        </View>
      ) : null}
      {hasPrimary || hasSecondary ? (
        <View style={styles.actions}>
          {hasPrimary ? (
            <Button
              variant="secondary"
              label={actionLabel as string}
              onPress={onAction}
              style={styles.action}
            />
          ) : null}
          {hasSecondary ? (
            <Button
              variant="ghost"
              label={secondaryActionLabel as string}
              onPress={onSecondaryAction}
              style={styles.action}
            />
          ) : null}
        </View>
      ) : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    minWidth: 0,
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
  icon: {
    marginBottom: SPACING.md,
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.cyanDim,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  iconError: { backgroundColor: STATUS.danger.bg, borderColor: STATUS.danger.border },
  title: { ...TYPE.h3, textAlign: 'center', alignSelf: 'stretch' },
  // Centred card, so alignment stays centre; writingDirection alone
  // fixes punctuation/number ordering in an Arabic line.
  rtl: { writingDirection: 'rtl' },
  message: {
    ...TYPE.muted,
    textAlign: 'center',
    alignSelf: 'stretch',
    marginTop: SPACING.sm,
  },
  messageAr: {
    ...TYPE.arabic,
    textAlign: 'center',
    alignSelf: 'stretch',
    marginTop: SPACING.xs,
  },
  skeleton: { alignSelf: 'stretch', alignItems: 'center', marginTop: SPACING.lg },
  skeletonGap: { marginTop: SPACING.sm },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.sm,
    marginTop: SPACING.lg,
    maxWidth: '100%',
    minWidth: 0,
  },
  // flexShrink lets a long action label wrap inside the 320px card
  // instead of forcing the actions row wider than the card.
  action: { maxWidth: '100%', minWidth: 0, flexShrink: 1 },
});
