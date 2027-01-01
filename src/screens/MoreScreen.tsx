import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import PageShell from '../ui/PageShell';
import { Glass, Hero, UI } from '../ui/kit2';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { DECK_INDEX, LESSON_INDEX, TOTAL_LESSONS } from '../data/lessonIndex';
import { useProgressOptional } from '../state/ProgressContext';
import { initials, useProfileOptional } from '../state/ProfileContext';
import { overallProgress } from '../agents/progressAgent';
import { COLORS, FONT_SIZE, SPACING, TOUCH, TYPE, cyanAlpha, RADIUS } from '../theme';
import { isFeatureEnabled } from '../config/featureFlags';
import LucideIcon from '../components/LucideIcon';
import type { LucideIconName } from '../components/LucideIcon';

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
  // Owner console is a separate standalone page outside the platform (Ahmed, 2026-12-11).

  // Every link navigates to a real screen — no "Soon" badges.
  // PR2: this is the All-features list (the drawer is the primary menu);
  // Quizzes, Flashcards and Tools moved out of the tab bar and live here.
  const MORE_LINKS: MoreLink[] = [
    {
      id: 'quizzes',
      title: 'Quizzes',
      sub: 'Practice question sets',
      onPress: () => navigation?.navigate('Quizzes'),
    },
    {
      id: 'exam-courses',
      title: 'Exam Courses — NCLEX & Gulf',
      sub: 'NCLEX-RN/PN · SCFHS · DHA · DOH · MOHAP · Prometric — week-by-week real courses',
      onPress: () => navigation?.navigate('ExamCourses'),
    },
    ...(isFeatureEnabled('nclexDiagnostic')
      ? [
          {
            id: 'nclex-diagnostic',
            title: 'NCLEX Readiness Diagnostic',
            sub: '30 questions · weakness breakdown · study plan · Arabic explanations',
            onPress: () => navigation?.navigate('NclexDiagnostic'),
          },
        ]
      : []),
    ...(isFeatureEnabled('skillGalaxy')
      ? [
          {
            id: 'skill-galaxy',
            title: 'Skill Galaxy',
            sub: '18-level competency map lit by your real progress',
            onPress: () => navigation?.navigate('SkillGalaxy'),
          },
        ]
      : []),
    ...(isFeatureEnabled('bodyMapExplorer')
      ? [
          {
            id: 'body-map',
            title: 'Body Map Explorer',
            sub: 'Tap an organ or system for its lessons and questions',
            onPress: () => navigation?.navigate('BodyMap'),
          },
        ]
      : []),
    // Partner programs (goals 9/14/11/13) appear only when at least one
    // program flag is on; all ship off until a licensed partner exists.
    ...(isFeatureEnabled('b2bSponsorship') ||
    isFeatureEnabled('jobsBoard') ||
    isFeatureEnabled('insuranceLegal') ||
    isFeatureEnabled('liveWorkshops')
      ? [
          {
            id: 'partners',
            title: 'Partners',
            sub: 'Sponsorship, international jobs, insurance & legal support, live workshops — licensed partners only',
            onPress: () => navigation?.navigate('Partners'),
          },
        ]
      : []),
    {
      id: 'library',
      title: 'Library & Resources',
      sub: 'Lessons, diseases, decks and calculators in one index',
      onPress: () => navigation?.navigate('Library'),
    },
    {
      id: 'study-plan',
      title: 'Study Plan',
      sub: 'This week’s tasks, goals and schedule',
      onPress: () => navigation?.navigate('StudyPlan'),
    },
    {
      id: 'clinical-cases',
      title: 'Clinical Cases',
      sub: 'Simulated cases, real decision practice',
      onPress: () => navigation?.navigate('ClinicalCases'),
    },
    {
      id: 'simulation-lab',
      title: 'Simulation Lab',
      sub: 'Hands-on practice scenarios',
      onPress: () => navigation?.navigate('SimulationLab'),
    },
    ...(isFeatureEnabled('codeBlueSimulation') ||
    isFeatureEnabled('sepsisSimulation') ||
    isFeatureEnabled('anaphylaxisSimulation')
      ? [
          {
            id: 'code-blue-sim',
            title: 'Clinical Simulation',
            sub: '11 clinical scenarios · live simulated vitals · scored debrief (educational)',
            onPress: () => navigation?.navigate('CodeBlueSim'),
          },
        ]
      : []),
    {
      id: 'tutor',
      title: 'AI tutor',
      sub: 'Ask about any topic — answers come only from NurseVerse content',
      onPress: () => navigation?.navigate('Tutor'),
    },
    {
      id: 'virtual-patient',
      title: 'Virtual patient',
      sub: 'Work a live case: the patient changes as you act',
      onPress: () => navigation?.navigate('VirtualPatient'),
    },
    {
      id: 'hospital',
      title: 'Virtual hospital',
      sub: 'Four beds, one shift, competing priorities',
      onPress: () => navigation?.navigate('Hospital'),
    },
    {
      id: 'analytics',
      title: 'Competency intelligence',
      sub: 'Mastery, why it changed, and what to do next',
      onPress: () => navigation?.navigate('Analytics'),
    },
    {
      id: 'passport',
      title: 'Competency passport',
      sub: 'Your longitudinal record: what you are competent in, the evidence behind it, and what is not yet met',
      onPress: () => navigation?.navigate('Passport'),
    },
    {
      id: 'curriculum',
      title: 'Adaptive curriculum',
      sub: 'What you are competent in, why, and the next step that moves it',
      onPress: () => navigation?.navigate('Curriculum'),
    },
    {
      id: 'authoring',
      title: 'Case authoring',
      sub: 'Generate a case from a template, step through it, and see what validation catches',
      onPress: () => navigation?.navigate('GeneratedCase', { preview: true }),
    },
    {
      id: 'certificates',
      title: 'Certificates',
      sub: 'Completion certificates from your real progress, the competency requirement, share/invite — non-accredited platform records',
      onPress: () => navigation?.navigate('Certificates'),
    },
    {
      id: 'cms',
      title: 'Content authoring',
      sub: 'Write lessons, questions, skills, cases, exams and remediation paths — draft, review, approve, publish, version, retire',
      onPress: () => navigation?.navigate('Authoring'),
    },
    {
      id: 'coach',
      title: 'Clinical coach',
      sub: 'Recurring errors, why they happen, and the plan that fixes them',
      onPress: () => navigation?.navigate('ClinicalCoach'),
    },
    {
      id: 'instructor',
      title: 'Instructor',
      sub: "Your cohort, assignments, and each student's record",
      onPress: () => navigation?.navigate('Instructor'),
    },
    {
      id: 'skills-lab',
      title: 'Skills lab',
      sub: 'Procedure checklists — practice and exam mode',
      onPress: () => navigation?.navigate('SkillsLab'),
    },
    {
      id: 'exam',
      title: 'Exam centre',
      sub: 'Learning, practice, timed, specialty and comprehensive runs',
      onPress: () => navigation?.navigate('Exam'),
    },
    {
      id: 'competency',
      title: 'Competency profile',
      sub: 'Evidence-based mastery for the eight core competencies',
      onPress: () => navigation?.navigate('Competency'),
    },
    {
      id: 'review',
      title: 'Smart Review',
      sub: 'Missed questions, rescheduled until they stick',
      onPress: () => navigation?.navigate('Review'),
    },
    {
      id: 'challenges',
      title: 'Challenges',
      sub: 'Daily challenge, streaks and badges',
      onPress: () => navigation?.navigate('Challenges'),
    },
    {
      id: 'dka',
      title: 'DKA Care Plan',
      sub: 'Full nursing care plan with hourly monitoring',
      onPress: () => navigation?.navigate('DKACarePlan'),
    },
    {
      id: 'flashcards',
      title: 'Flashcards',
      sub: `${DECK_INDEX.length} starter decks + a deck for every lesson — flip, review and master`,
      onPress: () => navigation?.navigate('Flashcards'),
    },
    {
      id: 'tools',
      title: 'Clinical Tools',
      sub: 'Bedside calculators for daily practice',
      onPress: () => navigation?.navigate('Tools'),
    },
    {
      id: 'store',
      title: 'Store',
      sub: 'Reference catalog — nothing for sale yet',
      onPress: () => navigation?.navigate('Store'),
    },
    {
      id: 'forum',
      title: 'Forum',
      sub: 'Ask & discuss with nurses',
      onPress: () => navigation?.navigate('Forum'),
    },
    {
      id: 'specialties',
      title: 'Specialty Tracks',
      sub: 'Tracks for every nursing field',
      onPress: () => navigation?.navigate('Specialties'),
    },
    {
      id: 'doctors',
      title: 'Doctor Channels',
      sub: 'Specialty lesson tracks',
      onPress: () => navigation?.navigate('DoctorChannels'),
    },
    {
      id: 'community',
      title: 'Community',
      sub: 'Specialty groups and your own activity',
      onPress: () => navigation?.navigate('Community'),
    },
    {
      id: 'messages',
      title: 'Messages',
      sub: 'Study Coach, NurseVerse and your notes',
      onPress: () => navigation?.navigate('Messages'),
    },
    {
      id: 'notifications',
      title: 'Notifications',
      sub: 'Updates from your own progress',
      onPress: () => navigation?.navigate('Notifications'),
    },
    {
      id: 'profile',
      title: 'Profile',
      sub: 'Your account, achievements and progress',
      onPress: () => navigation?.navigate('Profile'),
    },
    {
      id: 'settings',
      title: 'Settings',
      sub: 'Account, language and preferences',
      onPress: () => navigation?.navigate('Settings'),
    },
    {
      id: 'about',
      title: 'Settings & About',
      sub: 'Global Nursing Education · Version 3.0 · privacy and terms',
      onPress: () => navigation?.navigate('Settings'),
    },
  ];

  // Lucide glyph per link (decorative; title/sub + accessibilityLabel unchanged).
  // Covers every link id above — previously several fell back to a plain ellipse.
  const ICON: Record<string, LucideIconName> = {
    'nclex-diagnostic': 'compass',
    'skill-galaxy': 'orbit',
    'body-map': 'person-standing',
    partners: 'briefcase',
    library: 'library',
    'study-plan': 'calendar-days',
    'clinical-cases': 'stethoscope',
    'simulation-lab': 'activity',
    'code-blue-sim': 'heart-pulse',
    review: 'rotate-ccw',
    challenges: 'trophy',
    dka: 'droplets',
    flashcards: 'layers',
    tools: 'calculator',
    store: 'shopping-bag',
    forum: 'messages-square',
    specialties: 'git-branch',
    doctors: 'video',
    community: 'users',
    messages: 'mail',
    notifications: 'bell',
    profile: 'user',
    settings: 'settings',
    about: 'info',
    quizzes: 'clipboard-check',
    exam: 'timer',
    competency: 'target',
    tutor: 'sparkles',
    'virtual-patient': 'user-round',
    'skills-lab': 'clipboard-check',
    hospital: 'bed-double',
    analytics: 'chart-column',
    passport: 'id-card',
    curriculum: 'route',
    authoring: 'file-pen',
    certificates: 'badge-check',
    cms: 'pen-line',
    coach: 'graduation-cap',
    instructor: 'school',
  };
  // Search filters the whole list by title and description (case-insensitive).
  const [query, setQuery] = useState('');
  const needle = query.trim().toLowerCase();
  const visibleLinks = needle
    ? MORE_LINKS.filter((link) => `${link.title} ${link.sub}`.toLowerCase().includes(needle))
    : MORE_LINKS;
  return (
    <PageShell
      title="More"
      subtitle="All NurseVerse features. Search or browse the full list."
      navigation={navigation}
      current="More"
    >
      <Pressable
        onPress={() => navigation?.navigate('Profile')}
        accessibilityRole="button"
        accessibilityLabel="Profile"
        style={{ marginBottom: SPACING.md }}
      >
        <Hero style={{ paddingVertical: SPACING.lg, flexDirection: 'row', alignItems: 'center' }}>
          <View style={styles.avatar}>
            {profile?.avatarDataUrl ? (
              <Image
                source={{ uri: profile.avatarDataUrl }}
                style={{ width: '100%', height: '100%', borderRadius: 999 }}
                accessibilityLabel="Profile photo"
              />
            ) : (
              <Text style={styles.avatarText}>{initials(displayName)}</Text>
            )}
          </View>
          <View style={styles.profileText}>
            <Text style={[styles.profileName, { color: COLORS.white, lineHeight: 24 }]}>
              {displayName}
            </Text>
            <Text style={[styles.profileSub, TYPE.heroSmall]}>
              {displayRole} · Level {currentLevel} · {overall}% complete
            </Text>
          </View>
          <LucideIcon name="chevron-right" size={22} color={COLORS.white} />
        </Hero>
      </Pressable>

      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Search features"
        placeholderTextColor={COLORS.mutedDark}
        accessibilityLabel="Search features"
        autoCorrect={false}
        clearButtonMode="while-editing"
        style={styles.searchInput}
      />
      {visibleLinks.length === 0 ? (
        <Text style={[styles.footer, { marginTop: SPACING.md }]}>No feature matches that search.</Text>
      ) : null}

      {visibleLinks.map((link) => (
        <Pressable
          key={link.id}
          onPress={link.onPress}
          accessibilityRole="button"
          accessibilityLabel={link.title}
          style={{ marginBottom: SPACING.sm }}
        >
          <Glass
            style={{
              padding: SPACING.md,
              flexDirection: 'row',
              alignItems: 'center',
              gap: SPACING.md,
            }}
          >
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 13,
                backgroundColor: cyanAlpha(0.14),
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <LucideIcon name={ICON[link.id] ?? 'circle'} />
            </View>
            <View style={styles.linkText}>
              <Text style={{ color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '800' }}>
                {link.title}
              </Text>
              <Text style={{ ...TYPE.muted, marginTop: SPACING.xxs }}>{link.sub}</Text>
            </View>
            <LucideIcon name="chevron-right" size={22} />
          </Glass>
        </Pressable>
      ))}

      <Text style={styles.footer}>
        NurseVerse V3 — Global Nursing Education{'\n'}Learn Today · Care Tomorrow
      </Text>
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
    borderRadius: RADIUS.hero,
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
    marginTop: SPACING.xxs,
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
    marginTop: SPACING.xxs,
  },
  searchInput: {
    minHeight: TOUCH.comfortable,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: cyanAlpha(0.35),
    backgroundColor: COLORS.glass2,
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    textAlign: 'auto',
    writingDirection: 'auto',
  },
  footer: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: SPACING.lg,
  },
});
