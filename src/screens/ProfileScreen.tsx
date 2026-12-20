import React, { useMemo, useState } from 'react';
import { Pressable } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Image, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import SideDrawer from '../components/SideDrawer';
import { useDesktopSidebar } from '../components/shellLayout';
import { Screen, Hero, Ring, Glass, Badge, Stat, CTA, UI } from '../ui/kit2';
import { totalXp } from '../data/xp';
import type { AuthNavigation } from '../navigation/authRoutes';
import { CONTENT_WIDTH, COLORS, FONT_SIZE, SPACING, TYPE, sharedStyles, CATEGORY } from '../theme';
import Card from '../components/Card';
import Button from '../components/Button';
import Chip from '../components/Chip';
import EmptyState from '../components/EmptyState';
import ProgressRing from '../components/ProgressRing';
import StatCard from '../components/StatCard';
import { LESSON_INDEX, QUIZ_INDEX, TOTAL_LESSONS } from '../data/lessonIndex';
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
import { signOutEverywhere } from '../student/account';
import { pickProfilePhoto } from '../ui/profilePhoto';

const BADGE_ICON: Record<string, any> = {
  'first-lesson': 'footsteps',
  'streak-7': 'flame',
  'quiz-90': 'trophy',
  'cards-10': 'albums',
  'review-20': 'repeat',
};

// Arabic under the English achievement label (EN first, AR underneath).
const BADGE_TITLE_AR: Record<string, string> = {
  'first-lesson': 'الخطوات الأولى',
  'streak-7': 'سلسلة التعلم',
  'quiz-90': 'نجم الاختبارات',
  'cards-10': 'بطل البطاقات',
  'review-20': 'مراجع ثابت',
};

type AchievementItem = ReturnType<typeof computeAchievements>[number];

/**
 * Achievement circles + labels + counts, shared by ProfileDetail and the
 * default profile view.
 *
 * Clipping fix (Ahmed's screenshot): Badge's root uses flexBasis for its
 * width, so it must sit inside a ROW. The old markup placed it directly in
 * a column wrapper, where flexBasis became its HEIGHT and squeezed the
 * label vertically, while the unsized wrapper let it shrink horizontally.
 * Here each cell is a fixed share of the row (3 across at 320/390px,
 * wrapping to a centred second row), the Badge sits in its own centred
 * row at full width, and the Arabic label + count flow underneath with
 * explicit line heights and no fixed height or line cap — nothing can
 * be cut off vertically or horizontally.
 */
function AchievementGrid({ items }: { items: AchievementItem[] }) {
  return (
    <>
      <View style={achievementStyles.grid}>
        {items.map((achievement) => (
          <View key={achievement.id} style={achievementStyles.cell}>
            <View style={achievementStyles.badgeRow}>
              <Badge
                icon={BADGE_ICON[achievement.id] ?? 'star'}
                label={achievement.title}
                on={achievement.completed}
                c1={COLORS.warning}
                c2={COLORS.streak}
              />
            </View>
            {BADGE_TITLE_AR[achievement.id] ? (
              <Text style={achievementStyles.labelAr}>{BADGE_TITLE_AR[achievement.id]}</Text>
            ) : null}
            <Text style={achievementStyles.count}>
              {achievement.progress}/{achievement.total}
            </Text>
          </View>
        ))}
      </View>
      <View style={achievementStyles.descriptions}>
        {items.map((achievement) => (
          <Text key={achievement.id} style={achievementStyles.description}>
            {achievement.title}: {achievement.description}
          </Text>
        ))}
      </View>
    </>
  );
}

