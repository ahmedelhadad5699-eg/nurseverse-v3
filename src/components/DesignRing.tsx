import React from 'react';
import { View } from 'react-native';

/** SVG-free progress ring for the design-matched screens: size and thickness are in px, colors are explicit. */
export default function DesignRing({
  progress,
  size,
  thickness,
  color,
  track,
  children,
  label = 'Progress',
}: {
  progress: number;
  size: number;
  thickness: number;
  color: string;
  track: string;
  children?: React.ReactNode;
  label?: string;
}) {
  const N = 48;
  const clamped = Number.isNaN(progress) ? 0 : Math.max(0, Math.min(1, progress)); // NaN -> 0%, never "NaN%"
  // Corrupt geometry (NaN/0/oversized thickness) must not produce NaN
  // styles or a ring wider than its column.
  const safeSize = Number.isFinite(size) && size > 0 ? size : 64;
  const safeThickness =
    Number.isFinite(thickness) && thickness > 0 ? Math.min(thickness, safeSize / 3) : 6;
  const r = safeSize / 2;
  const arc = (2 * Math.PI * (r - safeThickness / 2)) / N;
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{
        min: 0,
        max: 100,
        now: Math.round(clamped * 100),
        text: `${Math.round(clamped * 100)}%`,
      }}
      style={{
        width: safeSize,
        height: safeSize,
        maxWidth: '100%',
        aspectRatio: 1,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {Array.from({ length: N }, (_, i) => (
        <View
          key={i}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: safeSize,
            height: safeSize,
            alignItems: 'center',
            transform: [{ rotate: `${(360 / N) * i}deg` }],
          }}
        >
          <View
            style={{
              width: safeThickness,
              height: arc * 1.05,
              borderRadius: safeThickness / 2,
              backgroundColor: i / N < clamped ? color : track,
            }}
          />
        </View>
      ))}
      {/* Centre content is boxed inside the ring so a long label wraps
          or shrinks instead of spilling over the arc. */}
      <View
        style={{
          maxWidth: Math.max(0, safeSize - safeThickness * 2 - 8),
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {children}
      </View>
    </View>
  );
}
