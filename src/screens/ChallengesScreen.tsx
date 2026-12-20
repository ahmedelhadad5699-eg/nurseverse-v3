// NurseVerse V3 — Challenges screen.
//
// Reference: Challenges screenshot (file_..._8_dntg.png) — hero
// ("Rise, Compete, Be Better"), filter chips (All, Academic,
// Clinical, Skill, Team, Student vs Student), Featured Challenges
// (3 cards with Join Now), Ongoing Student Challenges (rows with
// progress bar + Join), Student vs Student Challenges ("Face Your
// Peers" + Create Challenge + peer rows), and Top Student Rankings.
// The reference is a web layout with a left sidebar; this is the
// mobile screen in the same dark-navy / cyan language, sidebar
// omitted (the app uses bottom tabs). Every section of the reference
// is present. The values are real, not the reference's demo values:
// featured challenges are real quiz sets / flashcard decks, ongoing
// rows are the real quiz sets with the learner's own best scores,
// the streak is computed from real activityDays, badges are earned
// only from real completions, and the history lists stored
// completions. Phase 3 adds University Competitions (goal 6) via
// src/competitions/CompetitionPanel: create/join a team by code,
// timed rounds from the real diagnostic bank, and a leaderboard of
// recorded on-device results only. Sections the device has no real
// data for — other students' counts (124 Students…) and 1-vs-1
// peer matches — remain honest empty states. No
// "Ends in N days" deadlines are shown: no deadline exists in the
// sources. The daily challenge and streak target (7 days) come from
// src/agents/challengeAgent.ts.
import { DetailFrame } from '../ui/PageShell';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../theme';
import Card from '../components/Card';
import Button from '../components/Button';
import Chip from '../components/Chip';
import EmptyState from '../components/EmptyState';
import ProgressRing from '../components/ProgressRing';
import AdaptiveLeagueCard from '../components/AdaptiveLeagueCard';
import ScreenShell from '../components/ScreenShell';
import SectionHeader from '../components/SectionHeader';
import { DECK_INDEX, QUIZ_INDEX } from '../data/lessonIndex';
import {
  CHALLENGES_STORAGE_KEY,
  challengeStateFor,
  completeChallenge,
  dailyChallengeFor,
  lastSevenDays,
  loadChallengeStore,
  saveChallengeStore,
  weeklyChallengeFor,
  xpLevelFor,
} from '../agents/challengeAgent';
import type { ChallengeCompletion, ChallengeStore } from '../agents/challengeAgent';
import { dayString } from '../agents/studyCoach';
import { useProgressOptional } from '../state/ProgressContext';
import CompetitionPanel from '../competitions/CompetitionPanel';
import { isFeatureEnabled } from '../config/featureFlags';

type Nav = {
  goBack?: () => void;
  navigate?: (route: string, params?: Record<string, unknown>) => void;
};

type ChallengesScreenProps = {
  navigation?: Nav;
};

const FILTERS = ['All', 'Academic', 'Clinical', 'Skill', 'Team', 'Student vs Student'] as const;
type Filter = (typeof FILTERS)[number];

interface FeaturedChallenge {
  id: string;
  kind: 'Academic' | 'Clinical' | 'Skill';
  title: string;
  description: string;
  meta: string;
  route: string;
  params: Record<string, unknown>;
}

