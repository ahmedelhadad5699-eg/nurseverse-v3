// NurseVerse V3 — Simulation Lab screen.
//
// Reference: Simulation Lab screenshot (file_..._1_nlum.png) — hero
// ("Hands-On Experience"), 4 stat tiles, Simulation Categories tiles,
// Featured Simulations list (category chip, minutes, steps, Case Study
// / Interactive tag, progress bar, Start / Continue / Locked button),
// and the Simulation Skills Progress ring with per-category counts.
// The reference is a web layout with a left sidebar; this is the
// mobile screen in the same dark-navy / cyan language, sidebar
// omitted (the app uses bottom tabs). All numbers are real: 3
// simulations from src/data/simulations.ts, Completed / In Progress
// from the learner's own recorded simulation attempts — the
// reference's 24 / 12 / 6 / 6 demo counts and its 5 featured
// simulations (Respiratory Distress, Ventilator Setup, ACLS,
// Pediatric Respiratory Failure, Stroke Assessment) are NOT copied,
// because only 3 simulations exist in real content. No simulation is
// locked and no minutes are shown, because the sources give no
// durations; steps are the real step counts.
import { DetailFrame } from '../ui/PageShell';
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import DesignCanvas, { Box, DText, Hit, useDesign } from '../components/DesignCanvas';
import DesignRing from '../components/DesignRing';
import DesignShell from '../components/DesignShell';
import { useShellCounts } from '../state/useShellCounts';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles } from '../theme';
import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import ProgressRing from '../components/ProgressRing';
import QuizOption from '../components/QuizOption';
import type { QuizOptionState } from '../components/QuizOption';
import ScreenShell from '../components/ScreenShell';
import SectionHeader from '../components/SectionHeader';
import StatCard from '../components/StatCard';
import {
  SIMULATIONS,
  SIMULATION_CATEGORIES,
  getSimulationById,
  simulationSetId,
} from '../data/simulations';
import type { Simulation } from '../data/simulations';
import { useProgressOptional } from '../state/ProgressContext';

type Nav = {
  goBack?: () => void;
  navigate?: (route: string, params?: Record<string, unknown>) => void;
};

type SimulationLabScreenProps = {
  navigation?: Nav;
  route?: { params?: { simId?: string } };
};

const LETTERS = ['A', 'B', 'C', 'D'];
const PASS_MARK = 70;

