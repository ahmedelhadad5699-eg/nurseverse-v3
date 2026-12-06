import React from 'react';
import { Image, Pressable, StyleSheet, Text, TextInput, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Circle, Defs, LinearGradient as SG, Path, Stop } from 'react-native-svg';
import Ionicons from '@expo/vector-icons/Ionicons';
import { UI } from './kit';
import { COLORS, CATEGORY, ART, cyanAlpha, whiteAlpha, GRADIENTS, blackAlpha } from '../theme';

export { UI };
type IconName = React.ComponentProps<typeof Ionicons>['name'];
const LOGO = require('../../assets/brand/logo.png');

export function Screen({ children }: { children: React.ReactNode }) {
  return (
    <LinearGradient colors={[...GRADIENTS.screen]} style={{ flex: 1 }}>
      <View accessible={false} importantForAccessibility="no-hide-descendants" style={{ position: 'absolute', top: -90, right: -70, width: 260, height: 260, borderRadius: 130, backgroundColor: cyanAlpha(0.10) }} />
      <View accessible={false} importantForAccessibility="no-hide-descendants" style={{ position: 'absolute', top: 260, left: -120, width: 240, height: 240, borderRadius: 120, backgroundColor: cyanAlpha(0.07) }} />
      {children}
    </LinearGradient>
  );
}
export function Logo({ h = 40 }: { h?: number }) {
  return <Image source={LOGO} style={{ height: h, width: h * 1.33 }} resizeMode="contain" accessibilityRole="image" accessibilityLabel="NurseVerse V3" />;
}
export function Top({ title, left = 'menu', right, logo }: { title?: string; left?: IconName; right?: IconName; logo?: boolean }) {
  return (
    <View style={s.top}>
      <View style={s.glassBtn} accessible={false} importantForAccessibility="no-hide-descendants"><Ionicons name={left} size={22} color={UI.text} /></View>
      {logo ? <Logo h={40} /> : <Text style={s.topT} accessibilityRole="header">{title}</Text>}
      <View style={{ flex: 1 }} />
      {right ? <View style={s.glassBtn} accessible={false} importantForAccessibility="no-hide-descendants"><Ionicons name={right} size={20} color={UI.text} /></View> : null}
    </View>
  );
}
export function Glass({ children, style, glow }: { children: React.ReactNode; style?: ViewStyle; glow?: boolean }) {
  return <View style={[s.glass, glow && s.glow, style]}>{children}</View>;
}
export function Hero({ children, colors = [...GRADIENTS.hero] as string[], style }: { children: React.ReactNode; colors?: string[]; style?: ViewStyle }) {
  return (
    <LinearGradient colors={colors as [string, string, ...string[]]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[s.hero, style]}>
      {/* Soft circles fill the card; the ECG line is pinned to a short band at the
          bottom edge so it never stretches across the text of a tall card. */}
      <Svg width="100%" height="100%" style={StyleSheet.absoluteFill} accessible={false} importantForAccessibility="no-hide-descendants" viewBox="0 0 340 200" preserveAspectRatio="xMaxYMax slice">
        <Circle cx="300" cy="30" r="90" fill={COLORS.dividerGlass} />
        <Circle cx="330" cy="170" r="60" fill={COLORS.cyanDim} />
      </Svg>
      <View pointerEvents="none" accessible={false} importantForAccessibility="no-hide-descendants" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 44 }}>
        <Svg width="100%" height="44" viewBox="0 0 340 44" preserveAspectRatio="none">
          <Path d="M0 36 L120 36 L138 22 L156 42 L174 10 L192 36 L340 36" stroke={cyanAlpha(0.28)} strokeWidth="2" fill="none" strokeLinejoin="round" />
        </Svg>
      </View>
      <View style={{ paddingBottom: 26 }}>{children}</View>
    </LinearGradient>
  );
}
export function CTA({ label, icon, trailing, ghost, onPress, disabled }: { label: string; icon?: IconName; trailing?: IconName; ghost?: boolean; onPress?: () => void; disabled?: boolean }) {
  if (ghost)
    return (
      <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled: !!disabled }} style={({ pressed }) => [s.cta, { borderWidth: 1, borderColor: UI.line, backgroundColor: COLORS.glass1 }, pressed && { opacity: 0.75 }, disabled && { opacity: 0.5 }]}>
        {icon ? <Ionicons name={icon} size={20} color={UI.text} /> : null}<Text style={[s.ctaT, { color: UI.text }]}>{label}</Text>{trailing ? <Ionicons name={trailing} size={20} color={UI.text} /> : null}
      </Pressable>
    );
  return (
    <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled: !!disabled }} style={({ pressed }) => [s.ctaShadow, pressed && { opacity: 0.85 }, disabled && { opacity: 0.5 }]}>
      <LinearGradient colors={[...GRADIENTS.cta]} style={s.cta}>
        {icon ? <Ionicons name={icon} size={20} color={COLORS.onCyan} /> : null}<Text style={[s.ctaT, { color: COLORS.onCyan }]}>{label}</Text>{trailing ? <Ionicons name={trailing} size={20} color={COLORS.onCyan} /> : null}
      </LinearGradient>
    </Pressable>
  );
}
/** Live text field in the v5 glass style. */
export function Input({ icon, value, onChangeText, placeholder, secure, onSubmitEditing, keyboardType, autoCapitalize, right }: {
  icon: IconName; value: string; onChangeText: (v: string) => void; placeholder: string; secure?: boolean;
  onSubmitEditing?: () => void; keyboardType?: 'default' | 'email-address'; autoCapitalize?: 'none' | 'words'; right?: React.ReactNode;
}) {
  return (
    <View style={s.field}>
      <Ionicons name={icon} size={20} color={UI.cyan} accessible={false} importantForAccessibility="no-hide-descendants" />
      <TextInput
        style={s.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={UI.muted}
        secureTextEntry={secure}
        onSubmitEditing={onSubmitEditing}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize ?? 'none'}
        autoCorrect={false}
        accessibilityLabel={placeholder}
      />
      {right}
    </View>
  );
}
export function Ring({ pct, size = 64, label }: { pct: number; size?: number; label?: string }) {
  const gid = 'rg' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const r = (size - 10) / 2; const c = 2 * Math.PI * r;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }} accessible accessibilityRole="progressbar" accessibilityLabel={label ? `${label}: ${pct}%` : `Progress ${pct}%`} accessibilityValue={{ min: 0, max: 100, now: Math.max(0, Math.min(100, pct)), text: `${pct}%` }}>
      <Svg width={size} height={size} style={StyleSheet.absoluteFill} accessible={false} importantForAccessibility="no-hide-descendants">
        <Defs><SG id={gid} x1="0" y1="0" x2="1" y2="1"><Stop offset="0" stopColor={GRADIENTS.ring[0]} /><Stop offset="1" stopColor={GRADIENTS.ring[1]} /></SG></Defs>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={COLORS.glass3} strokeWidth={6} fill="none" />
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={`url(#${gid})`} strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray={`${c * pct / 100} ${c}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      </Svg>
      <Text style={{ color: UI.text, fontWeight: '800', fontSize: size / 4 }}>{label ?? `${pct}%`}</Text>
    </View>
  );
}
export function Stat({ icon, value, label, tint }: { icon: IconName; value: string; label: string; tint: string }) {
  return (
    <Glass style={{ flex: 1, padding: 14 }}>
      <View accessible accessibilityLabel={`${label}: ${value}`}>
      <View style={{ width: 34, height: 34, borderRadius: 11, backgroundColor: tint + '26', alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}><Ionicons name={icon} size={19} color={tint} /></View>
      <Text style={{ color: UI.text, fontSize: 20, fontWeight: '800' }}>{value}</Text>
      <Text style={{ color: UI.muted, fontSize: 12, marginTop: 2 }}>{label}</Text>
      </View>
    </Glass>
  );
}
export function Tile({ icon, title, sub, c1, c2 }: { icon: IconName; title: string; sub: string; c1: string; c2: string }) {
  return (
    <Glass style={{ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14 }}>
      <LinearGradient colors={[c1, c2]} style={{ width: 46, height: 46, borderRadius: 15, alignItems: 'center', justifyContent: 'center' }}><Ionicons name={icon} size={23} color={COLORS.white} /></LinearGradient>
      <View style={{ flex: 1 }}><Text style={{ color: UI.text, fontSize: 16, fontWeight: '700' }} numberOfLines={1}>{title}</Text><Text style={{ color: UI.muted, fontSize: 12, marginTop: 2 }} numberOfLines={1}>{sub}</Text></View>
      <Ionicons name="chevron-forward" size={18} color={UI.muted} />
    </Glass>
  );
}
export function Pill({ label, on, icon }: { label: string; on?: boolean; icon?: IconName }) {
  return <View style={[s.pill, on && { backgroundColor: cyanAlpha(0.16), borderColor: UI.cyan }]}>{icon ? <Ionicons name={icon} size={14} color={on ? UI.cyan : UI.muted} /> : null}<Text style={{ color: on ? UI.cyan : UI.muted, fontSize: 12, fontWeight: '700' }}>{label}</Text></View>;
}
export function Tabs2({ active }: { active: string }) {
  const t: [string, IconName, IconName][] = [['Home', 'home', 'home-outline'], ['Learn', 'book', 'book-outline'], ['Quizzes', 'flash', 'flash-outline'], ['Cards', 'albums', 'albums-outline'], ['More', 'grid', 'grid-outline']];
  return (
    <View style={s.tabWrap}>
      <View style={s.tabs}>
        {t.map(([n, on, off]) => (
          <View key={n} style={s.tab}>
            <View style={n === active ? s.tabOn : undefined}><Ionicons name={n === active ? on : off} size={22} color={n === active ? COLORS.onCyan : UI.muted} /></View>
            <Text style={{ fontSize: 10.5, marginTop: 3, color: n === active ? UI.cyan : UI.muted, fontWeight: '700' }}>{n}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
const s = StyleSheet.create({
  top: { height: 60, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, gap: 10 },
  topT: { color: UI.text, fontSize: 20, fontWeight: '800' },
  glassBtn: { width: 44, height: 44, borderRadius: 14, backgroundColor: COLORS.glass2, borderWidth: 1, borderColor: UI.line, alignItems: 'center', justifyContent: 'center' },
  glass: { borderRadius: 22, backgroundColor: whiteAlpha(0.055), borderWidth: 1, borderColor: COLORS.borderGlass, padding: 16 },
  glow: { borderColor: cyanAlpha(0.45), boxShadow: `0 0 24px ${cyanAlpha(0.18)}` } as ViewStyle,
  hero: { borderRadius: 26, padding: 20, overflow: 'hidden', boxShadow: `0 12px 30px ${cyanAlpha(0.30)}` } as ViewStyle,
  cta: { height: 54, borderRadius: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  ctaShadow: { borderRadius: 18, boxShadow: `0 8px 22px ${cyanAlpha(0.30)}` } as ViewStyle,
  ctaT: { fontSize: 16, fontWeight: '800' },
  pill: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 12, minHeight: 44, borderRadius: 999, borderWidth: 1, borderColor: UI.line, backgroundColor: COLORS.glass1 },
  field: { height: 54, borderRadius: 16, borderWidth: 1, borderColor: cyanAlpha(0.45), backgroundColor: whiteAlpha(0.05), flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14 },
  input: { flex: 1, minWidth: 0, color: UI.text, fontSize: 15, paddingVertical: 0, outlineStyle: 'none' } as never,
  tabWrap: { paddingHorizontal: 14, paddingBottom: 10, paddingTop: 4 },
  tabs: { height: 66, flexDirection: 'row', borderRadius: 24, backgroundColor: COLORS.surface, borderWidth: 1, borderColor: UI.line },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabOn: { width: 44, height: 30, borderRadius: 15, backgroundColor: UI.cyan, alignItems: 'center', justifyContent: 'center' },
});

/** Mascot "Nova": a friendly heart with a stethoscope. Vector, drawn for NurseVerse. */
export function Mascot({ size = 96, mood = 'happy' }: { size?: number; mood?: 'happy' | 'cheer' }) {
  const gid = 'mb' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" accessible={false} importantForAccessibility="no-hide-descendants">
      <Defs><SG id={gid} x1="0" y1="0" x2="1" y2="1"><Stop offset="0" stopColor={ART.mascotCyan} /><Stop offset="1" stopColor={CATEGORY.blue} /></SG></Defs>
      <Circle cx="50" cy="92" r="26" fill={blackAlpha(0.25)} scaleY={0.2} />
      <Path d="M50 88 C10 62 8 28 30 20 C42 16 50 26 50 30 C50 26 58 16 70 20 C92 28 90 62 50 88 Z" fill={`url(#${gid})`} />
      <Path d="M30 30 C34 24 40 24 42 27" stroke={whiteAlpha(0.55)} strokeWidth="3" strokeLinecap="round" fill="none" />
      <Circle cx="39" cy="52" r="6" fill={COLORS.white} /><Circle cx="61" cy="52" r="6" fill={COLORS.white} />
      <Circle cx="40" cy="53" r="3" fill={ART.mascotInk} /><Circle cx="62" cy="53" r="3" fill={ART.mascotInk} />
      {mood === 'cheer'
        ? <Path d="M40 64 Q50 78 60 64 Z" fill={ART.mascotInk} />
        : <Path d="M40 64 Q50 73 60 64" stroke={ART.mascotInk} strokeWidth="3" strokeLinecap="round" fill="none" />}
      <Circle cx="31" cy="62" r="4" fill={ART.blush} /><Circle cx="69" cy="62" r="4" fill={ART.blush} />
      <Path d="M30 66 Q22 84 40 88" stroke={COLORS.text} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <Circle cx="41" cy="88" r="4" fill={COLORS.text} />
    </Svg>
  );
}
export function Badge({ icon, label, on, c1, c2 }: { icon: IconName; label: string; on?: boolean; c1: string; c2: string }) {
  return (
    <View style={{ alignItems: 'center', width: 76, gap: 6, opacity: on ? 1 : 0.45 }} accessible accessibilityLabel={`${label}${on ? ', earned' : ', locked'}`}>
      <LinearGradient colors={on ? [c1, c2] : [COLORS.surface3, COLORS.surface2]} style={{ width: 62, height: 62, borderRadius: 31, alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: on ? whiteAlpha(0.35) : whiteAlpha(0.08) }}>
        <Ionicons name={on ? icon : 'lock-closed'} size={26} color={COLORS.white} />
      </LinearGradient>
      <Text style={{ color: UI.text, fontSize: 11, fontWeight: '700', textAlign: 'center' }} numberOfLines={2}>{label}</Text>
    </View>
  );
}
export function Confetti() {
  const c = [COLORS.cyan, COLORS.warning, COLORS.danger, CATEGORY.violet, COLORS.success];
  const pts = Array.from({ length: 34 }, (_, i) => ({ x: (i * 53) % 370 + 8, y: (i * 97) % 300 + 10, r: (i * 37) % 360, c: c[i % 5], w: 6 + (i % 3) * 3 }));
  return (
    <Svg width="100%" height={320} accessible={false} importantForAccessibility="no-hide-descendants" style={{ position: 'absolute', top: 0, left: 0 }} viewBox="0 0 390 320">
      {pts.map((p, i) => <Path key={i} d={`M${p.x} ${p.y} l${p.w} ${p.w / 2}`} stroke={p.c} strokeWidth={4} strokeLinecap="round" transform={`rotate(${p.r} ${p.x} ${p.y})`} opacity={0.85} />)}
    </Svg>
  );
}
