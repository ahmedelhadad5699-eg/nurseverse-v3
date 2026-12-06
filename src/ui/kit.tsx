import React from 'react';
import { Image, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

/** Design tokens for the native UI. One scale for space, type, radius. */
export const UI = {
  bg: '#04101F', surface: '#0A1B2E', surface2: '#0E2438', line: 'rgba(127,168,201,0.22)',
  cyan: '#00E5FF', cyanDim: 'rgba(0,229,255,0.12)', text: '#E8F4FF', muted: '#8FB0CC',
  ok: '#22C55E', okDim: 'rgba(34,197,94,0.15)', bad: '#FF4D6D', badDim: 'rgba(255,77,109,0.15)', warn: '#FFB020',
  s: { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 }, r: { sm: 10, md: 16, lg: 22, pill: 999 },
  t: { h1: 26, h2: 20, h3: 16, body: 14, small: 12 },
};
const LOGO = require('../../assets/brand/logo.png');
type IconName = React.ComponentProps<typeof Ionicons>['name'];

export function Logo({ h = 34 }: { h?: number }) {
  return <Image source={LOGO} style={{ height: h, width: h * 1.9 }} resizeMode="contain" accessibilityLabel="NurseVerse V3" />;
}
export function Header({ title, left = 'menu', right }: { title?: string; left?: IconName; right?: IconName }) {
  return (
    <View style={k.header}>
      <View style={k.hbtn}><Ionicons name={left} size={24} color={UI.text} /></View>
      {title ? <Text style={k.htitle} numberOfLines={1}>{title}</Text> : <Logo h={44} />}
      <View style={{ flex: 1 }} />
      {right ? <View style={k.hbtn}><Ionicons name={right} size={22} color={UI.text} /></View> : null}
    </View>
  );
}
export function Card({ children, style, accent }: { children: React.ReactNode; style?: ViewStyle; accent?: boolean }) {
  return <View style={[k.card, accent && { borderColor: 'rgba(0,229,255,0.5)' }, style]}>{children}</View>;
}
export function Button({ label, kind = 'primary', icon, style, onPress, disabled }: { label: string; kind?: 'primary' | 'ghost'; icon?: IconName; style?: ViewStyle; onPress?: () => void; disabled?: boolean }) {
  const p = kind === 'primary';
  return (
    <Pressable onPress={onPress} disabled={disabled || !onPress} accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled: disabled || !onPress }} style={({ pressed }) => [k.btn, p ? { backgroundColor: UI.cyan } : { borderWidth: 1, borderColor: UI.line }, pressed && { opacity: 0.8 }, (disabled || !onPress) && { opacity: 0.5 }, style]}>
      {icon ? <Ionicons name={icon} size={20} color={p ? '#032030' : UI.text} /> : null}
      <Text style={[k.btnT, { color: p ? '#032030' : UI.text }]}>{label}</Text>
    </Pressable>
  );
}
export function Field({ icon, placeholder, secure }: { icon: IconName; placeholder: string; secure?: boolean }) {
  return (
    <View style={k.field}>
      <Ionicons name={icon} size={20} color={UI.muted} />
      <Text style={{ color: UI.muted, fontSize: UI.t.body, flex: 1 }}>{placeholder}</Text>
      {secure ? <Ionicons name="eye-off-outline" size={20} color={UI.muted} /> : null}
    </View>
  );
}
export function Chip({ label, on }: { label: string; on?: boolean }) {
  return <View style={[k.chip, on && { backgroundColor: UI.cyanDim, borderColor: UI.cyan }]}><Text style={{ color: on ? UI.cyan : UI.muted, fontSize: UI.t.small, fontWeight: '600' }}>{label}</Text></View>;
}
export function ListRow({ icon, title, sub, right, tint = UI.cyan }: { icon: IconName; title: string; sub?: string; right?: string; tint?: string }) {
  return (
    <View style={k.row}>
      <View style={[k.rowIcon, { backgroundColor: UI.cyanDim }]}><Ionicons name={icon} size={20} color={tint} /></View>
      <View style={{ flex: 1 }}>
        <Text style={{ color: UI.text, fontSize: UI.t.h3, fontWeight: '600' }} numberOfLines={1}>{title}</Text>
        {sub ? <Text style={{ color: UI.muted, fontSize: UI.t.small, marginTop: 2 }} numberOfLines={1}>{sub}</Text> : null}
      </View>
      {right ? <Text style={{ color: UI.muted, fontSize: UI.t.small }}>{right}</Text> : <Ionicons name="chevron-forward" size={18} color={UI.muted} />}
    </View>
  );
}
export function Bar({ pct, color = UI.cyan, h = 8 }: { pct: number; color?: string; h?: number }) {
  return <View style={{ height: h, borderRadius: h, backgroundColor: UI.surface2, overflow: 'hidden', flex: 1 }}><View style={{ width: `${pct}%`, height: h, borderRadius: h, backgroundColor: color }} /></View>;
}
export function Avatar({ initials }: { initials: string }) {
  return <View style={k.avatar}><Text style={{ color: UI.cyan, fontWeight: '800', fontSize: 16 }} numberOfLines={1}>{initials}</Text></View>;
}
export function TabBar({ active }: { active: string }) {
  const tabs: [string, IconName, IconName][] = [['Home', 'home', 'home-outline'], ['Learn', 'book', 'book-outline'], ['Quizzes', 'help-circle', 'help-circle-outline'], ['Cards', 'albums', 'albums-outline'], ['More', 'grid', 'grid-outline']];
  return (
    <View style={k.tabs}>
      {tabs.map(([n, on, off]) => (
        <View key={n} style={k.tab}>
          <Ionicons name={n === active ? on : off} size={24} color={n === active ? UI.cyan : UI.muted} />
          <Text style={{ fontSize: 11, marginTop: 2, color: n === active ? UI.cyan : UI.muted, fontWeight: n === active ? '700' : '500' }}>{n}</Text>
        </View>
      ))}
    </View>
  );
}
export const H = ({ children }: { children: React.ReactNode }) => <Text style={{ color: UI.text, fontSize: UI.t.h2, fontWeight: '700', marginBottom: UI.s.sm }}>{children}</Text>;
export const P = ({ children, c }: { children: React.ReactNode; c?: string }) => <Text style={{ color: c ?? UI.muted, fontSize: UI.t.body, lineHeight: 20 }}>{children}</Text>;

