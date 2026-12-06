import React from 'react';
import { View } from 'react-native';

/** SVG-free progress ring for the design-matched screens: size and thickness are in px, colors are explicit. */
export default function DesignRing({ progress, size, thickness, color, track, children, label = 'Progress' }: {
  progress: number; size: number; thickness: number; color: string; track: string; children?: React.ReactNode; label?: string;
}) {
  const N = 48;
  const clamped = Math.max(0, Math.min(1, progress));
  const r = size / 2;
  const arc = (2 * Math.PI * (r - thickness / 2)) / N;
  return (
    <View accessible accessibilityRole="progressbar" accessibilityLabel={label} accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100), text: `${Math.round(clamped * 100)}%` }} style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {Array.from({ length: N }, (_, i) => (
        <View key={i} style={{ position: 'absolute', top: 0, left: 0, width: size, height: size, alignItems: 'center', transform: [{ rotate: `${(360 / N) * i}deg` }] }}>
          <View style={{ width: thickness, height: arc * 1.05, borderRadius: thickness / 2, backgroundColor: i / N < clamped ? color : track }} />
        </View>
      ))}
      {children}
    </View>
  );
}