function buildFeatured(day: string): FeaturedChallenge[] {
  // Rotates daily (deterministic from the date) across real quiz sets
  // and decks, so Featured is not the same three cards forever.
  let hash = 0;
  for (let i = 0; i < day.length; i += 1) hash = (hash * 31 + day.charCodeAt(i)) >>> 0;
  const out: FeaturedChallenge[] = [];
  const deck = DECK_INDEX[hash % DECK_INDEX.length];
  if (deck) {
    out.push({
      id: `featured-deck-${deck.id}`,
      kind: 'Academic',
      title: `${deck.title} Challenge`,
      description: deck.description,
      meta: `${deck.cards.length} cards · ${deck.title}`,
      route: 'FlashcardDeck',
      params: { deckId: deck.id },
    });
  }
  const quiz = QUIZ_INDEX[(hash >> 4) % QUIZ_INDEX.length];
  if (quiz) {
    out.push({
      id: `featured-quiz-${quiz.id}`,
      kind: 'Clinical',
      title: `${quiz.title} Challenge`,
      description: quiz.description,
      meta: `${quiz.questionCount} questions · ${quiz.title}`,
      route: 'QuizRunner',
      params: { setId: quiz.id },
    });
  }
  const deck2 = DECK_INDEX[(hash >> 8) % DECK_INDEX.length];
  if (deck2 && deck2.id !== deck?.id) {
    out.push({
      id: `featured-skill-${deck2.id}`,
      kind: 'Skill',
      title: `${deck2.title} Practice`,
      description: deck2.description,
      meta: `${deck2.cards.length} cards · ${deck2.title}`,
      route: 'FlashcardDeck',
      params: { deckId: deck2.id },
    });
  }
  return out;
}