export function SimulationLabManage({ navigation, route, onExitSim }: SimulationLabScreenProps & { onExitSim?: () => void }) {
  const { quizAttempts, recordQuizAttempt } = useProgressOptional();
  const [activeSimId, setActiveSimId] = useState<string | undefined>(route?.params?.simId);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  // --- Runner state (same question → answer → feedback pattern as
  // QuizRunnerScreen) ---
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  const activeSim = activeSimId ? getSimulationById(activeSimId) : undefined;
  const step = activeSim?.steps[index];
  const total = activeSim?.steps.length ?? 0;
  const isLast = index === total - 1;

  const attemptFor = (sim: Simulation) => quizAttempts[simulationSetId(sim.id)];
  const completedCount = SIMULATIONS.filter(
    (s) => (attemptFor(s)?.pct ?? 0) >= PASS_MARK,
  ).length;
  const inProgressCount = SIMULATIONS.filter((s) => {
    const pct = attemptFor(s)?.pct;
    return pct !== undefined && pct < PASS_MARK;
  }).length;
  const overallPct = SIMULATIONS.length === 0 ? 0 : completedCount / SIMULATIONS.length;

  const featured = useMemo(
    () =>
      categoryFilter === 'All'
        ? SIMULATIONS
        : SIMULATIONS.filter((s) => s.category === categoryFilter),
    [categoryFilter],
  );

  const openSim = (sim: Simulation) => {
    setActiveSimId(sim.id);
    setIndex(0);
    setSelected(null);
    setChecked(false);
    setScore(0);
    setSelectedAnswers({});
    setFinished(false);
  };

  const closeSim = () => {
    setActiveSimId(undefined);
    setFinished(false);
    onExitSim?.();
  };

  const optionState = (optionIndex: number): QuizOptionState => {
    if (!step) return 'default';
    if (!checked) return selected === optionIndex ? 'selected' : 'default';
    if (optionIndex === step.correctIndex) return 'correct';
    if (optionIndex === selected) return 'incorrect';
    return 'dimmed';
  };

  const handleCheck = () => {
    if (selected === null || !step) return;
    setChecked(true);
    setSelectedAnswers((prev) => ({ ...prev, [step.id]: selected }));
    if (selected === step.correctIndex) setScore((prev) => prev + 1);
  };

  const handleNext = () => {
    if (!activeSim || !step) return;
    if (isLast) {
      recordQuizAttempt({
        setId: simulationSetId(activeSim.id),
        score,
        total,
        pct: total === 0 ? 0 : Math.round((score / total) * 100),
        dateISO: new Date().toISOString(),
        wrongQuestionIds: activeSim.steps
          .filter((s) => selectedAnswers[s.id] !== undefined && selectedAnswers[s.id] !== s.correctIndex)
          .map((s) => s.id),
      });
      setFinished(true);
    } else {
      setIndex((prev) => prev + 1);
      setSelected(null);
      setChecked(false);
    }
  };

  /** Where "Review" goes after a simulation: the real calculator / plan behind it. */
  const reviewTarget = (sim: Simulation): { route: string; params?: Record<string, unknown>; label: string } => {
    if (sim.kind === 'iv-drip') {
      return { route: 'Calculator', params: { calcId: 'iv-drip' }, label: 'Review the IV drip calculator' };
    }
    if (sim.kind === 'gcs') {
      return { route: 'Calculator', params: { calcId: 'gcs' }, label: 'Review the GCS calculator' };
    }
    return { route: 'DKACarePlan', label: 'Review the DKA care plan' };
  };

  // ------------------------- Simulation runner -------------------------
  if (activeSim && step && !finished) {
    return (
      <ScreenShell
        title={activeSim.title}
        subtitle={`Step ${index + 1} of ${total} · Score so far: ${score}`}
        showBack
        onBack={closeSim}
      >
        <View style={styles.progressTrack}>
          <View
            style={[styles.progressFill, { width: `${((index + (checked ? 1 : 0)) / total) * 100}%` }]}
          />
        </View>

        {index === 0 && !checked ? (
          <Card style={styles.scenarioCard}>
            <Text style={styles.scenarioLabel}>Scenario</Text>
            <Text style={styles.scenarioText}>{activeSim.scenario}</Text>
            <Text style={styles.scenarioAr}>{activeSim.scenarioAr}</Text>
          </Card>
        ) : null}

        <Card style={styles.questionCard}>
          <Text style={styles.question}>{step.prompt}</Text>
          {step.promptAr ? <Text style={styles.questionAr}>{step.promptAr}</Text> : null}
        </Card>

        {step.options.map((option, optionIndex) => (
          <QuizOption
            key={optionIndex}
            letter={LETTERS[optionIndex] ?? String(optionIndex + 1)}
            text={option}
            state={optionState(optionIndex)}
            disabled={checked}
            onPress={() => setSelected(optionIndex)}
          />
        ))}

        {checked ? (
          <Card style={styles.explanationCard}>
            <Text
              style={[
                styles.explanationTitle,
                { color: selected === step.correctIndex ? COLORS.success : COLORS.danger },
              ]}
            >
              {selected === step.correctIndex
                ? 'Correct!'
                : 'Not quite — the correct answer is highlighted above.'}
            </Text>
            <Text style={styles.explanationText}>{step.explanation}</Text>
            <Text style={styles.explanationAr}>{step.explanationAr}</Text>
          </Card>
        ) : null}

        <TouchableOpacity
          style={[
            sharedStyles.primaryButton,
            styles.actionButton,
            selected === null ? styles.disabledButton : null,
          ]}
          onPress={checked ? handleNext : handleCheck}
          disabled={selected === null}
        >
          <Text style={sharedStyles.primaryButtonText}>
            {checked ? (isLast ? 'See results' : 'Next step') : 'Check answer'}
          </Text>
        </TouchableOpacity>
      </ScreenShell>
    );
  }

  // ------------------------- Simulation result -------------------------
  if (activeSim && finished) {
    const pct = total === 0 ? 0 : Math.round((score / total) * 100);
    const passed = pct >= PASS_MARK;
    const target = reviewTarget(activeSim);
    return (
      <ScreenShell title={activeSim.title} showBack onBack={closeSim}>
        <Card style={styles.resultCard}>
          <Text style={styles.resultTitle}>{passed ? 'Simulation complete!' : 'Keep practising!'}</Text>
          <Text style={styles.resultScore}>
            {score} / {total} correct ({pct}%)
          </Text>
          <Text style={styles.resultText}>
            {passed
              ? `You passed this simulation with ${pct}%.`
              : `You need ${PASS_MARK}% to pass this simulation. Review the explanations and try again.`}
          </Text>
          <Text style={styles.resultTextAr}>
            {passed ? 'أحسنت! أكملت هذه المحاكاة بنجاح.' : 'تحتاج إلى 70% لاجتياز المحاكاة. راجع الشروحات وحاول مرة أخرى.'}
          </Text>
          <TouchableOpacity style={sharedStyles.primaryButton} onPress={() => openSim(activeSim)}>
            <Text style={sharedStyles.primaryButtonText}>Retry simulation</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[sharedStyles.primaryButton, styles.backButton]}
            onPress={() => navigation?.navigate?.(target.route, target.params)}
          >
            <Text style={sharedStyles.primaryButtonText}>{target.label}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[sharedStyles.outlineButton, styles.backButton]}
            onPress={closeSim}
          >
            <Text style={sharedStyles.outlineButtonText}>Back to the lab</Text>
          </TouchableOpacity>
        </Card>
        <Text style={styles.sourceNote}>{activeSim.sourceNote}</Text>
      </ScreenShell>
    );
  }

  // ------------------------- Lab list -------------------------
  return (
    <ScreenShell
      title="Simulation Lab"
      subtitle="Practice. Build Confidence. Save Lives."
      showBack
      onBack={() => navigation?.goBack?.()}
    >
      <Card style={styles.heroCard}>
        <Text style={styles.heroEyebrow}>Hands-On Experience</Text>
        <Text style={styles.heroTitle}>Simulation Lab</Text>
        <Text style={styles.heroBody}>
          Step into realistic clinical scenarios and build your skills with interactive simulations
          and virtual patients.
        </Text>
        <Text style={styles.heroQuote}>“Real Skills for Real Care”</Text>
        <Text style={styles.heroQuoteAr}>مهارات حقيقية لرعاية حقيقية</Text>
      </Card>

      <View style={styles.statsRow}>
        <StatCard label="Simulations Available" value={String(SIMULATIONS.length)} />
        <StatCard label="Completed" value={String(completedCount)} />
        <StatCard label="In Progress" value={String(inProgressCount)} />
        <StatCard label="Locked" value="0" sub="All sims open" />
      </View>

      <SectionHeader title="Simulation Categories" actionLabel="View All" onAction={() => setCategoryFilter('All')} />
      <View style={styles.categories}>
        {SIMULATION_CATEGORIES.map((category) => {
          const count = SIMULATIONS.filter((s) => s.category === category.name).length;
          const selectedCat = categoryFilter === category.name;
          return (
            <TouchableOpacity
              key={category.name}
              style={[styles.categoryTile, selectedCat ? styles.categoryTileActive : null]}
              onPress={() => setCategoryFilter(selectedCat ? 'All' : category.name)}
              activeOpacity={0.85}
            >
              <Text style={styles.categoryName}>{category.name}</Text>
              <Text style={styles.categoryAr}>{category.nameAr}</Text>
              <Text style={styles.categoryCount}>
                {count === 0 ? 'No simulation yet' : `${count} Simulation${count === 1 ? '' : 's'} ›`}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <SectionHeader title="Featured Simulations" actionLabel="View All" onAction={() => setCategoryFilter('All')} />
      {featured.length === 0 ? (
        <EmptyState
          title="No simulation in this category yet"
          message="Only Critical Care and Neurology have simulations so far — the others are empty in real content, not hidden."
          actionLabel="Show all simulations"
          onAction={() => setCategoryFilter('All')}
        />
      ) : (
        featured.map((sim) => {
          const attempt = attemptFor(sim);
          const pct = attempt?.pct ?? 0;
          const started = attempt !== undefined;
          return (
            <Card key={sim.id} style={styles.simCard} onPress={() => openSim(sim)}>
              <View style={styles.simRow}>
                <View style={styles.simThumb}>
                  <Text style={styles.simThumbText}>{sim.category.slice(0, 2).toUpperCase()}</Text>
                </View>
                <View style={styles.simMain}>
                  <Text style={styles.simTitle}>{sim.title}</Text>
                  <Text style={styles.simCategory}>{sim.category}</Text>
                  <Text style={styles.simDescription}>{sim.description}</Text>
                  <Text style={styles.simMeta}>
                    {sim.steps.length} steps · Interactive
                  </Text>
                  <View style={styles.simProgressTrack}>
                    <View style={[styles.simProgressFill, { width: `${pct}%` }]} />
                  </View>
                  <Text style={styles.simProgressLabel}>{pct}%</Text>
                </View>
                <TouchableOpacity
                  style={styles.startButton}
                  onPress={() => openSim(sim)}
                >
                  <Text style={styles.startButtonText}>{started ? 'Continue →' : 'Start →'}</Text>
                </TouchableOpacity>
              </View>
            </Card>
          );
        })
      )}

      <SectionHeader title="Simulation Skills Progress" />
      <Card style={styles.skillsCard}>
        <View style={styles.skillsRow}>
          <View style={styles.skillsRing}>
            <ProgressRing progress={overallPct} size={110} thickness={10} />
            <Text style={styles.skillsCompleted}>
              {completedCount} / {SIMULATIONS.length} Completed
            </Text>
          </View>
          <View style={styles.skillsList}>
            {SIMULATION_CATEGORIES.map((category) => {
              const inCategory = SIMULATIONS.filter((s) => s.category === category.name);
              const done = inCategory.filter((s) => (attemptFor(s)?.pct ?? 0) >= PASS_MARK).length;
              return (
                <View key={category.name} style={styles.skillRow}>
                  <Text style={styles.skillName}>✓ {category.name}</Text>
                  <Text style={styles.skillCount}>
                    {done}/{inCategory.length}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>
        <Text style={styles.skillsQuote}>Practice today… be a better nurse tomorrow.</Text>
        <Text style={styles.skillsQuoteAr}>تدرّب اليوم… لتكون ممرضًا أفضل غدًا.</Text>
      </Card>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    borderColor: COLORS.cyan,
    marginBottom: SPACING.md,
  },
  heroEyebrow: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  heroTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xxl,
    fontWeight: '800',
    marginTop: SPACING.xs,
  },
  heroBody: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
    marginTop: SPACING.sm,
  },
  heroQuote: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontStyle: 'italic',
    marginTop: SPACING.md,
  },
  heroQuoteAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    textAlign: 'right',
    marginTop: SPACING.xs,
  },
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  categoryTile: {
    width: '48%',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
  },
  categoryTileActive: {
    borderColor: COLORS.cyan,
    backgroundColor: COLORS.cyanDim,
  },
  categoryName: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  categoryAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: 2,
  },
  categoryCount: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    marginTop: SPACING.sm,
  },
  simCard: {
    marginBottom: SPACING.md,
  },
  simRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  simThumb: {
    width: 64,
    height: 64,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface3,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  simThumbText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  simMain: {
    flex: 1,
  },
  simTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  simCategory: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: 2,
  },
  simDescription: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.xs,
  },
  simMeta: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.xs,
    marginTop: SPACING.sm,
  },
  simProgressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.surface3,
    overflow: 'hidden',
    marginTop: SPACING.sm,
  },
  simProgressFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.cyan,
  },
  simProgressLabel: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    marginTop: 4,
    textAlign: 'right',
  },
  startButton: {
    backgroundColor: COLORS.cyan,
    borderRadius: RADIUS.pill,
    paddingVertical: 10,
    paddingHorizontal: SPACING.md,
    marginLeft: SPACING.sm,
  },
  startButtonText: {
    color: COLORS.background,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
  },
  skillsCard: {
    borderColor: COLORS.cyan,
  },
  skillsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  skillsRing: {
    alignItems: 'center',
    marginRight: SPACING.lg,
  },
  skillsCompleted: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    marginTop: SPACING.sm,
    textAlign: 'center',
  },
  skillsList: {
    flex: 1,
  },
  skillRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  skillName: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
  },
  skillCount: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  skillsQuote: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    marginTop: SPACING.lg,
  },
  skillsQuoteAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    textAlign: 'right',
    marginTop: SPACING.xs,
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.surface3,
    overflow: 'hidden',
    marginBottom: SPACING.md,
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.cyan,
  },
  scenarioCard: {
    marginBottom: SPACING.md,
    borderColor: COLORS.cyan,
  },
  scenarioLabel: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
    marginBottom: SPACING.sm,
  },
  scenarioText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
  },
  scenarioAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    marginTop: SPACING.sm,
  },
  questionCard: {
    marginBottom: SPACING.md,
  },
  question: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '700',
    lineHeight: 26,
  },
  questionAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    lineHeight: 24,
    textAlign: 'right',
    marginTop: SPACING.sm,
  },
  explanationCard: {
    marginTop: SPACING.sm,
    borderColor: COLORS.cyan,
  },
  explanationTitle: {
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
    marginBottom: SPACING.sm,
  },
  explanationText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
  },
  explanationAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    marginTop: SPACING.sm,
  },
  actionButton: {
    marginTop: SPACING.lg,
  },
  disabledButton: {
    opacity: 0.45,
  },
  resultCard: {
    alignItems: 'center',
    paddingVertical: SPACING.xxl,
  },
  resultTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xl,
    fontWeight: '800',
  },
  resultScore: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xxl,
    fontWeight: '800',
    marginTop: SPACING.sm,
  },
  resultText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
    textAlign: 'center',
    marginVertical: SPACING.md,
  },
  resultTextAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  backButton: {
    marginTop: SPACING.sm,
  },
  sourceNote: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.md,
  },
});

