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
import ReferenceNote from '../components/ReferenceNote';
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CONTENT_WIDTH, COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles, TOUCH } from '../theme';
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
import { SIMULATION_SCENARIO_IDS } from '../simulation/progress';
import Button from '../components/Button';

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

export function SimulationLabManage({
  navigation,
  route,
  onExitSim,
}: SimulationLabScreenProps & { onExitSim?: () => void }) {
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
  const completedCount = SIMULATIONS.filter((s) => (attemptFor(s)?.pct ?? 0) >= PASS_MARK).length;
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
          .filter(
            (s) => selectedAnswers[s.id] !== undefined && selectedAnswers[s.id] !== s.correctIndex,
          )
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
  const reviewTarget = (
    sim: Simulation,
  ): { route: string; params?: Record<string, unknown>; label: string } => {
    if (sim.kind === 'iv-drip') {
      return {
        route: 'Calculator',
        params: { calcId: 'iv-drip' },
        label: 'Review the IV drip calculator',
      };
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
        <View style={styles.readingColumn}>
          <View
            style={styles.progressTrack}
            accessible
            accessibilityRole="progressbar"
            accessibilityLabel="Simulation progress"
            accessibilityValue={{
              min: 0,
              max: total,
              now: index + (checked ? 1 : 0),
              text: `Step ${index + 1} of ${total}`,
            }}
          >
            <View
              style={[
                styles.progressFill,
                { width: `${((index + (checked ? 1 : 0)) / total) * 100}%` },
              ]}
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
              selected={selected === optionIndex}
              disabled={checked}
              onPress={() => setSelected(optionIndex)}
            />
          ))}

          {checked ? (
            <Card style={styles.explanationCard}>
              <Text
                style={[
                  styles.explanationTitle,
                  { color: selected === step.correctIndex ? COLORS.success : COLORS.dangerText },
                ]}
                accessibilityLiveRegion="polite"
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
            activeOpacity={0.85}
            style={[
              sharedStyles.primaryButton,
              styles.actionButton,
              selected === null ? styles.disabledButton : null,
            ]}
            onPress={checked ? handleNext : handleCheck}
            disabled={selected === null}
            accessibilityRole="button"
            accessibilityState={{ disabled: !!(selected === null) }}
          >
            <Text style={sharedStyles.primaryButtonText}>
              {checked ? (isLast ? 'See results' : 'Next step') : 'Check answer'}
            </Text>
          </TouchableOpacity>
        </View>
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
        <View style={styles.readingColumn}>
          <Card style={styles.resultCard}>
            <Text style={styles.resultTitle} accessibilityLiveRegion="polite">
              {passed ? 'Simulation complete!' : 'Keep practising!'}
            </Text>
            <Text style={styles.resultScore} accessibilityLiveRegion="polite">
              {score} / {total} correct ({pct}%)
            </Text>
            <Text style={styles.resultText}>
              {passed
                ? `You passed this simulation with ${pct}%.`
                : `You need ${PASS_MARK}% to pass this simulation. Review the explanations and try again.`}
            </Text>
            <Text style={styles.resultTextAr}>
              {passed
                ? 'أحسنت! أكملت هذه المحاكاة بنجاح.'
                : 'تحتاج إلى 70% لاجتياز المحاكاة. راجع الشروحات وحاول مرة أخرى.'}
            </Text>
            <TouchableOpacity
              activeOpacity={0.85}
              style={sharedStyles.primaryButton}
              onPress={() => openSim(activeSim)}
              accessibilityRole="button"
            >
              <Text style={sharedStyles.primaryButtonText}>Retry simulation</Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.85}
              style={[sharedStyles.primaryButton, styles.backButton]}
              onPress={() => navigation?.navigate?.(target.route, target.params)}
              accessibilityRole="button"
            >
              <Text style={sharedStyles.primaryButtonText}>{target.label}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.85}
              style={[sharedStyles.outlineButton, styles.backButton]}
              onPress={closeSim}
              accessibilityRole="button"
            >
              <Text style={sharedStyles.outlineButtonText}>Back to the lab</Text>
            </TouchableOpacity>
          </Card>
          <Text style={styles.sourceNote}>{activeSim.sourceNote}</Text>
          <ReferenceNote simKey={activeSim.id} />
        </View>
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
      <View style={styles.column}>
        <Card style={styles.heroCard}>
          <Text style={styles.heroEyebrow}>Hands-On Experience</Text>
          <Text style={styles.heroTitle}>Simulation Lab</Text>
          <Text style={styles.heroBody}>
            Step into realistic clinical scenarios and build your skills with interactive
            simulations and virtual patients.
          </Text>
          <Text style={styles.heroQuote}>“Real Skills for Real Care”</Text>
          <Text style={styles.heroQuoteAr}>مهارات حقيقية لرعاية حقيقية</Text>
        </Card>

        <View style={styles.statsRow}>
          <StatCard label="Lab Simulations" value={String(SIMULATIONS.length)} />
          <StatCard label="Completed" value={String(completedCount)} />
          <StatCard label="In Progress" value={String(inProgressCount)} />
          <StatCard label="Locked" value="0" sub="All sims open" />
        </View>

        <Card style={styles.heroCard}>
          <Text style={styles.heroTitle}>
            {SIMULATION_SCENARIO_IDS.length} Clinical Simulation scenarios
          </Text>
          <Text style={styles.heroBody}>
            Code Blue, Sepsis, Stroke, MI and more — full scored scenarios with live vitals,
            separate from the {SIMULATIONS.length} lab simulations below.
          </Text>
          <Button
            label="Open Clinical Simulation"
            labelAr="افتح المحاكاة السريرية"
            fullWidth
            onPress={() => navigation?.navigate?.('CodeBlueSim')}
          />
        </Card>

        <SectionHeader
          title="Lab Simulation Categories"
          actionLabel="View All"
          onAction={() => setCategoryFilter('All')}
        />
        <View style={styles.categories}>
          {SIMULATION_CATEGORIES.map((category) => {
            const count = SIMULATIONS.filter((s) => s.category === category.name).length;
            const selectedCat = categoryFilter === category.name;
            return (
              <TouchableOpacity
                activeOpacity={0.85}
                key={category.name}
                style={[styles.categoryTile, selectedCat ? styles.categoryTileActive : null]}
                onPress={() => setCategoryFilter(selectedCat ? 'All' : category.name)}
                accessibilityRole="button"
              >
                <Text style={styles.categoryName}>{category.name}</Text>
                <Text style={styles.categoryAr}>{category.nameAr}</Text>
                <Text style={styles.categoryCount}>
                  {count === 0
                    ? 'No simulation yet'
                    : `${count} Simulation${count === 1 ? '' : 's'} ›`}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <SectionHeader
          title="Featured Lab Simulations"
          actionLabel="View All"
          onAction={() => setCategoryFilter('All')}
        />
        {featured.length === 0 ? (
          <EmptyState
            title="No simulation in this category yet"
            message="Only Critical Care and Neurology have lab simulations so far — the full clinical scenarios are in Clinical Simulation above."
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
                    <Text style={styles.simThumbText}>
                      {sim.category.slice(0, 2).toUpperCase()}
                    </Text>
                  </View>
                  <View style={styles.simMain}>
                    <Text style={styles.simTitle}>{sim.title}</Text>
                    <Text style={styles.simCategory}>{sim.category}</Text>
                    <Text style={styles.simDescription}>{sim.description}</Text>
                    <Text style={styles.simMeta}>{sim.steps.length} steps · Interactive</Text>
                    <View style={styles.simProgressTrack}>
                      <View style={[styles.simProgressFill, { width: `${pct}%` }]} />
                    </View>
                    <Text style={styles.simProgressLabel}>{pct}%</Text>
                  </View>
                  <TouchableOpacity
                    activeOpacity={0.85}
                    style={styles.startButton}
                    onPress={() => openSim(sim)}
                    accessibilityRole="button"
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
                const done = inCategory.filter(
                  (s) => (attemptFor(s)?.pct ?? 0) >= PASS_MARK,
                ).length;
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
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  column: { width: '100%', maxWidth: CONTENT_WIDTH.standard, alignSelf: 'center' },
  readingColumn: { width: '100%', maxWidth: CONTENT_WIDTH.focus, alignSelf: 'center' },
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
    writingDirection: 'rtl',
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
    marginTop: SPACING.xxs,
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
    marginTop: SPACING.xxs,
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
    marginTop: SPACING.xs,
    textAlign: 'right',
  },
  startButton: {
    minHeight: TOUCH.min,
    justifyContent: 'center',
    backgroundColor: COLORS.cyan,
    borderRadius: RADIUS.pill,
    paddingVertical: SPACING.md,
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
    paddingVertical: SPACING.xs,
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
    writingDirection: 'rtl',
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
    writingDirection: 'rtl',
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
    writingDirection: 'rtl',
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
    writingDirection: 'rtl',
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

export default function SimulationLabScreen({ navigation, route }: SimulationLabScreenProps) {
  return (
    <DetailFrame title="Simulation Lab" navigation={navigation} current="SimulationLab">
      <SimulationLabManage navigation={navigation} route={route} />
    </DetailFrame>
  );
}
