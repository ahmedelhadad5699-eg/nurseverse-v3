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
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import DesignCanvas, { Box, DText, Hit, useDesign } from '../components/DesignCanvas';
import DesignShell from '../components/DesignShell';
import { useShellCounts } from '../state/useShellCounts';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles } from '../theme';
import Card from '../components/Card';
import Chip from '../components/Chip';
import EmptyState from '../components/EmptyState';
import ProgressRing from '../components/ProgressRing';
import ScreenShell from '../components/ScreenShell';
import SectionHeader from '../components/SectionHeader';
import { DECK_INDEX, QUIZ_INDEX } from '../data/catalog-index';
import {
  CHALLENGES_STORAGE_KEY,
  challengeStateFor,
  completeChallenge,
  dailyChallengeFor,
  loadChallengeStore,
  saveChallengeStore,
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

function buildFeatured(): FeaturedChallenge[] {
  const out: FeaturedChallenge[] = [];
  const pharm = DECK_INDEX.find((deck) => deck.id === 'deck-pharm');
  if (pharm) {
    out.push({
      id: 'featured-pharm',
      kind: 'Academic',
      title: 'Pharmacology Challenge',
      description: pharm.description,
      meta: `${pharm.cards.length} cards · ${pharm.title}`,
      route: 'FlashcardDeck',
      params: { deckId: pharm.id },
    });
  }
  const emerg = QUIZ_INDEX.find((set) => set.id === 'emerg-quiz-01');
  if (emerg) {
    out.push({
      id: 'featured-emerg',
      kind: 'Clinical',
      title: 'Emergency Care Challenge',
      description: emerg.description,
      meta: `${emerg?.questionCount ?? 0} questions · ${emerg?.title ?? ''}`,
      route: 'QuizRunner',
      params: { setId: emerg.id },
    });
  }
  const vitals = DECK_INDEX.find((deck) => deck.id === 'deck-vitals');
  if (vitals) {
    out.push({
      id: 'featured-vitals',
      kind: 'Skill',
      title: 'Vital Signs Practice',
      description: vitals.description,
      meta: `${vitals.cards.length} cards · ${vitals.title}`,
      route: 'FlashcardDeck',
      params: { deckId: vitals.id },
    });
  }
  return out;
}

export function ChallengesManage({ navigation }: ChallengesScreenProps) {
  const { activityDays, quizAttempts, quizBestScores } = useProgressOptional();
  const [filter, setFilter] = useState<Filter>('All');
  const [store, setStore] = useState<ChallengeStore>({ completions: [] });
  const [storeLoaded, setStoreLoaded] = useState(false);
  const storeRef = useRef(store);
  storeRef.current = store;

  const today = dayString(new Date());
  const daily = useMemo(() => dailyChallengeFor(new Date()), []);
  const state = useMemo(
    () => challengeStateFor(store, activityDays, new Date()),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [store, activityDays],
  );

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
    const finishedToday =
      attempt !== undefined && attempt.dateISO.slice(0, 10) === today;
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
  }, [storeLoaded, quizAttempts, today]);

  const featured = useMemo(() => buildFeatured(), []);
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
        <TouchableOpacity
          style={[sharedStyles.primaryButton, styles.heroButton]}
          onPress={() => setFilter('All')}
        >
          <Text style={sharedStyles.primaryButtonText}>View All Challenges →</Text>
        </TouchableOpacity>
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
          {state.dailyCompletedToday ? (
            <Text style={styles.doneBadge}>✓ Done today</Text>
          ) : null}
        </View>
        <TouchableOpacity
          style={[sharedStyles.primaryButton, styles.dailyButton]}
          onPress={() => navigation?.navigate?.('QuizRunner', { setId: daily.quizSetId })}
        >
          <Text style={sharedStyles.primaryButtonText}>Start daily quiz →</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[sharedStyles.outlineButton, styles.dailyButton]}
          onPress={() => navigation?.navigate?.('FlashcardDeck', { deckId: daily.deckId })}
        >
          <Text style={sharedStyles.outlineButtonText}>Review today’s deck</Text>
        </TouchableOpacity>
      </Card>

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
          {state.streak.currentStreak} / {state.streak.targetDays} days · {state.streak.progressPct}%
        </Text>
      </Card>

      <SectionHeader title="Featured Challenges" actionLabel="View All" onAction={() => setFilter('All')} />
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
            <TouchableOpacity
              style={[sharedStyles.primaryButton, styles.featuredButton]}
              onPress={() => navigation?.navigate?.(f.route, f.params)}
            >
              <Text style={sharedStyles.primaryButtonText}>Join Now →</Text>
            </TouchableOpacity>
          </Card>
        ))
      )}

      <SectionHeader title="Ongoing Student Challenges" actionLabel="View All" onAction={() => setFilter('All')} />
      {QUIZ_INDEX.map((set) => {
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
              <TouchableOpacity
                style={styles.joinButton}
                onPress={() => navigation?.navigate?.('QuizRunner', { setId: set.id })}
              >
                <Text style={styles.joinButtonText}>{attempted ? 'Continue' : 'Join'}</Text>
              </TouchableOpacity>
            </View>
          </Card>
        );
      })}
      <Text style={styles.sectionNote}>
        {QUIZ_INDEX.length} quiz challenges · {DECK_INDEX.length} flashcard decks. Progress bars
        show your own best score — there are no other-student counts on this device.
      </Text>

      <SectionHeader title="Student vs Student Challenges" actionLabel="View All" onAction={() => setFilter('All')} />
      <Card style={styles.vsCard}>
        <Text style={styles.vsTitle}>Face Your Peers</Text>
        <Text style={styles.vsText}>
          Compete as a university team: timed rounds from the real question bank, scored on this
          device, ranked only from recorded results.
        </Text>
        <Text style={styles.vsTextAr}>نافس كفريق جامعة: جولات مؤقتة من بنك الأسئلة الحقيقي، وتسجيل نقاط على هذا الجهاز، وترتيب من النتائج المسجلة فقط.</Text>
        <TouchableOpacity
          style={[sharedStyles.primaryButton, styles.vsButton]}
          onPress={() => setFilter('Team')}
        >
          <Text style={sharedStyles.primaryButtonText}>Open University Competitions ↑</Text>
        </TouchableOpacity>
        <EmptyState
          title="No 1-vs-1 opponents yet"
          message="Head-to-head student-vs-student matches need another student online at the same time and are not built yet. Team rounds above are real today."
        />
      </Card>

      <SectionHeader title="Top Student Rankings" actionLabel="View All" onAction={() => setFilter('All')} />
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
          This is your solo standing. The University Competitions leaderboard above ranks only
          teams with rounds recorded on this device — no demo names or points are copied.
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
    marginTop: SPACING.sm,
  },
  heroButton: {
    marginTop: SPACING.lg,
  },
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
    marginTop: SPACING.sm,
  },
  doneBadge: {
    color: COLORS.success,
    backgroundColor: COLORS.successDim,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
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
    paddingVertical: 4,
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
    marginTop: 2,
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
    marginTop: 4,
  },
  joinButton: {
    backgroundColor: COLORS.cyan,
    borderRadius: RADIUS.pill,
    paddingVertical: 10,
    paddingHorizontal: SPACING.lg,
    marginLeft: SPACING.md,
  },
  joinButtonText: {
    color: COLORS.background,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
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
    lineHeight: 20,
    textAlign: 'right',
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
    lineHeight: 20,
    textAlign: 'right',
    marginTop: SPACING.xs,
  },
});

