import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import type { AuthNavigation } from '../navigation/authRoutes';
import { COLORS, FONT_SIZE, SPACING, sharedStyles } from '../theme';
import Card from '../components/Card';
import Chip from '../components/Chip';
import EmptyState from '../components/EmptyState';
import ProgressRing from '../components/ProgressRing';
import StatCard from '../components/StatCard';
import { ALL_LESSONS, ALL_QUIZ_SETS } from '../data/catalog';
import { computeStreak, overallProgress } from '../agents/progressAgent';
import { dayString } from '../agents/studyCoach';
import { useProgressOptional } from '../state/ProgressContext';
import {
  ROLES,
  computeAchievements,
  initials,
  useProfileOptional,
  type RoleId,
} from '../state/ProfileContext';

interface ProfileScreenProps {
  navigation?: AuthNavigation;
}

function orDash(value: string | undefined): string {
  return value && value.trim().length > 0 ? value : 'Not provided';
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString();
}

/**
 * Profile (reference _7_fxip).
 *
 * Sections, in reference order: header + Edit Profile · identity card
 * (avatar, name, role, institution, location, motto, level badge +
 * progress bar) · 4-stat strip · Personal Information · Achievements ·
 * Skills & Proficiency · Learning Progress · Recent Activity · Sign
 * Out / Delete local profile.
 *
 * REAL DATA ONLY — named differences vs the reference's demo values:
 * - The reference shows "Sarah Ahmed · Level 4 · 72% · 1,460/2,000 XP".
 *   This app never had that person: it shows YOUR stored name, YOUR
 *   level (from the next uncompleted lesson) and YOUR overall % (from
 *   progressAgent). There is no XP system in the app, so the bar shows
 *   overall learning progress instead of XP.
 * - Stat tiles: Completed Courses = lessons you completed (real);
 *   Certificates -> Quizzes Passed (real; the app has no certificates);
 *   Average Rating -> Avg Quiz Score (real, or "—" with no attempts);
 *   Day Streak = real streak.
 * - Achievements are computed from real progress (first lesson,
 *   7-day streak, 90%+ quiz, 10 known cards, 20 reviewed cards) —
 *   not the reference's invented badges and counts.
 * - Skills & Proficiency shows your real learning areas (Lessons,
 *   Quizzes, Flashcards mastery) instead of invented 92%/88% skills.
 * - Learning Progress: ring = real overall %; legend = completed /
 *   remaining lessons; "Total Study Hours 148h" -> "Active Days"
 *   (real count — the app does not track study hours).
 * - Recent Activity lists only events that really happened: your
 *   latest quiz attempts (with real dates), your profile creation,
 *   and a lessons-completed summary. With no activity it shows an
 *   honest empty state instead of invented rows.
 * - Personal Information shows "Not provided" for anything you did
 *   not enter (phone, date of birth, gender, country) — never filler.
 */
