import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import PageShell from '../ui/PageShell';
import { Glass, Hero, UI } from '../ui/kit2';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { DECK_INDEX, LESSON_INDEX, TOTAL_LESSONS } from '../data/catalog-index';
import { useProgressOptional } from '../state/ProgressContext';
import { initials, useProfileOptional } from '../state/ProfileContext';
import { overallProgress } from '../agents/progressAgent';
import { COLORS, FONT_SIZE, SPACING, cyanAlpha } from '../theme';
import { isFeatureEnabled } from '../config/featureFlags';
import { currentOwnerIdentity } from '../state/ownerAccess';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface MoreScreenProps {
  navigation?: AppNavigation;
}

interface MoreLink {
  id: string;
  title: string;
  sub: string;
  onPress?: () => void;
}

export default function MoreScreen({ navigation }: MoreScreenProps) {
  // Real progress — no demo persona: the reference screenshots show a
  // "Sarah Ahmed · Level 4 · 65%" profile card, but that is the design's
  // placeholder person. The app shows the actual learner's progress,
  // and the stored profile name when one exists.
  const { completedLessonIds, quizBestScores, flashcardMastery, activityDays } =
    useProgressOptional();
  const { profile } = useProfileOptional();
  const overall = overallProgress({
    completedLessonIds: Array.from(completedLessonIds),
    totalLessons: TOTAL_LESSONS,
    quizBestScores,
    flashcardMastery,
    activityDays,
  });
  const nextLesson = LESSON_INDEX.find((lesson) => !completedLessonIds.has(lesson.id));
  const currentLevel = nextLesson ? nextLesson.level : 5;
  const displayName = profile?.name ?? 'Nurse';
  const displayRole = profile?.role ?? 'Nursing Student';
  const [isOwner, setIsOwner] = React.useState(false);

  React.useEffect(() => {
    let alive = true;
    currentOwnerIdentity()
      .then((identity) => {
        if (alive) setIsOwner(identity !== null);
      })
      .catch(() => {
        if (alive) setIsOwner(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  // Every link navigates to a real screen — no "Soon" badges.
  const MORE_LINKS: MoreLink[] = [
    ...(isFeatureEnabled('nclexDiagnostic') ? [{ id: 'nclex-diagnostic', title: 'NCLEX Readiness Diagnostic', sub: '30 questions · weakness breakdown · study plan · Arabic explanations', onPress: () => navigation?.navigate('NclexDiagnostic') }] : []),
    ...(isFeatureEnabled('skillGalaxy') ? [{ id: 'skill-galaxy', title: 'Skill Galaxy', sub: '18-level competency map lit by your real progress', onPress: () => navigation?.navigate('SkillGalaxy') }] : []),
    ...(isFeatureEnabled('bodyMapExplorer') ? [{ id: 'body-map', title: 'Body Map Explorer', sub: 'Tap an organ or system for its lessons and questions', onPress: () => navigation?.navigate('BodyMap') }] : []),
    // Partner programs (goals 9/14/11/13) appear only when at least one
    // program flag is on; all ship off until a licensed partner exists.
    ...((isFeatureEnabled('b2bSponsorship') || isFeatureEnabled('jobsBoard') || isFeatureEnabled('insuranceLegal') || isFeatureEnabled('liveWorkshops')) ? [{ id: 'partners', title: 'Partners', sub: 'Sponsorship, international jobs, insurance & legal support, live workshops — licensed partners only', onPress: () => navigation?.navigate('Partners') }] : []),
    { id: 'library', title: 'Library & Resources', sub: 'Lessons, diseases, decks and calculators in one index', onPress: () => navigation?.navigate('Library') },
    { id: 'study-plan', title: 'Study Plan', sub: 'This week’s tasks, goals and schedule', onPress: () => navigation?.navigate('StudyPlan') },
    { id: 'clinical-cases', title: 'Clinical Cases', sub: 'Simulated cases, real decision practice', onPress: () => navigation?.navigate('ClinicalCases') },
    { id: 'simulation-lab', title: 'Simulation Lab', sub: 'Hands-on practice scenarios', onPress: () => navigation?.navigate('SimulationLab') },
    ...((isFeatureEnabled('codeBlueSimulation') || isFeatureEnabled('sepsisSimulation') || isFeatureEnabled('anaphylaxisSimulation')) ? [{ id: 'code-blue-sim', title: 'Clinical Simulation', sub: 'Code Blue + Sepsis + Anaphylaxis scenarios · live simulated vitals · scored debrief (educational)', onPress: () => navigation?.navigate('CodeBlueSim') }] : []),
    { id: 'tutor', title: 'AI tutor', sub: 'Ask about any topic — answers come only from NurseVerse content', onPress: () => navigation?.navigate('Tutor') },
    { id: 'virtual-patient', title: 'Virtual patient', sub: 'Work a live case: the patient changes as you act', onPress: () => navigation?.navigate('VirtualPatient') },
    { id: 'hospital', title: 'Virtual hospital', sub: 'Four beds, one shift, competing priorities', onPress: () => navigation?.navigate('Hospital') },
    { id: 'analytics', title: 'Competency intelligence', sub: 'Mastery, why it changed, and what to do next', onPress: () => navigation?.navigate('Analytics') },
    { id: 'passport', title: 'Competency passport', sub: 'Your longitudinal record: what you are competent in, the evidence behind it, and what is not yet met', onPress: () => navigation?.navigate('Passport') },
    { id: 'curriculum', title: 'Adaptive curriculum', sub: 'What you are competent in, why, and the next step that moves it', onPress: () => navigation?.navigate('Curriculum') },
    { id: 'authoring', title: 'Case authoring', sub: 'Generate a case from a template, step through it, and see what validation catches', onPress: () => navigation?.navigate('GeneratedCase', { preview: true }) },
    { id: 'certificates', title: 'Certificates', sub: 'The requirement, what is still missing, and the platform-issued record anyone can check without an account', onPress: () => navigation?.navigate('Certificates') },
    { id: 'cms', title: 'Content authoring', sub: 'Write lessons, questions, skills, cases, exams and remediation paths — draft, review, approve, publish, version, retire', onPress: () => navigation?.navigate('Authoring') },
    { id: 'coach', title: 'Clinical coach', sub: 'Recurring errors, why they happen, and the plan that fixes them', onPress: () => navigation?.navigate('ClinicalCoach') },
    { id: 'instructor', title: 'Instructor', sub: 'Your cohort, assignments, and each student\'s record', onPress: () => navigation?.navigate('Instructor') },
    { id: 'skills-lab', title: 'Skills lab', sub: 'Procedure checklists — practice and exam mode', onPress: () => navigation?.navigate('SkillsLab') },
    { id: 'exam', title: 'Exam centre', sub: 'Learning, practice, timed, specialty and comprehensive runs', onPress: () => navigation?.navigate('Exam') },
    { id: 'competency', title: 'Competency profile', sub: 'Evidence-based mastery for the eight core competencies', onPress: () => navigation?.navigate('Competency') },
    { id: 'review', title: 'Smart Review', sub: 'Missed questions, rescheduled until they stick', onPress: () => navigation?.navigate('Review') },
    { id: 'challenges', title: 'Challenges', sub: 'Daily challenge, streaks and badges', onPress: () => navigation?.navigate('Challenges') },
    { id: 'dka', title: 'DKA Care Plan', sub: 'Full nursing care plan with hourly monitoring', onPress: () => navigation?.navigate('DKACarePlan') },
    { id: 'flashcards', title: 'Flashcards', sub: `${DECK_INDEX.length} decks — flip, review and master`, onPress: () => navigation?.navigate('Flashcards') },
    { id: 'tools', title: 'Clinical Tools', sub: 'Bedside calculators for daily practice', onPress: () => navigation?.navigate('Tools') },
    { id: 'store', title: 'Store', sub: 'Reference catalog — nothing for sale yet', onPress: () => navigation?.navigate('Store') },
    { id: 'forum', title: 'Forum', sub: 'Ask & discuss with nurses', onPress: () => navigation?.navigate('Forum') },
    { id: 'specialties', title: 'Specialty Tracks', sub: 'Tracks for every nursing field', onPress: () => navigation?.navigate('Specialties') },
    { id: 'doctors', title: 'Doctor Channels', sub: 'Specialty lesson tracks', onPress: () => navigation?.navigate('DoctorChannels') },
    { id: 'community', title: 'Community', sub: 'Specialty groups and your own activity', onPress: () => navigation?.navigate('Community') },
    { id: 'messages', title: 'Messages', sub: 'Study Coach, NurseVerse and your notes', onPress: () => navigation?.navigate('Messages') },
    { id: 'notifications', title: 'Notifications', sub: 'Updates from your own progress', onPress: () => navigation?.navigate('Notifications') },
    { id: 'profile', title: 'Profile', sub: 'Your account, achievements and progress', onPress: () => navigation?.navigate('Profile') },
    { id: 'settings', title: 'Settings', sub: 'Account, language and preferences', onPress: () => navigation?.navigate('Settings') },
    ...(isOwner ? [{ id: 'owner', title: 'Owner Console', sub: 'Private owner access — stats, users and data control', onPress: () => navigation?.navigate('Owner') }] : []),
    { id: 'about', title: 'Settings & About', sub: 'Global Nursing Education · Version 3.0 · privacy and terms', onPress: () => navigation?.navigate('Settings') },
  ];

  const ICON: Record<string, string> = {
    'nclex-diagnostic': 'compass', 'skill-galaxy': 'planet', 'body-map': 'body', partners: 'briefcase', library: 'library', 'study-plan': 'calendar', 'clinical-cases': 'medkit', 'simulation-lab': 'pulse', 'code-blue-sim': 'heart', review: 'refresh-circle',
    challenges: 'trophy', dka: 'water', flashcards: 'albums', tools: 'calculator', store: 'bag', forum: 'chatbubbles',
    specialties: 'git-branch', doctors: 'videocam', community: 'people', messages: 'mail', notifications: 'notifications',
    profile: 'person', settings: 'settings', owner: 'shield-checkmark', about: 'information-circle',
    exam: 'timer', competency: 'stats-chart', tutor: 'sparkles', 'virtual-patient': 'pulse', 'skills-lab': 'checkmark-done', hospital: 'bed-outline', analytics: 'analytics-outline',
  };
  return (
    <PageShell title="More" subtitle="Everything else in NurseVerse — library, tools, channels and settings." navigation={navigation} current="More">
      <Pressable onPress={() => navigation?.navigate('Profile')} accessibilityRole="button" accessibilityLabel="Profile" style={{ marginBottom: 12 }}>
        <Hero style={{ paddingVertical: 14, flexDirection: 'row', alignItems: 'center' }}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials(displayName)}</Text>
          </View>
          <View style={styles.profileText}>
            <Text style={[styles.profileName, { color: COLORS.white }]}>{displayName}</Text>
            <Text style={[styles.profileSub, { color: COLORS.textSoft }]}>{displayRole} · Level {currentLevel} · {overall}% complete</Text>
          </View>
          <Text style={[styles.chevron, { color: COLORS.white }]}>›</Text>
        </Hero>
      </Pressable>

      {MORE_LINKS.map((link) => (
        <Pressable key={link.id} onPress={link.onPress} accessibilityRole="button" accessibilityLabel={link.title} style={{ marginBottom: 8 }}>
          <Glass style={{ padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={{ width: 40, height: 40, borderRadius: 13, backgroundColor: cyanAlpha(0.14), alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name={(ICON[link.id] ?? 'ellipse') as never} size={21} color={COLORS.cyan} />
            </View>
            <View style={styles.linkText}>
              <Text style={{ color: UI.text, fontSize: 15, fontWeight: '800' }}>{link.title}</Text>
              <Text style={{ color: UI.muted, fontSize: 12.5, marginTop: 1 }}>{link.sub}</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </Glass>
        </Pressable>
      ))}

      <Text style={styles.footer}>NurseVerse V3 — Global Nursing Education{'\n'}Learn Today · Care Tomorrow</Text>
    </PageShell>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.cyanDim,
    borderWidth: 1,
    borderColor: COLORS.cyan,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  avatarText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  profileText: {
    flex: 1,
  },
  profileName: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  profileSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: 2,
  },
  linkCard: {
    marginBottom: SPACING.sm,
    paddingVertical: SPACING.md,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  linkText: {
    flex: 1,
    marginRight: SPACING.md,
  },
  linkTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  linkSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: 2,
  },
  chevron: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xl,
    fontWeight: '700',
  },
  footer: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: SPACING.lg,
  },
});
