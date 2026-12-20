import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { COLORS, CONTENT_WIDTH, MOTION, RADIUS, SPACING } from '../theme';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Loading skeletons in the locked identity (navy glass + cyan-tinted
 * border, theme tokens only). The pulse is decorative: under
 * reduced-motion every block renders static at mid opacity, layout is
 * identical, and assistive tech hears only the labelled container
 * (SkeletonList / EmptyState), never the placeholder shapes.
 */

const PULSE_MS = 1100;
const PULSE_MIN = 0.45;
const PULSE_MAX = 0.95;
const STATIC_OPACITY = 0.65;

export interface SkeletonBlockProps {
  height?: number;
  width?: number | `${number}%`;
  radius?: number;
  /** Phase offset so stacked blocks ripple instead of blinking in unison. */
  delayMs?: number;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export function SkeletonBlock({
  height = 16,
  width = '100%',
  radius = RADIUS.md,
  delayMs = 0,
  style,
  testID,
}: SkeletonBlockProps) {
  const reducedMotion = useReducedMotion();
  const opacity = useRef(new Animated.Value(reducedMotion ? STATIC_OPACITY : PULSE_MIN)).current;

  useEffect(() => {
    if (reducedMotion) {
      opacity.setValue(STATIC_OPACITY);
      return undefined;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: PULSE_MAX,
          duration: PULSE_MS,
          delay: delayMs,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: PULSE_MIN,
          duration: PULSE_MS,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [delayMs, opacity, reducedMotion]);

  return (
    <Animated.View
      testID={testID}
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      style={[
        styles.block,
        {
          height: Number.isFinite(height) && height > 0 ? height : 16,
          // NaN/negative numeric width or radius from a caller collapsed
          // the block on web; fall back to the full-width default.
          width:
            typeof width === 'number' && !(Number.isFinite(width) && width > 0) ? '100%' : width,
          borderRadius: Number.isFinite(radius) && radius >= 0 ? radius : RADIUS.md,
          opacity,
        },
        style,
      ]}
    />
  );
}

/** One card-shaped placeholder: optional avatar disc + title/meta lines. */
export function SkeletonCard({
  lines = 3,
  avatar = false,
  delayMs = 0,
  style,
  testID,
}: {
  lines?: number;
  avatar?: boolean;
  delayMs?: number;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}) {
  const count = Math.max(1, Math.min(5, Math.floor(lines) || 1));
  const widths: `${number}%`[] = ['92%', '78%', '64%', '52%', '40%'];
  return (
    <View
      testID={testID}
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      style={[styles.card, style]}
    >
      {avatar ? (
        <SkeletonBlock width={44} height={44} radius={22} delayMs={delayMs} style={styles.avatar} />
      ) : null}
      <View style={styles.cardLines}>
        {Array.from({ length: count }, (_, i) => (
          <SkeletonBlock
            key={i}
            height={i === 0 ? 18 : 14}
            width={widths[i]}
            delayMs={delayMs + i * 90}
            style={i > 0 ? styles.lineGap : null}
          />
        ))}
      </View>
    </View>
  );
}

/**
 * A labelled stack of skeleton cards for list screens. The container is
 * the only thing assistive tech sees: busy + polite live region with the
 * caller's real loading label (never a fake count of items).
 */
export function SkeletonList({
  label,
  rows = 3,
  avatar = false,
  style,
  testID,
}: {
  label: string;
  rows?: number;
  avatar?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}) {
  const count = Math.max(1, Math.min(8, Math.floor(rows) || 1));
  return (
    <View
      testID={testID}
      accessible
      accessibilityLabel={label}
      accessibilityLiveRegion="polite"
      accessibilityState={{ busy: true }}
      style={[styles.list, style]}
    >
      {Array.from({ length: count }, (_, i) => (
        <SkeletonCard key={i} avatar={avatar} delayMs={i * MOTION.duration.fast} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  block: {
    maxWidth: '100%',
    minWidth: 0,
    backgroundColor: COLORS.glass2,
    borderWidth: 1,
    borderColor: COLORS.borderSoft,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    width: '100%',
    minWidth: 0,
    backgroundColor: COLORS.glass1,
    borderWidth: 1,
    borderColor: COLORS.borderSoft,
    borderRadius: RADIUS.card,
    padding: SPACING.lg,
  },
  avatar: { flexShrink: 0, marginRight: SPACING.md, backgroundColor: COLORS.cyanDim },
  cardLines: { flex: 1, minWidth: 0 },
  lineGap: { marginTop: SPACING.sm },
  list: {
    width: '100%',
    minWidth: 0,
    maxWidth: CONTENT_WIDTH.narrow,
    alignSelf: 'center',
    gap: SPACING.md,
  },
});
