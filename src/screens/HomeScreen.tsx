import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { COLORS, FONT_SIZE, SPACING, sharedStyles } from '../theme';
import Card from '../components/Card';
import ProgressRing from '../components/ProgressRing';
import SectionHeader from '../components/SectionHeader';
import StatCard from '../components/StatCard';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface HomeScreenProps {
  navigation?: AppNavigation;
}

// DEMO DATA — placeholder content until src/data/ is wired by the data agent.
const QUICK_ACTIONS: { id: string; title: string; sub: string; route: 'Learn' | 'Quizzes' | 'Tools' }[] = [
  { id: 'learn', title: 'Continue Learning', sub: 'Cardiovascular System', route: 'Learn' },
  { id: 'quiz', title: 'Practice Quiz', sub: 'DKA review quiz ready', route: 'Quizzes' },
  { id: 'sim', title: 'Simulation Lab', sub: 'Clinical tools & cases', route: 'Tools' },
  { id: 'plan', title: 'Study Plan', sub: 'Week 4 of 12', route: 'Learn' },
];

const LEVELS = [
  { id: 'L1', title: 'Level 1', sub: 'Foundations of Nursing', progress: 1 },
  { id: 'L2', title: 'Level 2', sub: 'Anatomy & Physiology', progress: 0.92 },
  { id: 'L3', title: 'Level 3', sub: 'Respiratory System', progress: 0.78 },
  { id: 'L4', title: 'Level 4', sub: 'Cardiovascular System', progress: 0.65 },
  { id: 'L5', title: 'Level 5', sub: 'Critical Care Basics', progress: 0.2 },
];

// NOTE: Store and Forum screens exist (src/screens/StoreScreen.tsx,
// src/screens/ForumScreen.tsx) but are not registered in AppNavigator yet.
// Until the navigation agent registers them, these tiles open the More tab.
const TILES: { id: string; title: string; sub: string; route: 'More' | 'Quizzes' | 'Diseases' | 'Store' | 'Forum' }[] = [
  { id: 'store', title: 'Store', sub: 'Scrubs, books & supplies', route: 'Store' },
  { id: 'forum', title: 'Forum', sub: 'Ask & discuss with nurses', route: 'Forum' },
  { id: 'challenges', title: 'Challenges', sub: 'Weekly quiz streak', route: 'Quizzes' },
  { id: 'diseases', title: 'Diseases Library', sub: '222 diseases, one key sign each', route: 'Diseases' },
];

const COMMUNITY_POSTS = [
  {
    id: 'c1',
    author: 'Fatma Hassan',
    time: '2h ago',
    text: 'Need advice: How do you handle stress during clinical rotations?',
    likes: 248,
    comments: 34,
  },
  {
    id: 'c2',
    author: 'Omar Ali',
    time: '4h ago',
    text: 'Great experience at yesterday\u2019s simulation lab! The team was amazing.',
    likes: 156,
    comments: 12,
  },
];

const UPCOMING_EXAMS = [
  { id: 'dka-distinctive-presentations', title: 'DKA & Distinctive Presentations', meta: '12 questions · Review Quiz', date: 'Oct 30' },
  { id: 'dka-deep-dive', title: 'DKA Deep Dive', meta: '8 questions · NCLEX-style', date: 'Nov 02' },
];

