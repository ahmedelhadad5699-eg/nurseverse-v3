import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../theme';

interface ProgressRingProps {
  /** Progress from 0 to 1. */
  progress: number;
  size?: number;
  thickness?: number;
  /** Text shown in the centre, e.g. "65%". Defaults to the percentage. */
  label?: string;
  subLabel?: string;
}

const SEGMENTS = 36;

/**
 * SVG-free circular progress ring.
 * The ring is built from 36 small arc segments arranged around a circle,
 * so it renders identically on iOS, Android and web without extra deps.
 */
export default function ProgressRing({
  progress,
  size = 120,
  thickness = 10,
  label,
  subLabel,
}: ProgressRingProps) {
  const clamped = Math.max(0, Math.min(1, progress));
  const radius = size / 2;
  const arcLength = (2 * Math.PI * (radius - thickness / 2)) / SEGMENTS;

  const segments = useMemo(
    () =>
      Array.from({ length: SEGMENTS }, (_, i) => ({
        angle: (360 / SEGMENTS) * i,
        filled: i / SEGMENTS < clamped,
      })),
    [clamped],
  );

  return (
    <View
      style={[styles.container, { width: size, height: size }]}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={subLabel ? `${subLabel}: ${label ?? `${Math.round(clamped * 100)}%`}` : `Progress ${Math.round(clamped * 100)}%`}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100), text: label ?? `${Math.round(clamped * 100)}%` }}
    >
      {segments.map((segment, i) => (
        <View
          key={i}
          style={[
            styles.segmentWrapper,
            { width: size, height: size, transform: [{ rotate: `${segment.angle}deg` }] },
          ]}
        >
          <View
            style={[
              styles.segment,
              {
                width: thickness,
                height: arcLength * 0.72,
                borderRadius: thickness / 2,
                backgroundColor: segment.filled ? COLORS.cyan : COLORS.surface3,
              },
            ]}
          />
        </View>
      ))}
      <View style={styles.center}>
        <Text style={styles.label}>{label ?? `${Math.round(clamped * 100)}%`}</Text>
        {subLabel ? <Text style={styles.subLabel}>{subLabel}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  segment: {},
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '800',
  },
  subLabel: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 2,
  },
});