const k = StyleSheet.create({
  header: { height: 56, flexDirection: 'row', alignItems: 'center', paddingHorizontal: UI.s.sm, backgroundColor: UI.bg, borderBottomWidth: 1, borderBottomColor: UI.line },
  hbtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  htitle: { color: UI.text, fontSize: UI.t.h3, fontWeight: '700', marginLeft: 4 },
  card: { backgroundColor: UI.surface, borderRadius: UI.r.lg, borderWidth: 1, borderColor: UI.line, padding: UI.s.lg },
  btn: { height: 52, borderRadius: UI.r.md, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  btnT: { fontSize: UI.t.h3, fontWeight: '700' },
  field: { height: 52, borderRadius: UI.r.md, borderWidth: 1, borderColor: UI.line, backgroundColor: UI.surface, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: UI.s.lg },
  chip: { paddingHorizontal: 14, height: 34, borderRadius: UI.r.pill, borderWidth: 1, borderColor: UI.line, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12 },
  rowIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  avatar: { width: 48, height: 48, borderRadius: 24, borderWidth: 2, borderColor: UI.cyan, backgroundColor: UI.surface2, alignItems: 'center', justifyContent: 'center' },
  tabs: { height: 64, flexDirection: 'row', backgroundColor: UI.surface, borderTopWidth: 1, borderTopColor: UI.line },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
