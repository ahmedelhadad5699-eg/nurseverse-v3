/**
 * Instructor mode (Phase 7 B).
 *
 * An instructor signs in, sees the cohorts they own, assigns a scenario or a
 * skill, and reads the competency records of the students in that cohort. The
 * screen does no filtering of its own: the database returns only what this
 * account is allowed to see, so an instructor cannot reach another cohort and a
 * student cannot reach another student.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import ScreenShell from '../components/ScreenShell';
import Button from '../components/Button';
import { Glass } from '../ui/kit2';
import { COLORS, CONTENT_WIDTH, FONT_SIZE, RADIUS, SPACING, TOUCH, useResponsive } from '../theme';
import { SCENARIOS } from '../data/scenarios';
import { SKILLS } from '../data/skills';
import { loadAllContent } from '../content/repository';
import { allStates } from '../engine/evidence';
import {
  addMemberByEmail,
  inviteStudent,
  createAssignment,
  createCohort,
  fetchStudentProfiles,
  removeMember,
  fetchAssignments,
  fetchCohorts,
  fetchCompetencyRecords,
  fetchMembers,
  signInAccount,
  type Assignment,
  type Cohort,
  type CohortMember,
  type CompetencyRecord,
  type InstructorSession,
  type StudentProfile,
} from '../instructor/remote';
import { changeMyPassword, fetchMyProfile, type StudentSession } from '../student/remote';

type Props = {
  navigation?: NativeStackScreenProps<RootStackParamList, 'Instructor'>['navigation'];
};

const SOURCE_LABEL: Record<string, string> = {
  quiz: 'Quiz',
  skill: 'Skills lab',
  simulation: 'Virtual patient',
  shift: 'Hospital shift',
  scenario: 'Scenario',
};

const COMPETENCY_TITLES = new Map(allStates([]).map((state) => [state.id as string, state.title]));
const competencyTitle = (id: string) => COMPETENCY_TITLES.get(id) ?? id;

export default function InstructorScreen({ navigation }: Props) {
  // Desktop (>=1024): widen to CONTENT_WIDTH.wide; assign/assigned cards and
  // cohort rows pair up, auth cards stay a centred narrow column. Below
  // desktop gridItem is undefined, so phone/tablet layout is unchanged.
  const { isDesktopUp } = useResponsive();
  const gridItem = isDesktopUp
    ? { flexGrow: 1, flexBasis: '47%' as const, minWidth: 0 }
    : undefined;
  const [session, setSession] = useState<InstructorSession | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [cohorts, setCohorts] = useState<Cohort[]>([]);
  const [cohortId, setCohortId] = useState<string | null>(null);
  const [members, setMembers] = useState<CohortMember[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [records, setRecords] = useState<CompetencyRecord[]>([]);
  const [kind, setKind] = useState<'scenario' | 'skill' | 'quiz'>('scenario');
  const [itemId, setItemId] = useState(SCENARIOS[0]?.id ?? '');
  const [quizQuery, setQuizQuery] = useState('');
  const [dueAt, setDueAt] = useState('');
  const [newCohort, setNewCohort] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteName, setInviteName] = useState('');
  const [invitePassword, setInvitePassword] = useState('');
  const [profiles, setProfiles] = useState<StudentProfile[]>([]);
  const [quizSets, setQuizSets] = useState<{ id: string; title: string }[]>([]);
  const [mustChange, setMustChange] = useState(false);
  const [authSession, setAuthSession] = useState<StudentSession | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const quizTitles = useMemo(() => new Map(quizSets.map((set) => [set.id, set.title])), [quizSets]);

  // Quiz titles come from the level content, fetched on demand: the whole
  // curriculum is no longer part of the app bundle.
  useEffect(() => {
    let alive = true;
    void loadAllContent()
      .then((bundle) => {
        if (!alive) return;
        setQuizSets(bundle.quizzes.map((set) => ({ id: set.id, title: set.title })));
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);

  const items = useMemo(() => {
    if (kind === 'scenario') return SCENARIOS.map((s) => ({ id: s.id, title: s.title }));
    if (kind === 'skill') return SKILLS.map((s) => ({ id: s.id, title: s.title }));
    const query = quizQuery.trim().toLowerCase();
    const pool = quizSets;
    const matched = query
      ? pool.filter(
          (s) => s.title.toLowerCase().includes(query) || s.id.toLowerCase().includes(query),
        )
      : pool;
    return matched.slice(0, 8);
  }, [kind, quizQuery, quizSets]);

  const refresh = useCallback(async (token: string, id: string | null) => {
    const list = await fetchCohorts(token);
    setCohorts(list);
    const active = id ?? list[0]?.id ?? null;
    setCohortId(active);
    if (!active) {
      setMembers([]);
      setAssignments([]);
      setRecords([]);
      return;
    }
    setMembers(await fetchMembers(token, active));
    setAssignments(await fetchAssignments(token, active));
    setRecords(await fetchCompetencyRecords(token));
    setProfiles(await fetchStudentProfiles(token));
  }, []);

  useEffect(() => {
    if (session) void refresh(session.accessToken, cohortId);
  }, [session, cohortId, refresh]);

  const signIn = async () => {
    const result = await signInAccount(email, password);
    if (!result.ok) {
      setMessage(result.reason);
      return;
    }
    setPassword('');
    setSession(result.session);
    setAuthSession({
      accessToken: result.session.accessToken,
      userId: result.session.userId,
      email: result.email,
    });
    setMessage(`Signed in as ${result.email}.`);
    // An account created by an instructor arrives with a temporary password.
    // It must not be usable beyond the first sign-in, so the screen stops here
    // until the holder sets their own.
    const profile = await fetchMyProfile({
      accessToken: result.session.accessToken,
      userId: result.session.userId,
      email: result.email,
    });
    setMustChange(Boolean(profile?.mustChangePassword));
  };

  const changePassword = async () => {
    if (!authSession) return;
    if (newPassword !== confirmPassword) {
      setMessage('The two passwords do not match.');
      return;
    }
    const result = await changeMyPassword(authSession, newPassword);
    if (!result.ok) {
      setMessage(result.reason ?? 'The server refused the new password.');
      return;
    }
    setNewPassword('');
    setConfirmPassword('');
    setMustChange(false);
    setMessage('Password changed. The temporary password no longer works.');
  };

  const invite = async () => {
    if (!session || !cohortId) return;
    const result = await inviteStudent(session, { cohortId, email: inviteEmail, name: inviteName });
    if (!result.ok) {
      setInvitePassword('');
      setMessage(result.reason);
      return;
    }
    setInvitePassword(result.tempPassword);
    setInviteEmail('');
    setInviteName('');
    setMessage('Student account created — hand over the temporary password below.');
    setMembers(await fetchMembers(session.accessToken, cohortId));
    setProfiles(await fetchStudentProfiles(session.accessToken));
  };

  const assign = async () => {
    if (!session || !cohortId) return;
    const result = await createAssignment(session.accessToken, {
      cohortId,
      kind,
      itemId,
      dueAt: dueAt.trim() || null,
    });
    if (!result.ok) {
      setMessage(result.reason);
      return;
    }
    setMessage(`${itemId} assigned.`);
    setAssignments(await fetchAssignments(session.accessToken, cohortId));
  };

  const recordFor = (studentId: string) =>
    records.filter((record) => record.student_id === studentId);
  const emailFor = (studentId: string) =>
    profiles.find((profile) => profile.user_id === studentId)?.email ?? studentId.slice(0, 8);

  const createNewCohort = async () => {
    if (!session) return;
    const result = await createCohort(session, newCohort);
    if (!result.ok) {
      setMessage(result.reason);
      return;
    }
    setNewCohort('');
    setMessage('Cohort created.');
    await refresh(session.accessToken, null);
  };

  const addStudent = async () => {
    if (!session || !cohortId) return;
    const result = await addMemberByEmail(session, cohortId, studentEmail);
    const words: Record<string, string> = {
      added: 'Student added to the cohort.',
      already_member: 'That student is already in this cohort.',
      not_found: 'No account uses that email yet.',
      forbidden: 'That cohort is not yours.',
      error: 'The server refused the request.',
      not_configured: 'The server is not configured in this build.',
    };
    setMessage(words[result.status] ?? 'The server refused the request.');
    if (result.status === 'added') setStudentEmail('');
    await refresh(session.accessToken, cohortId);
  };

  // A cohort this account does not own means it is a student inside someone
  // else's cohort: the instructor controls are hidden from the screen, not only
  // refused by the database. An account that owns no cohort at all is treated as
  // an instructor, so a brand-new instructor can still create the first one.
  const isInstructor =
    Boolean(session) && !cohorts.some((cohort) => cohort.instructor_id !== session?.userId);
  const myId = session?.userId ?? '';
  const visibleMembers = isInstructor
    ? members
    : members.filter((member) => member.student_id === myId);

  const dropStudent = async (studentId: string) => {
    if (!session || !cohortId) return;
    const result = await removeMember(session, cohortId, studentId);
    setMessage(result.ok ? 'Student removed from the cohort.' : result.reason);
    await refresh(session.accessToken, cohortId);
  };

  return (
    <ScreenShell
      title="Instructor"
      showBack
      onBack={() => navigation?.goBack()}
      maxContentWidth={isDesktopUp ? CONTENT_WIDTH.wide : CONTENT_WIDTH.standard}
    >
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {!session ? (
          <Glass style={[styles.card, isDesktopUp && styles.authCard]}>
            <Text style={styles.cardTitle}>{'Instructor sign-in'}</Text>
            <Text style={styles.note}>
              The database decides what this account can see. An instructor sees their own cohort; a
              student sees their own record.
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor={COLORS.muted}
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              accessibilityLabel="Email"
            />
            <TextInput
              style={styles.input}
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
              style={{ alignSelf: 'flex-start' }}
              label={'Sign in'}
              onPress={() => void signIn()}
            />
            {message ? <Text style={styles.note}>{message}</Text> : null}
          </Glass>
        ) : mustChange ? (
          <Glass style={[styles.card, isDesktopUp && styles.authCard]}>
            <Text style={styles.cardTitle}>{'Set your own password'}</Text>
            <Text style={styles.note}>
              {
                'This account was created for you with a temporary password. Choose a new password now; the temporary one stops working.'
              }
            </Text>
            <TextInput
              style={styles.input}
              placeholder="New password (8+ characters)"
              placeholderTextColor={COLORS.muted}
              secureTextEntry
              value={newPassword}
              onChangeText={setNewPassword}
              accessibilityLabel="New password (8+ characters)"
            />
            <TextInput
              style={styles.input}
              placeholder="Repeat new password"
              placeholderTextColor={COLORS.muted}
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              accessibilityLabel="Repeat new password"
            />
            <Button
              variant="secondary"
              size="sm"
              style={{ alignSelf: 'flex-start' }}
              label={'Change password'}
              onPress={() => void changePassword()}
            />
            {message ? <Text style={styles.note}>{message}</Text> : null}
          </Glass>
        ) : (
          <>
            <Glass style={styles.card}>
              <Text style={styles.cardTitle}>{`Cohorts — ${cohorts.length}`}</Text>
              {cohorts.length === 0 ? (
                <Text style={styles.note}>
                  No cohort is linked to this account. A cohort and its members are created by the
                  school, not here.
                </Text>
              ) : null}
              <View style={isDesktopUp ? styles.grid : styles.stack}>
                {cohorts.map((cohort) => (
                  <Pressable
                    key={cohort.id}
                    onPress={() => setCohortId(cohort.id)}
                    style={[styles.row, gridItem]}
                    accessibilityRole="button"
                  >
                    <Text style={cohort.id === cohortId ? styles.rowActive : styles.rowText}>
                      {cohort.name}
                    </Text>
                    <Text
                      style={styles.note}
                    >{`${cohort.id === cohortId ? 'selected' : 'tap to open'}`}</Text>
                  </Pressable>
                ))}
              </View>
              {isInstructor ? (
                <View style={styles.rowTight}>
                  <TextInput
                    style={[styles.input, { flex: 1 }]}
                    placeholder="New cohort name"
                    placeholderTextColor={COLORS.muted}
                    value={newCohort}
                    onChangeText={setNewCohort}
                    accessibilityLabel="New cohort name"
                  />
                  <Button
                    variant="secondary"
                    size="sm"
                    style={{ alignSelf: 'flex-start' }}
                    label={'Create'}
                    onPress={() => void createNewCohort()}
                  />
                </View>
              ) : null}
              {message ? <Text style={styles.note}>{message}</Text> : null}
            </Glass>

            {cohortId ? (
              <>
                <View style={isDesktopUp ? styles.grid : styles.stackLg}>
                  {isInstructor ? (
                    <Glass style={[styles.card, gridItem]}>
                      <Text
                        style={styles.cardTitle}
                      >{`Assign — ${members.length} ${members.length === 1 ? 'student' : 'students'}`}</Text>
                      <View style={styles.rowTight}>
                        {(['scenario', 'skill', 'quiz'] as const).map((option) => (
                          <Pressable
                            key={option}
                            onPress={() => {
                              setKind(option);
                              setItemId(
                                option === 'scenario'
                                  ? (SCENARIOS[0]?.id ?? '')
                                  : option === 'skill'
                                    ? (SKILLS[0]?.id ?? '')
                                    : (quizSets[0]?.id ?? ''),
                              );
                            }}
                            style={[styles.chip, kind === option && styles.chipActive]}
                            accessibilityRole="button"
                          >
                            <Text style={kind === option ? styles.chipTextActive : styles.chipText}>
                              {option}
                            </Text>
                          </Pressable>
                        ))}
                      </View>
                      {kind === 'quiz' ? (
                        <TextInput
                          style={styles.input}
                          placeholder="Search quiz sets by title or id"
                          placeholderTextColor={COLORS.muted}
                          value={quizQuery}
                          onChangeText={setQuizQuery}
                          accessibilityLabel="Search quiz sets by title or id"
                        />
                      ) : null}
                      <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ gap: SPACING.sm }}
                      >
                        {items.map((item) => (
                          <Pressable
                            key={item.id}
                            onPress={() => setItemId(item.id)}
                            style={[styles.chip, itemId === item.id && styles.chipActive]}
                            accessibilityRole="button"
                          >
                            <Text
                              style={itemId === item.id ? styles.chipTextActive : styles.chipText}
                            >
                              {item.title}
                            </Text>
                          </Pressable>
                        ))}
                      </ScrollView>
                      <TextInput
                        style={styles.input}
                        placeholder="Due date YYYY-MM-DD (optional)"
                        placeholderTextColor={COLORS.muted}
                        value={dueAt}
                        onChangeText={setDueAt}
                        accessibilityLabel="Due date YYYY-MM-DD (optional)"
                      />
                      <Button
                        variant="secondary"
                        size="sm"
                        style={{ alignSelf: 'flex-start' }}
                        label={`Assign ${itemId}`}
                        onPress={() => void assign()}
                      />
                    </Glass>
                  ) : null}

                  <Glass style={[styles.card, gridItem]}>
                    <Text style={styles.cardTitle}>{`Assigned — ${assignments.length}`}</Text>
                    {assignments.length === 0 ? (
                      <Text style={styles.note}>{'Nothing assigned to this cohort yet.'}</Text>
                    ) : null}
                    {assignments.map((assignment) => (
                      <Text key={assignment.id} style={styles.note}>
                        {`• ${assignment.item_kind}: ${assignment.item_kind === 'quiz' ? (quizTitles.get(assignment.item_id) ?? assignment.item_id) : assignment.item_id}${assignment.due_at ? ` — due ${assignment.due_at}` : ''}`}
                      </Text>
                    ))}
                  </Glass>
                </View>

                <Glass style={styles.card}>
                  <Text style={styles.cardTitle}>{isInstructor ? 'Students' : 'Your record'}</Text>
                  {isInstructor ? (
                    <>
                      <View style={styles.rowTight}>
                        <TextInput
                          style={[styles.input, { flex: 1 }]}
                          placeholder="Student email"
                          placeholderTextColor={COLORS.muted}
                          autoCapitalize="none"
                          value={studentEmail}
                          onChangeText={setStudentEmail}
                          accessibilityLabel="Student email"
                        />
                        <Button
                          variant="secondary"
                          size="sm"
                          style={{ alignSelf: 'flex-start' }}
                          label={'Add'}
                          onPress={() => void addStudent()}
                        />
                      </View>
                      <View style={styles.rowTight}>
                        <TextInput
                          style={[styles.input, { flex: 1 }]}
                          placeholder="New student name"
                          placeholderTextColor={COLORS.muted}
                          value={inviteName}
                          onChangeText={setInviteName}
                          accessibilityLabel="New student name"
                        />
                      </View>
                      <View style={styles.rowTight}>
                        <TextInput
                          style={[styles.input, { flex: 1 }]}
                          placeholder="New student email"
                          placeholderTextColor={COLORS.muted}
                          autoCapitalize="none"
                          value={inviteEmail}
                          onChangeText={setInviteEmail}
                          accessibilityLabel="New student email"
                        />
                        <Button
                          variant="secondary"
                          size="sm"
                          style={{ alignSelf: 'flex-start' }}
                          label={'Invite'}
                          onPress={() => void invite()}
                        />
                      </View>
                    </>
                  ) : null}
                  {invitePassword ? (
                    <View style={{ gap: SPACING.xs }}>
                      <Text style={styles.rowText}>{`Temporary password: ${invitePassword}`}</Text>
                      <Text style={styles.note}>
                        {
                          'Shown once. Hand it to the student now — they must change it the first time they sign in.'
                        }
                      </Text>
                    </View>
                  ) : null}
                  {visibleMembers.length === 0 ? (
                    <Text style={styles.note}>
                      {isInstructor
                        ? 'No students in this cohort yet.'
                        : 'You are not in this cohort.'}
                    </Text>
                  ) : null}
                  {visibleMembers.map((member) => {
                    const rows = recordFor(member.student_id);
                    return (
                      <View key={member.student_id} style={{ gap: SPACING.xxs }}>
                        <View style={styles.row}>
                          <Text style={styles.rowText}>{emailFor(member.student_id)}</Text>
                          {isInstructor ? (
                            <Button
                              variant="ghost"
                              size="sm"
                              label="Remove"
                              textStyle={{ color: COLORS.mutedDark }}
                              style={{ paddingHorizontal: SPACING.sm }}
                              onPress={() => void dropStudent(member.student_id)}
                            />
                          ) : null}
                        </View>
                        <Text
                          style={styles.note}
                        >{`joined ${member.joined_at.slice(0, 10)} · ${rows.length === 0 ? 'no record synced' : `${rows.length} competency rows`}`}</Text>
                        {rows.length === 0 ? (
                          <Text style={styles.note}>{'No competency record synced yet.'}</Text>
                        ) : (
                          rows.map((record) => {
                            const sources = (record.source_id ?? '').split(',');
                            const assignment = assignments.find((item) =>
                              item.item_kind === 'quiz'
                                ? sources.includes(item.item_id)
                                : item.item_id === record.source_id,
                            );
                            const when = (record.last_evidence_at ?? record.updated_at).slice(
                              0,
                              10,
                            );
                            const from = `${SOURCE_LABEL[record.source ?? ''] ?? record.source ?? 'evidence'} · ${record.source_id ?? '—'}`;
                            return (
                              <View
                                key={`${record.student_id}-${record.competency_id}`}
                                style={{ gap: SPACING.xxs }}
                              >
                                <Text style={styles.rowText}>
                                  {competencyTitle(record.competency_id)}
                                </Text>
                                <Text style={styles.note}>
                                  {`${Math.round(record.score)}% on ${record.evidence_count} evidence items · last ${when}`}
                                </Text>
                                <Text
                                  style={styles.note}
                                >{`from ${from}${assignment ? ` · assignment${assignment.due_at ? ` due ${assignment.due_at}` : ''}` : ''}`}</Text>
                              </View>
                            );
                          })
                        )}
                      </View>
                    );
                  })}
                </Glass>
              </>
            ) : null}
          </>
        )}
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: SPACING.lg, paddingBottom: SPACING.xxxl, gap: SPACING.md },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.md },
  stack: { gap: SPACING.sm },
  stackLg: { gap: SPACING.md },
  authCard: { width: '100%', maxWidth: CONTENT_WIDTH.narrow, alignSelf: 'center' },
  card: { padding: SPACING.lg, gap: SPACING.sm },
  cardTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700' },
  note: { color: COLORS.mutedDark, fontSize: FONT_SIZE.xs, lineHeight: 16 },
  input: {
    minHeight: TOUCH.min,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.sm,
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
  },
  row: {
    minHeight: TOUCH.min,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.sm,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.glass1,
  },
  rowText: { color: COLORS.text, fontSize: FONT_SIZE.sm },
  rowActive: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  rowTight: { flexDirection: 'row', gap: SPACING.sm },
  chip: {
    minHeight: TOUCH.min,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.sm,
  },
  chipActive: { borderColor: COLORS.cyan },
  chipText: { color: COLORS.muted, fontSize: FONT_SIZE.xs },
  chipTextActive: { color: COLORS.cyan, fontSize: FONT_SIZE.xs, fontWeight: '600' },
});
