/**
 * Share / invite card — Phase 22.
 *
 * Web Share API first, clipboard copy second, native share sheet last
 * (src/utils/shareInvite.ts). The link stays visible as selectable text
 * so manual copying always works, and the status line reports only what
 * actually happened. No referral reward or tracking is promised.
 */
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, FONT_SIZE, RADIUS, SPACING, TOUCH } from '../theme';
import {
  copyLink,
  invitePayload,
  shareOrCopy,
  shareResultMessage,
  type SharePayload,
} from '../utils/shareInvite';

interface Props {
  /** Defaults to the bilingual NurseVerse invite. */
  payload?: SharePayload;
  title?: string;
  titleAr?: string;
}

export default function ShareInviteCard({
  payload = invitePayload(),
  title = 'Invite a colleague',
  titleAr = 'ادعُ زميلاً أو زميلة',
}: Props) {
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const run = async (action: () => Promise<string>) => {
    setBusy(true);
    try {
      setStatus(await action());
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.ar}>{titleAr}</Text>
      <Text style={styles.small}>
        Share NurseVerse with another nurse or student. The link opens the app — there is no
        referral reward or tracking attached to it.
      </Text>
      <Text style={styles.ar}>
        شارك NurseVerse مع ممرض أو طالب آخر. الرابط يفتح التطبيق — ولا توجد مكافأة إحالة أو تتبّع
        مرتبط به.
      </Text>
      <Text style={styles.link} selectable>
        {payload.url}
      </Text>
      <View style={styles.actions}>
        <Pressable
          style={[styles.button, busy && styles.buttonDisabled]}
          disabled={busy}
          onPress={() => void run(async () => shareResultMessage(await shareOrCopy(payload)))}
          accessibilityRole="button"
          accessibilityLabel="Share invite"
          accessibilityState={{ disabled: busy }}
        >
          <Text style={styles.buttonText}>Share invite · مشاركة الدعوة</Text>
        </Pressable>
        <Pressable
          style={[styles.button, styles.buttonGhost, busy && styles.buttonDisabled]}
          disabled={busy}
          onPress={() => void run(async () => shareResultMessage(await copyLink(payload.url)))}
          accessibilityRole="button"
          accessibilityLabel="Copy invite link"
          accessibilityState={{ disabled: busy }}
        >
          <Text style={styles.buttonGhostText}>Copy link · نسخ الرابط</Text>
        </Pressable>
      </View>
      {status ? (
        <Text style={styles.status} accessibilityLiveRegion="polite">
          {status}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700' },
  ar: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.xxs,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  small: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, marginTop: SPACING.sm },
  link: { color: COLORS.cyanSoft, fontSize: FONT_SIZE.xs, marginTop: SPACING.sm },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginTop: SPACING.sm },
  button: {
    minHeight: TOUCH.min,
    justifyContent: 'center',
    backgroundColor: COLORS.cyan,
    borderRadius: RADIUS.md,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    alignItems: 'center',
  },
  buttonGhost: { backgroundColor: 'transparent', borderWidth: 1, borderColor: COLORS.cyan },
  buttonDisabled: { opacity: 0.5 },
  buttonText: { color: COLORS.onCyan, fontWeight: '700', fontSize: FONT_SIZE.sm },
  buttonGhostText: { color: COLORS.cyan, fontWeight: '700', fontSize: FONT_SIZE.sm },
  status: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, marginTop: SPACING.sm, lineHeight: 19 },
});
