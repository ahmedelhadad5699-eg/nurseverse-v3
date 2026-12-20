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
import { StyleSheet, Text, TextInput, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import ScreenShell from '../components/ScreenShell';
import Button from '../components/Button';
import { COLORS, CONTENT_WIDTH, FONT_SIZE, RADIUS, SPACING, TOUCH, useResponsive } from '../theme';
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
import { useProgressOptional } from '../state/ProgressContext';
import CompletionCertificates from '../certificates/CompletionCertificates';
import ShareInviteCard from '../components/ShareInviteCard';
import { copyLink, shareOrCopy, shareResultMessage } from '../utils/shareInvite';

type ScreenProps = NativeStackScreenProps<RootStackParamList, 'Certificates'>;
type Props = { navigation?: ScreenProps['navigation'] };

const BASE_URL = 'https://ahmedelhadad5699-eg.github.io/nurseverse-v3';

export default function CertificateScreen({ navigation }: Props) {
  const profile = useProfileOptional();
  const { completedLessonIds } = useProgressOptional();
  const [records, setRecords] = useState<EvidenceRecord[]>([]);
  const [session, setSession] = useState<StudentSession | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [issued, setIssued] = useState<Certificate[]>([]);
  const [shareMessage, setShareMessage] = useState<string | null>(null);
  const [definition, setDefinition] = useState<CertificateDefinition>(FOUNDATIONS_CERTIFICATE);
  // Desktop (>=1024): widen to CONTENT_WIDTH.wide, cards in two columns.
  // Below desktop gridItem is undefined, so phone/tablet layout is unchanged.
  const { isDesktopUp } = useResponsive();
  const gridItem = isDesktopUp
    ? { flexGrow: 1, flexBasis: '47%' as const, minWidth: 0, marginBottom: 0 }
    : undefined;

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
  const passport = useMemo(
    () => buildPassport(learnerName, records, now),
    [learnerName, records, now],
  );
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
      setMessage(
        'Sign in first: the certificate has to resolve for someone else, so it is tied to your account.',
      );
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
    setMessage(
      `Issued ${stored.certificate.publicId}. Anyone can check it at ${verifyUrl(BASE_URL, stored.certificate.publicId)}`,
    );
  };

  const shareIssued = async (cert: Certificate) => {
    const url = verifyUrl(BASE_URL, cert.publicId);
    setShareMessage(
      shareResultMessage(
        await shareOrCopy({
          title: `${cert.definitionTitle} — NurseVerse certificate`,
          text:
            `${cert.learnerName} holds the NurseVerse platform-issued ${cert.definitionTitle} ` +
            `certificate (${cert.publicId}). Non-accredited platform record — check it at the link. / ` +
            `شهادة ${cert.definitionTitle} الصادرة من منصة NurseVerse (${cert.publicId}) — ` +
            'سجل منصة غير معتمد، ويمكن التحقق منه من الرابط.',
          url,
        }),
      ),
    );
  };
  const copyIssued = async (cert: Certificate) => {
    setShareMessage(shareResultMessage(await copyLink(verifyUrl(BASE_URL, cert.publicId))));
  };

  return (
    <ScreenShell
      title="Certificates"
      subtitle="Completion records from your real progress, plus platform-issued competency certificates anyone can check"
      showBack
      onBack={() => navigation?.goBack()}
      maxContentWidth={isDesktopUp ? CONTENT_WIDTH.wide : CONTENT_WIDTH.standard}
    >
      <CompletionCertificates
        learnerName={learnerName}
        completedLessonIds={completedLessonIds}
        onOpenLesson={(lessonId) => navigation?.navigate('LessonDetail', { lessonId })}
      />

      <ShareInviteCard />

      <View style={isDesktopUp ? styles.grid : undefined}>
        <View style={[styles.card, gridItem]}>
          <Text style={styles.cardTitle}>
            {definition.title} v{definition.version}
          </Text>
          <Text style={styles.small}>
            Required:{' '}
            {definition.requirements
              .map((r) => `${r.competencyId.replace(/-/g, ' ')} at ${r.minimum}`)
              .join(', ')}
            {definition.minimumOverall !== undefined
              ? `; overall at least ${definition.minimumOverall}%`
              : ''}
            .
          </Text>
          <Text style={styles.small}>Overall now: {passport.overall}%.</Text>
          {check.results.map((row) => (
            <Text key={row.competencyId} style={row.met ? styles.met : styles.unmet}>
              {row.met ? 'Met' : 'Not met'} · {row.title} — {row.actualState} · {row.score}% ·{' '}
              {row.evidenceCount} recorded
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

        <View style={[styles.card, gridItem]}>
          <Text style={styles.cardTitle}>Your account</Text>
          {session ? (
            <Text style={styles.small}>
              Signed in as {session.email}. The certificate will carry this account as the learner
              id.
            </Text>
          ) : (
            <>
              <Text style={styles.small}>
                Issuing needs an account so the record resolves for whoever checks it. Sign in to
                continue.
              </Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="Email"
                placeholderTextColor={COLORS.mutedDark}
                autoCapitalize="none"
                accessibilityLabel="Email"
              />
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                placeholder="Password"
                placeholderTextColor={COLORS.mutedDark}
                secureTextEntry
                accessibilityLabel="Password"
              />
              <Button
                size="md"
                fullWidth
                style={{ marginTop: SPACING.sm }}
                label={busy ? 'Signing in…' : 'Sign in'}
                disabled={busy}
                loading={busy}
                onPress={() => void signIn()}
              />
            </>
          )}
          <Button
            variant="secondary"
            size="md"
            fullWidth
            style={{ marginTop: SPACING.sm }}
            label={busy ? 'Working…' : 'Issue certificate'}
            disabled={busy}
            loading={busy}
            onPress={() => void issue()}
          />
          {message ? (
            <Text style={styles.message} accessibilityLiveRegion="polite">
              {message}
            </Text>
          ) : null}
        </View>

        <View style={[styles.card, gridItem]}>
          <Text style={styles.cardTitle}>Issued certificates</Text>
          {issued.length === 0 ? (
            <Text style={styles.small}>Nothing issued yet.</Text>
          ) : (
            issued.map((cert) => (
              <View key={cert.publicId} style={styles.row}>
                <Text style={styles.mono}>{cert.publicId}</Text>
                <Text style={styles.small}>
                  {cert.definitionTitle} v{cert.definitionVersion} · issued{' '}
                  {cert.issuedAt.slice(0, 10)} · {cert.status}
                </Text>
                <Text style={styles.link} selectable>
                  {verifyUrl(BASE_URL, cert.publicId)}
                </Text>
                <View style={styles.actions}>
                  <Button
                    size="sm"
                    style={{ marginTop: SPACING.sm }}
                    label="Share"
                    labelAr="مشاركة"
                    accessibilityLabel={`Share certificate ${cert.publicId}`}
                    onPress={() => void shareIssued(cert)}
                  />
                  <Button
                    variant="secondary"
                    size="sm"
                    style={{ marginTop: SPACING.sm }}
                    label="Copy verify link"
                    labelAr="نسخ رابط التحقق"
                    accessibilityLabel={`Copy verification link ${cert.publicId}`}
                    onPress={() => void copyIssued(cert)}
                  />
                </View>
              </View>
            ))
          )}
          {shareMessage ? (
            <Text style={styles.message} accessibilityLiveRegion="polite">
              {shareMessage}
            </Text>
          ) : null}
        </View>

        <View style={[styles.card, gridItem]}>
          <Text style={styles.cardTitle}>What this document is not</Text>
          <Text style={styles.small}>
            Platform-issued, non-accredited records from NurseVerse. They award no CPD/CME hours and
            are not a nursing licence, registration, or regulatory credential, and they do not
            certify fitness to practise.
          </Text>
          <Text style={styles.ar}>
            سجلات صادرة من منصة NurseVerse وغير معتمدة. لا تمنح ساعات تطوير مهني مستمر (CPD/CME)،
            وليست ترخيصاً لمزاولة التمريض ولا تسجيلاً مهنياً ولا اعتماداً تنظيمياً، ولا تشهد بالأهلية
            للممارسة.
          </Text>
        </View>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.md },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    marginBottom: SPACING.sm,
  },
  small: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, marginTop: SPACING.xs },
  met: { color: COLORS.success, fontSize: FONT_SIZE.sm, marginTop: SPACING.sm, lineHeight: 20 },
  unmet: { color: COLORS.warning, fontSize: FONT_SIZE.sm, marginTop: SPACING.sm, lineHeight: 20 },
  input: {
    minHeight: TOUCH.min,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    color: COLORS.text,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.md,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.sm,
  },
  message: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, marginTop: SPACING.sm, lineHeight: 19 },
  row: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.sm,
    marginTop: SPACING.sm,
  },
  mono: { color: COLORS.cyanSoft, fontSize: FONT_SIZE.sm, letterSpacing: 1 },
  link: { color: COLORS.muted, fontSize: FONT_SIZE.xs, marginTop: SPACING.xxs },
  ar: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.xs,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginTop: SPACING.sm },
});
