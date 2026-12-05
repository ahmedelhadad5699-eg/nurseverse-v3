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
import { Glass } from '../ui/kit2';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../theme';
import { SCENARIOS } from '../data/scenarios';
import { SKILLS } from '../data/skills';
import {
  createAssignment,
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
} from '../instructor/remote';

type Props = { navigation?: NativeStackScreenProps<RootStackParamList, 'Instructor'>['navigation'] };

export default function InstructorScreen({ navigation }: Props) {
  const [session, setSession] = useState<InstructorSession | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [cohorts, setCohorts] = useState<Cohort[]>([]);
  const [cohortId, setCohortId] = useState<string | null>(null);
  const [members, setMembers] = useState<CohortMember[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [records, setRecords] = useState<CompetencyRecord[]>([]);
  const [kind, setKind] = useState<'scenario' | 'skill'>('scenario');
  const [itemId, setItemId] = useState(SCENARIOS[0]?.id ?? '');
  const [dueAt, setDueAt] = useState('');

  const items = useMemo(
    () => (kind === 'scenario' ? SCENARIOS.map((s) => ({ id: s.id, title: s.title })) : SKILLS.map((s) => ({ id: s.id, title: s.title }))),
    [kind],
  );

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
    setMessage(`Signed in as ${result.email}.`);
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

  const recordFor = (studentId: string) => records.filter((record) => record.student_id === studentId);

  return (
    <ScreenShell title="Instructor" showBack onBack={() => navigation?.goBack()}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {!session ? (
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>{'Instructor sign-in'}</Text>
            <Text style={styles.note}>
              The database decides what this account can see. An instructor sees their own cohort; a student sees their
              own record.
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor={COLORS.muted}
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor={COLORS.muted}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
            <Pressable onPress={() => void signIn()} style={styles.button}>
              <Text style={styles.buttonText}>{'Sign in'}</Text>
            </Pressable>
            {message ? <Text style={styles.note}>{message}</Text> : null}
          </Glass>
        ) : (
          <>
            <Glass style={styles.card}>
              <Text style={styles.cardTitle}>{`Cohorts — ${cohorts.length}`}</Text>
              {cohorts.length === 0 ? (
                <Text style={styles.note}>
                  No cohort is linked to this account. A cohort and its members are created by the school, not here.
                </Text>
              ) : null}
              {cohorts.map((cohort) => (
                <Pressable key={cohort.id} onPress={() => setCohortId(cohort.id)} style={styles.row}>
                  <Text style={cohort.id === cohortId ? styles.rowActive : styles.rowText}>{cohort.name}</Text>
                  <Text style={styles.note}>{`${cohort.id === cohortId ? 'selected' : 'tap to open'}`}</Text>
                </Pressable>
              ))}
              {message ? <Text style={styles.note}>{message}</Text> : null}
            </Glass>

            {cohortId ? (
              <>
                <Glass style={styles.card}>
                  <Text style={styles.cardTitle}>{`Assign — ${members.length} ${members.length === 1 ? 'student' : 'students'}`}</Text>
                  <View style={styles.rowTight}>
                    {(['scenario', 'skill'] as const).map((option) => (
                      <Pressable
                        key={option}
                        onPress={() => {
                          setKind(option);
                          setItemId(option === 'scenario' ? SCENARIOS[0]?.id ?? '' : SKILLS[0]?.id ?? '');
                        }}
                        style={[styles.chip, kind === option && styles.chipActive]}
                      >
                        <Text style={kind === option ? styles.chipTextActive : styles.chipText}>{option}</Text>
                      </Pressable>
                    ))}
                  </View>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
                    {items.map((item) => (
                      <Pressable
                        key={item.id}
                        onPress={() => setItemId(item.id)}
                        style={[styles.chip, itemId === item.id && styles.chipActive]}
                      >
                        <Text style={itemId === item.id ? styles.chipTextActive : styles.chipText}>{item.title}</Text>
                      </Pressable>
                    ))}
                  </ScrollView>
                  <TextInput
                    style={styles.input}
                    placeholder="Due date YYYY-MM-DD (optional)"
                    placeholderTextColor={COLORS.muted}
                    value={dueAt}
                    onChangeText={setDueAt}
                  />
                  <Pressable onPress={() => void assign()} style={styles.button}>
                    <Text style={styles.buttonText}>{`Assign ${itemId}`}</Text>
                  </Pressable>
                </Glass>

                <Glass style={styles.card}>
                  <Text style={styles.cardTitle}>{`Assigned — ${assignments.length}`}</Text>
                  {assignments.length === 0 ? <Text style={styles.note}>{'Nothing assigned to this cohort yet.'}</Text> : null}
                  {assignments.map((assignment) => (
                    <Text key={assignment.id} style={styles.note}>
                      {`• ${assignment.item_kind}: ${assignment.item_id}${assignment.due_at ? ` — due ${assignment.due_at}` : ''}`}
                    </Text>
                  ))}
                </Glass>

                <Glass style={styles.card}>
                  <Text style={styles.cardTitle}>{'Students'}</Text>
                  {members.length === 0 ? <Text style={styles.note}>{'No students in this cohort yet.'}</Text> : null}
                  {members.map((member) => {
                    const rows = recordFor(member.student_id);
                    return (
                      <View key={member.student_id} style={{ gap: 2 }}>
                        <Text style={styles.rowText}>{member.student_id.slice(0, 8)}</Text>
                        {rows.length === 0 ? (
                          <Text style={styles.note}>{'No competency record synced yet.'}</Text>
                        ) : (
                          rows.map((record) => (
                            <Text key={`${record.student_id}-${record.competency_id}`} style={styles.note}>
                              {`${record.competency_id}: ${Math.round(record.score)}% on ${record.evidence_count} evidence items`}
                            </Text>
                          ))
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
  card: { padding: SPACING.lg, gap: 8 },
  cardTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700' },
  note: { color: COLORS.mutedDark, fontSize: FONT_SIZE.xs, lineHeight: 16 },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 8,
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
  },
  button: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: COLORS.cyan,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: 8,
  },
  buttonText: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '600' },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: SPACING.sm,
    borderRadius: RADIUS.md,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  rowText: { color: COLORS.text, fontSize: FONT_SIZE.sm },
  rowActive: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  rowTight: { flexDirection: 'row', gap: 6 },
  chip: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
  },
  chipActive: { borderColor: COLORS.cyan },
  chipText: { color: COLORS.muted, fontSize: FONT_SIZE.xs },
  chipTextActive: { color: COLORS.cyan, fontSize: FONT_SIZE.xs, fontWeight: '600' },
});
