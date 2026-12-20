/**
 * Competency intelligence (Phase 6, H).
 *
 * Activity tracking is not analytics. This screen answers three questions with
 * evidence only: what can I do, why is each score what it is, and what do I do
 * next. Every recommendation comes from the knowledge graph, so each step opens
 * real content.
 */

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { RootStackParamList } from '../navigation/types';
import ScreenShell from '../components/ScreenShell';
import Button from '../components/Button';
import { CTA, Glass, Ring } from '../ui/kit2';
import { COLORS, FONT_SIZE, RADIUS, SPACING, whiteAlpha } from '../theme';
import {
  allStates,
  overallMastery,
  recentEvidence,
  unprovenCompetencies,
  weakCompetencies,
  SOURCE_LABELS,
} from '../engine/evidence';
import type { EvidenceRecord } from '../engine/evidence';
import { loadEvidence } from '../state/evidence';
import { recommendFor } from '../data/graph';
import { SKILLS } from '../data/skills';
import { CLINICAL_REGISTRY, registrySummary } from '../data/clinicalRegistry';
import { clinicalLabel, clinicalLine, stageCounts } from '../engine/clinicalReview';
import {
  recordDecision,
  requiredRole,
  storeFromRows,
  withDecisions,
} from '../state/clinicalReviews';
import type { Store } from '../state/clinicalReviews';
import {
  fetchReviewRows,
  reviewsConfigured,
  signInReviewer,
  signOutReviewer,
} from '../reviews/remote';
import type { ReviewerSession } from '../reviews/remote';
import {
  changeMyPassword,
  fetchMyProfile,
  fetchMyRecords,
  pushAllCompetencies,
  resendConfirmation,
  saveStudentProfile,
  signInStudent,
  signUpStudent,
} from '../student/remote';
import { loadValidStudentSession, saveStudentSession } from '../student/account';
import type { StudentSession } from '../student/remote';
import type { CompetencyRecord } from '../instructor/remote';
import { coverage, lessonEvidence } from '../content/evidenceMeta';
import { loadAllContent } from '../content/repository';
import type { Lesson } from '../data/types';
import { SCENARIOS } from '../data/scenarios';
import { governanceBadge, pendingReview } from '../data/governance';
import { useProgressOptional } from '../state/ProgressContext';
import { buildSimulationAnalytics } from '../simulation/analytics';
import { isFeatureEnabled } from '../config/featureFlags';

type Props = { navigation?: NativeStackScreenProps<RootStackParamList, 'Analytics'>['navigation'] };

const TREND_ICON: Record<string, string> = {
  up: 'trending-up',
  down: 'trending-down',
  flat: 'remove',
  new: 'sparkles',
};
const CONFIDENCE_LABEL: Record<string, string> = {
  none: 'no evidence',
  low: 'low confidence',
  medium: 'medium confidence',
  high: 'high confidence',
};