export default function HomeScreen({ navigation }: HomeScreenProps) {
  return (
    <ScrollView style={sharedStyles.screenContainer} contentContainerStyle={styles.content}>
      <Text style={styles.greeting}>Welcome back,</Text>
      <Text style={styles.name}>Sarah Ahmed</Text>
      <Text style={styles.levelLine}>Level 4 · 65% complete · Nursing Student</Text>

      <Card style={styles.progressCard}>
        <View style={styles.progressRow}>
          <ProgressRing progress={0.65} size={128} thickness={11} subLabel="Level 4" />
          <View style={styles.progressText}>
            <Text style={styles.progressTitle}>My Learning Progress</Text>
            <Text style={styles.progressSub}>
              You are 65% through Level 4. Keep going — the next milestone unlocks at 75%.
            </Text>
            <TouchableOpacity
              style={sharedStyles.primaryButton}
              onPress={() => navigation?.navigate('Learn')}
            >
              <Text style={sharedStyles.primaryButtonText}>Continue Learning</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Card>

      <View style={styles.statsRow}>
        <StatCard label="Lessons Done" value="48" sub="of 72" />
        <StatCard label="Quizzes Passed" value="16" sub="avg 92%" />
        <StatCard label="Study Streak" value="12 days" sub="keep it up" />
      </View>

      <SectionHeader title="Quick Actions" />
      <View style={styles.grid2}>
        {QUICK_ACTIONS.map((action) => (
          <Card key={action.id} onPress={() => navigation?.navigate(action.route)} style={styles.gridCard}>
            <Text style={styles.gridTitle}>{action.title}</Text>
            <Text style={styles.gridSub}>{action.sub}</Text>
          </Card>
        ))}
      </View>

      <SectionHeader
        title="Current Lesson"
        actionLabel="Open"
        onAction={() => navigation?.navigate('LessonDetail', { lessonId: 'cardio-01' })}
      />
      <Card onPress={() => navigation?.navigate('LessonDetail', { lessonId: 'cardio-01' })}>
        <Text style={styles.lessonEyebrow}>Level 4 · Cardiovascular System</Text>
        <Text style={styles.lessonTitle}>Cardiac Assessment: Heart Sounds &amp; Pulses</Text>
        <Text style={styles.lessonSub}>
          Learn to assess S1 and S2, palpate peripheral pulses, and spot abnormal findings.
        </Text>
        <Text style={styles.lessonSubAr}>تعلّم تقييم أصوات القلب والنبض الطرفي واكتشاف العلامات غير الطبيعية.</Text>
        <View style={styles.lessonMeta}>
          <Text style={styles.lessonMetaText}>12 min left</Text>
          <Text style={styles.lessonMetaText}>65% complete</Text>
        </View>
      </Card>

      <SectionHeader title="Explore Learning Levels" actionLabel="View all" onAction={() => navigation?.navigate('Learn')} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontal}>
        {LEVELS.map((level) => (
          <Card key={level.id} onPress={() => navigation?.navigate('Learn')} style={styles.levelCard}>
            <Text style={styles.levelTitle}>{level.title}</Text>
            <Text style={styles.levelSub}>{level.sub}</Text>
            <Text style={styles.levelPct}>{Math.round(level.progress * 100)}% complete</Text>
          </Card>
        ))}
      </ScrollView>

      <SectionHeader title="Explore NurseVerse" />
      <View style={styles.grid2}>
        {TILES.map((tile) => (
          <Card key={tile.id} onPress={() => navigation?.navigate(tile.route)} style={styles.gridCard}>
            <Text style={styles.gridTitle}>{tile.title}</Text>
            <Text style={styles.gridSub}>{tile.sub}</Text>
          </Card>
        ))}
      </View>

      <SectionHeader title="Latest from Community" actionLabel="View all" onAction={() => navigation?.navigate('Forum')} />
      {COMMUNITY_POSTS.map((post) => (
        <Card key={post.id} style={styles.postCard} onPress={() => navigation?.navigate('Forum')}>
          <Text style={styles.postAuthor}>
            {post.author} <Text style={styles.postTime}>· {post.time}</Text>
          </Text>
          <Text style={styles.postText}>{post.text}</Text>
          <Text style={styles.postMeta}>
            {post.likes} likes · {post.comments} comments
          </Text>
        </Card>
      ))}

      <SectionHeader title="Upcoming Exams" actionLabel="View all" onAction={() => navigation?.navigate('Quizzes')} />
      {UPCOMING_EXAMS.map((exam) => (
        <Card
          key={exam.id}
          style={styles.postCard}
          onPress={() => navigation?.navigate('QuizRunner', { setId: exam.id })}
        >
          <View style={styles.examRow}>
            <View style={styles.examText}>
              <Text style={styles.lessonTitle}>{exam.title}</Text>
              <Text style={styles.lessonSub}>{exam.meta}</Text>
            </View>
            <Text style={styles.examDate}>{exam.date}</Text>
          </View>
        </Card>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.xxxl,
  },
  greeting: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
  },
  name: {
    color: COLORS.text,
    fontSize: 28,
    fontWeight: '800',
    marginTop: 2,
  },
  levelLine: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    marginTop: SPACING.xs,
  },
  progressCard: {
    marginTop: SPACING.lg,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressText: {
    flex: 1,
    marginLeft: SPACING.lg,
  },
  progressTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '700',
  },
  progressSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginVertical: SPACING.sm,
  },
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.md,
  },
  grid2: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  gridCard: {
    flex: 1,
    minWidth: '47%',
  },
  gridTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  gridSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: 4,
    lineHeight: 19,
  },
  lessonEyebrow: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  lessonTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    marginTop: SPACING.xs,
  },
  lessonSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: 4,
  },
  lessonSubAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: 4,
    textAlign: 'right',
  },
  lessonMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.md,
  },
  lessonMetaText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
  },
  horizontal: {
    marginHorizontal: -SPACING.lg,
    paddingHorizontal: SPACING.lg,
  },
  levelCard: {
    width: 190,
    marginRight: SPACING.sm,
  },
  levelTitle: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  levelSub: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    marginTop: 4,
  },
  levelPct: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.xs,
  },
  postCard: {
    marginBottom: SPACING.sm,
  },
  postAuthor: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  postTime: {
    color: COLORS.muted,
    fontWeight: '400',
    fontSize: FONT_SIZE.sm,
  },
  postText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
    marginTop: SPACING.xs,
  },
  postMeta: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.sm,
  },
  examRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  examText: {
    flex: 1,
    marginRight: SPACING.md,
  },
  examDate: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
});