const achievementStyles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    justifyContent: 'center',
    rowGap: SPACING.lg,
    columnGap: SPACING.sm,
    width: '100%',
    minWidth: 0,
  },
  cell: {
    // 3 across inside the padded card at 320px (256px inner: 3 x ~77px
    // + 2 x 8px gaps) and 390px; the remaining badges wrap centred.
    flexBasis: '30%',
    flexGrow: 0,
    flexShrink: 1,
    minWidth: 68,
    maxWidth: 104,
    alignItems: 'center',
    paddingHorizontal: SPACING.xxs,
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-start',
    width: '100%',
    minWidth: 0,
  },
  labelAr: {
    color: UI.muted,
    fontSize: FONT_SIZE.xs,
    lineHeight: 18,
    textAlign: 'center',
    writingDirection: 'rtl',
    alignSelf: 'stretch',
    marginTop: SPACING.xxs,
  },
  count: {
    color: UI.muted,
    fontSize: FONT_SIZE.xs,
    lineHeight: 16,
    fontWeight: '700',
    textAlign: 'center',
    alignSelf: 'stretch',
    marginTop: SPACING.xxs,
  },
  descriptions: {
    marginTop: SPACING.md,
    gap: SPACING.sm,
    width: '100%',
    minWidth: 0,
  },
  description: {
    color: UI.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    flexShrink: 1,
  },
});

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
  const totalLessons = TOTAL_LESSONS;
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
  const nextLesson = LESSON_INDEX.find((lesson) => !completedLessonIds.has(lesson.id));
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
    const attempts = Object.values(quizAttempts).sort((a, b) => b.dateISO.localeCompare(a.dateISO));
    for (const attempt of attempts.slice(0, 3)) {
      const set = QUIZ_INDEX.find((s) => s.id === attempt.setId);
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
        detail: 'Profile on this device; progress and competency sync when signed in',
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
        <Text style={styles.headerTitle} accessibilityRole="header">
          Profile
        </Text>
        <EmptyState
          title="No profile yet"
          message="Create a profile on this device to see your progress, achievements and details here."
          actionLabel="Create your account"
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
        <Text style={styles.headerTitle} accessibilityRole="header">
          Profile
        </Text>
        <Button
          variant="secondary"
          size="sm"
          label={editing ? 'Cancel' : '✎ Edit Profile'}
          onPress={() => (editing ? setEditing(false) : startEditing())}
        />
      </View>
      <Text style={styles.headerSub}>
        {signedIn ? 'Signed in on this device' : 'Signed out — sign in to unlock your profile'}
      </Text>

      {/* Identity hero (v5) */}
      <Hero style={{ paddingVertical: SPACING.xl, marginBottom: SPACING.md }}>
        <View style={styles.identityRow}>
          <Pressable
            style={styles.avatar}
            accessibilityRole="button"
            accessibilityLabel="Upload profile photo"
            onPress={() => {
              void pickProfilePhoto().then((uri) => {
                if (uri) updateProfile({ avatarDataUrl: uri });
              });
            }}
          >
            {profile.avatarDataUrl ? (
              <Image
                source={{ uri: profile.avatarDataUrl }}
                style={{ width: '100%', height: '100%', borderRadius: 999 }}
                accessibilityLabel="Profile photo"
              />
            ) : (
              <Text style={styles.avatarText}>{initials(profile.name)}</Text>
            )}
          </Pressable>
          <View style={styles.identityText}>
            <Text style={[styles.name, TYPE.heroTitle]}>{profile.name}</Text>
            <Text style={[styles.roleLine, TYPE.heroSmall, { fontWeight: '700' }]}>
              {profile.role}
            </Text>
            <Text style={[styles.metaLine, TYPE.heroSmall]}>
              {orDash(profile.academic.institution)} · {orDash(profile.country)}
            </Text>
          </View>
          <Ring pct={overall} size={64} />
        </View>
        <Text
          style={{ ...TYPE.title, color: COLORS.white, fontWeight: '800', marginTop: SPACING.lg }}
        >
          Level {currentLevel} · {levelName}
        </Text>
        <View style={styles.levelBarTrack}>
          <View style={[styles.levelBarFill, { width: `${overall}%` }]} />
        </View>
        <View
          style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: SPACING.sm }}
        >
          <Text style={TYPE.heroSmall}>{overall}% complete</Text>
          <Text style={{ ...TYPE.label, color: COLORS.white, fontWeight: '800' }}>
            {totalXp(quizAttempts, completedCount)} XP
          </Text>
        </View>
      </Hero>

      {/* Stat strip */}
      <View style={styles.statsRow}>
        <StatCard
          label="Completed Lessons"
          value={String(completedCount)}
          sub={`of ${totalLessons}`}
        />
        <StatCard label="Quizzes Passed" value={String(passedQuizzes)} sub="score 70% or more" />
        <StatCard
          label="Avg Quiz Score"
          value={avgQuiz === null ? '—' : `${avgQuiz}%`}
          sub={avgQuiz === null ? 'no attempts yet' : 'best scores'}
        />
        <StatCard label="Day Streak" value={String(streak)} sub={streak === 1 ? 'day' : 'days'} />
      </View>

      {editing ? (
        <Card style={styles.editCard}>
          <Text style={styles.sectionTitle} accessibilityRole="header">
            Edit Profile
          </Text>
          <Text style={styles.label}>Full Name *</Text>
          <TextInput
            style={sharedStyles.input}
            value={editName}
            onChangeText={setEditName}
            placeholder="Full Name"
            placeholderTextColor={COLORS.mutedDark}
            autoCapitalize="words"
            accessibilityLabel="Full Name"
          />
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={sharedStyles.input}
            value={editEmail}
            onChangeText={setEditEmail}
            placeholder="Email (optional)"
            placeholderTextColor={COLORS.mutedDark}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            accessibilityLabel="Email (device profile only)"
          />
          <Text style={styles.label}>
            Device profile only — this does not change your server account email.
          </Text>
          <Text style={styles.label}>Phone</Text>
          <TextInput
            style={sharedStyles.input}
            value={editPhone}
            onChangeText={setEditPhone}
            placeholder="Phone (optional)"
            placeholderTextColor={COLORS.mutedDark}
            keyboardType="phone-pad"
            accessibilityLabel="Phone (optional)"
          />
          <Text style={styles.label}>Date of Birth</Text>
          <TextInput
            style={sharedStyles.input}
            value={editDob}
            onChangeText={setEditDob}
            placeholder="DD / MM / YYYY (optional)"
            placeholderTextColor={COLORS.mutedDark}
            accessibilityLabel="DD / MM / YYYY (optional)"
          />
          <Text style={styles.label}>Country</Text>
          <TextInput
            style={sharedStyles.input}
            value={editCountry}
            onChangeText={setEditCountry}
            placeholder="Country (optional)"
            placeholderTextColor={COLORS.mutedDark}
            autoCapitalize="words"
            accessibilityLabel="Country (optional)"
          />
          <Text style={styles.label}>Gender</Text>
          <View style={styles.chips}>
            {['Female', 'Male', 'Prefer not to say'].map((g) => (
              <Chip
                key={g}
                label={g}
                selected={editGender === g}
                onPress={() => setEditGender(g)}
              />
            ))}
          </View>
          <Text style={styles.label}>Role</Text>
          <View style={styles.chips}>
            {ROLES.map((r) => (
              <Chip
                key={r.id}
                label={r.title}
                selected={editRole === r.id}
                onPress={() => setEditRole(r.id)}
              />
            ))}
          </View>
          <Text style={styles.label}>University / College</Text>
          <TextInput
            style={sharedStyles.input}
            value={editInstitution}
            onChangeText={setEditInstitution}
            placeholder="University / College (optional)"
            placeholderTextColor={COLORS.mutedDark}
            autoCapitalize="words"
            accessibilityLabel="University / College (optional)"
          />
          <Text style={styles.label}>Department</Text>
          <TextInput
            style={sharedStyles.input}
            value={editProgram}
            onChangeText={setEditProgram}
            placeholder="Department (optional)"
            placeholderTextColor={COLORS.mutedDark}
            autoCapitalize="words"
            accessibilityLabel="Department (optional)"
          />
          <Text style={styles.label}>Academic Level</Text>
          <TextInput
            style={sharedStyles.input}
            value={editYear}
            onChangeText={setEditYear}
            placeholder="e.g. 1st Year (optional)"
            placeholderTextColor={COLORS.mutedDark}
            accessibilityLabel="e.g. 1st Year (optional)"
          />
          <Text style={styles.label}>Student ID</Text>
          <TextInput
            style={sharedStyles.input}
            value={editStudentId}
            onChangeText={setEditStudentId}
            placeholder="Student ID (optional)"
            placeholderTextColor={COLORS.mutedDark}
            autoCapitalize="none"
            autoCorrect={false}
            accessibilityLabel="Student ID (optional)"
          />
          <Text style={styles.label}>Graduation Year</Text>
          <TextInput
            style={sharedStyles.input}
            value={editGradYear}
            onChangeText={setEditGradYear}
            placeholder="e.g. 2029 (optional)"
            placeholderTextColor={COLORS.mutedDark}
            keyboardType="number-pad"
            accessibilityLabel="e.g. 2029 (optional)"
          />
          <Button
            variant="secondary"
            label={profile.avatarDataUrl ? 'Change profile photo' : 'Upload profile photo'}
            fullWidth
            style={styles.saveButton}
            onPress={() => {
              void pickProfilePhoto().then((uri) => {
                if (uri) updateProfile({ avatarDataUrl: uri });
              });
            }}
          />
          {profile.avatarDataUrl ? (
            <Button
              variant="ghost"
              label="Remove photo"
              fullWidth
              onPress={() => updateProfile({ avatarDataUrl: undefined })}
            />
          ) : null}
          <Button
            label="Save Changes"
            size="lg"
            fullWidth
            style={styles.saveButton}
            onPress={saveEditing}
          />
        </Card>
      ) : (
        <>
          {/* Personal Information */}
          <Text style={styles.sectionTitle} accessibilityRole="header">
            Personal Information
          </Text>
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
          <Text style={styles.sectionTitle} accessibilityRole="header">
            Achievements
          </Text>
          <Text style={styles.sectionSub}>
            Earned from your real study progress — nothing is pre-filled.
          </Text>
          <Glass style={{ padding: SPACING.lg }}>
            <AchievementGrid items={achievements} />
          </Glass>

          {/* Skills & Proficiency — real learning areas */}
          <Text style={styles.sectionTitle} accessibilityRole="header">
            Skills &amp; Proficiency
          </Text>
          <Text style={styles.sectionSub}>
            Your real mastery by learning area — lessons, quizzes and flashcards.
          </Text>
          <Card>
            {[
              {
                label: 'Lessons',
                pct: lessonPct,
                detail: `${completedCount}/${totalLessons} lessons`,
              },
              {
                label: 'Quizzes',
                pct: avgQuiz ?? 0,
                detail: avgQuiz === null ? 'no attempts yet' : `${avgQuiz}% average best score`,
              },
              {
                label: 'Flashcards',
                pct: flashPct,
                detail:
                  totalCards === 0 ? 'no cards reviewed yet' : `${knownCards}/${totalCards} known`,
              },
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
          <Text style={styles.sectionTitle} accessibilityRole="header">
            Learning Progress
          </Text>
          <Card>
            <View style={styles.progressRow}>
              <ProgressRing
                progress={overall / 100}
                size={120}
                thickness={10}
                subLabel={`Level ${currentLevel}`}
              />
              <View style={styles.progressLegend}>
                <Text style={styles.legendLine}>
                  ● Completed Lessons — {completedCount}/{totalLessons}
                </Text>
                <Text style={styles.legendLine}>
                  ○ Remaining Lessons — {totalLessons - completedCount}/{totalLessons}
                </Text>
                <Text style={styles.legendLine}>★ Active Days — {activityDays.length}</Text>
              </View>
            </View>
          </Card>

          {/* Recent Activity — real events only */}
          <Text style={styles.sectionTitle} accessibilityRole="header">
            Recent Activity
          </Text>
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
            <Button
              variant="secondary"
              label="Sign Out"
              size="lg"
              fullWidth
              onPress={() => {
                signOut();
                void signOutEverywhere();
                navigation?.navigate('Welcome');
              }}
            />
            <Text style={styles.dangerNote}>
              Signing out locks this profile and revokes server sessions on this device. Progress
              stays here and in your account.
            </Text>
            {confirmDelete ? (
              <>
                <Text style={styles.deleteWarning}>
                  Delete this device profile? This cannot be undone. Learning progress stays on the
                  device and in your server account, but the profile details here are gone. This
                  does not delete the server account.
                </Text>
                <Button
                  variant="danger"
                  label="Yes, delete my device profile"
                  size="lg"
                  fullWidth
                  style={{ marginTop: SPACING.md }}
                  onPress={() => {
                    clearProfile();
                    void signOutEverywhere();
                    setConfirmDelete(false);
                    navigation?.navigate('Welcome');
                  }}
                />
                <Button
                  variant="ghost"
                  label="Cancel"
                  fullWidth
                  style={{ marginTop: SPACING.sm }}
                  onPress={() => setConfirmDelete(false)}
                />
              </>
            ) : (
              <Button
                variant="secondary"
                label="Delete my device profile"
                fullWidth
                style={{ marginTop: SPACING.md }}
                onPress={() => setConfirmDelete(true)}
              />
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
    width: '100%',
    maxWidth: CONTENT_WIDTH.standard,
    alignSelf: 'center',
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
    lineHeight: 19,
    marginTop: SPACING.xs,
    marginBottom: SPACING.md,
  },
  identityCard: {
    borderColor: COLORS.cyan,
  },
  identityRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    rowGap: SPACING.sm,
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
    minWidth: 160,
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
    marginTop: SPACING.xxs,
  },
  metaLine: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.xxs,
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
    marginTop: SPACING.xxs,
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
    marginTop: SPACING.xxs,
  },
  achievementProgress: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.xs,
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
    marginTop: SPACING.xs,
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
    marginTop: SPACING.xxs,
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
});

// ---------------------------------------------------------------------------
// Design view (design_18). Real data only; the old screen is ProfileDetail,
// opened by "Edit Profile". Honest differences vs the mockup: no photo or
// quote (initials circle), "XP" is lessons done, ratings/certificates become
// quiz average and badges earned, skills are real study metrics, and the
// activity list is the real local activity (or an empty-state line).
// ---------------------------------------------------------------------------
import DesignCanvas, { Box, DText, Hit, InitialsText } from '../components/DesignCanvas';
import DesignShell from '../components/DesignShell';

const PHB = {
  width: 44,
  height: 44,
  borderRadius: 14,
  backgroundColor: COLORS.glass2,
  borderWidth: 1,
  borderColor: UI.line,
  alignItems: 'center',
  justifyContent: 'center',
} as const;
const PSEC = {
  color: UI.text,
  fontSize: FONT_SIZE.lg,
  fontWeight: '800',
  marginTop: SPACING.xl,
  marginBottom: SPACING.md,
} as const;
const K = 1.0554;
const CYN = COLORS.cyan;
const SHELL_18 = {
  items: [152, 190, 229, 268, 307, 347, 388, 428, 468, 509, 550, 592, 632, 682].map((y, i) => ({
    y: Math.round(y * K),
    ...([
      { tab: 'Home' },
      { tab: 'Learn' },
      { stack: 'Specialties' },
      { tab: 'Quizzes' },
      { stack: 'ClinicalCases' },
      { stack: 'SimulationLab' },
      { stack: 'Store' },
      { stack: 'Forum' },
      { stack: 'DoctorChannels' },
      { stack: 'Community' },
      { stack: 'Library' },
      { stack: 'Messages' },
      { stack: 'Notifications' },
      { stack: 'Settings' },
    ][i] as object),
  })),
  tabs: [
    { x: 237, tab: 'Home', label: 'Home' },
    { x: 345, tab: 'Learn', label: 'Learn' },
    { x: 444, stack: 'Store', label: 'Store' },
    { x: 539, stack: 'Forum', label: 'Forum' },
    { x: 641, stack: 'Community', label: 'Community' },
    { x: 737, tab: 'More', label: 'More' },
  ],
  sidebarW: 177,
  itemH: 41,
  badgeX: 152,
  badgeYs: [Math.round(592 * K), Math.round(632 * K)],
  badgeR: 13,
  user: {
    nameX: 70,
    nameY: 905,
    roleY: 921,
    avatarX: 41,
    avatarY: 910,
    w: 100,
    cardY: 886,
    cardH: 57,
    size: 11,
  },
  logoutY: 971,
  tabY: 1504,
  tabH: 90,
  current: 'Settings',
};
const kx = (n: number) => n * K;

export default function ProfileScreen({ navigation }: ProfileScreenProps) {
  const { profile } = useProfileOptional();
  const progress = useProgressOptional();
  const [detail, setDetail] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const desktopSidebar = useDesktopSidebar(); // desktop: persistent sidebar replaces hamburger+drawer
  const {
    completedLessonIds,
    quizBestScores,
    quizAttempts,
    flashcardMastery,
    activityDays,
    cardReviews,
  } = progress;
  const today = dayString(new Date());
  const streak = computeStreak(activityDays, today);
  const total = TOTAL_LESSONS;
  const done = completedLessonIds.size;
  const overall = overallProgress({
    completedLessonIds: Array.from(completedLessonIds),
    totalLessons: total,
    quizBestScores,
    flashcardMastery,
    activityDays,
  });
  const next = LESSON_INDEX.find((l) => !completedLessonIds.has(l.id));
  const level = next ? next.level : 5;
  const levelName = next ? next.levelName : 'All levels complete';
  const scores = Object.values(quizBestScores);
  const avgQuiz = scores.length ? Math.round(scores.reduce((s, x) => s + x, 0) / scores.length) : 0;
  const passed = Object.values(quizAttempts).filter((a) => a.pct >= 70).length;
  const known = Object.values(flashcardMastery).reduce((s, m) => s + m.known, 0);
  const cards = Object.values(flashcardMastery).reduce((s, m) => s + m.total, 0);
  const reviewed = Object.keys(cardReviews).length;
  const ach = computeAchievements({
    completedLessonCount: done,
    streak,
    quizBestScores,
    knownCards: known,
    reviewedCards: reviewed,
  });
  const earned = ach.filter((a) => a.completed).length;
  const pct = (a: number, b: number) => (b > 0 ? Math.min(100, Math.round((a / b) * 100)) : 0);
  const acts = useMemo(() => {
    const rows: { t: string; d: string; w: string }[] = [];
    const at = Object.values(quizAttempts).sort((a, b) => b.dateISO.localeCompare(a.dateISO));
    for (const a of at.slice(0, 3)) {
      const set = QUIZ_INDEX.find((s) => s.id === a.setId);
      rows.push({
        t: `Scored ${a.pct}% in Quiz: ${set ? set.title : a.setId}`,
        d: `${a.score}/${a.total} correct`,
        w: formatDate(a.dateISO),
      });
    }
    if (done > 0)
      rows.push({
        t: `Completed ${done} lesson${done === 1 ? '' : 's'}`,
        d: `${done} of ${total} lessons done`,
        w: 'To date',
      });
    if (streak > 0)
      rows.push({ t: `${streak}-day study streak`, d: 'Keep it going tomorrow', w: 'Today' });
    if (known > 0)
      rows.push({
        t: `Marked ${known} flashcard${known === 1 ? '' : 's'} as known`,
        d: `${known} of ${cards} cards`,
        w: 'To date',
      });
    if (profile)
      rows.push({
        t: 'Profile created on this device',
        d: 'Profile on this device; progress and competency sync when signed in',
        w: formatDate(profile.createdAtISO),
      });
    return rows.slice(0, 5);
  }, [quizAttempts, done, total, profile, streak, known, cards]);

  if (detail) {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.background }}>
        <Button
          variant="ghost"
          size="sm"
          label="‹ Profile"
          accessibilityLabel="Back to Profile"
          style={{ alignSelf: 'flex-start', margin: SPACING.sm }}
          onPress={() => setDetail(false)}
        />
        <ProfileDetail navigation={navigation} />
      </View>
    );
  }
  const name = profile?.name ?? 'Guest';
  const a = profile?.academic ?? {};
  const roleLabel = ROLES.find((r) => r.id === profile?.role)?.title ?? 'Local profile';
  const dash = (s?: string) => (s && s.trim() ? s : '—');
  const info: [number, number, string, string][] = [
    [237, 388, 'Full Name', name],
    [237, 471, 'Phone', dash(profile?.phone)],
    [237, 430, 'Email', dash(profile?.email)],
    [237, 513, 'Date of Birth', dash(profile?.dateOfBirth)],
    [522, 388, 'Gender', dash(profile?.gender)],
    [522, 430, 'Nationality', dash(profile?.country)],
    [522, 471, 'Current Level', `Level ${level} - ${levelName}`],
    [522, 513, 'Enrollment Date', profile ? formatDate(profile.createdAtISO) : '—'],
  ];
  const tiles: [number, number, string, string][] = [
    [244, 274, String(done), 'Lessons Done'],
    [399, 274, String(earned), 'Badges Earned'],
    [527, 274, scores.length ? `${avgQuiz}%` : '—', 'Avg Quiz Score'],
    [670, 274, String(streak), 'Day Streak'],
  ];
  const skills: [number, number, string, number, string][] = [
    [236, 824, 'Lessons Completed', pct(done, total), `${pct(done, total)}%`],
    [
      236,
      870,
      'Quizzes Passed',
      pct(passed, Math.max(1, Object.keys(quizAttempts).length)),
      `${passed}`,
    ],
    [236, 917, 'Overall Progress', overall, `${overall}%`],
    [522, 824, 'Quiz Average', avgQuiz, scores.length ? `${avgQuiz}%` : '—'],
    [522, 870, 'Flashcards Known', pct(known, cards), `${pct(known, cards)}%`],
    [522, 917, 'Study Streak', pct(streak, 30), `${streak}d`],
  ];
  const nav = navigation as { navigate: (n: string, p?: object) => void } | undefined;
  const xp = totalXp(quizAttempts, done);
  const skillRows: [string, number, string][] = [
    ['Lessons completed', pct(done, total), `${done} / ${total}`],
    [
      'Quizzes passed (70%+)',
      pct(passed, Math.max(1, Object.keys(quizAttempts).length)),
      `${passed}`,
    ],
    ['Quiz average', avgQuiz, scores.length ? `${avgQuiz}%` : '—'],
    ['Flashcards known', pct(known, cards), `${known} / ${cards}`],
    ['Study streak (goal 30 days)', pct(streak, 30), `${streak}d`],
  ];
  return (
    <Screen>
      <ScrollView
        contentContainerStyle={{
          padding: SPACING.lg,
          paddingBottom: SPACING.xxxl,
          width: '100%',
          maxWidth: CONTENT_WIDTH.standard,
          alignSelf: 'center',
        }}
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: SPACING.md,
            marginBottom: SPACING.lg,
          }}
        >
          {desktopSidebar ? null : (
            <Pressable
              onPress={() => setMenuOpen(true)}
              accessibilityRole="button"
              accessibilityLabel="Open menu"
              style={({ pressed }) => [PHB, pressed && { opacity: 0.8, borderColor: COLORS.cyan }]}
            >
              <Ionicons name="menu" size={22} color={UI.text} />
            </Pressable>
          )}
          <Text style={{ color: UI.text, fontSize: FONT_SIZE.xl, fontWeight: '800', flex: 1 }}>
            Profile
          </Text>
          <Pressable
            onPress={() => setDetail(true)}
            accessibilityRole="button"
            accessibilityLabel="Edit Profile"
            style={({ pressed }) => [PHB, pressed && { opacity: 0.8, borderColor: COLORS.cyan }]}
          >
            <Ionicons name="create-outline" size={20} color={UI.text} />
          </Pressable>
        </View>
        <Hero style={{ paddingVertical: SPACING.xl }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING.lg }}>
            <View
              style={{
                width: 64,
                height: 64,
                borderRadius: 32,
                borderWidth: 3,
                borderColor: CYN,
                backgroundColor: COLORS.surface3,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ color: COLORS.white, fontSize: FONT_SIZE.xl, fontWeight: '800' }}>
                {initials(name)}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={TYPE.heroTitle} numberOfLines={1}>
                {name}
              </Text>
              <Text style={TYPE.heroSmall} numberOfLines={1}>
                {roleLabel}
              </Text>
              <Text style={TYPE.heroSmall} numberOfLines={1}>
                {dash(a.institution)} · {dash(profile?.country)}
              </Text>
            </View>
          </View>
          <Text
            style={{ ...TYPE.title, color: COLORS.white, fontWeight: '800', marginTop: SPACING.lg }}
          >{`Level ${level} · ${levelName}`}</Text>
          <View
            style={{
              height: 8,
              borderRadius: 4,
              backgroundColor: COLORS.glassStrong,
              marginTop: SPACING.sm,
              overflow: 'hidden',
            }}
          >
            <View style={{ width: `${overall}%`, height: '100%', backgroundColor: CYN }} />
          </View>
          <View
            style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: SPACING.sm }}
          >
            <Text
              style={TYPE.heroSmall}
            >{`${overall}% complete · ${done} / ${total} lessons`}</Text>
            <Text
              style={{ ...TYPE.label, color: COLORS.white, fontWeight: '800' }}
            >{`${xp} XP`}</Text>
          </View>
        </Hero>
        <View style={{ flexDirection: 'row', gap: SPACING.md, marginTop: SPACING.md }}>
          <Stat icon="book" value={String(done)} label="Lessons done" tint={COLORS.cyan} />
          <Stat icon="ribbon" value={String(earned)} label="Badges earned" tint={COLORS.warning} />
        </View>
        <View style={{ flexDirection: 'row', gap: SPACING.md, marginTop: SPACING.md }}>
          <Stat
            icon="star"
            value={scores.length ? `${avgQuiz}%` : '—'}
            label="Avg quiz score"
            tint={CATEGORY.violet}
          />
          <Stat icon="flame" value={String(streak)} label="Day streak" tint={COLORS.streak} />
        </View>

        <Text style={PSEC}>Badges</Text>
        <Glass style={{ padding: SPACING.lg }}>
          <AchievementGrid items={ach} />
        </Glass>

        <Text style={PSEC}>Skills and proficiency</Text>
        <Glass style={{ padding: SPACING.lg, gap: SPACING.md }}>
          {skillRows.map(([l, pc, t]) => (
            <View key={l}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ color: UI.text, fontSize: FONT_SIZE.sm }}>{l}</Text>
                <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm }}>{t}</Text>
              </View>
              <View
                style={{
                  height: 6,
                  borderRadius: 3,
                  backgroundColor: COLORS.glass3,
                  marginTop: SPACING.sm,
                  overflow: 'hidden',
                }}
              >
                <View style={{ width: `${pc}%`, height: '100%', backgroundColor: CYN }} />
              </View>
            </View>
          ))}
        </Glass>

        <Text style={PSEC}>Recent activity</Text>
        <Glass style={{ padding: SPACING.lg, gap: SPACING.md }}>
          {(acts.length
            ? acts
            : [{ t: 'No activity yet', d: 'Finish a lesson or a quiz and it shows up here', w: '' }]
          ).map((r, i) => (
            <View key={`${r.t}-${i}`}>
              <Text style={{ color: UI.text, fontSize: FONT_SIZE.sm, fontWeight: '600' }}>
                {r.t}
              </Text>
              <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm }}>
                {r.w ? `${r.d} · ${r.w}` : r.d}
              </Text>
            </View>
          ))}
        </Glass>
        <View style={{ marginTop: SPACING.lg }}>
          <CTA label="Edit profile" icon="create-outline" onPress={() => setDetail(true)} />
        </View>
      </ScrollView>
      <SideDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        navigation={nav as never}
        current="Profile"
      />
    </Screen>
  );
}
