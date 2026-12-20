import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONT_SIZE, SPACING } from '../theme';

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
  // NaN (e.g. 0/0 before any attempt) must announce 0%, never "NaN%".
  const clamped = Number.isNaN(progress) ? 0 : Math.max(0, Math.min(1, progress));
  const safeSize = Number.isFinite(size) && size > 0 ? size : 120;
  const safeThickness =
    Number.isFinite(thickness) && thickness > 0 ? Math.min(thickness, safeSize / 3) : 10;
  // The container caps at maxWidth 100%, but the absolutely-positioned
  // segments are sized in px: in a column narrower than `size` (320px
  // stat rows) they spilled over neighbouring content. Measure the
  // laid-out width and draw the ring at the smaller of the two.
  const [measuredWidth, setMeasuredWidth] = useState(0);
  const drawSize = measuredWidth > 0 ? Math.min(safeSize, measuredWidth) : safeSize;
  const drawThickness = Math.min(safeThickness, drawSize / 3);
  const radius = drawSize / 2;
  const arcLength = (2 * Math.PI * (radius - drawThickness / 2)) / SEGMENTS;
  // Centre type scales with the ring: a fixed 22px "100%" spills out of
  // a small (64px) ring in a stat row. Long custom labels step down
  // too (adjustsFontSizeToFit is native-only; web ellipsised them).
  const labelText = label ?? `${Math.round(clamped * 100)}%`;
  const labelFontSize = Math.max(
    11,
    Math.min(
      FONT_SIZE.xl,
      drawSize * 0.19,
      labelText.length > 4 ? (drawSize * 0.19 * 4) / labelText.length : FONT_SIZE.xl,
    ),
  );
  const subLabelFontSize = Math.max(9, Math.min(FONT_SIZE.xs, drawSize * 0.1));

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
      onLayout={(e) => setMeasuredWidth(e.nativeEvent.layout.width)}
      style={[
        styles.container,
        { width: safeSize, height: drawSize, maxWidth: '100%', aspectRatio: 1 },
      ]}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={
        subLabel
          ? `${subLabel}: ${label ?? `${Math.round(clamped * 100)}%`}`
          : `Progress ${Math.round(clamped * 100)}%`
      }
      accessibilityValue={{
        min: 0,
        max: 100,
        now: Math.round(clamped * 100),
        text: label ?? `${Math.round(clamped * 100)}%`,
      }}
    >
      {segments.map((segment, i) => (
        <View
          key={i}
          style={[
            styles.segmentWrapper,
            { width: drawSize, height: drawSize, transform: [{ rotate: `${segment.angle}deg` }] },
          ]}
        >
          <View
            style={[
              styles.segment,
              {
                width: drawThickness,
                height: arcLength * 0.72,
                borderRadius: drawThickness / 2,
                // glassStrong track: surface3 was 1.19-1.41:1 against
                // card/background, so the unfilled arc (and the whole
                // ring at 0%) nearly vanished; glassStrong is
                // 1.68-1.78:1 while cyan-on-track stays 5.94:1.
                backgroundColor: segment.filled ? COLORS.cyan : COLORS.glassStrong,
              },
            ]}
          />
        </View>
      ))}
      <View style={[styles.center, { maxWidth: Math.max(0, drawSize - drawThickness * 2 - 8) }]}>
        <Text
          style={[styles.label, { fontSize: labelFontSize }]}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.7}
        >
          {labelText}
        </Text>
        {subLabel ? (
          <Text
            style={[
              styles.subLabel,
              { fontSize: subLabelFontSize, lineHeight: subLabelFontSize + 4 },
              /[\u0600-\u06FF]/.test(subLabel) ? { writingDirection: 'rtl' as const } : null,
            ]}
            numberOfLines={2}
          >
            {subLabel}
          </Text>
        ) : null}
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
    fontSize: FONT_SIZE.xl,
    fontWeight: '800',
    textAlign: 'center',
    alignSelf: 'stretch',
  },
  subLabel: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    lineHeight: 15,
    marginTop: SPACING.xxs,
    textAlign: 'center',
    alignSelf: 'stretch',
    flexShrink: 1,
  },
});
