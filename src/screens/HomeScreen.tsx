import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, TextInput, View, ViewStyle, useWindowDimensions } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import SideDrawer from '../components/SideDrawer';
import { DECK_INDEX, LESSON_INDEX, QUIZ_INDEX, TOTAL_LESSONS } from '../data/catalog-index';
import { DISEASES } from '../data/diseases';
import { useForumOptional } from '../state/ForumContext';
import { useProgressOptional } from '../state/ProgressContext';
import { useProfileOptional, initials } from '../state/ProfileContext';
import { useShellCounts } from '../state/useShellCounts';
import { dayString, dueByDeck, dueCards } from '../agents/studyCoach';
import { computeStreak, nextAction } from '../agents/progressAgent';
import { nextUnattemptedSet } from '../utils/quizStates';
import { buildLevelRows, currentLevelOf, quizKind } from '../utils/pathRows';
import { resumeRoute } from '../utils/resume';
import { Screen, Glass, Hero, CTA, Ring, Stat, Tile, Pill, Logo, UI } from '../ui/kit2';
import { Nura } from '../ui/Nura';
import { DailyMissions, EcgPulse, SwipeChallenge } from '../components/phase2/LivePulse';
import { buildDailyMissions, buildMicroChallenges } from '../gui/phase2Logic';
import type { DiagnosticMissionInput, GuiRoute } from '../gui/phase2Logic';
import { isDue } from '../agents/reviewQueue';
import { DIAGNOSTIC_CATEGORIES, DIAGNOSTIC_QUESTIONS } from '../diagnostic/questions';
import { buildStudyPlan, loadDiagnosticResult, scoreDiagnostic } from '../diagnostic/logic';
import { isFeatureEnabled } from '../config/featureFlags';
import { COLORS, CATEGORY, whiteAlpha, GRADIENTS, cyanAlpha } from '../theme';

type AppNavigation = NavigationProp<
  RootStackParamList & TabParamList & { DoctorChannels: undefined; Community: undefined; Library: undefined }
>;

interface HomeScreenProps {
  navigation?: AppNavigation;
}

/**
 * Home in the v5 native layout (built from real components, not a baked image).
 * Same real data as before: profile name, lesson progress against the curriculum,
 * the next lesson, next unattempted quiz, attempted quizzes and average best score,
 * the 18 level cards, the learner's own community posts, and the next quiz sets.
 * "Up Next" stays instead of "Upcoming Exams": the app has no exam dates.
 */
const LEVEL_ICONS: (keyof typeof Ionicons.glyphMap)[] = [
  'medkit-outline', 'body-outline', 'bug-outline', 'pulse-outline', 'bandage-outline', 'medical-outline',
  'nutrition-outline', 'heart-outline', 'fitness-outline', 'woman-outline', 'happy-outline', 'bulb-outline',
  'people-outline', 'flash-outline', 'clipboard-outline', 'ribbon-outline', 'flask-outline', 'globe-outline',
];

/**
 * Shared press feedback (§13 micro-interactions): a gentle scale + fade so
 * every tappable surface answers the touch. Decorative only — layout and
 * content never depend on it, and targets stay >= 44pt.
 */
const pressFx = ({ pressed }: { pressed: boolean }): ViewStyle =>
  pressed ? { opacity: 0.82, transform: [{ scale: 0.98 }] } : {};

