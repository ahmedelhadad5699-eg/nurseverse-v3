/**
 * NurseVerse V3 — study-reminder card (Phase 22).
 *
 * One honest surface for the local reminder worker, used in Settings
 * and on the Study Plan: real permission state, the real next
 * reminder moment, an explicit "Enable notifications" tap (the only
 * place permission is requested), and a test reminder that really
 * fires through the same path as the daily one. Copy states the
 * local-only limit plainly: no push server, so reminders show while
 * NurseVerse is open on this device. English first, Arabic underneath,
 * identity tokens only.
 */

import React, { useCallback, useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, cyanAlpha, whiteAlpha } from '../theme';
import { loadSettings, type AppSettings } from '../state/settings';
import { reminderStatusText, type ReminderPermission } from './studyReminders';
import {
  loadLastFiredDay,
  reminderPermission,
  requestReminderPermission,
  showStudyReminder,
} from './reminderWorker';

interface ReminderCardProps {
  /** Settings snapshot from the host screen, when it already has one. */
  settings?: AppSettings;
  compact?: boolean;
}

export default function ReminderCard({ settings: hostSettings, compact }: ReminderCardProps) {
  const [settings, setSettings] = useState<AppSettings | null>(hostSettings ?? null);
  const [permission, setPermission] = useState<ReminderPermission>(() => reminderPermission());
  const [lastFired, setLastFired] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(async () => {
    const [loaded, fired] = await Promise.all([loadSettings(), loadLastFiredDay()]);
    setSettings(hostSettings ?? loaded);
    setLastFired(fired);
    setPermission(reminderPermission());
  }, [hostSettings]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  if (!settings) return null;
  const status = reminderStatusText(settings, permission, new Date(), lastFired);
  const armed = settings.notificationsEnabled && settings.dailyReminderEnabled;

  const enable = async () => {
    setBusy(true);
    setMessage(null);
    const result = await requestReminderPermission();
    setPermission(result);
    setBusy(false);
    setMessage(
      result === 'granted'
        ? 'Notifications allowed. Your daily reminder is armed on this device.'
        : result === 'denied'
          ? 'Permission was blocked. Allow notifications for NurseVerse in your browser settings, then come back.'
          : 'Permission was not granted, so no system reminder will be shown.',
    );
  };

  const test = async () => {
    setBusy(true);
    const shown = await showStudyReminder();
    setBusy(false);
    setMessage(
      shown
        ? 'Test reminder sent — check your notifications.'
        : 'The test reminder could not be shown. Check the permission state above.',
    );
  };

  return (
    <View
      style={{
        borderRadius: 18,
        borderWidth: 1,
        borderColor: cyanAlpha(0.32),
        backgroundColor: whiteAlpha(0.045),
        padding: compact ? 12 : 14,
        gap: 8,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Ionicons
          name={permission === 'granted' && armed ? 'notifications' : 'notifications-outline'}
          size={20}
          color={COLORS.cyan}
          accessible={false}
          importantForAccessibility="no-hide-descendants"
        />
        <Text
          accessibilityRole="header"
          style={{ color: COLORS.text, fontSize: 15, fontWeight: '800', flex: 1 }}
        >
          Study reminders
        </Text>
        <Text style={{ color: COLORS.muted, fontSize: 12, fontWeight: '700' }}>
          {permission === 'granted' && armed ? 'ON' : 'OFF'}
        </Text>
      </View>
      <Text style={{ color: COLORS.textSoft, fontSize: 13, lineHeight: 19 }}>{status.en}</Text>
      <Text
        style={{
          color: COLORS.muted,
          fontSize: 12.5,
          lineHeight: 19,
          textAlign: 'right',
          writingDirection: 'rtl',
        }}
      >
        {status.ar}
      </Text>
      <Text style={{ color: COLORS.mutedDark, fontSize: 11.5, lineHeight: 16 }}>
        Local only: NurseVerse has no push server, so the reminder shows while the app is open on
        this device — it cannot wake a closed app.
      </Text>
      {armed && permission === 'default' ? (
        <Pressable
          onPress={() => void enable()}
          disabled={busy}
          accessibilityRole="button"
          accessibilityLabel="Enable notifications for study reminders"
          accessibilityState={{ disabled: busy, busy }}
          style={({ pressed }) => ({
            minHeight: 48,
            borderRadius: 14,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: COLORS.cyan,
            opacity: pressed || busy ? 0.82 : 1,
          })}
        >
          <Text style={{ color: COLORS.onCyan, fontSize: 14, fontWeight: '800' }}>
            Enable notifications
          </Text>
        </Pressable>
      ) : null}
      {armed && permission === 'granted' ? (
        <Pressable
          onPress={() => void test()}
          disabled={busy}
          accessibilityRole="button"
          accessibilityLabel="Send a test study reminder now"
          accessibilityState={{ disabled: busy, busy }}
          style={({ pressed }) => ({
            minHeight: 48,
            borderRadius: 14,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1,
            borderColor: cyanAlpha(0.5),
            backgroundColor: COLORS.cyanDim,
            opacity: pressed || busy ? 0.82 : 1,
          })}
        >
          <Text style={{ color: COLORS.cyan, fontSize: 14, fontWeight: '800' }}>
            Send a test reminder
          </Text>
        </Pressable>
      ) : null}
      {message ? (
        <Text
          accessibilityLiveRegion="polite"
          style={{ color: COLORS.textSoft, fontSize: 12.5, lineHeight: 18 }}
        >
          {message}
        </Text>
      ) : null}
    </View>
  );
}