// ---------------------------------------------------------------------------
// Design view (design_12, 800 x 1600). Art, icons, thumbnails, the hero copy
// and the skills illustration are the owner's artwork. Every value drawn over
// it is real: the three simulations in src/data/simulations.ts, the learner's
// own recorded runs (Completed / In Progress / per-category counts / ring),
// and the real step counts. Nothing is locked and no duration is shown,
// because the sources have neither. The design's two extra rows (Pediatric
// Respiratory Failure, Stroke Assessment) have no real content, so that space
// carries one honest note instead of invented scenarios.
// ---------------------------------------------------------------------------
const SHELL_12 = {
  items: [242, 296, 350, 405, 459, 514, 570, 624, 680, 736, 790, 847, 904, 964, 1025, 1084].map((y, i) => ({
    y,
    ...([{ tab: 'Home' }, { tab: 'Learn' }, { stack: 'Specialties' }, { tab: 'Quizzes' }, { stack: 'ClinicalCases' },
      { stack: 'SimulationLab' }, { stack: 'StudyPlan' }, { stack: 'Store' }, { stack: 'Forum' }, { stack: 'DoctorChannels' },
      { stack: 'Challenges' }, { stack: 'Community' }, { stack: 'Library' }, { stack: 'Messages' },
      { stack: 'Notifications' }, { stack: 'Settings' }][i] as object),
  })),
  tabs: [
    { x: 294, tab: 'Home', label: 'Home' }, { x: 406, tab: 'Learn', label: 'Learn' },
    { x: 513, stack: 'Store', label: 'Store' }, { x: 621, stack: 'Forum', label: 'Forum' },
    { x: 733, tab: 'More', label: 'More' },
  ],
  sidebarW: 214, itemH: 52, badgeX: 202, badgeYs: [964, 1025], badgeR: 12.5,
  user: { nameX: 88, nameY: 1312, roleY: 1331, avatarX: 49, avatarY: 1325, w: 105, cardY: 1297, cardH: 50, size: 13 },
  logoutY: 1388, tabY: 1478, tabH: 84, current: 'SimulationLab',
};
const ROWS_12 = [640, 772, 904, 1036, 1168];
const STAT_X = [304, 448, 586, 718];
const CAT_X = [245, 371, 475, 585, 685];
const CAT_W = [108, 92, 92, 88, 110];
const clip12 = (t: string, n: number) => (t.length > n ? `${t.slice(0, n - 1).replace(/[\s(—,:;-]+$/, '')}…` : t);

