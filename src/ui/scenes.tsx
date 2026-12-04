import React from 'react';
import Svg, { Circle, Defs, G, LinearGradient as SG, Path, Rect, Stop, Text as St } from 'react-native-svg';

/** Night hospital skyline scene, vector, drawn for NurseVerse. */
export function Skyline({ h = 190 }: { h?: number }) {
  const stars = [[30, 20], [90, 50], [150, 18], [210, 40], [270, 12], [320, 48], [60, 80], [250, 84]];
  return (
    <Svg width="100%" height={h} viewBox="0 0 360 190" preserveAspectRatio="xMidYMax slice">
      <Defs><SG id="sk" x1="0" y1="0" x2="0" y2="1"><Stop offset="0" stopColor="#0B2A57" /><Stop offset="1" stopColor="#0E5A8A" /></SG></Defs>
      <Rect width="360" height="190" fill="url(#sk)" />
      {stars.map(([x, y], i) => <Circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.8 : 1.1} fill="#fff" opacity={0.8} />)}
      <Circle cx="300" cy="44" r="20" fill="#E8F4FF" opacity={0.95} /><Circle cx="308" cy="40" r="18" fill="#0B2A57" opacity={0.9} />
      <Path d="M0 150 Q60 130 120 148 T240 146 T360 142 V190 H0Z" fill="#082042" />
      <Rect x="150" y="70" width="74" height="104" rx="4" fill="#12396B" /><Rect x="168" y="50" width="38" height="30" rx="3" fill="#1A4A85" />
      <Rect x="183" y="56" width="8" height="18" fill="#00E5FF" /><Rect x="178" y="61" width="18" height="8" fill="#00E5FF" />
      {[0, 1, 2, 3].flatMap((r) => [0, 1, 2].map((c) => <Rect key={`${r}${c}`} x={160 + c * 22} y={90 + r * 20} width="12" height="10" rx="2" fill={(r + c) % 2 ? '#FFD76A' : '#4DEFFF'} opacity={0.85} />))}
      <Rect x="90" y="110" width="50" height="64" rx="3" fill="#0F2F5C" /><Rect x="236" y="100" width="56" height="74" rx="3" fill="#0F2F5C" />
      {[0, 1, 2].map((r) => <Rect key={r} x={100} y={120 + r * 16} width="10" height="8" rx="1.5" fill="#FFD76A" opacity={0.7} />)}
      {[0, 1, 2, 3].map((r) => <Rect key={r} x={246} y={112 + r * 15} width="10" height="8" rx="1.5" fill="#4DEFFF" opacity={0.7} />)}
      <Rect x="0" y="172" width="360" height="18" fill="#061833" />
    </Svg>
  );
}
/** Three-step schematic strip. */
export function Steps({ labels, colors = ['#8B5CF6', '#FFB020', '#8B5CF6'] }: { labels: string[]; colors?: string[] }) {
  return (
    <Svg width="100%" height={150} viewBox="0 0 340 150">
      {labels.map((t, i) => (
        <G key={i}>
          <Rect x={8 + i * 112} y={8} width={104} height={110} rx={14} fill="rgba(255,255,255,0.05)" stroke="rgba(160,200,235,0.25)" />
          <Rect x={18 + i * 112} y={84} width={84} height={12} rx={4} fill="#1AA6C8" />
          <Rect x={18 + i * 112} y={96} width={5} height={18} fill="#5B7E9E" /><Rect x={97 + i * 112} y={96} width={5} height={18} fill="#5B7E9E" />
          <Circle cx={32 + i * 112} cy={64} r={9} fill="#FFD7B5" />
          <Rect x={44 + i * 112} y={i === 1 ? 52 : 62} width={52} height={i === 1 ? 30 : 20} rx={9} fill={colors[i]} transform={i === 1 ? `rotate(-18 ${70 + i * 112} 67)` : undefined} />
          <Circle cx={20 + i * 112} cy={22} r={9} fill="#00E5FF" /><St x={20 + i * 112} y={26} fontSize="11" fontWeight="bold" fill="#032030" textAnchor="middle">{String(i + 1)}</St>
          <St x={60 + i * 112} y={138} fontSize="10.5" fill="#8FB0CC" textAnchor="middle">{t}</St>
        </G>
      ))}
    </Svg>
  );
}
/** Hand-hygiene schematic: hand, soap drops, 20 s timer. */
export function Hands() {
  return (
    <Svg width="100%" height={150} viewBox="0 0 340 150">
      <Rect x="8" y="8" width="324" height="110" rx="14" fill="rgba(255,255,255,0.05)" stroke="rgba(160,200,235,0.25)" />
      <Path d="M70 100 L70 52 Q70 44 78 44 Q86 44 86 52 L86 40 Q86 32 94 32 Q102 32 102 40 L102 38 Q102 30 110 30 Q118 30 118 38 L118 44 Q118 36 126 36 Q134 36 134 44 L134 78 Q134 100 112 104 Z" fill="#FFD7B5" />
      {[[150, 48], [164, 70], [146, 88]].map(([x, y], i) => <Circle key={i} cx={x} cy={y} r={7 - i} fill="#4DEFFF" opacity={0.8} />)}
      <Circle cx="250" cy="62" r="38" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="8" />
      <Path d="M250 24 A38 38 0 1 1 212 62" stroke="#00E5FF" strokeWidth="8" fill="none" strokeLinecap="round" />
      <St x="250" y="68" fontSize="20" fontWeight="bold" fill="#E8F4FF" textAnchor="middle">Clean</St>
      <St x="170" y="138" fontSize="10.5" fill="#8FB0CC" textAnchor="middle">Wet, soap, rub all surfaces, rinse, dry</St>
    </Svg>
  );
}
