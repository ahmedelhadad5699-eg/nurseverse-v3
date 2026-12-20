/**
 * Public certificate view — Phase 7I.
 *
 * This is the page an employer opens with no account: a link of the form
 * `#/verify/NV-XXXX-XXXX` renders the certificate exactly as it was issued, with
 * the requirement it was judged against, the evidence behind it, its issued date,
 * and its limits stated on the page. It reads one record and offers no controls,
 * because a verification page that can be edited is not a verification.
 */
import React, { useEffect, useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import ScreenShell from '../components/ScreenShell';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../theme';
import {
  certificateView,
  parseVerifyHash,
  type Certificate,
  type CertificateView,
} from '../engine/certificate';
import { fetchCertificate } from '../certificates/remote';

type ScreenProps = NativeStackScreenProps<RootStackParamList, 'PublicCertificate'>;
type Props = { navigation?: ScreenProps['navigation']; route?: ScreenProps['route'] };

function hashFromLocation(): string {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return '';
  return window.location.hash ?? '';
}

export default function PublicCertificateScreen({ navigation, route }: Props) {
  const routeId = (route?.params as { publicId?: string } | undefined)?.publicId;
  const [publicId, setPublicId] = useState<string | null>(routeId ?? null);
  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fromHash = parseVerifyHash(hashFromLocation());
    if (fromHash && fromHash !== publicId) setPublicId(fromHash);
    if (!routeId && !fromHash) setLoading(false);
  }, [publicId, routeId]);

  useEffect(() => {
    let cancelled = false;
    if (!publicId) {
      setLoading(false);
      return () => {
        cancelled = true;
      };
    }
    setLoading(true);
    void fetchCertificate(publicId).then((found) => {
      if (cancelled) return;
      setCertificate(found);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [publicId]);

  const view: CertificateView | null = certificate ? certificateView(certificate) : null;

  return (
    <ScreenShell
      title="Certificate"
      subtitle="Public record — no account needed to check it"
      showBack
      onBack={() => navigation?.goBack()}
    >
      {!publicId ? (
        <View style={styles.card}>
          <Text style={styles.title} accessibilityRole="header">
            No certificate in this address
          </Text>
          <Text style={styles.small}>
            A verification link looks like .../#/verify/NV-XXXX-XXXX. Ask the holder for the full
            link from their certificate.
          </Text>
        </View>
      ) : loading ? (
        <View style={styles.card}>
          <Text style={styles.small}>Reading the record…</Text>
        </View>
      ) : !view ? (
        <View style={styles.card}>
          <Text style={styles.title} accessibilityRole="header">
            No certificate with that id
          </Text>
          <Text style={styles.small}>
            {publicId} is not in the register. A certificate that cannot be found is not a
            certificate — treat the document as unverified.
          </Text>
        </View>
      ) : (
        <>
          <View style={styles.card}>
            <Text style={styles.kicker}>NURSEVERSE · PLATFORM-ISSUED</Text>
            <Text style={styles.title} accessibilityRole="header">
              {view.headline}
            </Text>
            <Text style={styles.mono}>{view.publicId}</Text>
            <Text style={styles.small}>Issued {view.issuedAt}</Text>
            <Text style={styles.small}>Learner id {view.learnerId}</Text>
            <Text style={styles.small}>{view.definition}</Text>
            <Text style={styles.status} accessibilityLiveRegion="polite">
              {view.statusNote}
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>What was required, and what was recorded</Text>
            {view.rows.map((row) => (
              <View key={row.label} style={styles.row}>
                <Text style={styles.rowLabel}>{row.label}</Text>
                <Text style={styles.small}>{row.value}</Text>
              </View>
            ))}
            <Text style={styles.small}>
              {view.evidenceCount} recorded {view.evidenceCount === 1 ? 'result' : 'results'} back
              this certificate. The record keeps the evidence it was judged on, not a later score.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>What this document is not</Text>
            <Text style={styles.small}>{view.disclaimer}</Text>
          </View>
        </>
      )}
    </ScreenShell>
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
  kicker: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    letterSpacing: 1,
    marginBottom: SPACING.sm,
  },
  cardTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    marginBottom: SPACING.sm,
  },
  title: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '700',
    marginBottom: SPACING.xs,
  },
  mono: {
    color: COLORS.cyanSoft,
    fontSize: FONT_SIZE.sm,
    letterSpacing: 1,
    marginVertical: SPACING.xs,
  },
  small: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, marginTop: SPACING.xs },
  status: { color: COLORS.warning, fontSize: FONT_SIZE.sm, marginTop: SPACING.sm, lineHeight: 20 },
  row: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.sm,
    marginTop: SPACING.sm,
  },
  rowLabel: { color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '600' },
});