function SimLabDesign({
  navigation,
  openSim,
  openList,
}: {
  navigation?: Nav;
  openSim: (simId: string) => void;
  openList: () => void;
}) {
  const { u } = useDesign();
  const { unread } = useShellCounts();
  const { quizAttempts, quizBestScores } = useProgressOptional();
  const bestOf = (simId: string) => quizBestScores[simulationSetId(simId)] ?? 0;
  const tried = (simId: string) => quizAttempts[simulationSetId(simId)] !== undefined;
  const passed = (simId: string) => tried(simId) && bestOf(simId) >= PASS_MARK;
  const total = SIMULATIONS.length;
  const completed = SIMULATIONS.filter((s) => passed(s.id)).length;
  const inProgress = SIMULATIONS.filter((s) => tried(s.id) && !passed(s.id)).length;
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);
  const cats = SIMULATION_CATEGORIES.map((c) => {
    const inCat = SIMULATIONS.filter((s) => s.category === c.name);
    return { name: c.name, n: inCat.length, done: inCat.filter((s) => passed(s.id)).length };
  });
  const stats = [total, completed, inProgress, 0];
  return (
    <>
      <DesignShell navigation={navigation as never} cfg={SHELL_12 as never} />
      <Hit x={250} y={50} w={44} h={44} onPress={() => navigation?.goBack?.()} label="Back" />
      <Hit x={616} y={50} w={48} h={44} onPress={openList} label="Browse all simulations" />
      <Hit x={672} y={50} w={48} h={44} onPress={() => navigation?.navigate?.('Notifications')} label="Notifications" />
      {unread > 0 ? (
        <Box x={706} y={54} w={22} h={22} style={{ borderRadius: 99, backgroundColor: '#E5334B', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: '#FFFFFF', fontSize: u(11), fontWeight: '700' }}>{unread > 9 ? '9+' : String(unread)}</Text>
        </Box>
      ) : null}

      {stats.map((n, i) => (
        <DText key={i} x={STAT_X[i]} y={304} size={30} weight="800" color="#19E3F5">{String(n)}</DText>
      ))}

      {cats.map((c, i) => (
        <React.Fragment key={c.name}>
          <DText x={CAT_X[i]} y={541} w={CAT_W[i]} size={11.5} color="#19E3F5">
            {`${c.n} Simulation${c.n === 1 ? '' : 's'}  ›`}
          </DText>
          <Hit x={CAT_X[i] - 5} y={462} w={CAT_W[i] + 10} h={112} onPress={openList} label={`${c.name} simulations`} />
        </React.Fragment>
      ))}
      <Hit x={688} y={418} w={110} h={34} onPress={openList} label="View all categories" />
      <Hit x={688} y={596} w={110} h={34} onPress={openList} label="View all simulations" />

      {SIMULATIONS.slice(0, 3).map((sim, i) => {
        const t = ROWS_12[i];
        const best = bestOf(sim.id);
        const label = passed(sim.id) ? 'Review' : tried(sim.id) ? 'Continue' : 'Start';
        return (
          <React.Fragment key={sim.id}>
            <DText x={330} y={t + 12} w={336} size={15} weight="700">{clip12(sim.title, 34)}</DText>
            <Box x={330} y={t + 34} w={78} h={19} style={{ borderRadius: 99, borderWidth: 1, borderColor: '#2E78C8', backgroundColor: '#0B2C59', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#CFE6FF', fontSize: u(10.5) }}>{sim.category}</Text>
            </Box>
            <DText x={330} y={t + 58} w={340} size={12} color="#C4D9EE" lh={16}>{clip12(sim.description, 52)}</DText>
            <DText x={330} y={t + 92} w={340} size={12} color="#9FC0E0">
              {`${sim.steps.length} steps  ·  Pass mark ${PASS_MARK}%`}
            </DText>
            <Box x={688} y={t + 21} w={78} h={31} style={{ borderRadius: 16, backgroundColor: '#19E3F5', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#02223A', fontSize: u(12.5), fontWeight: '700' }}>{`${label} →`}</Text>
            </Box>
            <Box x={690} y={t + 60} w={58} h={7} style={{ borderRadius: 99, backgroundColor: '#24466F' }}>
              <View style={{ width: `${Math.min(100, best)}%`, height: '100%', borderRadius: 99, backgroundColor: '#19E3F5' }} />
            </Box>
            <DText x={738} y={t + 70} w={36} size={11} color="#C4D9EE" align="right">{`${best}%`}</DText>
            <Hit x={244} y={t + 2} w={532} h={116} onPress={() => openSim(sim.id)} label={`Open ${sim.title}`} />
          </React.Fragment>
        );
      })}

      <Box x={244} y={1046} w={532} h={104} style={{ borderRadius: 16, backgroundColor: '#061C38', borderWidth: 1, borderColor: '#1B4F86', paddingHorizontal: u(18), justifyContent: 'center' }}>
        <Text style={{ color: '#FFFFFF', fontSize: u(14), fontWeight: '700' }}>{`${total} simulations are written so far`}</Text>
        <Text style={{ color: '#A9C3E0', fontSize: u(11.5), lineHeight: u(16), marginTop: u(6) }}>
          {`Each is a real scenario with real steps and a pass mark of ${PASS_MARK}%. More fill in here as they are written.`}
        </Text>
      </Box>
      <Hit x={244} y={1046} w={532} h={104} onPress={openList} label="Browse all simulations" />

      <Box x={262} y={1325} w={96} h={96} style={{ alignItems: 'center', justifyContent: 'center' }}>
        <DesignRing progress={pct / 100} size={u(96)} thickness={u(9)} color="#19E3F5" track="#123C5E">
          <Text style={{ color: '#FFFFFF', fontSize: u(20), fontWeight: '800' }}>{`${pct}%`}</Text>
        </DesignRing>
      </Box>
      <DText x={256} y={1436} w={108} size={13} color="#C4D9EE" align="center">{`${completed} / ${total}`}</DText>
      <DText x={256} y={1453} w={108} size={11} color="#9FC0E0" align="center">Completed</DText>
      {cats.map((c, i) => (
        <DText key={c.name} x={505} y={1326 + 27 * i} w={62} size={12} color="#C4D9EE" align="right">
          {`${c.done}/${c.n}`}
        </DText>
      ))}
    </>
  );
}

function SimulationLabScreenDesign({ navigation, route }: SimulationLabScreenProps) {
  const [mode, setMode] = useState<{ kind: 'design' } | { kind: 'runner'; simId: string } | { kind: 'list' }>({
    kind: 'design',
  });
  if (mode.kind === 'runner') {
    return (
      <SimulationLabManage
        navigation={navigation}
        route={{ params: { simId: mode.simId } }}
        onExitSim={() => setMode({ kind: 'design' })}
      />
    );
  }
  if (mode.kind === 'list') {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.background }}>
        <TouchableOpacity onPress={() => setMode({ kind: 'design' })} accessibilityLabel="Back to Simulation Lab" style={{ padding: SPACING.md }}>
          <Text style={{ color: COLORS.cyan, fontSize: FONT_SIZE.md }}>‹ Simulation Lab</Text>
        </TouchableOpacity>
        <SimulationLabManage navigation={navigation} route={route} />
      </View>
    );
  }
  return (
    <DesignCanvas bg={require('../../assets/design/bg-simlab.jpg')} designW={800} designH={1600}>
      <SimLabDesign
        navigation={navigation}
        openSim={(simId) => setMode({ kind: 'runner', simId })}
        openList={() => setMode({ kind: 'list' })}
      />
    </DesignCanvas>
  );
}


export default function SimulationLabScreen({ navigation, route }: SimulationLabScreenProps) {
  return (
    <DetailFrame title="Simulation Lab" navigation={navigation} current="SimulationLab">
      <SimulationLabManage navigation={navigation} route={route} />
    </DetailFrame>
  );
}