// ---------------------------------------------------------------------------
// Design view (design_10, 800 x 1600). Art, icons, banners and the Student vs
// Student / Rankings sample blocks are the owner's artwork; the sample blocks
// carry a "Sample" pill because this app has no other students. Featured
// cards and ongoing rows are real decks and quiz sets with the learner's real
// best scores. No points or deadlines are shown: none exist in the sources.
// The daily challenge, streak and history open from "View All Challenges".
// ---------------------------------------------------------------------------
const K = 1.0554;
const kx = (n: number) => n * K;
const SHELL_10 = {
  items: [189, 234, 281, 329, 377, 427, 475, 524, 572, 626, 680, 728, 783, 840, 895].map((y, i) => ({
    y: Math.round(y * K),
    ...([{ tab: 'Home' }, { tab: 'Learn' }, { stack: 'Specialties' }, { tab: 'Quizzes' }, { stack: 'ClinicalCases' },
      { stack: 'SimulationLab' }, { stack: 'Store' }, { stack: 'Forum' }, { stack: 'DoctorChannels' }, { stack: 'Challenges' },
      { stack: 'Community' }, { stack: 'Library' }, { stack: 'Messages' }, { stack: 'Notifications' }, { stack: 'Settings' }][i] as object),
  })),
  tabs: [
    { x: 261, tab: 'Home', label: 'Home' }, { x: 367, tab: 'Learn', label: 'Learn' }, { x: 473, stack: 'Store', label: 'Store' },
    { x: 581, stack: 'Forum', label: 'Forum' }, { x: 689, tab: 'More', label: 'More' },
  ].map((t) => ({ ...t, x: Math.round(t.x * K) })),
  sidebarW: Math.round(201 * K), itemH: 50, badgeX: Math.round(177 * K), badgeYs: [Math.round(783 * K), Math.round(840 * K)], badgeR: 14,
  user: { nameX: Math.round(76 * K), nameY: Math.round(1083 * K), roleY: Math.round(1103 * K), avatarX: Math.round(33 * K), avatarY: Math.round(1090 * K), w: 110, cardY: Math.round(1072 * K), cardH: 60, size: 13 },
  logoutY: Math.round(1159 * K), tabY: 1530, tabH: 70, current: 'Challenges',
};
const CHIPS: { f: Filter; x0: number; x1: number }[] = [
  { f: 'All', x0: 219, x1: 278 }, { f: 'Academic', x0: 288, x1: 375 }, { f: 'Clinical', x0: 383, x1: 462 },
  { f: 'Skill', x0: 471, x1: 535 }, { f: 'Team', x0: 544, x1: 612 }, { f: 'Student vs Student', x0: 621, x1: 742 },
];
const CARD_X = [217, 397, 577];
const CARD_W = [168, 169, 167];
const ROWS_Y = [595, 671, 747, 823, 900];
const clip = (t: string, n: number) => (t.length > n ? `${t.slice(0, n - 1).replace(/[\s(—,:;-]+$/, '')}…` : t);
const kindOfSet = (category: string): 'Academic' | 'Clinical' =>
  /NCLEX|Emergency|Critical|Care|Clinical|Review/i.test(category) ? 'Clinical' : 'Academic';