export function ChallengesManage({ navigation }: ChallengesScreenProps) {
  const { activityDays, quizAttempts, quizBestScores, completedLessonIds } = useProgressOptional();
  const [filter, setFilter] = useState<Filter>('All');
  const [store, setStore] = useState<ChallengeStore>({ completions: [] });
  const [storeLoaded, setStoreLoaded] = useState(false);
  const storeRef = useRef(store);
  storeRef.current = store;

  const today = dayString(new Date());
  const daily = useMemo(() => dailyChallengeFor(new Date()), []);
  const state = useMemo(
    () =>
      challengeStateFor(store, activityDays, new Date(), {
        quizBestScores,
        completedLessonCount: completedLessonIds.size,
      }),

    [store, activityDays, quizBestScores, completedLessonIds],
  );
  const weekly = useMemo(
    () => weeklyChallengeFor(store, activityDays, quizAttempts, new Date()),

    [store, activityDays, quizAttempts],
  );
  const xp = useMemo(
    () =>
      xpLevelFor({
        store,
        activityDays,
        quizBestScores,
        completedLessonCount: completedLessonIds.size,
      }),
    [store, activityDays, quizBestScores, completedLessonIds],
  );
  const sevenDays = useMemo(() => lastSevenDays(activityDays, new Date()), [activityDays]);
  const [ongoingShown, setOngoingShown] = useState(12);
  // Beat-your-best: attempted set closest to the next milestone.
  const beatBest = useMemo(() => {
    const attempted = QUIZ_INDEX.filter((set) => quizAttempts[set.id] !== undefined)
      .map((set) => ({ set, best: quizBestScores[set.id] ?? 0 }))
      .filter((x) => x.best < 100)
      .sort((a, b) => b.best - a.best);
    return attempted[0] ?? null;
  }, [quizAttempts, quizBestScores]);

  // Load stored completions once.
  useEffect(() => {
    let cancelled = false;
    loadChallengeStore().then((loaded) => {
      if (!cancelled) {
        setStore(loaded);
        setStoreLoaded(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Persist completions after the initial load.
  useEffect(() => {
    if (storeLoaded) saveChallengeStore(store);
  }, [store, storeLoaded]);

  // Auto-record the daily challenge when the learner actually
  // finished today's quiz set, and the 7-day streak when reached.
  // Both are real events, not awards for opening the screen.
  useEffect(() => {
    if (!storeLoaded) return;
    const attempt = daily.quizSetId ? quizAttempts[daily.quizSetId] : undefined;
    const finishedToday = attempt !== undefined && attempt.dateISO.slice(0, 10) === today;
    let next = storeRef.current;
    if (finishedToday && !next.completions.some((c) => c.id === daily.completionId)) {
      const completion: ChallengeCompletion = {
        id: daily.completionId,
        kind: 'daily',
        day: today,
        title: `Daily Challenge — ${daily.quizTitle}`,
        titleAr: `تحدي اليوم — ${daily.quizTitle}`,
        scorePct: attempt.pct,
      };
      next = completeChallenge(next, completion);
    }
    if (
      weekly.goalsDone >= weekly.goals.length &&
      !next.completions.some((c) => c.id === weekly.completionId)
    ) {
      next = completeChallenge(next, {
        id: weekly.completionId,
        kind: 'weekly',
        day: today,
        title: `Weekly Challenge — week of ${weekly.weekStart}`,
        titleAr: `التحدي الأسبوعي — أسبوع ${weekly.weekStart}`,
      });
    }
    if (state.streak.currentStreak >= 7 && !next.completions.some((c) => c.id === 'streak-7')) {
      next = completeChallenge(next, {
        id: 'streak-7',
        kind: 'streak',
        day: today,
        title: '7-Day Streak',
        titleAr: 'سلسلة 7 أيام',
      });
    }
    if (next !== storeRef.current) setStore(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    storeLoaded,
    quizAttempts,
    today,
    weekly.goalsDone,
    weekly.completionId,
    weekly.weekStart,
    weekly.goals.length,
  ]);

  const featured = useMemo(() => buildFeatured(today), [today]);
  const visibleFeatured = useMemo(() => {
    if (filter === 'All') return featured;
    return featured.filter((f) => f.kind === filter);
  }, [featured, filter]);
  const showPeerEmpty = filter === 'Team' || filter === 'Student vs Student';

  const history = useMemo(
    () => [...store.completions].sort((a, b) => (a.day < b.day ? 1 : -1)),
    [store],
  );

  return (
    <ScreenShell
      title="Challenges"
      subtitle="Rise, Compete, Be Better"
      showBack
      onBack={() => navigation?.goBack?.()}
    >
      <Card style={styles.heroCard}>
        <Text style={styles.heroTitle}>Rise, Compete, Be Better</Text>
        <Text style={styles.heroBody}>
          Take on challenges, prove your skills, earn rewards, and climb the leaderboard!
        </Text>
        <Text style={styles.heroBodyAr}>
          تحدَّ نفسك، وأثبت مهاراتك، واكسب المكافآت، وتقدّم في الترتيب!
        </Text>
        <Button
          label="View All Challenges →"
          size="lg"
          fullWidth
          style={styles.heroButton}
          onPress={() => setFilter('All')}
        />
      </Card>

      <SectionHeader title="Your Challenge Level" />
      <Card style={styles.dailyCard}>
        <Text style={styles.dailyTitle}>
          Level {xp.level} · {xp.tier} · {xp.xp} XP
        </Text>
        <Text style={styles.dailyTextAr}>
          المستوى {xp.level} · {xp.tierAr} · {xp.xp} نقطة خبرة
        </Text>
        <View style={styles.streakBarTrack}>
          <View style={[styles.streakBarFill, { width: `${xp.progressPct}%` }]} />
        </View>
        <Text style={styles.streakBarLabel}>
          {xp.nextTier
            ? `${xp.xpToNext} XP to ${xp.nextTier} (${xp.nextTierAr}) · ${xp.progressPct}%`
            : 'Top tier reached — Legend.'}
        </Text>
        <Text style={styles.dailyText}>
          XP comes only from real work: lessons, active days, quiz best scores and completed
          challenges. No points for opening the screen.
        </Text>
        <View style={styles.sevenRow}>
          {sevenDays.map((d) => (
            <View key={d.day} style={[styles.dayDot, d.active ? styles.dayDotActive : null]}>
              <Text style={d.active ? styles.dayDotTextActive : styles.dayDotText}>
                {d.day.slice(8)}
              </Text>
            </View>
          ))}
        </View>
        <Text style={styles.dailyText}>
          Last 7 days — filled days are days you actually studied.
        </Text>
        <Text style={styles.dailyTextAr}>
          آخر 7 أيام — الأيام الممتلئة هي أيام مذاكرتك الفعلية.
        </Text>
      </Card>

      <View style={styles.chips}>
        {FILTERS.map((f) => (
          <Chip key={f} label={f} selected={filter === f} onPress={() => setFilter(f)} />
        ))}
      </View>

      {isFeatureEnabled('competitions') ? <CompetitionPanel /> : null}

      <SectionHeader title="Today's Daily Challenge" />
      <Card style={styles.dailyCard}>
        <View style={styles.dailyRow}>
          <View style={styles.dailyMain}>
            <Text style={styles.dailyDate}>{daily.day}</Text>
            <Text style={styles.dailyTitle}>{daily.quizTitle}</Text>
            <Text style={styles.dailyText}>
              Quiz of the day, picked for {daily.day} — plus the {daily.deckTitle} deck.
            </Text>
            <Text style={styles.dailyTextAr}>
              اختبار اليوم المختار لهذا التاريخ — مع مجموعة بطاقات {daily.deckTitle}.
            </Text>
          </View>
          {state.dailyCompletedToday ? <Text style={styles.doneBadge}>✓ Done today</Text> : null}
        </View>
        <Button
          label="Start daily quiz →"
          size="lg"
          fullWidth
          style={styles.dailyButton}
          onPress={() => navigation?.navigate?.('QuizRunner', { setId: daily.quizSetId })}
        />
        <Button
          variant="secondary"
          label="Review today’s deck"
          size="lg"
          fullWidth
          style={styles.dailyButton}
          onPress={() => navigation?.navigate?.('FlashcardDeck', { deckId: daily.deckId })}
        />
      </Card>

      <AdaptiveLeagueCard
        activityDays={activityDays}
        quizAttempts={quizAttempts}
        completedLessonCount={completedLessonIds.size}
      />

      <SectionHeader title="Weekly Challenge" />
      <Card style={styles.dailyCard}>
        <Text style={styles.dailyDate}>
          {weekly.weekStart} → {weekly.weekEnd}
        </Text>
        <Text style={styles.dailyTitle}>
          {weekly.completed
            ? '✓ Weekly challenge complete'
            : `Weekly goals ${weekly.goalsDone}/${weekly.goals.length}`}
        </Text>
        <Text style={styles.dailyTextAr}>
          {weekly.completed
            ? 'أكملت التحدي الأسبوعي'
            : `أهداف الأسبوع ${weekly.goalsDone} من ${weekly.goals.length}`}
        </Text>
        {weekly.goals.map((g) => (
          <View key={g.id}>
            <Text style={styles.dailyText}>
              {g.done >= g.target ? '✓' : '○'} {g.title} — {Math.min(g.done, g.target)}/{g.target}
            </Text>
            <Text style={styles.dailyTextAr}>{g.titleAr}</Text>
            <View style={styles.streakBarTrack}>
              <View
                style={[
                  styles.streakBarFill,
                  { width: `${Math.min(100, Math.round((g.done / g.target) * 100))}%` },
                ]}
              />
            </View>
          </View>
        ))}
        <Text style={styles.dailyText}>
          This week's focus: {weekly.quizTitle} + {weekly.deckTitle} deck.
        </Text>
        <Button
          label="Start weekly quiz →"
          size="lg"
          fullWidth
          style={styles.dailyButton}
          onPress={() => navigation?.navigate?.('QuizRunner', { setId: weekly.quizSetId })}
        />
        <Button
          variant="secondary"
          label="Review weekly deck"
          size="lg"
          fullWidth
          style={styles.dailyButton}
          onPress={() => navigation?.navigate?.('FlashcardDeck', { deckId: weekly.deckId })}
        />
      </Card>

      {beatBest ? (
        <>
          <SectionHeader title="Beat Your Best" />
          <Card style={styles.dailyCard}>
            <Text style={styles.dailyTitle}>{beatBest.set.title}</Text>
            <Text style={styles.dailyText}>
              Your best is {beatBest.best}%. Beat it to earn more XP and move toward a perfect
              score.
            </Text>
            <Text style={styles.dailyTextAr}>أفضل نتيجة لك {beatBest.best}% — اكسر رقمك.</Text>
            <Button
              label="Retry and beat it →"
              size="lg"
              fullWidth
              style={styles.dailyButton}
              onPress={() => navigation?.navigate?.('QuizRunner', { setId: beatBest.set.id })}
            />
          </Card>
        </>
      ) : null}

      <SectionHeader title="Streak Challenge" />
      <Card style={styles.streakCard}>
        <View style={styles.streakRow}>
          <ProgressRing progress={state.streak.progressPct / 100} size={96} thickness={9} />
          <View style={styles.streakMain}>
            <Text style={styles.streakTitle}>
              {state.streak.currentStreak}-day streak · target {state.streak.targetDays} days
            </Text>
            <Text style={styles.streakText}>
              {state.streak.daysToGo === 0
                ? 'Target reached — keep the streak alive tomorrow.'
                : `${state.streak.daysToGo} more active day${state.streak.daysToGo === 1 ? '' : 's'} to reach ${state.streak.targetDays} days.`}
            </Text>
            <Text style={styles.streakTextAr}>
              {state.streak.daysToGo === 0
                ? 'وصلت للهدف — حافظ على السلسلة غدًا.'
                : `باقي ${state.streak.daysToGo} ${state.streak.daysToGo === 1 ? 'يوم نشط' : 'أيام نشطة'} للوصول إلى ${state.streak.targetDays} أيام.`}
            </Text>
            <Text style={styles.streakBest}>Best streak: {state.streak.bestStreak} days</Text>
          </View>
        </View>
        <View style={styles.streakBarTrack}>
          <View style={[styles.streakBarFill, { width: `${state.streak.progressPct}%` }]} />
        </View>
        <Text style={styles.streakBarLabel}>
          {state.streak.currentStreak} / {state.streak.targetDays} days · {state.streak.progressPct}
          %
        </Text>
      </Card>

      <SectionHeader
        title="Featured Challenges"
        actionLabel="View All"
        onAction={() => setFilter('All')}
      />
      {showPeerEmpty ? (
        <EmptyState
          title={
            filter === 'Team'
              ? 'Team play lives in University Competitions above'
              : 'No student-vs-student matches yet'
          }
          message={
            filter === 'Team'
              ? 'Create or join a university team with a team code in the University Competitions section above, then play a timed round for your team.'
              : 'Head-to-head matches need another student online at the same time. Team rounds against the clock are available above; 1-vs-1 is not built yet.'
          }
          actionLabel="Show all challenges"
          onAction={() => setFilter('All')}
        />
      ) : visibleFeatured.length === 0 ? (
        <EmptyState title="No featured challenge in this category" message="Try another filter." />
      ) : (
        visibleFeatured.map((f) => (
          <Card key={f.id} style={styles.featuredCard}>
            <Text style={styles.kindBadge}>{f.kind}</Text>
            <Text style={styles.featuredTitle}>{f.title}</Text>
            <Text style={styles.featuredText}>{f.description}</Text>
            <Text style={styles.featuredMeta}>{f.meta}</Text>
            <Button
              label="Join Now →"
              size="lg"
              fullWidth
              style={styles.featuredButton}
              accessibilityLabel={`Join Now: ${f.title}`}
              onPress={() => navigation?.navigate?.(f.route, f.params)}
            />
          </Card>
        ))
      )}

      <SectionHeader
        title="Ongoing Student Challenges"
        actionLabel="View All"
        onAction={() => setFilter('All')}
      />
      {QUIZ_INDEX.slice(0, ongoingShown).map((set) => {
        const best = quizBestScores[set.id] ?? 0;
        const attempted = quizAttempts[set.id] !== undefined;
        return (
          <Card key={set.id} style={styles.ongoingCard}>
            <View style={styles.ongoingRow}>
              <View style={styles.ongoingMain}>
                <Text style={styles.ongoingTitle}>{set.title}</Text>
                <Text style={styles.ongoingMeta}>
                  {set.category} · {set.questionCount} questions
                </Text>
                <View style={styles.ongoingBarTrack}>
                  <View style={[styles.ongoingBarFill, { width: `${best}%` }]} />
                </View>
                <Text style={styles.ongoingProgress}>
                  {attempted ? `Best score ${best}%` : 'Not attempted yet'} · {best}/100
                </Text>
              </View>
              <Button
                size="sm"
                label={attempted ? 'Continue' : 'Join'}
                accessibilityLabel={`${attempted ? 'Continue' : 'Join'} ${set.title}`}
                onPress={() => navigation?.navigate?.('QuizRunner', { setId: set.id })}
              />
            </View>
          </Card>
        );
      })}
      {ongoingShown < QUIZ_INDEX.length ? (
        <Button
          variant="secondary"
          label={`Show more challenges (${ongoingShown} of ${QUIZ_INDEX.length})`}
          size="lg"
          fullWidth
          style={styles.dailyButton}
          onPress={() => setOngoingShown((n) => n + 24)}
        />
      ) : null}
      <Text style={styles.sectionNote}>
        {QUIZ_INDEX.length} quiz challenges · {DECK_INDEX.length} starter flashcard decks + a deck
        for every lesson. Progress bars show your own best score — there are no other-student counts
        on this device.
      </Text>

      <SectionHeader
        title="Student vs Student Challenges"
        actionLabel="View All"
        onAction={() => setFilter('All')}
      />
      <Card style={styles.vsCard}>
        <Text style={styles.vsTitle}>Face Your Peers</Text>
        <Text style={styles.vsText}>
          Compete as a university team: timed rounds from the real question bank, scored on this
          device, ranked only from recorded results.
        </Text>
        <Text style={styles.vsTextAr}>
          نافس كفريق جامعة: جولات مؤقتة من بنك الأسئلة الحقيقي، وتسجيل نقاط على هذا الجهاز، وترتيب
          من النتائج المسجلة فقط.
        </Text>
        <Button
          label="Open University Competitions ↑"
          size="lg"
          fullWidth
          style={styles.vsButton}
          onPress={() => setFilter('Team')}
        />
        <EmptyState
          title="No 1-vs-1 opponents yet"
          message="Head-to-head student-vs-student matches need another student online at the same time and are not built yet. Team rounds above are real today."
        />
      </Card>

      <SectionHeader
        title="Top Student Rankings"
        actionLabel="View All"
        onAction={() => setFilter('All')}
      />
      <Card style={styles.rankCard}>
        <Text style={styles.rankTitle}>Your Standing</Text>
        <Text style={styles.rankRow}>★ Current streak: {state.streak.currentStreak} days</Text>
        <Text style={styles.rankRow}>
          ★ Best quiz score:{' '}
          {Object.values(quizBestScores).length === 0
            ? 'no quiz finished yet'
            : `${Math.max(...Object.values(quizBestScores))}%`}
        </Text>
        <Text style={styles.rankRow}>★ Challenges completed: {state.totalCompletions}</Text>
        <Text style={styles.rankNote}>
          This is your solo standing. The University Competitions leaderboard above ranks only teams
          with rounds recorded on this device — no demo names or points are copied.
        </Text>
      </Card>

      <SectionHeader title="Rewards & Badges" />
      <View style={styles.badges}>
        {state.badges.map((badge) => (
          <Card key={badge.id} style={[styles.badgeCard, badge.earned ? styles.badgeEarned : null]}>
            <Text style={styles.badgeTitle}>
              {badge.earned ? '★ ' : '☆ '}
              {badge.title}
            </Text>
            <Text style={styles.badgeDetail}>{badge.detail}</Text>
            <Text style={styles.badgeDetailAr}>{badge.detailAr}</Text>
            <Text style={badge.earned ? styles.badgeStateEarned : styles.badgeStateLocked}>
              {badge.earned ? 'Earned' : 'Locked'}
            </Text>
          </Card>
        ))}
      </View>

      <SectionHeader title="Completed Challenges" />
      {history.length === 0 ? (
        <EmptyState
          title="No completed challenges yet"
          message="Finish today's daily challenge or reach a 7-day streak — completed challenges appear here with their date."
        />
      ) : (
        history.map((c) => (
          <Card key={c.id} style={styles.historyCard}>
            <Text style={styles.historyTitle}>✓ {c.title}</Text>
            <Text style={styles.historyMeta}>
              {c.day}
              {c.scorePct !== undefined ? ` · scored ${c.scorePct}%` : ''}
            </Text>
          </Card>
        ))
      )}
      <Text style={styles.storageNote}>
        Completions are stored on this device ({CHALLENGES_STORAGE_KEY}).
      </Text>
      <Text style={styles.storageNoteAr}>
        {`الإنجازات محفوظة على هذا الجهاز (${CHALLENGES_STORAGE_KEY}).`}
      </Text>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    borderColor: COLORS.cyan,
    marginBottom: SPACING.md,
  },
  heroTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xl,
    fontWeight: '800',
  },
  heroBody: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
    marginTop: SPACING.sm,
  },
  heroBodyAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.sm,
  },
  heroButton: {
    marginTop: SPACING.lg,
  },
  sevenRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.md,
    flexWrap: 'wrap',
  },
  dayDot: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
  },
  dayDotActive: { backgroundColor: COLORS.cyan, borderColor: COLORS.cyan },
  dayDotText: { color: COLORS.muted, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  dayDotTextActive: { color: COLORS.background, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  dailyCard: {
    borderColor: COLORS.cyan,
  },
  dailyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  dailyMain: {
    flex: 1,
  },
  dailyDate: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  dailyTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
    marginTop: SPACING.xs,
  },
  dailyText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
    marginTop: SPACING.sm,
  },
  dailyTextAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.sm,
  },
  doneBadge: {
    color: COLORS.success,
    backgroundColor: COLORS.successDim,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.pill,
    overflow: 'hidden',
    marginLeft: SPACING.sm,
  },
  dailyButton: {
    marginTop: SPACING.sm,
  },
  streakCard: {
    borderColor: COLORS.cyan,
  },
  streakRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  streakMain: {
    flex: 1,
    marginLeft: SPACING.md,
  },
  streakTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  streakText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
    marginTop: SPACING.sm,
  },
  streakTextAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.sm,
  },
  streakBest: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.sm,
  },
  streakBarTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.surface3,
    overflow: 'hidden',
    marginTop: SPACING.lg,
  },
  streakBarFill: {
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.cyan,
  },
  streakBarLabel: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.sm,
    textAlign: 'right',
  },
  featuredCard: {
    marginBottom: SPACING.md,
  },
  kindBadge: {
    alignSelf: 'flex-start',
    color: COLORS.cyan,
    backgroundColor: COLORS.cyanDim,
    fontSize: FONT_SIZE.xs,
    fontWeight: '800',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.pill,
    overflow: 'hidden',
  },
  featuredTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
    marginTop: SPACING.sm,
  },
  featuredText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
    marginTop: SPACING.xs,
  },
  featuredMeta: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.sm,
  },
  featuredButton: {
    marginTop: SPACING.md,
  },
  ongoingCard: {
    marginBottom: SPACING.md,
  },
  ongoingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ongoingMain: {
    flex: 1,
  },
  ongoingTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  ongoingMeta: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.xxs,
  },
  ongoingBarTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.surface3,
    overflow: 'hidden',
    marginTop: SPACING.sm,
  },
  ongoingBarFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.cyan,
  },
  ongoingProgress: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    marginTop: SPACING.xs,
  },
  sectionNote: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.xs,
  },
  vsCard: {
    borderColor: COLORS.cyan,
  },
  vsTitle: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  vsText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
    marginTop: SPACING.sm,
  },
  vsTextAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.sm,
  },
  vsButton: {
    marginTop: SPACING.md,
  },
  rankCard: {
    borderColor: COLORS.cyan,
  },
  rankTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  rankRow: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 24,
    marginTop: SPACING.sm,
  },
  rankNote: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.md,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  badgeCard: {
    width: '48%',
  },
  badgeEarned: {
    borderColor: COLORS.cyan,
  },
  badgeTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  badgeDetail: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.sm,
  },
  badgeDetailAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xs,
  },
  badgeStateEarned: {
    color: COLORS.success,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
    marginTop: SPACING.sm,
  },
  badgeStateLocked: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
    marginTop: SPACING.sm,
  },
  historyCard: {
    marginBottom: SPACING.sm,
  },
  historyTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  historyMeta: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.xs,
  },
  storageNote: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.md,
  },
  storageNoteAr: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xs,
  },
});

export default function ChallengesScreen({ navigation }: ChallengesScreenProps) {
  return (
    <DetailFrame title="Challenges" navigation={navigation} current="Challenges">
      <ChallengesManage navigation={navigation} />
    </DetailFrame>
  );
}
