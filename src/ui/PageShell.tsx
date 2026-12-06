import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import SideDrawer from '../components/SideDrawer';
import { Screen, UI } from './kit2';
import { COLORS } from '../theme';

const hb = { width: 44, height: 44, borderRadius: 14, backgroundColor: COLORS.glass2, borderWidth: 1, borderColor: UI.line, alignItems: 'center', justifyContent: 'center' } as const;

/** v5 page: menu button, title, optional right action, optional subtitle, scrolling body, side drawer. */
export default function PageShell({
  title,
  subtitle,
  navigation,
  current,
  back,
  right,
  children,
}: {
  title: string;
  subtitle?: string;
  navigation?: unknown;
  current?: string;
  back?: boolean;
  right?: { icon: keyof typeof Ionicons.glyphMap; label: string; onPress: () => void };
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const nav = navigation as { goBack?: () => void } | undefined;
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 28 }} showsVerticalScrollIndicator={false}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          {back ? (
            <Pressable onPress={() => nav?.goBack?.()} accessibilityRole="button" accessibilityLabel="Back" style={hb}><Ionicons name="chevron-back" size={22} color={UI.text} /></Pressable>
          ) : (
            <Pressable onPress={() => setOpen(true)} accessibilityRole="button" accessibilityLabel="Open menu" style={hb}><Ionicons name="menu" size={22} color={UI.text} /></Pressable>
          )}
          <Text style={{ color: UI.text, fontSize: 21, fontWeight: '800', flex: 1 }} numberOfLines={2} accessibilityRole="header">{title}</Text>
          {right ? (
            <Pressable onPress={right.onPress} accessibilityRole="button" accessibilityLabel={right.label} style={hb}><Ionicons name={right.icon} size={20} color={UI.text} /></Pressable>
          ) : null}
        </View>
        {subtitle ? <Text style={{ color: UI.muted, fontSize: 13.5, lineHeight: 20, marginTop: 10 }}>{subtitle}</Text> : null}
        <View style={{ marginTop: 14 }}>{children}</View>
      </ScrollView>
      <SideDrawer open={open} onClose={() => setOpen(false)} navigation={navigation as never} current={(current ?? title) as never} />
    </Screen>
  );
}

/** v5 frame for a self-scrolling body: header row + drawer, body fills the rest. */
export function DetailFrame({
  title,
  navigation,
  current,
  children,
}: {
  title: string;
  navigation?: unknown;
  current?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, paddingBottom: 6 }}>
        <Pressable onPress={() => setOpen(true)} accessibilityRole="button" accessibilityLabel="Open menu" style={hb}><Ionicons name="menu" size={22} color={UI.text} /></Pressable>
        <Text style={{ color: UI.muted, fontSize: 14, fontWeight: '700', flex: 1 }} numberOfLines={1}>{`NurseVerse · ${title}`}</Text>
      </View>
      <View style={{ flex: 1 }}>{children}</View>
      <SideDrawer open={open} onClose={() => setOpen(false)} navigation={navigation as never} current={(current ?? title) as never} />
    </Screen>
  );
}