function ChallengesBody({ navigation, manage }: { navigation?: Nav; manage: () => void }) {
  const { u } = useDesign();
  const { unread } = useShellCounts();
  const { quizAttempts, quizBestScores } = useProgressOptional();
  const [filter, setFilter] = useState<Filter>('All');
  const [note, setNote] = useState<string | null>(null);
  const featured = useMemo(() => buildFeatured(), []);
  const peer = filter === 'Team' || filter === 'Student vs Student';
  const shownFeatured = (peer ? [] : filter === 'All' ? featured : featured.filter((f) => f.kind === filter)).slice(0, 3);
  const sets = useMemo(
    () => QUIZ_INDEX.filter((st) => filter === 'All' || kindOfSet(st.category) === filter).slice(0, 5),
    [filter],
  );
  const pill = (x: number, y: number, label: string, w = 66) => (
    <Box x={kx(x)} y={kx(y)} w={kx(w)} h={kx(17)} style={{ borderRadius: 99, borderWidth: 1, borderColor: '#2E78C8', backgroundColor: '#0B2C59', alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: '#CFE6FF', fontSize: u(kx(9.5)) }}>{label}</Text>
    </Box>
  );
  const samplePill = (x: number, y: number) => (
    <Box x={kx(x)} y={kx(y)} w={kx(52)} h={kx(18)} style={{ borderRadius: 99, backgroundColor: 'rgba(255,210,122,0.18)', borderWidth: 1, borderColor: '#FFD27A', alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: '#FFD27A', fontSize: u(kx(9.5)), fontWeight: '700' }}>Sample</Text>
    </Box>
  );
  return (
    <>
      <DesignShell navigation={navigation as never} cfg={SHELL_10 as never} />
      <Hit x={kx(214)} y={kx(18)} w={kx(44)} h={kx(44)} onPress={() => navigation?.goBack?.()} label="Back" />
      <Hit x={kx(636)} y={kx(18)} w={kx(44)} h={kx(44)} onPress={manage} label="Search challenges" />
      {unread > 0 ? (
        <Box x={kx(721)} y={kx(22)} w={kx(20)} h={kx(20)} style={{ borderRadius: 99, backgroundColor: '#E5334B', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: '#FFFFFF', fontSize: u(kx(10)), fontWeight: '700' }}>{unread > 99 ? '99+' : String(unread)}</Text>
        </Box>
      ) : null}
      <Hit x={kx(232)} y={kx(169)} w={kx(172)} h={kx(36)} onPress={manage} label="View All Challenges" />

      {CHIPS.map((c) => (
        <React.Fragment key={c.f}>
          {filter === c.f && c.f !== 'All' ? (
            <Box x={kx(c.x0)} y={kx(235)} w={kx(c.x1 - c.x0)} h={kx(33)} style={{ borderRadius: 14, borderWidth: 2, borderColor: '#19E3F5' }} />
          ) : null}
          {filter !== 'All' && c.f === 'All' ? (
            <Box x={kx(c.x0)} y={kx(235)} w={kx(c.x1 - c.x0)} h={kx(33)} style={{ borderRadius: 14, borderWidth: 1, borderColor: '#2E78C8', backgroundColor: '#07213F', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#FFFFFF', fontSize: u(kx(11)), fontWeight: '600' }}>All</Text>
            </Box>
          ) : null}
          <Hit x={kx(c.x0)} y={kx(235)} w={kx(c.x1 - c.x0)} h={kx(33)} onPress={() => setFilter(c.f)} label={c.f} />
        </React.Fragment>
      ))}

      <Hit x={kx(664)} y={kx(291)} w={kx(80)} h={kx(24)} onPress={() => setFilter('All')} label="View all featured" />
      {shownFeatured.map((f, i) => {
        const x = CARD_X[i];
        const w = CARD_W[i];
        return (
          <React.Fragment key={f.id}>
            {pill(x + 14, 395, f.kind, 62)}
            <DText x={kx(x + 14)} y={kx(417)} w={kx(w - 26)} size={kx(11)} weight="700">{clip(f.title, 26)}</DText>
            <DText x={kx(x + 14)} y={kx(438)} w={kx(w - 26)} size={kx(10.5)} color="#C4D9EE" lh={kx(14)}>{clip(f.description, 46)}</DText>
            <DText x={kx(x + 14)} y={kx(478)} w={kx(w - 26)} size={kx(10)} color="#9FC0E0">{clip(f.meta, 30)}</DText>
            <Hit x={kx(x + 14)} y={kx(502)} w={kx(w - 28)} h={kx(26)} onPress={() => navigation?.navigate?.(f.route, f.params)} label={`Join ${f.title}`} />
          </React.Fragment>
        );
      })}
      {shownFeatured.length === 0 ? (
        <Box x={kx(217)} y={kx(325)} w={kx(527)} h={kx(214)} style={{ borderRadius: 14, backgroundColor: '#061C38', borderWidth: 1, borderColor: '#1B4F86', alignItems: 'center', justifyContent: 'center', paddingHorizontal: u(kx(24)) }}>
          <Text style={{ color: '#FFFFFF', fontSize: u(kx(14)), fontWeight: '700', textAlign: 'center' }}>
            {peer ? 'No team or student challenges on this device' : 'No featured challenge in this category'}
          </Text>
          {peer ? (
            <Text style={{ color: '#A9C3E0', fontSize: u(kx(11.5)), textAlign: 'center', marginTop: u(kx(8)) }}>
              These need other students. This app stores only your own progress, so there are no teams or opponents yet.
            </Text>
          ) : null}
        </Box>
      ) : null}

      <Hit x={kx(664)} y={kx(560)} w={kx(80)} h={kx(24)} onPress={() => setFilter('All')} label="View all ongoing" />
      {sets.map((st, i) => {
        const y = ROWS_Y[i];
        const best = quizBestScores[st.id] ?? 0;
        const attempted = quizAttempts[st.id] !== undefined;
        return (
          <React.Fragment key={st.id}>
            <DText x={kx(303)} y={kx(y + 6)} w={kx(300)} size={kx(12)} weight="700">{clip(st.title, 40)}</DText>
            {pill(303, y + 25, kindOfSet(st.category), 56)}
            <DText x={kx(303)} y={kx(y + 48)} w={kx(120)} size={kx(10)} color="#9FC0E0">{`${st.questionCount} questions`}</DText>
            <Box x={kx(420)} y={kx(y + 51)} w={kx(110)} h={kx(6)} style={{ borderRadius: 99, backgroundColor: '#24466F' }}>
              <View style={{ width: `${Math.min(100, best)}%`, height: '100%', borderRadius: 99, backgroundColor: '#19E3F5' }} />
            </Box>
            <DText x={kx(540)} y={kx(y + 45)} w={kx(70)} size={kx(10)} color="#C4D9EE">{attempted ? `Best ${best}%` : 'New'}</DText>
            <DText x={kx(643)} y={kx(y + 40)} w={kx(72)} size={kx(12)} weight="700" color="#02223A" align="center">{attempted ? 'Continue' : 'Join'}</DText>
            <Hit x={kx(224)} y={kx(y)} w={kx(516)} h={kx(68)} onPress={() => navigation?.navigate?.('QuizRunner', { setId: st.id })} label={`Join ${st.title}`} />
          </React.Fragment>
        );
      })}
      {sets.length === 0 ? (
        <DText x={kx(240)} y={kx(700)} w={kx(480)} size={kx(12)} color="#A9C3E0" align="center">No quiz sets in this category.</DText>
      ) : null}

      {samplePill(468, 995)}
      <Hit x={kx(664)} y={kx(993)} w={kx(80)} h={kx(24)} onPress={() => setNote('Student vs Student needs other students. This app is local-only, so this block is a sample of the design.')} label="View all peer challenges" />
      <Hit x={kx(230)} y={kx(1093)} w={kx(130)} h={kx(32)} onPress={() => setNote('Creating a challenge against other students needs an online account. This app is local-only for now.')} label="Create Challenge" />
      <Hit x={kx(660)} y={kx(1150)} w={kx(72)} h={kx(30)} onPress={() => setNote('Sample match from the design. There are no other students in this local app.')} label="View sample match" />
      <Hit x={kx(660)} y={kx(1202)} w={kx(72)} h={kx(30)} onPress={() => setNote('Sample match from the design. There are no other students in this local app.')} label="View sample match 2" />
      <Hit x={kx(660)} y={kx(1254)} w={kx(72)} h={kx(30)} onPress={() => setNote('Sample match from the design. There are no other students in this local app.')} label="View sample match 3" />
      {samplePill(385, 1306)}
      {note ? (
        <>
          <Hit x={0} y={0} w={800} h={1600} onPress={() => setNote(null)} label="Dismiss note" />
          <Box x={kx(230)} y={kx(1000)} w={kx(500)} h={kx(110)} style={{ borderRadius: 14, backgroundColor: '#061C38', borderWidth: 1.5, borderColor: '#19E3F5', justifyContent: 'center', paddingHorizontal: u(kx(18)) }}>
            <Text style={{ color: '#FFFFFF', fontSize: u(kx(12.5)), textAlign: 'center' }}>{note}</Text>
          </Box>
        </>
      ) : null}
    </>
  );
}

function set_meta(category: string): string {
  return clip(category, 16);
}

function ChallengesScreenDesign({ navigation }: ChallengesScreenProps) {
  const [mode, setMode] = useState<'design' | 'manage'>('design');
  if (mode === 'manage') {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.background }}>
        <TouchableOpacity
          onPress={() => setMode('design')}
          accessibilityLabel="Back to Challenges"
          style={{ padding: SPACING.md }}
        >
          <Text style={{ color: COLORS.cyan, fontSize: FONT_SIZE.md }}>‹ Challenges</Text>
        </TouchableOpacity>
        <ChallengesManage navigation={navigation} />
      </View>
    );
  }
  return (
    <DesignCanvas bg={require('../../assets/design/bg-challenges.jpg')} designW={800} designH={1600}>
      <ChallengesBody navigation={navigation} manage={() => setMode('manage')} />
    </DesignCanvas>
  );
}


export default function ChallengesScreen({ navigation }: ChallengesScreenProps) {
  return (
    <DetailFrame title="Challenges" navigation={navigation} current="Challenges">
      <ChallengesManage navigation={navigation} />
    </DetailFrame>
  );
}