function SectionTitle({ children, action, onAction }: { children: string; action?: string; onAction?: () => void }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 24, marginBottom: 10 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
        <View accessible={false} importantForAccessibility="no-hide-descendants" style={{ width: 3, height: 18, borderRadius: 2, backgroundColor: UI.cyan }} />
        <Text accessibilityRole="header" numberOfLines={1} style={{ color: UI.text, fontSize: 17, fontWeight: '800', letterSpacing: -0.2 }}>{children}</Text>
      </View>
      {action ? (
        <Pressable
          onPress={onAction}
          accessibilityRole="button"
          accessibilityLabel={action}
          hitSlop={6}
          style={({ pressed }) => [{ minHeight: 44, justifyContent: 'center', paddingHorizontal: 4 }, pressFx({ pressed })]}
        >
          <Text style={{ color: UI.cyan, fontSize: 13, fontWeight: '700' }}>{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

function Inner({ navigation }: HomeScreenProps) {
  // Responsive breakpoints (owner directive): small phone / large phone /
  // tablet / desktop. Grids reflow by width; touch targets never shrink.
  const { width: winW } = useWindowDimensions();
  const isSmall = winW < 380;
  const isTablet = winW >= 600 && winW < 1024;
  const isDesktop = winW >= 1024;
  const isWide = isTablet || isDesktop;
  const contentMaxW = isDesktop ? 980 : isTablet ? 760 : 560;
  const gutter = isDesktop ? 32 : isTablet ? 24 : isSmall ? 14 : 16;
  const [menuOpen, setMenuOpen] = useState(false);
  const { unread } = useShellCounts();
  const { profile } = useProfileOptional();
  const { completedLessonIds, quizBestScores, quizAttempts, activityDays, cardReviews, reviewItems } = useProgressOptional();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  // Stored NCLEX diagnostic (on-device): undefined = still loading,
  // null = never taken. Drives the diagnostic daily mission and puts
  // missed questions first in the micro-challenge.
  const [diagnostic, setDiagnostic] = useState<DiagnosticMissionInput | null | undefined>(undefined);
  const [missedDiagnosticIds, setMissedDiagnosticIds] = useState<ReadonlySet<string>>(new Set());
  useEffect(() => {
    let alive = true;
    loadDiagnosticResult()
      .then((stored) => {
        if (!alive) return;
        if (!stored) {
          setDiagnostic(null);
          return;
        }
        const result = scoreDiagnostic(stored.answers);
        const weakest = result.weakestFirst[0];
        const category = DIAGNOSTIC_CATEGORIES.find((c) => c.id === weakest?.category);
        const planLessonId = buildStudyPlan(result)[0]?.lessonIds[0];
        const planLesson = LESSON_INDEX.find((l) => l.id === planLessonId);
        setMissedDiagnosticIds(new Set(result.missedQuestionIds));
        setDiagnostic({
          pct: stored.pct,
          total: stored.total,
          weakestTitle: category?.title,
          weakestPct: weakest?.pct,
          weakestLessonId: planLesson?.id,
          weakestLessonTitle: planLesson?.title,
        });
      })
      .catch(() => {
        if (alive) setDiagnostic(null);
      });
    return () => {
      alive = false;
    };
  }, []);
  const nav = navigation as { navigate: (n: string, p?: object) => void } | undefined;
  const name = profile?.name ?? 'Nurse';

  const rows = useMemo(() => buildLevelRows(completedLessonIds), [completedLessonIds]);
  const current = currentLevelOf(rows);
  const nextLesson = LESSON_INDEX.find((l) => !completedLessonIds.has(l.id));
  const completedCount = completedLessonIds.size;
  const overallPct = TOTAL_LESSONS === 0 ? 0 : Math.round((completedCount / TOTAL_LESSONS) * 100);
  const levelNo = nextLesson?.level ?? current?.level ?? 18;
  const levelRow = rows.find((r) => r.level === levelNo);
  const attempted = Object.keys(quizAttempts).length;
  const bests = Object.values(quizBestScores);
  const avgScore = bests.length > 0 ? Math.round(bests.reduce((s, v) => s + v, 0) / bests.length) : null;

  const today = dayString(new Date());
  const due = useMemo(() => dueCards(DECK_INDEX, cardReviews, today), [cardReviews, today]);
  const dueGroups = useMemo(() => dueByDeck(due), [due]);
  const streak = useMemo(() => computeStreak(activityDays, today), [activityDays, today]);
  const weakest = useMemo(() => {
    const a = Object.values(quizAttempts);
    if (a.length === 0) return undefined;
    const w = a.reduce((x, y) => (x.pct <= y.pct ? x : y));
    if (w.pct >= 100) return undefined;
    const set = QUIZ_INDEX.find((s) => s.id === w.setId);
    return set ? { id: set.id, title: set.title } : undefined;
  }, [quizAttempts]);
  const action = nextAction({
    dueCount: due.length,
    firstDueDeckId: dueGroups[0]?.deckId,
    nextLesson: nextLesson ? { id: nextLesson.id, title: nextLesson.title } : undefined,
    weakestQuizSet: weakest,
    streak,
  });
  const goNext = () => {
    if (action.kind === 'review' && action.params?.deckId) nav?.navigate('FlashcardDeck', { deckId: String(action.params.deckId), reviewOnly: true });
    else if (action.kind === 'lesson' && action.params?.lessonId) nav?.navigate('LessonDetail', { lessonId: String(action.params.lessonId) });
    else if (action.kind === 'quiz' && action.params?.setId) nav?.navigate('QuizRunner', { setId: String(action.params.setId) });
    else nav?.navigate('Main', { screen: 'Learn' });
  };
  const dueReviewCount = useMemo(
    () => Object.values(reviewItems).filter((item) => isDue(item, today)).length,
    [reviewItems, today],
  );
  const missions = useMemo(
    () =>
      buildDailyMissions({
        dueCardCount: due.length,
        dueReviewQuestionCount: dueReviewCount,
        firstDueDeckId: dueGroups[0]?.deckId,
        nextLesson: nextLesson
          ? { id: nextLesson.id, title: nextLesson.title, level: nextLesson.level }
          : undefined,
        streak,
        activeToday: activityDays.includes(today),
        diagnostic,
        diagnosticQuestionCount: DIAGNOSTIC_QUESTIONS.length,
      }),
    [due.length, dueReviewCount, dueGroups, nextLesson, streak, activityDays, today, diagnostic],
  );
  const microChallenges = useMemo(
    () =>
      buildMicroChallenges({
        questions: DIAGNOSTIC_QUESTIONS,
        day: today,
        count: 5,
        missedQuestionIds: missedDiagnosticIds,
      }),
    [today, missedDiagnosticIds],
  );
  const openRoute = (route: GuiRoute) => nav?.navigate(route.name, route.params);

  // Resume lesson is a lesson: the next one unfinished, or the level list.
  const openLesson = () => {
    const route = resumeRoute(nextLesson?.id);
    if (route.kind === 'lesson') nav?.navigate('LessonDetail', { lessonId: route.lessonId });
    else nav?.navigate('Main', { screen: 'Learn' });
  };
  const nextQuiz = useMemo(() => nextUnattemptedSet(QUIZ_INDEX, quizAttempts), [quizAttempts]);
  const upNext = useMemo(() => {
    const open = QUIZ_INDEX.filter((s) => quizAttempts[s.id] === undefined);
    const exams = open.filter((s) => quizKind(s) === 'Exam');
    const rest = open.filter((s) => quizKind(s) !== 'Exam');
    return [...exams, ...rest].slice(0, 3);
  }, [quizAttempts]);

  const results = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length === 0) return [];
    const lessons = LESSON_INDEX.filter((l) => l.title.toLowerCase().includes(q) || l.subtitle.toLowerCase().includes(q) || l.unit.toLowerCase().includes(q)).slice(0, 3);
    const diseases = DISEASES.filter((d) => d.name.toLowerCase().includes(q) || d.nameAr.includes(searchQuery.trim()) || d.system.toLowerCase().includes(q)).slice(0, 3);
    const quizzes = QUIZ_INDEX.filter((s) => s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)).slice(0, 3);
    return [
      ...lessons.map((l) => ({ key: `l:${l.id}`, kind: 'Lesson', title: l.title, sub: `Level ${l.level} · ${l.levelName}`, go: () => nav?.navigate('LessonDetail', { lessonId: l.id }) })),
      ...diseases.map((d) => ({ key: `d:${d.id}`, kind: 'Disease', title: d.name, sub: d.system, go: () => nav?.navigate('DiseaseDetail', { diseaseId: d.id }) })),
      ...quizzes.map((s) => ({ key: `q:${s.id}`, kind: 'Quiz', title: s.title, sub: `${s.questionCount} questions · ${s.category}`, go: () => nav?.navigate('QuizRunner', { setId: s.id }) })),
    ];
  }, [searchQuery, nav]);


  const forum = useForumOptional();
  const posts = forum.userPosts.slice(0, 3);
  const go = (n: string, p?: object) => nav?.navigate(n, p);
  const lessonNo = (levelRow?.done ?? 0) + 1;

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ padding: gutter, paddingTop: 8, paddingBottom: 36, width: '100%', maxWidth: contentMaxW, alignSelf: 'center' }} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={{ flex: 1 }}>
        {/* header */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Pressable onPress={() => setMenuOpen(true)} accessibilityRole="button" accessibilityLabel="Open menu" style={({ pressed }) => [hb, pressFx({ pressed })]}><Ionicons name="menu" size={22} color={UI.text} /></Pressable>
          <Logo h={isSmall ? 32 : 38} />
          <View style={{ flex: 1 }} />
          <Pressable onPress={() => go('Profile')} accessibilityRole="button" accessibilityLabel={`Profile, ${name}`} style={({ pressed }) => [hb, { width: 'auto' as never, minWidth: 44, paddingHorizontal: 12 }, pressFx({ pressed })]}>
            <Text style={{ color: UI.text, fontSize: 13, fontWeight: '800' }}>{initials(name)}</Text>
          </Pressable>
          <Pressable onPress={() => go('Notifications')} accessibilityRole="button" accessibilityLabel={unread > 0 ? `Notifications, ${unread} unread` : 'Notifications'} style={({ pressed }) => [hb, pressFx({ pressed })]}>
            <Ionicons name="notifications-outline" size={21} color={UI.text} />
            {unread > 0 ? <View style={{ position: 'absolute', top: -4, right: -4, minWidth: 18, height: 18, borderRadius: 9, backgroundColor: COLORS.badgeDanger, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 }}><Text style={{ color: COLORS.white, fontSize: 10, fontWeight: '800' }}>{unread > 9 ? '9+' : String(unread)}</Text></View> : null}
          </Pressable>
        </View>

        {/* search */}
        <View style={{ marginTop: 14, minHeight: 52, borderRadius: 18, borderWidth: 1, borderColor: searchFocused ? UI.cyan : cyanAlpha(0.35), backgroundColor: whiteAlpha(0.05), flexDirection: 'row', alignItems: 'center', paddingLeft: 14, paddingRight: 4, gap: 10, boxShadow: searchFocused ? `0 0 18px ${cyanAlpha(0.25)}` : undefined } as ViewStyle}>
          <Ionicons name="search" size={18} color={UI.muted} />
          <TextInput value={searchQuery} onChangeText={setSearchQuery} onFocus={() => setSearchFocused(true)} onBlur={() => setSearchFocused(false)} returnKeyType="search" placeholder="Search lessons, topics, or anything..." placeholderTextColor={UI.muted}
            accessibilityLabel="Search lessons, topics, or anything" style={{ flex: 1, minWidth: 0, color: UI.text, fontSize: 14, paddingVertical: 0, outlineStyle: 'none' } as never} />
          {searchQuery ? <Pressable onPress={() => setSearchQuery('')} accessibilityLabel="Clear search" accessibilityRole="button" style={({ pressed }) => [{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }, pressFx({ pressed })]}><Ionicons name="close-circle" size={20} color={UI.muted} /></Pressable> : null}
        </View>
        {searchQuery.trim().length > 0 ? (
          <Glass style={{ marginTop: 8, padding: 10 }}>
            {results.length === 0 ? (
              <View style={{ alignItems: 'center', gap: 6, paddingVertical: 14 }}>
                <Ionicons name="search-outline" size={26} color={UI.cyan} />
                <Text style={{ color: UI.text, fontSize: 14, fontWeight: '700', textAlign: 'center' }}>{`Nothing found for "${searchQuery.trim()}"`}</Text>
                <Text style={{ color: UI.muted, fontSize: 12.5, textAlign: 'center' }}>Try a lesson, disease or quiz name.</Text>
                <Text style={{ color: UI.muted, fontSize: 12.5, textAlign: 'right', alignSelf: 'stretch', writingDirection: 'rtl' }}>لا نتائج — جرّب اسم درس أو مرض أو اختبار.</Text>
              </View>
            ) : results.map((r, i) => (
              <Pressable key={r.key} onPress={r.go} accessibilityLabel={`${r.kind} ${r.title}`} style={({ pressed }) => [{ minHeight: 52, justifyContent: 'center', paddingVertical: 8, paddingHorizontal: 6, borderRadius: 12, borderTopWidth: i === 0 ? 0 : 1, borderTopColor: COLORS.dividerGlass, backgroundColor: pressed ? COLORS.cyanDim : 'transparent' }, pressFx({ pressed })]} accessibilityRole="button">
                <Text style={{ color: UI.cyan, fontSize: 10, fontWeight: '800' }}>{r.kind.toUpperCase()}</Text>
                <Text numberOfLines={1} style={{ color: UI.text, fontSize: 14, fontWeight: '700' }}>{r.title}</Text>
                <Text numberOfLines={1} style={{ color: UI.muted, fontSize: 12 }}>{r.sub}</Text>
              </Pressable>
            ))}
          </Glass>
        ) : null}

        {/* hero */}
        <Hero style={{ marginTop: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: COLORS.textSoft, fontSize: 15, fontWeight: '600' }}>Welcome back,</Text>
              <Text numberOfLines={1} accessibilityRole="header" style={{ color: COLORS.white, fontSize: name.length > 13 ? 22 : 28, fontWeight: '800', letterSpacing: -0.3, lineHeight: name.length > 13 ? 28 : 34, marginTop: 2 }}>{name}</Text>
              <Text style={{ color: COLORS.textSoft, fontSize: 12.5, marginTop: 8 }}>
                <Text style={{ color: COLORS.cyan, fontWeight: '800' }}>{`Level ${levelNo}`}</Text>{`   ·   ${overallPct}% complete`}
              </Text>
              <Text style={{ color: COLORS.textSoft, fontSize: 12.5, lineHeight: 18, marginTop: 4, textAlign: 'right', writingDirection: 'rtl' }}>أهلاً بعودتك — واصل من حيث توقفت.</Text>
            </View>
            {/* Nura greets beside the name (BrandMark/Logo stays in the header);
                she celebrates only on a real 3+ day streak. Tap to say hello. */}
            <Nura state={streak >= 3 ? 'celebrating' : 'idle'} tapCycle size={isSmall ? 76 : isWide ? 108 : 92} />
          </View>
          <View
            accessible
            accessibilityRole="progressbar"
            accessibilityLabel={`Overall progress: ${overallPct}% complete`}
            accessibilityValue={{ min: 0, max: 100, now: overallPct, text: `${overallPct}%` }}
            style={{ height: 10, borderRadius: 5, backgroundColor: COLORS.glassStrong, marginTop: 14, overflow: 'hidden' }}
          >
            <View style={{ width: `${Math.max(overallPct, completedCount > 0 ? 2 : 0)}%`, height: '100%', backgroundColor: UI.cyan, borderRadius: 5, boxShadow: `0 0 12px ${cyanAlpha(0.55)}` } as ViewStyle} />
          </View>
          <View style={{ marginTop: 16 }}>
            <CTA label={nextLesson ? 'Resume lesson' : 'Browse levels'} icon="play" onPress={openLesson} />
          </View>
        </Hero>

        {/* live pulse: ECG motif, daily missions, swipe micro-challenge */}
        <SectionTitle action="Skill Galaxy" onAction={() => go('SkillGalaxy')}>Today's Pulse</SectionTitle>
        <Text style={{ color: UI.muted, fontSize: 12.5, textAlign: 'right', marginTop: -4, marginBottom: 10 }}>
          نبض اليوم — مهام حقيقية من مراجعاتك وسلسلتك ودرسك التالي.
        </Text>
        <Glass style={{ paddingVertical: 10 }}>
          <EcgPulse height={42} />
          <Text style={{ color: UI.muted, fontSize: 12.5, textAlign: 'center', lineHeight: 18 }}>
            {`${streak}-day streak · ${due.length + dueReviewCount} reviews due · ${nextLesson ? `next: ${nextLesson.title}` : 'all lessons complete'}`}
          </Text>
          {diagnostic === undefined ? (
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 8 }} accessible accessibilityLabel="Loading your diagnostic status">
              <ActivityIndicator size="small" color={UI.cyan} />
              <Text style={{ color: UI.muted, fontSize: 12 }}>Loading your diagnostic status…</Text>
            </View>
          ) : null}
        </Glass>
        <View style={{ marginTop: 12 }}>
          <DailyMissions missions={missions} onOpen={openRoute} />
        </View>
        <SectionTitle action="Full Diagnostic" onAction={() => go('NclexDiagnostic')}>Clinical Micro-Challenge</SectionTitle>
        <Text style={{ color: UI.muted, fontSize: 12.5, textAlign: 'right', marginTop: -4, marginBottom: 10 }}>
          تحدٍّ سريري سريع — اسحب أو اضغط للحكم على الإجابة المقترحة.
        </Text>
        <SwipeChallenge
          challenges={microChallenges}
          onOpenLesson={(lessonId) => go('LessonDetail', { lessonId })}
          onOpenDiagnostic={() => go('NclexDiagnostic')}
        />

        {/* quick actions */}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 14 }}>
          {[
            <Stat key="streak" icon="flame" value={String(streak)} label={streak === 0 ? 'Day streak, start today' : 'Day streak'} tint={COLORS.streak} />,
            <Stat key="lessons" icon="school" value={`${completedCount}`} label={`of ${TOTAL_LESSONS} lessons done`} tint={UI.cyan} />,
            <Stat key="quizzes" icon="document-text" value={String(attempted)} label="Quizzes attempted" tint={CATEGORY.violet} />,
            <Stat key="score" icon="trophy" value={avgScore === null ? '–' : `${avgScore}%`} label="Average best score" tint={COLORS.warning} />,
          ].map((stat) => (
            <View key={stat.key} style={{ flexGrow: 1, flexBasis: isWide ? '22%' : '46%', minWidth: isTablet ? 120 : isSmall ? 140 : 150 }}>{stat}</View>
          ))}
        </View>
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
          <Pressable onPress={goNext} accessibilityRole="button" accessibilityLabel="Continue Learning" style={pressFx}><Pill on icon="play" label="Continue Learning" /></Pressable>
          <Pressable onPress={() => (nextQuiz ? go('QuizRunner', { setId: nextQuiz.id }) : go('Main', { screen: 'Quizzes' }))} accessibilityRole="button" accessibilityLabel="Practice Quiz" style={pressFx}><Pill icon="help-circle" label="Practice Quiz" /></Pressable>
          <Pressable onPress={() => go('SimulationLab')} accessibilityRole="button" accessibilityLabel="Simulation Lab" style={pressFx}><Pill icon="flask" label="Simulation Lab" /></Pressable>
          <Pressable onPress={() => go('StudyPlan')} accessibilityRole="button" accessibilityLabel="Study Plan" style={pressFx}><Pill icon="calendar" label="Study Plan" /></Pressable>
        </View>

        {/* progress + current unit */}
        <SectionTitle action="View Details" onAction={() => go('StudyPlan')}>My Learning Progress</SectionTitle>
        <View style={{ flexDirection: isWide ? 'row' : 'column', gap: 10, alignItems: 'stretch' }}>
        <Glass glow style={{ flex: isWide ? 1 : undefined, flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <Ring pct={overallPct} size={84} />
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={{ color: UI.text, fontSize: 15, fontWeight: '700' }}>{`${completedCount} / ${TOTAL_LESSONS} lessons`}</Text>
            <Text style={{ color: UI.muted, fontSize: 12 }}>openable lessons completed</Text>
            <Text style={{ color: UI.muted, fontSize: 12 }}>{`${attempted} quizzes attempted · avg ${avgScore === null ? '–' : `${avgScore}%`}`}</Text>
          </View>
        </Glass>
        <Glass style={{ flex: isWide ? 1.4 : undefined, marginTop: isWide ? 0 : 10 }}>
          <Text style={{ color: UI.cyan, fontSize: 12, fontWeight: '800' }}>{nextLesson ? `Level ${nextLesson.level}  ·  ${nextLesson.unit}` : 'All levels complete'}</Text>
          <Text style={{ color: UI.text, fontSize: 17, fontWeight: '800', marginTop: 3 }}>{nextLesson ? nextLesson.title : 'Every lesson is done'}</Text>
          {nextLesson ? <Text style={{ color: UI.muted, fontSize: 12.5, marginTop: 3 }}>{nextLesson.subtitle}</Text> : null}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 12 }}>
            <View
              accessible
              accessibilityRole="progressbar"
              accessibilityLabel={`Level ${levelNo} progress: ${levelRow?.pct ?? 0}%`}
              accessibilityValue={{ min: 0, max: 100, now: levelRow?.pct ?? 0, text: `${levelRow?.pct ?? 0}%` }}
              style={{ flex: 1, height: 8, borderRadius: 4, backgroundColor: COLORS.glass3, overflow: 'hidden' }}
            >
              <View style={{ width: `${levelRow?.pct ?? 0}%`, height: '100%', backgroundColor: UI.cyan, borderRadius: 4 }} />
            </View>
            <Text style={{ color: UI.text, fontSize: 12 }}>{`${levelRow?.pct ?? 0}%`}</Text>
          </View>
          {nextLesson ? <Text style={{ color: UI.muted, fontSize: 11.5, marginTop: 6 }}>{`Lesson ${lessonNo} of ${levelRow?.total ?? 0} in this level`}</Text> : null}
          <View style={{ marginTop: 12 }}><CTA label="Continue" ghost trailing="arrow-forward" onPress={openLesson} /></View>
        </Glass>
        </View>

        {/* explore levels */}
        <SectionTitle action="View All Levels" onAction={() => go('Specialties')}>Explore Learning Levels</SectionTitle>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingRight: 8 }} style={{ flex: 1 }}>
          {rows.map((r, i) => {
            const isCur = current?.level === r.level;
            const complete = r.done >= r.total;
            return (
              <Pressable key={r.level} accessibilityRole="button"
                accessibilityLabel={`Level ${r.level}, ${r.title}, ${r.done} of ${r.total} lessons${complete ? ', completed' : isCur ? ', current level' : ''}`}
                accessibilityState={{ selected: isCur }}
                onPress={() => (r.nextLessonId ? go('LessonDetail', { lessonId: r.nextLessonId }) : go('Specialties'))}
                style={({ pressed }) => [{ width: isDesktop ? 160 : isTablet ? 148 : isSmall ? 118 : 128, borderRadius: 18, borderWidth: 1, borderColor: isCur ? UI.cyan : COLORS.borderGlass, backgroundColor: isCur ? COLORS.cyanDim : whiteAlpha(0.05), padding: 12, minHeight: 150, boxShadow: isCur ? `0 8px 22px ${cyanAlpha(0.22)}` : undefined } as ViewStyle, pressFx({ pressed })]}>
                <Ionicons name={LEVEL_ICONS[i]} size={22} color={isCur ? UI.cyan : UI.text} />
                <Text style={{ color: isCur ? UI.cyan : UI.text, fontSize: 14, fontWeight: '800', marginTop: 8 }}>{`Level ${r.level}`}</Text>
                <Text numberOfLines={3} style={{ color: UI.muted, fontSize: 11, lineHeight: 15, marginTop: 2, flex: 1 }}>{r.title}</Text>
                <Text style={{ color: complete ? COLORS.success : isCur ? UI.cyan : UI.muted, fontSize: 10.5, fontWeight: '700', marginTop: 6 }}>
                  {complete ? 'Completed' : isCur ? 'Current level' : r.done > 0 ? 'In progress' : 'Not started'}
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
                  <Text style={{ color: isCur ? UI.cyan : UI.text, fontSize: 12, fontWeight: '700' }}>{`${r.done}/${r.total}`}</Text>
                  <Ionicons name={complete ? 'checkmark-circle' : 'arrow-forward'} size={complete ? 18 : 14} color={UI.cyan} />
                </View>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* more */}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 20 }}>
          {isFeatureEnabled('skillGalaxy') ? (
            <Pressable onPress={() => go('SkillGalaxy')} accessibilityRole="button" style={({ pressed }) => [{ flexGrow: 1, flexBasis: isDesktop ? '31%' : isTablet ? '47%' : '100%', minWidth: isWide ? 260 : undefined }, pressFx({ pressed })]} accessibilityLabel="Skill Galaxy"><Tile icon="planet" title="Skill Galaxy" sub="18 levels lit by your real mastery" c1={COLORS.cyan} c2={COLORS.cyanSoft} /></Pressable>
          ) : null}
          {isFeatureEnabled('bodyMapExplorer') ? (
            <Pressable onPress={() => go('BodyMap')} accessibilityRole="button" style={({ pressed }) => [{ flexGrow: 1, flexBasis: isDesktop ? '31%' : isTablet ? '47%' : '100%', minWidth: isWide ? 260 : undefined }, pressFx({ pressed })]} accessibilityLabel="Body Map Explorer"><Tile icon="body" title="Body Map Explorer" sub="Lessons and questions by organ and system" c1={COLORS.cyanSoft} c2={COLORS.cyan} /></Pressable>
          ) : null}
          <Pressable onPress={() => go('Store')} accessibilityRole="button" style={({ pressed }) => [{ flexGrow: 1, flexBasis: isDesktop ? '31%' : isTablet ? '47%' : '100%', minWidth: isWide ? 260 : undefined }, pressFx({ pressed })]} accessibilityLabel="Store"><Tile icon="bag" title="Store" sub="Study resources" c1={COLORS.streak} c2={COLORS.danger} /></Pressable>
          <Pressable onPress={() => go('Forum')} accessibilityRole="button" style={({ pressed }) => [{ flexGrow: 1, flexBasis: isDesktop ? '31%' : isTablet ? '47%' : '100%', minWidth: isWide ? 260 : undefined }, pressFx({ pressed })]} accessibilityLabel="Forum"><Tile icon="chatbubbles" title="Forum" sub="Ask and discuss" c1={CATEGORY.blue} c2={CATEGORY.violet} /></Pressable>
          <Pressable onPress={() => go('Challenges')} accessibilityRole="button" style={({ pressed }) => [{ flexGrow: 1, flexBasis: isDesktop ? '31%' : isTablet ? '47%' : '100%', minWidth: isWide ? 260 : undefined }, pressFx({ pressed })]} accessibilityLabel="Challenges"><Tile icon="trophy" title="Challenges" sub="Daily goals and badges" c1={COLORS.warning} c2={COLORS.streak} /></Pressable>
          <Pressable onPress={() => go('DoctorChannels')} accessibilityRole="button" style={({ pressed }) => [{ flexGrow: 1, flexBasis: isDesktop ? '31%' : isTablet ? '47%' : '100%', minWidth: isWide ? 260 : undefined }, pressFx({ pressed })]} accessibilityLabel="Doctor Channels"><Tile icon="medkit" title="Doctor Channels" sub="Specialty learning tracks" c1={GRADIENTS.cta[1]} c2={CATEGORY.blue} /></Pressable>
        </View>

        {/* community */}
        <SectionTitle action="View All" onAction={() => go('Forum')}>Community</SectionTitle>
        <Glass style={{ gap: 12 }}>
          {posts.length === 0 ? (
            <Pressable onPress={() => go('Community')} accessibilityLabel="Open Community" accessibilityRole="button" style={({ pressed }) => [{ minHeight: 44, justifyContent: 'center', gap: 4 }, pressFx({ pressed })]}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Ionicons name="people-outline" size={22} color={UI.cyan} />
                <Text style={{ color: UI.text, fontSize: 14, fontWeight: '700' }}>No community posts yet</Text>
              </View>
              <Text style={{ color: UI.muted, fontSize: 12.5, lineHeight: 18 }}>Join a specialty group and write the first post.</Text>
              <Text style={{ color: UI.muted, fontSize: 12.5, lineHeight: 18, textAlign: 'right', writingDirection: 'rtl' }}>لا منشورات بعد — انضم لمجموعة تخصص واكتب أول منشور.</Text>
            </Pressable>
          ) : posts.map((p) => (
            <Pressable key={p.id} onPress={() => go('Forum')} accessibilityLabel={`Post ${p.title}`} accessibilityRole="button" style={({ pressed }) => [{ minHeight: 44, justifyContent: 'center' }, pressFx({ pressed })]}>
              <Text numberOfLines={1} style={{ color: UI.text, fontSize: 14, fontWeight: '700' }}>{p.title}</Text>
              <Text style={{ color: UI.muted, fontSize: 11.5, marginTop: 3 }}>{`${(forum.replies[p.id] ?? []).length} replies`}</Text>
            </Pressable>
          ))}
        </Glass>

        {/* up next */}
        <SectionTitle action="View All Quizzes" onAction={() => go('Main', { screen: 'Quizzes' })}>Up Next</SectionTitle>
        <Glass style={{ gap: 12 }}>
          {upNext.length === 0 ? (
            <View style={{ alignItems: 'center', gap: 6, paddingVertical: 10 }}>
              <Ionicons name="checkmark-done-circle-outline" size={26} color={UI.cyan} />
              <Text style={{ color: UI.text, fontSize: 14, fontWeight: '700' }}>All quiz sets attempted.</Text>
              <Text style={{ color: UI.muted, fontSize: 12.5, textAlign: 'right', alignSelf: 'stretch', writingDirection: 'rtl' }}>أكملت كل مجموعات الاختبارات المتاحة.</Text>
            </View>
          ) : null}
          {upNext.map((q) => (
            <View key={q.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44 }}>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text numberOfLines={1} style={{ color: UI.text, fontSize: 14, fontWeight: '700' }}>{q.title}</Text>
                <Text style={{ color: UI.muted, fontSize: 11.5 }}>{`${q.questionCount ?? 0} questions · ${quizKind(q)}`}</Text>
              </View>
              <Pressable onPress={() => go('QuizRunner', { setId: q.id })} accessibilityRole="button" accessibilityLabel={`Start ${q.title}`} style={pressFx}><Pill on label="Start" /></Pressable>
            </View>
          ))}
        </Glass>
      </ScrollView>
      <SideDrawer open={menuOpen} onClose={() => setMenuOpen(false)} navigation={nav as never} current="Home" />
    </Screen>
  );
}

const hb = { width: 44, height: 44, borderRadius: 14, backgroundColor: COLORS.glass2, borderWidth: 1, borderColor: UI.line, alignItems: 'center', justifyContent: 'center' } as const;

export default function HomeScreen({ navigation }: HomeScreenProps) {
  return <Inner navigation={navigation} />;
}