export function ProfileDetail({ navigation }: ProfileScreenProps) {
  const { profile, signedIn, signOut, clearProfile, updateProfile } = useProfileOptional();
  const progress = useProgressOptional();
  const {
    completedLessonIds,
    quizBestScores,
    quizAttempts,
    flashcardMastery,
    activityDays,
    cardReviews,
  } = progress;

  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editDob, setEditDob] = useState('');
  const [editGender, setEditGender] = useState('');
  const [editCountry, setEditCountry] = useState('');
  const [editInstitution, setEditInstitution] = useState('');
  const [editProgram, setEditProgram] = useState('');
  const [editYear, setEditYear] = useState('');
  const [editStudentId, setEditStudentId] = useState('');
  const [editGradYear, setEditGradYear] = useState('');
  const [editRole, setEditRole] = useState<RoleId | null>(null);

  const today = dayString(new Date());
  const streak = useMemo(() => computeStreak(activityDays, today), [activityDays, today]);
  const totalLessons = ALL_LESSONS.length;
  const completedCount = completedLessonIds.size;
  const overall = useMemo(
    () =>
      overallProgress({
        completedLessonIds: Array.from(completedLessonIds),
        totalLessons,
        quizBestScores,
        flashcardMastery,
        activityDays,
      }),
    [completedLessonIds, totalLessons, quizBestScores, flashcardMastery, activityDays],
  );
  const nextLesson = ALL_LESSONS.find((lesson) => !completedLessonIds.has(lesson.id));
  const currentLevel = nextLesson ? nextLesson.level : 5;
  const levelName = nextLesson ? nextLesson.levelName : 'All levels complete';

  const passedQuizzes = Object.values(quizAttempts).filter((a) => a.pct >= 70).length;
  const bestScores = Object.values(quizBestScores);
  const avgQuiz =
    bestScores.length > 0
      ? Math.round(bestScores.reduce((s, v) => s + v, 0) / bestScores.length)
      : null;

  const knownCards = Object.values(flashcardMastery).reduce((s, m) => s + m.known, 0);
  const totalCards = Object.values(flashcardMastery).reduce((s, m) => s + m.total, 0);
  const reviewedCards = Object.keys(cardReviews).length;

  const achievements = useMemo(
    () =>
      computeAchievements({
        completedLessonCount: completedCount,
        streak,
        quizBestScores,
        knownCards,
        reviewedCards,
      }),
    [completedCount, streak, quizBestScores, knownCards, reviewedCards],
  );

  const lessonPct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
  const flashPct = totalCards > 0 ? Math.round((knownCards / totalCards) * 100) : 0;

  const recentActivity = useMemo(() => {
    const rows: { id: string; title: string; detail: string; time: string }[] = [];
    const attempts = Object.values(quizAttempts).sort((a, b) =>
      b.dateISO.localeCompare(a.dateISO),
    );
    for (const attempt of attempts.slice(0, 3)) {
      const set = ALL_QUIZ_SETS.find((s) => s.id === attempt.setId);
      rows.push({
        id: `quiz-${attempt.setId}-${attempt.dateISO}`,
        title: `Scored ${attempt.pct}% in Quiz: ${set ? set.title : attempt.setId}`,
        detail: `${attempt.score}/${attempt.total} correct`,
        time: formatDate(attempt.dateISO),
      });
    }
    if (completedCount > 0) {
      rows.push({
        id: 'lessons-summary',
        title: `Completed ${completedCount} lesson${completedCount === 1 ? '' : 's'}`,
        detail: `${completedCount} of ${totalLessons} lessons done`,
        time: 'To date',
      });
    }
    if (profile) {
      rows.push({
        id: 'profile-created',
        title: 'Profile created on this device',
        detail: 'Local-only profile — no account, no cloud',
        time: formatDate(profile.createdAtISO),
      });
    }
    return rows;
  }, [quizAttempts, completedCount, totalLessons, profile]);

  const startEditing = () => {
    if (!profile) return;
    setEditName(profile.name);
    setEditEmail(profile.email ?? '');
    setEditPhone(profile.phone ?? '');
    setEditDob(profile.dateOfBirth ?? '');
    setEditGender(profile.gender ?? '');
    setEditCountry(profile.country ?? '');
    setEditInstitution(profile.academic.institution ?? '');
    setEditProgram(profile.academic.program ?? '');
    setEditYear(profile.academic.year ?? '');
    setEditStudentId(profile.academic.studentId ?? '');
    setEditGradYear(profile.academic.graduationYear ?? '');
    setEditRole(profile.role);
    setEditing(true);
  };

  const saveEditing = () => {
    const trimmed = editName.trim();
    if (trimmed.length < 2 || !editRole) return;
    updateProfile({
      name: trimmed,
      email: editEmail.trim() || undefined,
      phone: editPhone.trim() || undefined,
      dateOfBirth: editDob.trim() || undefined,
      gender: editGender || undefined,
      country: editCountry.trim() || undefined,
      role: editRole,
      academic: {
        institution: editInstitution.trim() || undefined,
        program: editProgram.trim() || undefined,
        year: editYear.trim() || undefined,
        studentId: editStudentId.trim() || undefined,
        graduationYear: editGradYear.trim() || undefined,
      },
    });
    setEditing(false);
  };

  if (!profile) {
    return (
      <ScrollView
        style={sharedStyles.screenContainer}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.headerTitle}>Profile</Text>
        <EmptyState
          title="No local profile yet"
          message="Create a profile on this device to see your progress, achievements and details here."
          actionLabel="Create a local profile"
          onAction={() => navigation?.navigate('CreateAccount')}
        />
      </ScrollView>
    );
  }

  const personalRows: { label: string; value: string }[] = [
    { label: 'Full Name', value: profile.name },
    { label: 'Email', value: orDash(profile.email) },
    { label: 'Phone', value: orDash(profile.phone) },
    { label: 'Date of Birth', value: orDash(profile.dateOfBirth) },
    { label: 'Gender', value: orDash(profile.gender) },
    { label: 'Country', value: orDash(profile.country) },
    { label: 'Current Level', value: `Level ${currentLevel} — ${levelName}` },
    { label: 'Member Since', value: formatDate(profile.createdAtISO) },
  ];

  return (
    <ScrollView
      style={sharedStyles.screenContainer}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => (editing ? setEditing(false) : startEditing())}
        >
          <Text style={styles.editButtonText}>{editing ? 'Cancel' : '✎ Edit Profile'}</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.headerSub}>
        {signedIn ? 'Signed in on this device' : 'Signed out — sign in to unlock your profile'}
      </Text>

      {/* Identity card */}
      <Card style={styles.identityCard}>
        <View style={styles.identityRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials(profile.name)}</Text>
          </View>
          <View style={styles.identityText}>
            <Text style={styles.name}>{profile.name}</Text>
            <Text style={styles.roleLine}>{profile.role}</Text>
            <Text style={styles.metaLine}>{orDash(profile.academic.institution)}</Text>
            <Text style={styles.metaLine}>{orDash(profile.country)}</Text>
            <Text style={styles.motto}>“Better care. A healthier tomorrow.”</Text>
          </View>
        </View>
        <View style={styles.levelBox}>
          <Text style={styles.levelTitle}>
            Level {currentLevel} · {levelName}
          </Text>
          <View style={styles.levelBarTrack}>
            <View style={[styles.levelBarFill, { width: `${overall}%` }]} />
          </View>
          <Text style={styles.levelPct}>{overall}% complete</Text>
        </View>
      </Card>

      {/* Stat strip */}
      <View style={styles.statsRow}>
        <StatCard label="Completed Lessons" value={String(completedCount)} sub={`of ${totalLessons}`} />
        <StatCard label="Quizzes Passed" value={String(passedQuizzes)} sub="score 70% or more" />
        <StatCard label="Avg Quiz Score" value={avgQuiz === null ? '—' : `${avgQuiz}%`} sub={avgQuiz === null ? 'no attempts yet' : 'best scores'} />
        <StatCard label="Day Streak" value={String(streak)} sub={streak === 1 ? 'day' : 'days'} />
      </View>

      {editing ? (
        <Card style={styles.editCard}>
          <Text style={styles.sectionTitle}>Edit Profile</Text>
          <Text style={styles.label}>Full Name *</Text>
          <TextInput style={sharedStyles.input} value={editName} onChangeText={setEditName} placeholder="Full Name" placeholderTextColor={COLORS.mutedDark} autoCapitalize="words" />
          <Text style={styles.label}>Email</Text>
          <TextInput style={sharedStyles.input} value={editEmail} onChangeText={setEditEmail} placeholder="Email (optional)" placeholderTextColor={COLORS.mutedDark} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} />
          <Text style={styles.label}>Phone</Text>
          <TextInput style={sharedStyles.input} value={editPhone} onChangeText={setEditPhone} placeholder="Phone (optional)" placeholderTextColor={COLORS.mutedDark} keyboardType="phone-pad" />
          <Text style={styles.label}>Date of Birth</Text>
          <TextInput style={sharedStyles.input} value={editDob} onChangeText={setEditDob} placeholder="DD / MM / YYYY (optional)" placeholderTextColor={COLORS.mutedDark} />
          <Text style={styles.label}>Country</Text>
          <TextInput style={sharedStyles.input} value={editCountry} onChangeText={setEditCountry} placeholder="Country (optional)" placeholderTextColor={COLORS.mutedDark} autoCapitalize="words" />
          <Text style={styles.label}>Gender</Text>
          <View style={styles.chips}>
            {['Female', 'Male', 'Prefer not to say'].map((g) => (
              <Chip key={g} label={g} selected={editGender === g} onPress={() => setEditGender(g)} />
            ))}
          </View>
          <Text style={styles.label}>Role</Text>
          <View style={styles.chips}>
            {ROLES.map((r) => (
              <Chip key={r.id} label={r.title} selected={editRole === r.id} onPress={() => setEditRole(r.id)} />
            ))}
          </View>
          <Text style={styles.label}>University / College</Text>
          <TextInput style={sharedStyles.input} value={editInstitution} onChangeText={setEditInstitution} placeholder="University / College (optional)" placeholderTextColor={COLORS.mutedDark} autoCapitalize="words" />
          <Text style={styles.label}>Department</Text>
          <TextInput style={sharedStyles.input} value={editProgram} onChangeText={setEditProgram} placeholder="Department (optional)" placeholderTextColor={COLORS.mutedDark} autoCapitalize="words" />
          <Text style={styles.label}>Academic Level</Text>
          <TextInput style={sharedStyles.input} value={editYear} onChangeText={setEditYear} placeholder="e.g. 1st Year (optional)" placeholderTextColor={COLORS.mutedDark} />
          <Text style={styles.label}>Student ID</Text>
          <TextInput style={sharedStyles.input} value={editStudentId} onChangeText={setEditStudentId} placeholder="Student ID (optional)" placeholderTextColor={COLORS.mutedDark} autoCapitalize="none" autoCorrect={false} />
          <Text style={styles.label}>Graduation Year</Text>
          <TextInput style={sharedStyles.input} value={editGradYear} onChangeText={setEditGradYear} placeholder="e.g. 2029 (optional)" placeholderTextColor={COLORS.mutedDark} keyboardType="number-pad" />
          <TouchableOpacity style={[sharedStyles.primaryButton, styles.saveButton]} onPress={saveEditing}>
            <Text style={sharedStyles.primaryButtonText}>Save Changes</Text>
          </TouchableOpacity>
        </Card>
      ) : (
        <>
          {/* Personal Information */}
          <Text style={styles.sectionTitle}>Personal Information</Text>
          <Card>
            <View style={styles.grid2}>
              {personalRows.map((row) => (
                <View key={row.label} style={styles.gridCell}>
                  <Text style={styles.cellLabel}>{row.label}</Text>
                  <Text style={styles.cellValue}>{row.value}</Text>
                </View>
              ))}
            </View>
          </Card>

          {/* Achievements — real progress only */}
          <Text style={styles.sectionTitle}>Achievements</Text>
          <Text style={styles.sectionSub}>Earned from your real study progress — nothing is pre-filled.</Text>
          {achievements.map((achievement) => (
            <Card key={achievement.id} style={styles.achievementCard}>
              <View style={styles.achievementRow}>
                <View style={[styles.achievementBadge, achievement.completed ? styles.achievementBadgeDone : null]}>
                  <Text style={styles.achievementBadgeText}>{achievement.completed ? '★' : '☆'}</Text>
                </View>
                <View style={styles.achievementText}>
                  <Text style={styles.achievementTitle}>
                    {achievement.title}
                    {achievement.completed ? ' · Completed' : ''}
                  </Text>
                  <Text style={styles.achievementDesc}>{achievement.description}</Text>
                  <View style={styles.miniBarTrack}>
                    <View
                      style={[
                        styles.miniBarFill,
                        { width: `${achievement.total > 0 ? Math.round((achievement.progress / achievement.total) * 100) : 0}%` },
                      ]}
                    />
                  </View>
                  <Text style={styles.achievementProgress}>
                    {achievement.progress}/{achievement.total}
                  </Text>
                </View>
              </View>
            </Card>
          ))}

          {/* Skills & Proficiency — real learning areas */}
          <Text style={styles.sectionTitle}>Skills &amp; Proficiency</Text>
          <Text style={styles.sectionSub}>
            Your real mastery by learning area — lessons, quizzes and flashcards.
          </Text>
          <Card>
            {[
              { label: 'Lessons', pct: lessonPct, detail: `${completedCount}/${totalLessons} lessons` },
              { label: 'Quizzes', pct: avgQuiz ?? 0, detail: avgQuiz === null ? 'no attempts yet' : `${avgQuiz}% average best score` },
              { label: 'Flashcards', pct: flashPct, detail: totalCards === 0 ? 'no cards reviewed yet' : `${knownCards}/${totalCards} known` },
            ].map((skill) => (
              <View key={skill.label} style={styles.skillRow}>
                <View style={styles.skillHeader}>
                  <Text style={styles.skillLabel}>{skill.label}</Text>
                  <Text style={styles.skillPct}>{skill.pct}%</Text>
                </View>
                <View style={styles.miniBarTrack}>
                  <View style={[styles.miniBarFill, { width: `${skill.pct}%` }]} />
                </View>
                <Text style={styles.skillDetail}>{skill.detail}</Text>
              </View>
            ))}
          </Card>

          {/* Learning Progress */}
          <Text style={styles.sectionTitle}>Learning Progress</Text>
          <Card>
            <View style={styles.progressRow}>
              <ProgressRing progress={overall / 100} size={120} thickness={10} subLabel={`Level ${currentLevel}`} />
              <View style={styles.progressLegend}>
                <Text style={styles.legendLine}>● Completed Lessons — {completedCount}/{totalLessons}</Text>
                <Text style={styles.legendLine}>○ Remaining Lessons — {totalLessons - completedCount}/{totalLessons}</Text>
                <Text style={styles.legendLine}>★ Active Days — {activityDays.length}</Text>
              </View>
            </View>
          </Card>

          {/* Recent Activity — real events only */}
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          {recentActivity.length === 0 ? (
            <EmptyState
              title="No activity yet"
              message="Complete a lesson or a quiz and it will show up here."
              actionLabel="Continue Learning"
              onAction={() => navigation?.navigate('Learn')}
            />
          ) : (
            recentActivity.map((item) => (
              <Card key={item.id} style={styles.activityCard}>
                <View style={styles.activityRow}>
                  <View style={styles.activityText}>
                    <Text style={styles.activityTitle}>{item.title}</Text>
                    <Text style={styles.activityDetail}>{item.detail}</Text>
                  </View>
                  <Text style={styles.activityTime}>{item.time}</Text>
                </View>
              </Card>
            ))
          )}

          {/* Sign out / delete */}
          <Card style={styles.dangerCard}>
            <TouchableOpacity
              style={sharedStyles.outlineButton}
              onPress={() => {
                signOut();
                navigation?.navigate('Welcome');
              }}
            >
              <Text style={sharedStyles.outlineButtonText}>Sign Out</Text>
            </TouchableOpacity>
            <Text style={styles.dangerNote}>
              Signing out only locks this profile. Your data stays on this device.
            </Text>
            {confirmDelete ? (
              <>
                <Text style={styles.deleteWarning}>
                  Delete this local profile? This cannot be undone. Your learning progress stays
                  on the device, but the profile details are gone.
                </Text>
                <TouchableOpacity
                  style={[sharedStyles.primaryButton, styles.deleteButton]}
                  onPress={() => {
                    clearProfile();
                    setConfirmDelete(false);
                    navigation?.navigate('Welcome');
                  }}
                >
                  <Text style={styles.deleteButtonText}>Yes, delete my local profile</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.cancelButton} onPress={() => setConfirmDelete(false)}>
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
              </>
            ) : (
              <TouchableOpacity style={styles.deleteLink} onPress={() => setConfirmDelete(true)}>
                <Text style={styles.deleteLinkText}>Delete my local profile</Text>
              </TouchableOpacity>
            )}
          </Card>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.xxxl,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xxl,
    fontWeight: '800',
  },
  headerSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.xs,
    marginBottom: SPACING.md,
  },
  editButton: {
    borderWidth: 1,
    borderColor: COLORS.cyan,
    borderRadius: 999,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  editButtonText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  identityCard: {
    borderColor: COLORS.cyan,
  },
  identityRow: {
    flexDirection: 'row',
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.cyanDim,
    borderWidth: 1,
    borderColor: COLORS.cyan,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  avatarText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xxl,
    fontWeight: '800',
  },
  identityText: {
    flex: 1,
  },
  name: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xl,
    fontWeight: '800',
  },
  roleLine: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: 2,
  },
  metaLine: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: 2,
  },
  motto: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    fontStyle: 'italic',
    marginTop: SPACING.sm,
  },
  levelBox: {
    marginTop: SPACING.lg,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
  },
  levelTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  levelBarTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.surface3,
    marginTop: SPACING.sm,
    overflow: 'hidden',
  },
  levelBarFill: {
    height: 8,
    backgroundColor: COLORS.cyan,
    borderRadius: 4,
  },
  levelPct: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.xs,
    textAlign: 'right',
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.md,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '700',
    marginTop: SPACING.xl,
    marginBottom: SPACING.sm,
  },
  sectionSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 19,
    marginBottom: SPACING.sm,
  },
  grid2: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  gridCell: {
    width: '50%',
    paddingVertical: SPACING.sm,
    paddingRight: SPACING.sm,
  },
  cellLabel: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  cellValue: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    marginTop: 2,
    lineHeight: 21,
  },
  achievementCard: {
    marginBottom: SPACING.sm,
  },
  achievementRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  achievementBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  achievementBadgeDone: {
    borderColor: COLORS.cyan,
    backgroundColor: COLORS.cyanDim,
  },
  achievementBadgeText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  achievementText: {
    flex: 1,
  },
  achievementTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  achievementDesc: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: 2,
  },
  achievementProgress: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: 4,
  },
  miniBarTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.surface3,
    marginTop: SPACING.sm,
    overflow: 'hidden',
  },
  miniBarFill: {
    height: 6,
    backgroundColor: COLORS.cyan,
    borderRadius: 3,
  },
  skillRow: {
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSoft,
  },
  skillHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  skillLabel: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  skillPct: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  skillDetail: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: 4,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressLegend: {
    flex: 1,
    marginLeft: SPACING.lg,
  },
  legendLine: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    lineHeight: 24,
  },
  activityCard: {
    marginBottom: SPACING.sm,
  },
  activityRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  activityText: {
    flex: 1,
    marginRight: SPACING.md,
  },
  activityTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    lineHeight: 21,
  },
  activityDetail: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: 2,
  },
  activityTime: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
  },
  editCard: {
    marginTop: SPACING.md,
  },
  label: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.md,
    marginBottom: SPACING.xs,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  saveButton: {
    marginTop: SPACING.lg,
  },
  dangerCard: {
    marginTop: SPACING.xl,
    borderColor: COLORS.danger,
  },
  dangerNote: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 19,
    marginTop: SPACING.sm,
    textAlign: 'center',
  },
  deleteWarning: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.md,
  },
  deleteButton: {
    backgroundColor: COLORS.danger,
    marginTop: SPACING.md,
  },
  deleteButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  cancelButton: {
    marginTop: SPACING.sm,
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  cancelButtonText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  deleteLink: {
    marginTop: SPACING.md,
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  deleteLinkText: {
    color: COLORS.danger,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
});

// ---------------------------------------------------------------------------
// Design view (design_18). Real data only; the old screen is ProfileDetail,
// opened by "Edit Profile". Honest differences vs the mockup: no photo or
// quote (initials circle), "XP" is lessons done, ratings/certificates become
// quiz average and badges earned, skills are real study metrics, and the
// activity list is the real local activity (or an empty-state line).
// ---------------------------------------------------------------------------
import DesignCanvas, { Box, DText, Hit } from '../components/DesignCanvas';
import DesignShell from '../components/DesignShell';

const K = 1.0554;
const CYN = '#19E6F4';
const SHELL_18 = {
  items: [152, 190, 229, 268, 307, 347, 388, 428, 468, 509, 550, 592, 632, 682].map((y, i) => ({
    y: Math.round(y * K),
    ...([{ tab: 'Home' }, { tab: 'Learn' }, { stack: 'Specialties' }, { tab: 'Quizzes' }, { stack: 'ClinicalCases' },
      { stack: 'SimulationLab' }, { stack: 'Store' }, { stack: 'Forum' }, { stack: 'DoctorChannels' }, { stack: 'Community' },
      { stack: 'Library' }, { stack: 'Messages' }, { stack: 'Notifications' }, { stack: 'Settings' }][i] as object),
  })),
  tabs: [
    { x: 237, tab: 'Home', label: 'Home' }, { x: 345, tab: 'Learn', label: 'Learn' }, { x: 444, stack: 'Store', label: 'Store' },
    { x: 539, stack: 'Forum', label: 'Forum' }, { x: 641, stack: 'Community', label: 'Community' }, { x: 737, tab: 'More', label: 'More' },
  ],
  sidebarW: 177, itemH: 41, badgeX: 152, badgeYs: [Math.round(592 * K), Math.round(632 * K)], badgeR: 13,
  user: { nameX: 70, nameY: 905, roleY: 921, avatarX: 41, avatarY: 910, w: 100, cardY: 886, cardH: 57, size: 11 },
  logoutY: 971, tabY: 1504, tabH: 90, current: 'Settings',
};
const kx = (n: number) => n * K;

export default function ProfileScreen({ navigation }: ProfileScreenProps) {
  const { profile } = useProfileOptional();
  const progress = useProgressOptional();
  const [detail, setDetail] = useState(false);
  const { completedLessonIds, quizBestScores, quizAttempts, flashcardMastery, activityDays, cardReviews } = progress;
  const today = dayString(new Date());
  const streak = computeStreak(activityDays, today);
  const total = ALL_LESSONS.length;
  const done = completedLessonIds.size;
  const overall = overallProgress({
    completedLessonIds: Array.from(completedLessonIds), totalLessons: total, quizBestScores, flashcardMastery, activityDays,
  });
  const next = ALL_LESSONS.find((l) => !completedLessonIds.has(l.id));
  const level = next ? next.level : 5;
  const levelName = next ? next.levelName : 'All levels complete';
  const scores = Object.values(quizBestScores);
  const avgQuiz = scores.length ? Math.round(scores.reduce((s, x) => s + x, 0) / scores.length) : 0;
  const passed = Object.values(quizAttempts).filter((a) => a.pct >= 70).length;
  const known = Object.values(flashcardMastery).reduce((s, m) => s + m.known, 0);
  const cards = Object.values(flashcardMastery).reduce((s, m) => s + m.total, 0);
  const reviewed = Object.keys(cardReviews).length;
  const ach = computeAchievements({ completedLessonCount: done, streak, quizBestScores, knownCards: known, reviewedCards: reviewed });
  const earned = ach.filter((a) => a.completed).length;
  const pct = (a: number, b: number) => (b > 0 ? Math.min(100, Math.round((a / b) * 100)) : 0);
  const acts = useMemo(() => {
    const rows: { t: string; d: string; w: string }[] = [];
    const at = Object.values(quizAttempts).sort((a, b) => b.dateISO.localeCompare(a.dateISO));
    for (const a of at.slice(0, 3)) {
      const set = ALL_QUIZ_SETS.find((s) => s.id === a.setId);
      rows.push({ t: `Scored ${a.pct}% in Quiz: ${set ? set.title : a.setId}`, d: `${a.score}/${a.total} correct`, w: formatDate(a.dateISO) });
    }
    if (done > 0) rows.push({ t: `Completed ${done} lesson${done === 1 ? '' : 's'}`, d: `${done} of ${total} lessons done`, w: 'To date' });
    if (streak > 0) rows.push({ t: `${streak}-day study streak`, d: 'Keep it going tomorrow', w: 'Today' });
    if (known > 0) rows.push({ t: `Marked ${known} flashcard${known === 1 ? '' : 's'} as known`, d: `${known} of ${cards} cards`, w: 'To date' });
    if (profile) rows.push({ t: 'Profile created on this device', d: 'Local-only profile, no account, no cloud', w: formatDate(profile.createdAtISO) });
    return rows.slice(0, 5);
  }, [quizAttempts, done, total, profile, streak, known, cards]);

  if (detail) {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.background }}>
        <TouchableOpacity onPress={() => setDetail(false)} accessibilityLabel="Back to Profile" style={{ padding: SPACING.md }}>
          <Text style={{ color: COLORS.cyan, fontSize: FONT_SIZE.md }}>‹ Profile</Text>
        </TouchableOpacity>
        <ProfileDetail navigation={navigation} />
      </View>
    );
  }
  const name = profile?.name ?? 'Guest';
  const a = profile?.academic ?? {};
  const roleLabel = ROLES.find((r) => r.id === profile?.role)?.title ?? 'Local profile';
  const dash = (s?: string) => (s && s.trim() ? s : '—');
  const info: [number, number, string, string][] = [
    [237, 388, 'Full Name', name], [237, 471, 'Phone', dash(profile?.phone)],
    [237, 430, 'Email', dash(profile?.email)], [237, 513, 'Date of Birth', dash(profile?.dateOfBirth)],
    [522, 388, 'Gender', dash(profile?.gender)], [522, 430, 'Nationality', dash(profile?.country)],
    [522, 471, 'Current Level', `Level ${level} - ${levelName}`],
    [522, 513, 'Enrollment Date', profile ? formatDate(profile.createdAtISO) : '—'],
  ];
  const tiles: [number, number, string, string][] = [
    [244, 274, String(done), 'Lessons Done'], [399, 274, String(earned), 'Badges Earned'],
    [527, 274, scores.length ? `${avgQuiz}%` : '—', 'Avg Quiz Score'], [670, 274, String(streak), 'Day Streak'],
  ];
  const skills: [number, number, string, number, string][] = [
    [236, 824, 'Lessons Completed', pct(done, total), `${pct(done, total)}%`],
    [236, 870, 'Quizzes Passed', pct(passed, Math.max(1, Object.keys(quizAttempts).length)), `${passed}`],
    [236, 917, 'Overall Progress', overall, `${overall}%`],
    [522, 824, 'Quiz Average', avgQuiz, scores.length ? `${avgQuiz}%` : '—'],
    [522, 870, 'Flashcards Known', pct(known, cards), `${pct(known, cards)}%`],
    [522, 917, 'Study Streak', pct(streak, 30), `${streak}d`],
  ];
  const tileX = [197, 300, 412, 523, 635];
  const act = (o: string) => navigation?.navigate(o as never);
  return (
    <DesignCanvas bg={require('../../assets/design/bg-profile.jpg')} designW={800} designH={1600}>
      <DesignShell navigation={navigation as never} cfg={SHELL_18 as never} />
      <Hit x={kx(630)} y={kx(25)} w={kx(106)} h={kx(32)} onPress={() => setDetail(true)} label="Edit Profile" />
      <Hit x={kx(185)} y={kx(25)} w={kx(50)} h={kx(34)} onPress={() => act('Settings')} label="Menu" />
      <Box x={kx(197)} y={kx(98)} w={kx(112)} h={kx(112)} style={{ borderRadius: 999, borderWidth: 3, borderColor: CYN, backgroundColor: '#0B3556', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: '#fff', fontSize: 34, fontWeight: '700' }}>{initials(name)}</Text>
      </Box>
      <DText x={kx(333)} y={kx(98)} w={kx(210)} size={kx(21)} weight="700">{name}</DText>
      <DText x={kx(333)} y={kx(125)} w={kx(210)} size={kx(13)} color="#BBD3EA">{roleLabel}</DText>
      <DText x={kx(333)} y={kx(149)} w={kx(210)} size={kx(12)}>{dash(a.institution)}</DText>
      <DText x={kx(333)} y={kx(175)} w={kx(210)} size={kx(12)}>{dash(profile?.country)}</DText>
      <DText x={kx(600)} y={kx(117)} w={kx(120)} size={kx(15)} weight="600">{`Level ${level}`}</DText>
      <DText x={kx(600)} y={kx(138)} w={kx(120)} size={kx(11)} color="#BBD3EA">{levelName.length > 22 ? `${levelName.slice(0, 21)}…` : levelName}</DText>
      <Box x={kx(558)} y={kx(164)} w={kx(120)} h={kx(8)} style={{ borderRadius: 99, backgroundColor: 'rgba(30,110,150,0.5)', overflow: 'hidden' }}>
        <View style={{ width: `${overall}%`, height: '100%', backgroundColor: CYN }} />
      </Box>
      <DText x={kx(670)} y={kx(156)} w={kx(56)} size={kx(14)} weight="600" align="right">{`${overall}%`}</DText>
      <DText x={kx(558)} y={kx(182)} w={kx(168)} size={kx(10.5)} align="right" color="#D7E8F7">{`${done} / ${total} lessons`}</DText>
      {tiles.map(([x, y, v, l]) => (
        <React.Fragment key={l}>
          <DText x={kx(x)} y={kx(y - 10)} w={kx(70)} size={kx(18)} weight="600">{v}</DText>
          <DText x={kx(x)} y={kx(y + 14)} w={kx(80)} size={kx(10.5)} color="#D7E8F7">{l}</DText>
        </React.Fragment>
      ))}
      {info.map(([x, y, l, v]) => (
        <React.Fragment key={l}>
          <DText x={kx(x)} y={kx(y - 11)} w={kx(210)} size={kx(10.5)} color="#9FB4CC">{l}</DText>
          <DText x={kx(x)} y={kx(y + 6)} w={kx(210)} size={kx(11.5)}>{v.length > 30 ? `${v.slice(0, 29)}…` : v}</DText>
        </React.Fragment>
      ))}
      {tileX.map((x, i) => {
        const g = ach[i];
        if (!g) return null;
        return (
          <React.Fragment key={g.id}>
            <DText x={kx(x)} y={kx(680)} w={kx(98)} size={kx(11.5)} weight="600" align="center">{g.title.length > 16 ? `${g.title.slice(0, 15)}…` : g.title}</DText>
            <DText x={kx(x)} y={kx(699)} w={kx(98)} size={kx(9)} color="#BBD3EA" align="center">{g.description.length > 28 ? `${g.description.slice(0, 27)}…` : g.description}</DText>
            {g.completed ? (
              <DText x={kx(x)} y={kx(722)} w={kx(98)} size={kx(10.5)} color="#22E6B0" align="center">✔ Completed</DText>
            ) : (
              <>
                <Box x={kx(x + 8)} y={kx(731)} w={kx(60)} h={kx(5)} style={{ borderRadius: 9, backgroundColor: 'rgba(30,110,150,0.5)', overflow: 'hidden' }}>
                  <View style={{ width: `${pct(g.progress, g.total)}%`, height: '100%', backgroundColor: CYN }} />
                </Box>
                <DText x={kx(x + 72)} y={kx(725)} w={kx(30)} size={kx(9)} color="#BBD3EA">{`${g.progress}/${g.total}`}</DText>
              </>
            )}
          </React.Fragment>
        );
      })}
      {skills.map(([x, y, l, p, t]) => (
        <React.Fragment key={l}>
          <DText x={kx(x + 3)} y={kx(y - 8)} w={kx(150)} size={kx(11)}>{l}</DText>
          <DText x={kx(x + 150)} y={kx(y - 8)} w={kx(52)} size={kx(11)} align="right">{t}</DText>
          <Box x={kx(x + 3)} y={kx(y + 10)} w={kx(199)} h={kx(6)} style={{ borderRadius: 9, backgroundColor: 'rgba(30,110,150,0.5)', overflow: 'hidden' }}>
            <View style={{ width: `${p}%`, height: '100%', backgroundColor: CYN }} />
          </Box>
        </React.Fragment>
      ))}
      <Box x={kx(206)} y={kx(1015)} w={kx(86)} h={kx(86)} style={{ borderRadius: 999, borderWidth: 7, borderColor: 'rgba(30,110,150,0.5)', alignItems: 'center', justifyContent: 'center' }}>
        <Box x={-7} y={-7} w={kx(86)} h={kx(86)} style={{ borderRadius: 999, borderWidth: 7, borderColor: overall > 0 ? CYN : 'transparent', borderRightColor: overall > 25 ? CYN : 'transparent', borderBottomColor: overall > 50 ? CYN : 'transparent', borderLeftColor: overall > 75 ? CYN : 'transparent', transform: [{ rotate: '-45deg' }] }} />
        <Text style={{ color: '#fff', fontSize: 17, fontWeight: '600' }}>{`${overall}%`}</Text>
      </Box>
      {([
        [1033, `${done} / ${total}`, 'Lessons Completed'], [1059, `${passed}`, 'Quizzes Passed'], [1086, `${known} / ${cards}`, 'Flashcards Known'],
      ] as [number, string, string][]).map(([y, v, l]) => (
        <React.Fragment key={l}>
          <DText x={kx(348)} y={kx(y - 8)} w={kx(120)} size={kx(11)}>{l}</DText>
          <DText x={kx(430)} y={kx(y - 8)} w={kx(92)} size={kx(11)} align="right">{v}</DText>
        </React.Fragment>
      ))}
      <DText x={kx(627)} y={kx(1039)} w={kx(80)} size={kx(10.5)} color="#D7E8F7">Study Days</DText>
      <DText x={kx(627)} y={kx(1057)} w={kx(80)} size={kx(18)} weight="600">{String(Object.keys(activityDays).length)}</DText>
      {[0, 1, 2, 3, 4].filter((i) => i >= Math.max(1, acts.length)).map((i) => (
        <Box key={`hide-${i}`} x={kx(186)} y={kx(1183 + i * 48.5 - 25)} w={kx(555)} h={kx(50)} style={{ backgroundColor: i === 4 ? '#06193a' : '#031b36' }} />
      ))}
      {(acts.length ? acts : [{ t: 'No activity yet', d: 'Finish a lesson or a quiz and it shows up here', w: '' }]).map((r, i) => (
        <React.Fragment key={`${r.t}-${i}`}>
          <DText x={kx(252)} y={kx(1183 + i * 48.5 - 16)} w={kx(380)} size={kx(11)} weight="500">{r.t.length > 46 ? `${r.t.slice(0, 45)}…` : r.t}</DText>
          <DText x={kx(252)} y={kx(1183 + i * 48.5 + 2)} w={kx(380)} size={kx(9.5)} color="#9FB4CC">{r.d}</DText>
          <DText x={kx(600)} y={kx(1183 + i * 48.5 - 9)} w={kx(100)} size={kx(9.5)} align="right" color="#D7E8F7">{r.w}</DText>
        </React.Fragment>
      ))}
    </DesignCanvas>
  );
}
