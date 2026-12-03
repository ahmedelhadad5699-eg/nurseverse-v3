import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { COLORS, FONT_SIZE, SPACING, sharedStyles } from '../theme';
import Card from '../components/Card';
import ProgressRing from '../components/ProgressRing';
import SearchBar from '../components/SearchBar';
import SectionHeader from '../components/SectionHeader';
import StatCard from '../components/StatCard';
import { ALL_DECKS, ALL_LESSONS, ALL_QUIZ_SETS } from '../data/catalog';
import { DISEASES } from '../data/diseases';
import { SPECIALTY_TRACKS } from '../data/specialties';
import { FORUM_POSTS } from '../data/forum';
import { useProgressOptional } from '../state/ProgressContext';
import { dayString, dueByDeck, dueCards } from '../agents/studyCoach';
import { nextUnattemptedSet } from '../utils/quizStates';
import {
  computeStreak,
  nextAction,
  nextMilestone,
  overallProgress,
} from '../agents/progressAgent';

// All routes below are registered in src/navigation/types.ts +
// AppNavigator.tsx.
type AppNavigation = NavigationProp<
  RootStackParamList & TabParamList & { DoctorChannels: undefined; Community: undefined; Library: undefined }
>;

interface HomeScreenProps {
  navigation?: AppNavigation;
}

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const {
    completedLessonIds,
    quizBestScores,
    quizAttempts,
    flashcardMastery,
    activityDays,
    cardReviews,
  } = useProgressOptional();

  const [searchQuery, setSearchQuery] = useState('');

  // Home search: lessons + diseases + quizzes. Results navigate to
  // the real detail screen of each item.
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length === 0) return [];
    const lessons = ALL_LESSONS.filter(
      (l) =>
        l.title.toLowerCase().includes(q) ||
        l.subtitle.toLowerCase().includes(q) ||
        l.unit.toLowerCase().includes(q),
    ).slice(0, 4);
    const diseases = DISEASES.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.nameAr.includes(searchQuery.trim()) ||
        d.system.toLowerCase().includes(q),
    ).slice(0, 4);
    const quizzes = ALL_QUIZ_SETS.filter(
      (s) => s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q),
    ).slice(0, 4);
    return [
      ...lessons.map((l) => ({
        key: `lesson:${l.id}`,
        kind: 'Lesson',
        title: l.title,
        sub: `Level ${l.level} · ${l.levelName}`,
        onPress: () => navigation?.navigate('LessonDetail', { lessonId: l.id }),
      })),
      ...diseases.map((d) => ({
        key: `disease:${d.id}`,
        kind: 'Disease',
        title: d.name,
        sub: d.system,
        onPress: () => navigation?.navigate('DiseaseDetail', { diseaseId: d.id }),
      })),
      ...quizzes.map((s) => ({
        key: `quiz:${s.id}`,
        kind: 'Quiz',
        title: s.title,
        sub: `${s.questions.length} questions · ${s.category}`,
        onPress: () => navigation?.navigate('QuizRunner', { setId: s.id }),
      })),
    ];
  }, [searchQuery, navigation]);

  const today = dayString(new Date());

  // Study Coach agent: today's spaced-repetition queue.
  const due = useMemo(
    () => dueCards(ALL_DECKS, cardReviews, today),
    [cardReviews, today],
  );
  const dueGroups = useMemo(() => dueByDeck(due), [due]);

  // Progress agent: streak, overall score, milestone, one next action.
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
  const milestone = nextMilestone(completedCount, totalLessons);
  const nextLesson = ALL_LESSONS.find((lesson) => !completedLessonIds.has(lesson.id));

  const weakestQuizSet = useMemo(() => {
    const attempts = Object.values(quizAttempts);
    if (attempts.length === 0) return undefined;
    const weakest = attempts.reduce((a, b) => (a.pct <= b.pct ? a : b));
    if (weakest.pct >= 100) return undefined;
    const set = ALL_QUIZ_SETS.find((s) => s.id === weakest.setId);
    return set ? { id: set.id, title: set.title } : undefined;
  }, [quizAttempts]);

  const action = nextAction({
    dueCount: due.length,
    firstDueDeckId: dueGroups[0]?.deckId,
    nextLesson: nextLesson ? { id: nextLesson.id, title: nextLesson.title } : undefined,
    weakestQuizSet,
    streak,
  });

  const passedQuizzes = Object.values(quizAttempts).filter((a) => a.pct >= 70).length;

  const goToNextAction = () => {
    if (action.kind === 'review' && action.params?.deckId) {
      navigation?.navigate('FlashcardDeck', {
        deckId: String(action.params.deckId),
        reviewOnly: true,
      });
    } else if (action.kind === 'lesson' && action.params?.lessonId) {
      navigation?.navigate('LessonDetail', { lessonId: String(action.params.lessonId) });
    } else if (action.kind === 'quiz' && action.params?.setId) {
      navigation?.navigate('QuizRunner', { setId: String(action.params.setId) });
    } else {
      navigation?.navigate('Learn');
    }
  };
  const avgQuiz =
    Object.values(quizBestScores).length > 0
      ? Math.round(
          Object.values(quizBestScores).reduce((s, v) => s + v, 0) /
            Object.values(quizBestScores).length,
        )
      : null;

  const currentLevel = nextLesson ? nextLesson.level : 5;
  const levels = useMemo(() => {
    const map = new Map<number, { level: number; levelName: string; total: number; done: number }>();
    for (const lesson of ALL_LESSONS) {
      const entry = map.get(lesson.level) ?? {
        level: lesson.level,
        levelName: lesson.levelName,
        total: 0,
        done: 0,
      };
      entry.total += 1;
      if (completedLessonIds.has(lesson.id)) entry.done += 1;
      map.set(lesson.level, entry);
    }
    return Array.from(map.values()).sort((a, b) => a.level - b.level);
  }, [completedLessonIds]);

  const quickActions: {
    id: string;
    title: string;
    sub: string;
    route: 'Learn' | 'Quizzes' | 'Flashcards' | 'Specialties' | 'StudyPlan' | 'SimulationLab';
  }[] = [
    {
      id: 'learn',
      title: 'Continue Learning',
      sub: nextLesson ? nextLesson.title : 'All lessons complete',
      route: 'Learn',
    },
    {
      id: 'quiz',
      title: 'Practice Quiz',
      sub: `${ALL_QUIZ_SETS.length} quiz sets · NCLEX-style`,
      route: 'Quizzes',
    },
    {
      id: 'review',
      title: 'Review Due Cards',
      sub: due.length > 0 ? `${due.length} cards due today` : 'Nothing due — all caught up',
      route: 'Flashcards',
    },
    {
      id: 'specialties',
      title: 'Specialty Tracks',
      sub: `${SPECIALTY_TRACKS.length} specialties · ICU, ER, Peds & more`,
      route: 'Specialties',
    },
    {
      id: 'study-plan',
      title: 'Study Plan',
      sub: 'This week’s tasks, goals and schedule',
      route: 'StudyPlan',
    },
    {
      id: 'simulation-lab',
      title: 'Simulation Lab',
      sub: 'Hands-on practice scenarios',
      route: 'SimulationLab',
    },
  ];

  const tiles: {
    id: string;
    title: string;
    sub: string;
    route: 'More' | 'Quizzes' | 'Diseases' | 'Store' | 'Forum' | 'Specialties' | 'Library' | 'DoctorChannels' | 'Community' | 'Challenges';
  }[] = [
    { id: 'specialties', title: 'Specialties', sub: 'Tracks for every nursing field', route: 'Specialties' },
    { id: 'store', title: 'Store', sub: 'Scrubs, books & supplies', route: 'Store' },
    { id: 'forum', title: 'Forum', sub: 'Ask & discuss with nurses', route: 'Forum' },
    { id: 'challenges', title: 'Challenges', sub: 'Weekly quiz streak', route: 'Challenges' },
    { id: 'channels', title: 'Doctor Channels', sub: 'Lessons by specialty', route: 'DoctorChannels' },
    { id: 'community', title: 'Community', sub: 'Groups, events & top contributors', route: 'Community' },
    { id: 'library', title: 'Library', sub: '275 lessons, diseases, decks & more', route: 'Library' },
  ];

  const communityPosts = FORUM_POSTS.slice(0, 2);
  // "Up next" — NOT "Upcoming Exams with dates": the app sets no exam
  // dates, so none are invented. What is real: the next unattempted
  // quiz set (or, when all are attempted, the weakest set to retry).
  const upNextSet = useMemo(
    () => nextUnattemptedSet(ALL_QUIZ_SETS, quizAttempts),
    [quizAttempts],
  );
  const upNext = upNextSet
    ? { id: upNextSet.id, title: upNextSet.title, sub: `Not started · ${upNextSet.questions.length} questions · ${upNextSet.category}` }
    : weakestQuizSet
      ? {
          id: weakestQuizSet.id,
          title: weakestQuizSet.title,
          sub: `All sets attempted — retry your weakest (best ${quizBestScores[weakestQuizSet.id] ?? quizAttempts[weakestQuizSet.id]?.pct ?? 0}%)`,
        }
      : undefined;

  return (
    <ScrollView style={sharedStyles.screenContainer} contentContainerStyle={styles.content}>
      <Text style={styles.greeting}>Welcome back,</Text>
      <Text style={styles.name}>Nurse</Text>
      <Text style={styles.levelLine}>
        Level {currentLevel} · {overall}% complete · Nursing Student
      </Text>

      <View style={styles.searchWrap}>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search lessons, diseases, quizzes..."
        />
      </View>
      {searchQuery.trim().length > 0 ? (
        <View>
          <SectionHeader title={`Search results (${searchResults.length})`} />
          {searchResults.length === 0 ? (
            <Card style={styles.postCard}>
              <Text style={styles.lessonSub}>
                Nothing found for &quot;{searchQuery.trim()}&quot; — try a lesson, disease or
                quiz name.
              </Text>
            </Card>
          ) : (
            searchResults.map((result) => (
              <Card key={result.key} style={styles.postCard} onPress={result.onPress}>
                <Text style={styles.lessonEyebrow}>{result.kind}</Text>
                <Text style={styles.lessonTitle}>{result.title}</Text>
                <Text style={styles.lessonSub}>{result.sub}</Text>
              </Card>
            ))
          )}
        </View>
      ) : null}

      <Card style={styles.progressCard}>
        <View style={styles.progressRow}>
          <ProgressRing progress={overall / 100} size={128} thickness={11} subLabel={`Level ${currentLevel}`} />
          <View style={styles.progressText}>
            <Text style={styles.progressTitle}>My Learning Progress</Text>
            <Text style={styles.progressSub}>
              {milestone
                ? `You are ${overall}% through your learning. ${milestone.lessonsRemaining} more lesson${milestone.lessonsRemaining === 1 ? '' : 's'} to reach ${milestone.next}%.`
                : 'All lessons complete — keep your streak alive with reviews and quizzes.'}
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
        <StatCard label="Lessons Done" value={String(completedCount)} sub={`of ${totalLessons}`} />
        <StatCard
          label="Quizzes Passed"
          value={String(passedQuizzes)}
          sub={avgQuiz === null ? 'no attempts yet' : `avg ${avgQuiz}%`}
        />
        <StatCard
          label="Study Streak"
          value={streak === 0 ? '0 days' : `${streak} day${streak === 1 ? '' : 's'}`}
          sub={streak > 0 ? 'keep it up' : 'study today to start'}
        />
      </View>

      <SectionHeader title="Your next step" />
      <Card style={styles.actionCard} onPress={goToNextAction}>
        <Text style={styles.actionEyebrow}>
          {action.kind === 'review'
            ? 'STUDY COACH · REVIEW DUE'
            : action.kind === 'lesson'
              ? 'PROGRESS · NEXT LESSON'
              : action.kind === 'quiz'
                ? 'ADAPTIVE QUIZ · RETRY'
                : 'PROGRESS · STREAK'}
        </Text>
        <Text style={styles.lessonTitle}>{action.title}</Text>
        <Text style={styles.lessonSub}>{action.detail}</Text>
        <Text style={styles.lessonSubAr}>{action.titleAr}</Text>
      </Card>

      <SectionHeader title="Quick Actions" />
      <View style={styles.grid2}>
        {quickActions.map((quickAction) => (
          <Card key={quickAction.id} onPress={() => navigation?.navigate(quickAction.route)} style={styles.gridCard}>
            <Text style={styles.gridTitle}>{quickAction.title}</Text>
            <Text style={styles.gridSub}>{quickAction.sub}</Text>
          </Card>
        ))}
      </View>

      {nextLesson ? (
        <>
          <SectionHeader
            title="Current Lesson"
            actionLabel="Open"
            onAction={() => navigation?.navigate('LessonDetail', { lessonId: nextLesson.id })}
          />
          <Card onPress={() => navigation?.navigate('LessonDetail', { lessonId: nextLesson.id })}>
            <Text style={styles.lessonEyebrow}>
              Level {nextLesson.level} · {nextLesson.levelName}
            </Text>
            <Text style={styles.lessonTitle}>{nextLesson.title}</Text>
            <Text style={styles.lessonSub}>{nextLesson.subtitle}</Text>
            {nextLesson.subtitleAr ? <Text style={styles.lessonSubAr}>{nextLesson.subtitleAr}</Text> : null}
            <View style={styles.lessonMeta}>
              <Text style={styles.lessonMetaText}>{nextLesson.durationMin} min</Text>
              <Text style={styles.lessonMetaText}>{nextLesson.sections.length} sections</Text>
            </View>
          </Card>
        </>
      ) : null}

      {dueGroups.length > 0 ? (
        <>
          <SectionHeader title="Due for review" actionLabel="Review" onAction={() => navigation?.navigate('Flashcards')} />
          {dueGroups.map((group) => (
            <Card
              key={group.deckId}
              style={styles.postCard}
              onPress={() =>
                navigation?.navigate('FlashcardDeck', { deckId: group.deckId, reviewOnly: true })
              }
            >
              <Text style={styles.lessonTitle}>{group.deckTitle}</Text>
              <Text style={styles.lessonSub}>
                {group.count} card{group.count === 1 ? '' : 's'} due — spaced repetition picked them for today.
              </Text>
            </Card>
          ))}
        </>
      ) : null}

      <SectionHeader title="Explore Learning Levels" actionLabel="View all" onAction={() => navigation?.navigate('Learn')} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontal}>
        {levels.map((level) => (
          <Card key={level.level} onPress={() => navigation?.navigate('Learn')} style={styles.levelCard}>
            <Text style={styles.levelTitle}>Level {level.level}</Text>
            <Text style={styles.levelSub}>{level.levelName}</Text>
            <Text style={styles.levelPct}>
              {level.done}/{level.total} lessons · {level.total === 0 ? 0 : Math.round((level.done / level.total) * 100)}% complete
            </Text>
          </Card>
        ))}
      </ScrollView>

      <SectionHeader title="Explore NurseVerse" />
      <View style={styles.grid2}>
        {tiles.map((tile) => (
          <Card key={tile.id} onPress={() => navigation?.navigate(tile.route)} style={styles.gridCard}>
            <Text style={styles.gridTitle}>{tile.title}</Text>
            <Text style={styles.gridSub}>{tile.sub}</Text>
          </Card>
        ))}
      </View>

      <SectionHeader title="Latest from Community" actionLabel="View all" onAction={() => navigation?.navigate('Forum')} />
      {communityPosts.map((post) => (
        <Card key={post.id} style={styles.postCard} onPress={() => navigation?.navigate('Forum')}>
          <Text style={styles.postAuthor}>
            {post.author} <Text style={styles.postTime}>· {post.timeAgo}</Text>
          </Text>
          <Text style={styles.postText}>{post.title}</Text>
          <Text style={styles.postMeta}>
            {post.likes} likes · {post.comments} comments
          </Text>
        </Card>
      ))}

      <SectionHeader title="Up Next" actionLabel="View all" onAction={() => navigation?.navigate('Quizzes')} />
      {upNext ? (
        <Card
          style={styles.postCard}
          onPress={() => navigation?.navigate('QuizRunner', { setId: upNext.id })}
        >
          <View style={styles.examRow}>
            <View style={styles.examText}>
              <Text style={styles.lessonTitle}>{upNext.title}</Text>
              <Text style={styles.lessonSub}>{upNext.sub}</Text>
            </View>
            <Text style={styles.examDate}>Up next</Text>
          </View>
        </Card>
      ) : (
        <Card style={styles.postCard}>
          <Text style={styles.lessonSub}>No quiz sets available.</Text>
        </Card>
      )}
      <Text style={styles.upNextNote}>
        No exam dates are shown: the app sets no exam dates, so none are invented.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  searchWrap: {
    marginTop: SPACING.lg,
  },
  upNextNote: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.xs,
  },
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
  actionCard: {
    borderColor: COLORS.cyan,
    backgroundColor: COLORS.surface2,
  },
  actionEyebrow: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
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
