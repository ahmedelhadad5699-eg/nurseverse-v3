import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { ALL_DECKS, ALL_LESSONS } from '../data/catalog';
import { useProgressOptional } from '../state/ProgressContext';
import { initials, useProfileOptional } from '../state/ProfileContext';
import { overallProgress } from '../agents/progressAgent';
import { COLORS, FONT_SIZE, SPACING } from '../theme';
import Card from '../components/Card';
import ScreenShell from '../components/ScreenShell';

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
    totalLessons: ALL_LESSONS.length,
    quizBestScores,
    flashcardMastery,
    activityDays,
  });
  const nextLesson = ALL_LESSONS.find((lesson) => !completedLessonIds.has(lesson.id));
  const currentLevel = nextLesson ? nextLesson.level : 5;
  const displayName = profile?.name ?? 'Nurse';
  const displayRole = profile?.role ?? 'Nursing Student';

  // Every link navigates to a real screen — no "Soon" badges.
  const MORE_LINKS: MoreLink[] = [
    { id: 'library', title: 'Library & Resources', sub: 'Books, guides and study files', onPress: () => navigation?.navigate('Library') },
    { id: 'study-plan', title: 'Study Plan', sub: 'This week’s tasks, goals and schedule', onPress: () => navigation?.navigate('StudyPlan') },
    { id: 'clinical-cases', title: 'Clinical Cases', sub: 'Real patients, real decisions', onPress: () => navigation?.navigate('ClinicalCases') },
    { id: 'simulation-lab', title: 'Simulation Lab', sub: 'Hands-on practice scenarios', onPress: () => navigation?.navigate('SimulationLab') },
    { id: 'review', title: 'Smart Review', sub: 'Missed questions, rescheduled until they stick', onPress: () => navigation?.navigate('Review') },
    { id: 'challenges', title: 'Challenges', sub: 'Daily challenge, streaks and badges', onPress: () => navigation?.navigate('Challenges') },
    { id: 'dka', title: 'DKA Care Plan', sub: 'Full nursing care plan with hourly monitoring', onPress: () => navigation?.navigate('DKACarePlan') },
    { id: 'flashcards', title: 'Flashcards', sub: `${ALL_DECKS.length} decks — flip, review and master`, onPress: () => navigation?.navigate('Flashcards') },
    { id: 'tools', title: 'Clinical Tools', sub: 'Bedside calculators for daily practice', onPress: () => navigation?.navigate('Tools') },
    { id: 'store', title: 'Store', sub: 'Scrubs, books & supplies', onPress: () => navigation?.navigate('Store') },
    { id: 'forum', title: 'Forum', sub: 'Ask & discuss with nurses', onPress: () => navigation?.navigate('Forum') },
    { id: 'specialties', title: 'Specialty Tracks', sub: 'Tracks for every nursing field', onPress: () => navigation?.navigate('Specialties') },
    { id: 'doctors', title: 'Doctor Channels', sub: 'Learn from specialists', onPress: () => navigation?.navigate('DoctorChannels') },
    { id: 'community', title: 'Community', sub: 'Groups, events and top contributors', onPress: () => navigation?.navigate('Community') },
    { id: 'messages', title: 'Messages', sub: 'Study Coach, NurseVerse and your notes', onPress: () => navigation?.navigate('Messages') },
    { id: 'notifications', title: 'Notifications', sub: 'Replies, reminders and updates', onPress: () => navigation?.navigate('Notifications') },
    { id: 'profile', title: 'Profile', sub: 'Your account, achievements and progress', onPress: () => navigation?.navigate('Profile') },
    { id: 'settings', title: 'Settings', sub: 'Account, language and preferences', onPress: () => navigation?.navigate('Settings') },
    { id: 'owner', title: 'Owner Console', sub: 'Private owner access — stats, users and data control', onPress: () => navigation?.navigate('Owner') },
    { id: 'about', title: 'About NurseVerse V3', sub: 'Global Nursing Education · Version 3.0', onPress: () => navigation?.navigate('Settings') },
  ];

  return (
    <ScreenShell title="More" subtitle="Everything else in NurseVerse — library, tools, channels and settings.">
      <Card style={styles.profileCard} onPress={() => navigation?.navigate('Profile')}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials(displayName)}</Text>
        </View>
        <View style={styles.profileText}>
          <Text style={styles.profileName}>{displayName}</Text>
          <Text style={styles.profileSub}>{displayRole} · Level {currentLevel} · {overall}% complete</Text>
        </View>
        <Text style={styles.chevron}>›</Text>
      </Card>

      {MORE_LINKS.map((link) => (
        <Card
          key={link.id}
          style={styles.linkCard}
          onPress={link.onPress}
        >
          <View style={styles.linkRow}>
            <View style={styles.linkText}>
              <Text style={styles.linkTitle}>{link.title}</Text>
              <Text style={styles.linkSub}>{link.sub}</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </View>
        </Card>
      ))}

      <Text style={styles.footer}>NurseVerse V3 — Global Nursing Education{'\n'}Learn Today · Care Tomorrow</Text>
    </ScreenShell>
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
