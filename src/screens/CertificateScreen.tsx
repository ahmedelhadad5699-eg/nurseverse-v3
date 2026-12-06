/**
 * Certificates — Phase 7I.
 *
 * The learner's side: what the certificate requires, exactly what is still
 * missing, and — once it is earned — the record itself with the address anyone
 * can check it at.
 *
 * Two rules the screen cannot break:
 *   * It cannot issue on unmet requirements. `issueCertificate` refuses and this
 *     screen shows the refusal as the list of what is missing.
 *   * It cannot issue without an account. A certificate only the holder can see
 *     is a screenshot; the record has to resolve for someone else, so issuing
 *     needs the signed-in learner whose id goes on it.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import ScreenShell from '../components/ScreenShell';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../theme';
import { loadEvidence } from '../state/evidence';
import type { EvidenceRecord } from '../engine/evidence';
import { buildPassport } from '../engine/passport';
import { useProfileOptional } from '../state/ProfileContext';
import {
  checkRequirements,
  issueCertificate,
  verifyUrl,
  type Certificate,
  type CertificateDefinition,
} from '../engine/certificate';
import { FOUNDATIONS_CERTIFICATE } from '../data/certificateDefinitions';
import { fetchMyCertificates, storeCertificate } from '../certificates/remote';
import { signInStudent, type StudentSession } from '../student/remote';

type ScreenProps = NativeStackScreenProps<RootStackParamList, 'Certificates'>;
type Props = { navigation?: ScreenProps['navigation'] };

const BASE_URL = 'https://ahmedelhadad5699-eg.github.io/nurseverse-v3';

export default function CertificateScreen({ navigation }: Props) {
  const profile = useProfileOptional();
  const [records, setRecords] = useState<EvidenceRecord[]>([]);
  const [session, setSession] = useState<StudentSession | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [issued, setIssued] = useState<Certificate[]>([]);
  const [definition, setDefinition] = useState<CertificateDefinition>(FOUNDATIONS_CERTIFICATE);

  const refresh = useCallback(async () => {
    setRecords(await loadEvidence());
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    if (!session) return;
    void fetchMyCertificates(session.userId).then(setIssued);
  }, [session]);

  const learnerName = profile?.profile?.name?.trim() || session?.email.split('@')[0] || 'Learner';
  const now = useMemo(() => new Date().toISOString(), [records]);
  const passport = useMemo(() => buildPassport(learnerName, records, now), [learnerName, records, now]);
  const check = useMemo(() => checkRequirements(passport, definition), [passport, definition]);

  const signIn = async () => {
    setBusy(true);
    const result = await signInStudent(email, password);
    setBusy(false);
    if (!result.ok) {
      setMessage(result.reason);
      return;
    }
    setSession(result.session);
    setPassword('');
    setMessage(null);
  };

  const issue = async () => {
    if (!session) {
      setMessage('Sign in first: the certificate has to resolve for someone else, so it is tied to your account.');
      return;
    }
    setBusy(true);
    const result = issueCertificate({
      learner: { id: session.userId, name: learnerName },
      definition,
      passport,
      issuedAt: new Date().toISOString(),
    });
    if (!result.ok) {
      setBusy(false);
      setMessage(`Not yet: ${result.blockers.join(' ')}`);
      return;
    }
    const stored = await storeCertificate(session.accessToken, result.certificate);
    setBusy(false);
    if (!stored.ok) {
      setMessage(stored.reason);
      return;
    }
    setIssued(await fetchMyCertificates(session.userId));
    setMessage(`Issued ${stored.certificate.publicId}. Anyone can check it at ${verifyUrl(BASE_URL, stored.certificate.publicId)}`);
  };

  return (
    <ScreenShell
      title="Certificates"
      subtitle="Platform-issued records tied to evidence, checkable without an account"
      showBack
      onBack={() => navigation?.goBack()}
    >
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{definition.title} v{definition.version}</Text>
        <Text style={styles.small}>
          Required: {definition.requirements.map((r) => `${r.competencyId.replace(/-/g, ' ')} at ${r.minimum}`).join(', ')}
          {definition.minimumOverall !== undefined ? `; overall at least ${definition.minimumOverall}%` : ''}.
        </Text>
        <Text style={styles.small}>Overall now: {passport.overall}%.</Text>
        {check.results.map((row) => (
          <Text key={row.competencyId} style={row.met ? styles.met : styles.unmet}>
            {row.met ? 'Met' : 'Not met'} · {row.title} — {row.actualState} · {row.score}% · {row.evidenceCount} recorded
            {row.evidenceCount === 1 ? ' result' : ' results'}
            {row.met ? '' : ` · needs ${row.minimum}`}
          </Text>
        ))}
        {check.blockers.length > 0 ? (
          <Text style={styles.small}>What is missing: {check.blockers.join(' ')}</Text>
        ) : (
          <Text style={styles.met}>Every requirement is met on recorded evidence.</Text>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Your account</Text>
        {session ? (
          <Text style={styles.small}>Signed in as {session.email}. The certificate will carry this account as the learner id.</Text>
        ) : (
          <>
            <Text style={styles.small}>
              Issuing needs an account so the record resolves for whoever checks it. Sign in to continue.
            </Text>
            <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="Email" placeholderTextColor={COLORS.mutedDark} autoCapitalize="none" accessibilityLabel="Email" />
            <TextInput style={styles.input} value={password} onChangeText={setPassword} placeholder="Password" placeholderTextColor={COLORS.mutedDark} secureTextEntry accessibilityLabel="Password" />
            <Pressable style={styles.button} onPress={() => void signIn()} disabled={busy} accessibilityRole="button" accessibilityState={{ disabled: !!(busy) }}>
              <Text style={styles.buttonText}>{busy ? 'Signing in…' : 'Sign in'}</Text>
            </Pressable>
          </>
        )}
        <Pressable style={[styles.button, styles.buttonGhost]} onPress={() => void issue()} disabled={busy} accessibilityRole="button" accessibilityState={{ disabled: !!(busy) }}>
          <Text style={styles.buttonGhostText}>{busy ? 'Working…' : 'Issue certificate'}</Text>
        </Pressable>
        {message ? <Text style={styles.message} accessibilityLiveRegion="polite">{message}</Text> : null}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Issued certificates</Text>
        {issued.length === 0 ? (
          <Text style={styles.small}>Nothing issued yet.</Text>
        ) : (
          issued.map((cert) => (
            <View key={cert.publicId} style={styles.row}>
              <Text style={styles.mono}>{cert.publicId}</Text>
              <Text style={styles.small}>
                {cert.definitionTitle} v{cert.definitionVersion} · issued {cert.issuedAt.slice(0, 10)} · {cert.status}
              </Text>
              <Text style={styles.link}>{verifyUrl(BASE_URL, cert.publicId)}</Text>
            </View>
          ))
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>What this document is not</Text>
        <Text style={styles.small}>
          Platform-issued record from NurseVerse. It is not a nursing licence, not a registration and not a regulatory
          credential, and it does not certify fitness to practise.
        </Text>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: COLORS.surface, borderRadius: RADIUS.lg, padding: SPACING.md, marginBottom: SPACING.md, borderWidth: 1, borderColor: COLORS.border },
  cardTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700', marginBottom: SPACING.sm },
  small: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, marginTop: 4 },
  met: { color: COLORS.success, fontSize: FONT_SIZE.sm, marginTop: 6, lineHeight: 20 },
  unmet: { color: COLORS.warning, fontSize: FONT_SIZE.sm, marginTop: 6, lineHeight: 20 },
  input: { backgroundColor: COLORS.background, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.md, color: COLORS.text, paddingHorizontal: SPACING.sm, paddingVertical: 10, fontSize: FONT_SIZE.sm, marginTop: SPACING.sm },
  button: { backgroundColor: COLORS.cyan, borderRadius: RADIUS.md, paddingVertical: 11, alignItems: 'center', marginTop: SPACING.sm },
  buttonGhost: { backgroundColor: 'transparent', borderWidth: 1, borderColor: COLORS.cyan },
  buttonText: { color: COLORS.background, fontWeight: '700', fontSize: FONT_SIZE.sm },
  buttonGhostText: { color: COLORS.cyan, fontWeight: '700', fontSize: FONT_SIZE.sm },
  message: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, marginTop: SPACING.sm, lineHeight: 19 },
  row: { borderTopWidth: 1, borderTopColor: COLORS.border, paddingTop: 8, marginTop: 8 },
  mono: { color: COLORS.cyanSoft, fontSize: FONT_SIZE.sm, letterSpacing: 1 },
  link: { color: COLORS.muted, fontSize: FONT_SIZE.xs, marginTop: 2 },
});
