import React from 'react';
import { Modal, Pressable, ScrollView, Text, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import { initials, useProfileOptional } from '../state/ProfileContext';
import { useShellCounts } from '../state/useShellCounts';
import { SHELL, COLORS } from '../theme';

type Target = { tab: string } | { stack: string };
const MENU: { label: string; target: Target; key: string }[] = [
  { label: 'Home', target: { tab: 'Home' }, key: 'Home' },
  { label: 'Learning Path', target: { tab: 'Learn' }, key: 'Learn' },
  { label: 'Levels & Courses', target: { stack: 'Specialties' }, key: 'Specialties' },
  { label: 'Exams & Quizzes', target: { tab: 'Quizzes' }, key: 'Quizzes' },
  { label: 'Clinical Cases', target: { stack: 'ClinicalCases' }, key: 'ClinicalCases' },
  { label: 'Simulation Lab', target: { stack: 'SimulationLab' }, key: 'SimulationLab' },
  { label: 'Study Plan', target: { stack: 'StudyPlan' }, key: 'StudyPlan' },
  { label: 'Store', target: { stack: 'Store' }, key: 'Store' },
  { label: 'Forum', target: { stack: 'Forum' }, key: 'Forum' },
  { label: 'Doctor Channels', target: { stack: 'DoctorChannels' }, key: 'DoctorChannels' },
  { label: 'Challenges', target: { stack: 'Challenges' }, key: 'Challenges' },
  { label: 'Community', target: { stack: 'Community' }, key: 'Community' },
  { label: 'Library & Resources', target: { stack: 'Library' }, key: 'Library' },
  { label: 'Messages', target: { stack: 'Messages' }, key: 'Messages' },
  { label: 'Notifications', target: { stack: 'Notifications' }, key: 'Notifications' },
  { label: 'Settings', target: { stack: 'Settings' }, key: 'Settings' },
];

export const SHELL_LABEL: Record<string, string> = Object.fromEntries(MENU.map((m) => [m.key, m.label]));

interface Props {
  open: boolean;
  onClose: () => void;
  navigation?: { navigate: (name: string, params?: object) => void };
  current?: string;
}

/** Opaque slide-in menu. Hidden until the menu button is tapped; closes on selection or a tap outside. */
export default function SideDrawer({ open, onClose, navigation, current }: Props) {
  const { height } = useWindowDimensions();
  const { profile, signOut } = useProfileOptional();
  const { unread } = useShellCounts();
  const name = profile?.name ?? 'Guest';
  const go = (t: Target, key: string) => {
    onClose();
    if (!navigation) return;
    if ('tab' in t) navigation.navigate('Main', { screen: t.tab });
    else if (key !== current) navigation.navigate(t.stack);
  };
  return (
    <Modal visible={open} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent accessibilityViewIsModal>
      <View style={{ flex: 1, flexDirection: 'row' }}>
        <View style={{ width: '78%', maxWidth: 320, backgroundColor: SHELL.drawerBg, borderRightWidth: 1, borderRightColor: SHELL.drawerBorder, paddingTop: 24 }}>
          <View style={{ paddingHorizontal: 18, paddingBottom: 6 }}>
            <Text style={{ color: COLORS.white, fontSize: 20, fontWeight: '800' }}>NurseVerse V3</Text>
            <Text style={{ color: COLORS.mutedDark, fontSize: 11, letterSpacing: 1 }}>GLOBAL NURSING EDUCATION</Text>
          </View>
          <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 8 }}>
            {MENU.map((m) => {
              const active = m.key === current;
              return (
                <TouchableOpacity
                  key={m.label}
                  onPress={() => go(m.target, m.key)}
                  accessibilityRole="button"
                  accessibilityLabel={m.label}
                  accessibilityState={{ selected: active }}
                  style={{
                    minHeight: 44, flexDirection: 'row', alignItems: 'center', paddingVertical: 8, paddingHorizontal: 18,
                    backgroundColor: active ? SHELL.accentSoft : 'transparent',
                  }}
                >
                  <Text style={{ flex: 1, color: active ? SHELL.accent : SHELL.text, fontSize: 15, fontWeight: active ? '700' : '500' }}>{m.label}</Text>
                  {m.label === 'Notifications' && unread > 0 ? (
                    <View style={{ minWidth: 24, height: 24, borderRadius: 12, backgroundColor: SHELL.badge, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 }}>
                      <Text style={{ color: COLORS.white, fontSize: 12, fontWeight: '700' }}>{unread > 99 ? '99+' : unread}</Text>
                    </View>
                  ) : null}
                </TouchableOpacity>
              );
            })}
          </ScrollView>
          <View style={{ borderTopWidth: 1, borderTopColor: SHELL.drawerDivider, paddingHorizontal: 14, paddingVertical: 8, maxHeight: height * 0.3 }}>
            <TouchableOpacity
              onPress={() => { onClose(); navigation?.navigate('Profile'); }}
              accessibilityRole="button"
              accessibilityLabel="Profile"
              style={{ minHeight: 44, flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}
            >
              <View style={{ width: 34, height: 34, borderRadius: 17, borderWidth: 2, borderColor: SHELL.accent, backgroundColor: COLORS.surface3, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: COLORS.white, fontWeight: '700' }}>{initials(name)}</Text>
              </View>
              <View style={{ marginLeft: 10, flex: 1 }}>
                <Text style={{ color: COLORS.white, fontWeight: '700' }} numberOfLines={1}>{name}</Text>
                <Text style={{ color: SHELL.muted, fontSize: 12 }} numberOfLines={1}>{profile?.role ?? 'Local profile'}</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => { onClose(); signOut(); navigation?.navigate('SignIn'); }}
              accessibilityRole="button"
              accessibilityLabel="Log Out"
              style={{ minHeight: 44, justifyContent: 'center', paddingVertical: 4 }}
            >
              <Text style={{ color: SHELL.logout, fontSize: 15, fontWeight: '600' }}>Log Out</Text>
            </TouchableOpacity>
          </View>
        </View>
        <Pressable style={{ flex: 1, backgroundColor: SHELL.scrim }} onPress={onClose} accessibilityRole="button" accessibilityLabel="Close menu" />
      </View>
    </Modal>
  );
}