/** Simulation-run length is stored in simulation-seconds. */
function formatSimDuration(totalSeconds: number): string {
  const total = Math.max(0, Math.round(totalSeconds));
  const mm = Math.floor(total / 60);
  const ss = String(total % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

export default function AnalyticsScreen({ navigation }: Props) {
  // Real persisted simulation results from learner progress
  // (on-device). Empty progress yields an honest empty state below.
  const { simulationProgress } = useProgressOptional();
  const simulation = useMemo(
    () => buildSimulationAnalytics(simulationProgress),
    [simulationProgress],
  );
  // Counts audit 2026-12-12: all clinical scenarios, derived from
  // the real scenario list — not the first three that shipped.
  const simulationEnabled = isFeatureEnabled('codeBlueSimulation');
  const [records, setRecords] = useState<EvidenceRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    setRecords(await loadEvidence());
    setLoading(false);
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const states = useMemo(() => allStates(records), [records]);
  const overall = overallMastery(states);
  const weak = useMemo(() => weakCompetencies(states), [states]);
  const unproven = useMemo(() => unprovenCompetencies(states), [states]);
  const recommendations = useMemo(
    () =>
      recommendFor(
        weak.map((state) => ({
          id: state.id,
          mastery: state.mastery,
          title: state.title,
          reasons: state.reasons,
        })),
      ),
    [weak],
  );
  const recent = useMemo(() => recentEvidence(records, 8), [records]);
  const queue = useMemo(() => pendingReview([...SKILLS, ...SCENARIOS]), []);
  // Review decisions come from the review server, never from this browser.
  const [decisions, setDecisions] = useState<Store>({});
  const [session, setSession] = useState<ReviewerSession | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [signingIn, setSigningIn] = useState(false);
  const [reviewDate, setReviewDate] = useState(new Date().toISOString().slice(0, 10));
  const [reviewMessage, setReviewMessage] = useState('');

  const refreshReviews = useCallback(async () => {
    const rows = await fetchReviewRows();
    setDecisions(storeFromRows(rows));
  }, []);

  useEffect(() => {
    void refreshReviews();
  }, [refreshReviews]);

  const clinicalRecords = useMemo(() => withDecisions(decisions), [decisions]);

  // Student account: the record follows the student, not the device.
  const [student, setStudent] = useState<StudentSession | null>(null);
  const [studentEmail, setStudentEmail] = useState('');
  const [studentPassword, setStudentPassword] = useState('');
  const [studentMessage, setStudentMessage] = useState('');

  // A learner who created an account in the Welcome flow is already signed in;
  // the screen picks that up instead of asking for the same password again.
  useEffect(() => {
    let cancelled = false;
    void loadValidStudentSession().then((saved) => {
      if (!cancelled && saved) setStudent((current) => current ?? saved);
    });
    return () => {
      cancelled = true;
    };
  }, []);
  const [synced, setSynced] = useState<CompetencyRecord[]>([]);
  const [syncing, setSyncing] = useState(false);
  const [pendingEmail, setPendingEmail] = useState('');
  const [needsNewPassword, setNeedsNewPassword] = useState(false);
  const [newPasswordValue, setNewPasswordValue] = useState('');
  const [allLessons, setAllLessons] = useState<Lesson[]>([]);

  // The curriculum is no longer compiled into the bundle: this screen asks for
  // it when it opens, and the loader serves the cached copy after that.
  useEffect(() => {
    let alive = true;
    void loadAllContent()
      .then((bundle) => {
        if (alive) setAllLessons(bundle.lessons);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);

  const evidenceCount = useCallback(
    (competencyId: string) =>
      records.filter((record) => record.competencyId === competencyId).length,
    [records],
  );

  /** The newest piece of evidence behind a competency, so a score carries its provenance. */
  const provenanceFor = useCallback(
    (competencyId: string) => {
      const mine = records
        .filter((record) => record.competencyId === competencyId)
        .sort((a, b) => (a.atISO < b.atISO ? 1 : -1));
      const latest = mine[0];
      return latest
        ? { source: latest.source, sourceId: latest.sourceId, atISO: latest.atISO }
        : {};
    },
    [records],
  );

  const pullRecords = useCallback(async (session: StudentSession) => {
    setSynced(await fetchMyRecords(session));
  }, []);

  const studentSignIn = async () => {
    const result = await signInStudent(studentEmail, studentPassword);
    if (!result.ok) {
      setStudentMessage(result.reason);
      return;
    }
    setStudentPassword('');
    setStudent(result.session);
    await saveStudentSession(result.session);
    setStudentMessage(`Signed in as ${result.session.email}.`);
    await saveStudentProfile(result.session, result.session.email.split('@')[0]);
    await pullRecords(result.session);
    const profile = await fetchMyProfile(result.session);
    setNeedsNewPassword(Boolean(profile?.mustChangePassword));
  };

  /** An invited student signs in with a one-time password and must replace it. */
  const saveNewPassword = async () => {
    if (!student) return;
    const result = await changeMyPassword(student, newPasswordValue);
    if (!result.ok) {
      setStudentMessage(result.reason ?? 'Could not change the password.');
      return;
    }
    setNewPasswordValue('');
    setNeedsNewPassword(false);
    setStudentMessage('Password changed. This account is yours now.');
  };

  const studentSignUp = async () => {
    const result = await signUpStudent(studentEmail, studentPassword);
    if (!result.ok) {
      setStudentMessage(result.reason);
      return;
    }
    if (!result.session) {
      setPendingEmail(studentEmail.trim());
      setStudentMessage('Account created. Check your email and confirm it, then sign in here.');
      return;
    }
    setPendingEmail('');
    setStudentPassword('');
    setStudent(result.session);
    await saveStudentSession(result.session);
    setStudentMessage('Account created and signed in.');
    await saveStudentProfile(result.session, result.session.email.split('@')[0]);
  };

  const syncNow = async () => {
    if (!student) return;
    setSyncing(true);
    const summary = await pushAllCompetencies(
      student,
      states.map((state) => ({
        id: state.id,
        mastery: state.mastery,
        evidenceCount: evidenceCount(state.id),
        ...provenanceFor(state.id),
      })),
    );
    await pullRecords(student);
    setSyncing(false);
    setStudentMessage(
      summary.failed === 0
        ? `Synced ${summary.pushed} competency ${summary.pushed === 1 ? 'record' : 'records'} to your account.`
        : `Synced ${summary.pushed}, failed ${summary.failed}. ${summary.reason ?? ''}`,
    );
  };

  const signIn = async () => {
    setSigningIn(true);
    const result = await signInReviewer(email, password);
    setSigningIn(false);
    if (!result.ok) {
      setReviewMessage(result.reason);
      return;
    }
    setPassword('');
    setSession(result.session);
    setReviewMessage(
      `Signed in as ${result.session.displayName} (${result.session.role.replace('_', ' ')}).`,
    );
    void refreshReviews();
  };

  const signOut = async () => {
    if (session) await signOutReviewer(session.accessToken);
    setSession(null);
    setReviewMessage('Signed out. The review trail is read-only until a reviewer signs in.');
  };

  const signReview = async (id: string) => {
    if (!session) {
      setReviewMessage(
        'Sign in as a reviewer first. A decision recorded in this browser alone would not be an audit trail.',
      );
      return;
    }
    const result = await recordDecision(session, decisions, id, { at: reviewDate });
    if (!result.ok) {
      setReviewMessage(result.reason ?? 'The workflow refused this step.');
      return;
    }
    await refreshReviews();
    setReviewMessage(`${id} moved to ${result.record.stage}, recorded on the review server.`);
  };

  const openStep = (step: { kind: string; id?: string }) => {
    if (!step.id) return;
    if (step.kind === 'lesson') navigation?.navigate('LessonDetail', { lessonId: step.id });
    else if (step.kind === 'practice' || step.kind === 'reassess')
      navigation?.navigate('QuizRunner', { setId: step.id });
    else if (step.kind === 'skill') navigation?.navigate('SkillsLab', { skillId: step.id });
    else if (step.kind === 'simulation')
      navigation?.navigate('VirtualPatient', { scenarioId: step.id });
  };

  return (
    <ScreenShell title="Competency intelligence" showBack onBack={() => navigation?.goBack()}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Glass glow style={styles.card}>
          <View style={styles.rowBetween}>
            <Ring pct={overall} size={92} label="mastery" />
            <View style={{ flex: 1, marginLeft: SPACING.md, gap: SPACING.xs }}>
              <Text style={styles.cardTitle}>
                {loading
                  ? 'Loading evidence…'
                  : records.length === 0
                    ? 'No evidence recorded yet'
                    : `${overall}% overall mastery`}
              </Text>
              <Text style={styles.cardSub}>
                {`${records.filter((record) => record.weight > 0).length} scored results · ${weak.length} weak · ${unproven.length} unproven`}
              </Text>
            </View>
          </View>
          <Text style={styles.note}>
            Mastery is a weighted average of demonstrated results, faded with a 30-day half-life.
            Reading a lesson is exposure and never raises a score.
          </Text>
          <CTA label="Refresh" icon="refresh" ghost onPress={() => void refresh()} />
        </Glass>

        {states.map((state) => (
          <Glass key={state.id} style={styles.card}>
            <View style={styles.rowBetween}>
              <Text style={styles.cardTitle}>{state.title}</Text>
              <View style={styles.rowTight}>
                <Ionicons name={TREND_ICON[state.trend] as never} size={14} color={COLORS.muted} />
                <Text style={styles.pct}>{`${state.mastery}%`}</Text>
              </View>
            </View>
            <View
              style={styles.barTrack}
              accessible
              accessibilityRole="progressbar"
              accessibilityLabel={`${state.title} mastery`}
              accessibilityValue={{
                min: 0,
                max: 100,
                now: state.mastery,
                text: `${state.mastery}%`,
              }}
            >
              <View style={[styles.barFill, { width: `${state.mastery}%` }]} />
            </View>
            <Text
              style={styles.note}
            >{`${CONFIDENCE_LABEL[state.confidence]} · ${state.scoredCount} scored · ${state.evidenceCount} total`}</Text>
            {state.reasons.slice(0, 2).map((reason, index) => (
              <Text key={index} style={styles.reason}>{`• ${reason}`}</Text>
            ))}
          </Glass>
        ))}

        {recommendations.length > 0 ? (
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>What to do next</Text>
            {recommendations.map((recommendation) => (
              <View key={recommendation.competencyId} style={styles.recBlock}>
                <Text
                  style={styles.recTitle}
                >{`${recommendation.title} — ${recommendation.mastery}%`}</Text>
                <Text style={styles.note}>{recommendation.why}</Text>
                {recommendation.steps.map((step, index) => (
                  <Pressable
                    key={`${recommendation.competencyId}-${step.kind}-${index}`}
                    onPress={() => openStep(step)}
                    accessibilityRole="button"
                    accessibilityLabel={`${step.action}: ${step.label}`}
                    style={styles.step}
                  >
                    <Text style={styles.stepIndex}>{index + 1}</Text>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.stepAction}>{step.action}</Text>
                      <Text style={styles.stepLabel}>{step.label}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={16} color={COLORS.muted} />
                  </Pressable>
                ))}
              </View>
            ))}
          </Glass>
        ) : null}

        <Glass style={styles.card}>
          <Text style={styles.cardTitle}>Recent evidence</Text>
          {recent.length === 0 ? (
            <Text style={styles.cardSub}>
              Nothing scored yet. A practice set, a skill run, a virtual patient or a hospital shift
              starts the record.
            </Text>
          ) : (
            recent.map((record) => (
              <View key={record.id} style={styles.evidenceRow}>
                <Text style={styles.evidenceScore}>{`${Math.round(record.score * 100)}%`}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.stepAction}>{SOURCE_LABELS[record.source]}</Text>
                  <Text style={styles.stepLabel}>{record.note || record.sourceId}</Text>
                </View>
                <Text style={styles.note}>{record.atISO.slice(0, 10)}</Text>
              </View>
            ))
          )}
        </Glass>

        <Glass style={styles.card}>
          <Text style={styles.cardTitle}>Simulation results</Text>
          <Text style={styles.arabicSub}>نتائج المحاكاة</Text>
          {!simulation.hasAttempts ? (
            <>
              <Text style={styles.cardSub}>
                {`No simulation attempts recorded yet on this device. Complete any of the ${simulation.totalScenarios} clinical simulation scenarios and its real score will appear here — attempts, best and latest per scenario.`}
              </Text>
              <Text style={styles.arabicSub}>
                لا توجد محاولات محاكاة مسجلة بعد على هذا الجهاز. أكمل محاولة محاكاة وستظهر نتيجتك
                الحقيقية هنا.
              </Text>
            </>
          ) : (
            <>
              <Text style={styles.cardSub}>
                {`${simulation.totalAttempts} attempt${simulation.totalAttempts === 1 ? '' : 's'} · ${simulation.scenariosAttempted} of ${simulation.totalScenarios} scenarios attempted · best ${simulation.bestPct}%`}
              </Text>
              {simulation.latest ? (
                <Text style={styles.note}>
                  {`Latest: ${simulation.latest.label.en} — ${simulation.latest.score}/${simulation.latest.maxScore} (${simulation.latest.pct}%) · ${simulation.latest.outcomeLabel.en} · ${simulation.latest.completedAtISO.slice(0, 10)} · run length ${formatSimDuration(simulation.latest.durationSeconds)} simulation time`}
                </Text>
              ) : null}
              {simulation.rows.map((row) => (
                <View key={row.scenarioId} style={styles.simRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.stepAction}>{row.label.en}</Text>
                    <Text style={styles.arabicSub}>{row.label.ar}</Text>
                    {row.attempted ? (
                      <Text style={styles.stepLabel}>
                        {`${row.attempts} attempt${row.attempts === 1 ? '' : 's'} · best ${row.bestScore}/${row.bestMaxScore} (${row.bestPct}%) · latest ${row.lastScore}/${row.lastMaxScore} (${row.lastPct}%) · ${row.lastOutcomeLabel?.en} · ${(row.lastCompletedAtISO ?? '').slice(0, 10)} · last run ${formatSimDuration(row.lastDurationSeconds ?? 0)} simulation time`}
                      </Text>
                    ) : (
                      <Text style={styles.stepLabel}>Not attempted yet</Text>
                    )}
                  </View>
                  {row.attempted ? <Text style={styles.pct}>{`${row.bestPct}%`}</Text> : null}
                </View>
              ))}
            </>
          )}
          <Text style={styles.note}>
            Educational simulation scores saved on this device only — not a certification and not
            clinical competence evidence. They do not sync to your account yet.
          </Text>
          {simulationEnabled ? (
            <CTA
              label={simulation.hasAttempts ? 'Run a simulation' : 'Start a simulation'}
              icon="pulse"
              ghost
              onPress={() => navigation?.navigate('CodeBlueSim')}
            />
          ) : null}
        </Glass>

        <Glass style={styles.card}>
          <Text style={styles.cardTitle}>{'Clinical validation'}</Text>
          <Text style={styles.cardSub}>
            {allLessons.length === 0
              ? 'Source coverage is loading: the curriculum is fetched on demand now, not shipped in the app.'
              : `${clinicalRecords.filter((record) => record.stage === 'draft').length} of ${registrySummary().skills + registrySummary().scenarios} skills and scenarios still need a named clinician. ${coverage(allLessons.map(lessonEvidence)).sourcePct}% of the ${allLessons.length} lessons record a verified source; the rest say so instead of citing one.`}
          </Text>
          <Text style={styles.note}>
            {`Draft ${stageCounts(clinicalRecords).draft} · clinical review ${stageCounts(clinicalRecords).clinical_review} · safety review ${stageCounts(clinicalRecords).safety_review} · approved ${stageCounts(clinicalRecords).approved} · published ${stageCounts(clinicalRecords).published} · retired ${stageCounts(clinicalRecords).retired}`}
          </Text>
          {!reviewsConfigured() ? (
            <Text style={styles.note}>
              The review server is not configured in this build, so no decision can be recorded
              here.
            </Text>
          ) : session ? (
            <View style={{ gap: SPACING.sm }}>
              <Text
                style={styles.note}
              >{`Signed in: ${session.displayName} · ${session.role.replace('_', ' ')}`}</Text>
              <Text style={styles.note}>
                {session.credentials
                  ? `Credentials on file: ${session.credentials}${session.organisation ? ` · ${session.organisation}` : ''}`
                  : 'No credentials are recorded for this reviewer account, so an approval step will be refused. A name alone is not a clinical review record.'}
              </Text>
              <View style={styles.reviewForm}>
                <TextInput
                  style={[styles.reviewInput, styles.reviewInputDate]}
                  placeholder="YYYY-MM-DD"
                  placeholderTextColor={COLORS.muted}
                  value={reviewDate}
                  onChangeText={setReviewDate}
                  accessibilityLabel="YYYY-MM-DD"
                />
                <Button
                  variant="secondary"
                  size="sm"
                  label="Sign out"
                  onPress={() => void signOut()}
                  style={{ alignSelf: 'flex-start' }}
                />
              </View>
            </View>
          ) : (
            <View style={{ gap: SPACING.sm }}>
              <Text style={styles.note}>
                Reviewer sign-in. Decisions are written to the review server against the signed-in
                account; this browser only reads them.
              </Text>
              <View style={styles.reviewForm}>
                <TextInput
                  style={styles.reviewInput}
                  placeholder="Reviewer email"
                  placeholderTextColor={COLORS.muted}
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                  accessibilityLabel="Reviewer email"
                />
              </View>
              <View style={styles.reviewForm}>
                <TextInput
                  style={styles.reviewInput}
                  placeholder="Password"
                  placeholderTextColor={COLORS.muted}
                  secureTextEntry
                  value={password}
                  onChangeText={setPassword}
                  accessibilityLabel="Password"
                />
                <Button
                  variant="secondary"
                  size="sm"
                  label={signingIn ? 'Signing in…' : 'Sign in'}
                  onPress={() => void signIn()}
                  style={{ alignSelf: 'flex-start' }}
                />
              </View>
            </View>
          )}
          {reviewMessage ? <Text style={styles.note}>{reviewMessage}</Text> : null}
          {clinicalRecords.map((record) => {
            const role = requiredRole(record);
            return (
              <View key={record.id} style={{ gap: SPACING.xs }}>
                <Text style={styles.note}>{`• ${record.id} — ${clinicalLabel(record)}`}</Text>
                <Text style={styles.reason}>{clinicalLine(record)}</Text>
                {record.history.length > 0 ? (
                  <Text style={styles.note}>
                    {`Trail: ${record.history
                      .map(
                        (entry) =>
                          `${entry.at} ${entry.actor}${entry.credentials ? ` (${entry.credentials})` : ''} → ${entry.stage}`,
                      )
                      .join(' · ')}`}
                  </Text>
                ) : null}
                {role ? (
                  <Button
                    variant="secondary"
                    size="sm"
                    label={`Record ${role.replace('_', ' ')} decision`}
                    onPress={() => void signReview(record.id)}
                    disabled={!session}
                    style={{ alignSelf: 'flex-start' }}
                  />
                ) : null}
              </View>
            );
          })}
        </Glass>

        <Glass style={styles.card}>
          <Text style={styles.cardTitle}>{'Your account'}</Text>
          <Text style={styles.cardSub}>
            Signed in, your competency record is written to your account, so your instructor can
            read it and it follows you to a new browser.
          </Text>
          {!reviewsConfigured() ? (
            <Text style={styles.note}>{'Accounts are not configured in this build.'}</Text>
          ) : student ? (
            <View style={{ gap: SPACING.sm }}>
              <Text style={styles.note}>{`Synced as ${student.email}`}</Text>
              <Button
                variant="secondary"
                size="sm"
                label={syncing ? 'Syncing…' : 'Sync now'}
                onPress={() => void syncNow()}
                style={{ alignSelf: 'flex-start' }}
              />
              {synced.length === 0 ? (
                <Text style={styles.note}>{'No competency record on the server yet.'}</Text>
              ) : (
                synced.map((record) => (
                  <Text key={record.competency_id} style={styles.note}>
                    {`${record.competency_id}: ${Math.round(record.score)}% on ${record.evidence_count} evidence items`}
                  </Text>
                ))
              )}
              <Button
                variant="secondary"
                size="sm"
                label="Sign out"
                onPress={() => {
                  setStudent(null);
                  setSynced([]);
                  void saveStudentSession(null);
                  setStudentMessage('Signed out. Progress stays on this device only.');
                }}
                style={{ alignSelf: 'flex-start' }}
              />
            </View>
          ) : (
            <View style={{ gap: SPACING.sm }}>
              <View style={styles.reviewForm}>
                <TextInput
                  style={styles.reviewInput}
                  placeholder="Email"
                  placeholderTextColor={COLORS.muted}
                  autoCapitalize="none"
                  value={studentEmail}
                  onChangeText={setStudentEmail}
                  accessibilityLabel="Email"
                />
              </View>
              <View style={styles.reviewForm}>
                <TextInput
                  style={styles.reviewInput}
                  placeholder="Password"
                  placeholderTextColor={COLORS.muted}
                  secureTextEntry
                  value={studentPassword}
                  onChangeText={setStudentPassword}
                  accessibilityLabel="Password"
                />
                <Button
                  variant="secondary"
                  size="sm"
                  label="Sign in"
                  onPress={() => void studentSignIn()}
                  style={{ alignSelf: 'flex-start' }}
                />
              </View>
              <Button
                variant="secondary"
                size="sm"
                label="Create an account"
                onPress={() => void studentSignUp()}
                style={{ alignSelf: 'flex-start' }}
              />
            </View>
          )}
          {studentMessage ? <Text style={styles.note}>{studentMessage}</Text> : null}
          {student && needsNewPassword ? (
            <View style={{ gap: SPACING.sm }}>
              <Text style={styles.note}>
                {'Your instructor gave you a temporary password. Set your own before you continue.'}
              </Text>
              <View style={styles.rowTight}>
                <TextInput
                  style={[styles.reviewInput, { flex: 1 }]}
                  placeholder="New password (8+ characters)"
                  placeholderTextColor={COLORS.muted}
                  secureTextEntry
                  value={newPasswordValue}
                  onChangeText={setNewPasswordValue}
                  accessibilityLabel="New password (8+ characters)"
                />
                <Button
                  variant="secondary"
                  size="sm"
                  label="Set password"
                  onPress={() => void saveNewPassword()}
                  style={{ alignSelf: 'flex-start' }}
                />
              </View>
            </View>
          ) : null}
          {pendingEmail && !student ? (
            <Button
              variant="secondary"
              size="sm"
              label="Resend confirmation email"
              onPress={() => {
                void resendConfirmation(pendingEmail).then((result) =>
                  setStudentMessage(
                    result.ok
                      ? `Confirmation sent again to ${pendingEmail}.`
                      : (result.reason ?? 'Could not send it.'),
                  ),
                );
              }}
              style={{ alignSelf: 'flex-start' }}
            />
          ) : null}
        </Glass>

        <Glass style={styles.card}>
          <Text style={styles.cardTitle}>{`Review queue — ${queue.length} items`}</Text>
          <Text style={styles.cardSub}>
            Clinical content that still needs a named clinician before it can be presented as
            validated.
          </Text>
          {queue.slice(0, 6).map((item) => (
            <Text
              key={item.id}
              style={styles.note}
            >{`• ${item.title} — ${governanceBadge(item.governance)}`}</Text>
          ))}
        </Glass>
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  reviewForm: { flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.sm },
  reviewInput: {
    minHeight: 44,
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.sm,
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
  },
  reviewInputDate: { flex: 0, width: 116 },
  scroll: { padding: SPACING.lg, paddingBottom: SPACING.xxxl, gap: SPACING.md },
  card: { padding: SPACING.lg, gap: SPACING.sm },
  cardTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700' },
  cardSub: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 19 },
  note: { color: COLORS.mutedDark, fontSize: FONT_SIZE.xs, lineHeight: 16 },
  reason: { color: COLORS.muted, fontSize: FONT_SIZE.xs, lineHeight: 16 },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  rowTight: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  pct: { color: COLORS.cyan, fontSize: FONT_SIZE.md, fontWeight: '800' },
  barTrack: { height: 6, borderRadius: 3, backgroundColor: whiteAlpha(0.08), overflow: 'hidden' },
  barFill: { height: 6, borderRadius: 3, backgroundColor: COLORS.cyan },
  recBlock: {
    gap: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderGlass,
  },
  recTitle: { color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  step: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.sm,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.glass1,
  },
  stepIndex: { color: COLORS.cyan, fontSize: FONT_SIZE.xs, fontWeight: '800', width: 14 },
  stepAction: { color: COLORS.text, fontSize: FONT_SIZE.sm },
  stepLabel: { color: COLORS.mutedDark, fontSize: FONT_SIZE.xs },
  arabicSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 19,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  simRow: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingVertical: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
  },
  evidenceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingVertical: SPACING.sm,
  },
  evidenceScore: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '800', width: 42 },
});
