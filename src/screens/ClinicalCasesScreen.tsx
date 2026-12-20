// NurseVerse V3 — Clinical Cases screen.
//
// Reference: Clinical Cases screenshot (file_..._6_5xxk.png) — hero
// ("Real Patients. Real Decisions."), 4 stat tiles, By Level / By
// Specialty filters + search, case cards with level • specialty,
// question count, Case Study tag, status badge + score ring or Start
// button, and a "Showing 1–N of N" footer. The reference is a web
// layout with a left sidebar; this is the mobile screen in the same
// dark-navy / cyan language (src/theme.ts), with the sidebar omitted
// because the app uses bottom tabs. All numbers are real: 6 cases
// from src/data/clinicalCases.ts, Completed / In Progress from the
// learner's own recorded case attempts — the reference's 48 / 22 / 12
// / 14 demo counts are NOT copied. No case is locked and no minutes
// are shown, because the sources give no durations.
import { DetailFrame } from '../ui/PageShell';
import React, { useMemo, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles, TOUCH } from '../theme';
import Card from '../components/Card';
import Chip from '../components/Chip';
import EmptyState from '../components/EmptyState';
import ProgressRing from '../components/ProgressRing';
import QuizOption from '../components/QuizOption';
import type { QuizOptionState } from '../components/QuizOption';
import ScreenShell from '../components/ScreenShell';
import SearchBar from '../components/SearchBar';
import SectionHeader from '../components/SectionHeader';
import StatCard from '../components/StatCard';
import {
  CLINICAL_CASES,
  clinicalCaseSetId,
  clinicalCaseSpecialties,
  getClinicalCaseById,
} from '../data/clinicalCases';
import type { ClinicalCase } from '../data/clinicalCases';
import { useProgressOptional } from '../state/ProgressContext';

type Nav = {
  goBack?: () => void;
  navigate?: (route: string, params?: Record<string, unknown>) => void;
};

type ClinicalCasesScreenProps = {
  navigation?: Nav;
  route?: { params?: { caseId?: string } };
  /** When set, closing a case returns to the caller (the design list) instead of the built-in list. */
  onClose?: () => void;
};

const LETTERS = ['A', 'B', 'C', 'D'];
const PASS_MARK = 70;

function statusOf(attempt: { pct: number } | undefined): { label: string; passed: boolean } | null {
  if (!attempt) return null;
  return {
    label: attempt.pct >= PASS_MARK ? 'Completed' : 'In Progress',
    passed: attempt.pct >= PASS_MARK,
  };
}

export function ClinicalCasesFlow({ navigation, route, onClose }: ClinicalCasesScreenProps) {
  const { quizAttempts, recordQuizAttempt } = useProgressOptional();
  const [activeCaseId, setActiveCaseId] = useState<string | undefined>(route?.params?.caseId);
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<string>('All');
  const [specialtyFilter, setSpecialtyFilter] = useState<string>('All');

  // --- Case runner state (same question → answer → feedback pattern
  // as QuizRunnerScreen) ---
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  const activeCase = activeCaseId ? getClinicalCaseById(activeCaseId) : undefined;
  const question = activeCase?.questions[index];
  const total = activeCase?.questions.length ?? 0;
  const isLast = index === total - 1;

  const completedCount = CLINICAL_CASES.filter(
    (c) => quizAttempts[clinicalCaseSetId(c.id)]?.pct >= PASS_MARK,
  ).length;
  const inProgressCount = CLINICAL_CASES.filter((c) => {
    const pct = quizAttempts[clinicalCaseSetId(c.id)]?.pct;
    return pct !== undefined && pct < PASS_MARK;
  }).length;

  const levels = useMemo(
    () =>
      Array.from(
        new Set(CLINICAL_CASES.map((c) => c.level).filter((l): l is number => l !== undefined)),
      ).sort((a, b) => a - b),
    [],
  );
  const specialties = useMemo(() => clinicalCaseSpecialties(), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CLINICAL_CASES.filter((c) => {
      const matchesLevel = levelFilter === 'All' || c.level === Number(levelFilter);
      const matchesSpecialty = specialtyFilter === 'All' || c.specialty === specialtyFilter;
      const matchesQuery =
        q.length === 0 ||
        c.title.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        c.specialty.toLowerCase().includes(q);
      return matchesLevel && matchesSpecialty && matchesQuery;
    });
  }, [query, levelFilter, specialtyFilter]);

  const openCase = (c: ClinicalCase) => {
    setActiveCaseId(c.id);
    setIndex(0);
    setSelected(null);
    setChecked(false);
    setScore(0);
    setSelectedAnswers({});
    setFinished(false);
  };

  const closeCase = () => {
    setActiveCaseId(undefined);
    setFinished(false);
    onClose?.();
  };

  const optionState = (optionIndex: number): QuizOptionState => {
    if (!question) return 'default';
    if (!checked) return selected === optionIndex ? 'selected' : 'default';
    if (optionIndex === question.correctIndex) return 'correct';
    if (optionIndex === selected) return 'incorrect';
    return 'dimmed';
  };

  const handleCheck = () => {
    if (selected === null || !question) return;
    setChecked(true);
    setSelectedAnswers((prev) => ({ ...prev, [question.id]: selected }));
    if (selected === question.correctIndex) setScore((prev) => prev + 1);
  };

  const handleNext = () => {
    if (!activeCase || !question) return;
    if (isLast) {
      const setId = clinicalCaseSetId(activeCase.id);
      recordQuizAttempt({
        setId,
        score,
        total,
        pct: total === 0 ? 0 : Math.round((score / total) * 100),
        dateISO: new Date().toISOString(),
        wrongQuestionIds: activeCase.questions
          .filter(
            (q) => selectedAnswers[q.id] !== undefined && selectedAnswers[q.id] !== q.correctIndex,
          )
          .map((q) => q.id),
      });
      setFinished(true);
    } else {
      setIndex((prev) => prev + 1);
      setSelected(null);
      setChecked(false);
    }
  };

  // ------------------------- Case runner -------------------------
  if (activeCase && question && !finished) {
    return (
      <ScreenShell
        title={activeCase.title}
        subtitle={`Question ${index + 1} of ${total} · Score so far: ${score}`}
        showBack
        onBack={closeCase}
      >
        <View
          style={styles.progressTrack}
          accessible
          accessibilityRole="progressbar"
          accessibilityLabel="Case progress"
          accessibilityValue={{
            min: 0,
            max: total,
            now: index + (checked ? 1 : 0),
            text: `Question ${index + 1} of ${total}`,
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
          <Card style={styles.presentationCard}>
            <Text style={styles.presentationLabel}>Patient presentation</Text>
            <Text style={styles.presentationText}>{activeCase.history}</Text>
            <Text style={styles.presentationAr}>{activeCase.historyAr}</Text>
            {activeCase.vitals ? (
              <View style={styles.vitalsGrid}>
                <Text style={styles.vital}>Pulse {activeCase.vitals.pulsePerMin}/min</Text>
                <Text style={styles.vital}>BP {activeCase.vitals.bloodPressure}</Text>
                <Text style={styles.vital}>RR {activeCase.vitals.respiratoryRatePerMin}/min</Text>
                <Text style={styles.vital}>Temp {activeCase.vitals.temperatureC}°C</Text>
                <Text style={styles.vital}>SpO₂ {activeCase.vitals.spo2Percent}%</Text>
                <Text style={styles.vital}>Glucose {activeCase.vitals.glucoseMgDl} mg/dL</Text>
                <Text style={styles.vital}>pH {activeCase.vitals.ph}</Text>
                <Text style={styles.vital}>HCO₃ {activeCase.vitals.bicarbonateMeqL} mEq/L</Text>
                <Text style={styles.vital}>K⁺ {activeCase.vitals.potassiumMeqL} mEq/L</Text>
                <Text style={styles.vital}>GCS {activeCase.vitals.gcs}</Text>
                <Text style={styles.vital}>Ketones: {activeCase.vitals.ketones}</Text>
                <Text style={styles.vital}>Urine: {activeCase.vitals.urineOutput}</Text>
              </View>
            ) : null}
            {activeCase.findings.map((finding) => (
              <Text key={finding} style={styles.finding}>
                • {finding}
              </Text>
            ))}
            {activeCase.findingsAr.map((finding) => (
              <Text key={finding} style={styles.findingAr}>
                • {finding}
              </Text>
            ))}
          </Card>
        ) : null}

        <Card style={styles.questionCard}>
          <Text style={styles.question}>{question.question}</Text>
          {question.questionAr ? (
            <Text style={styles.questionAr}>{question.questionAr}</Text>
          ) : null}
        </Card>

        {question.options.map((option, optionIndex) => (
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
                { color: selected === question.correctIndex ? COLORS.success : COLORS.dangerText },
              ]}
              accessibilityLiveRegion="polite"
            >
              {selected === question.correctIndex
                ? 'Correct!'
                : 'Not quite — the correct answer is highlighted above.'}
            </Text>
            <Text style={styles.explanationText}>{question.explanation}</Text>
            <Text style={styles.explanationAr}>{question.explanationAr}</Text>
            {question.optionsAr ? (
              <Text style={styles.optionsAr}>
                {question.optionsAr.map((opt, i) => `${LETTERS[i] ?? i + 1}. ${opt}`).join('\n')}
              </Text>
            ) : null}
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
          accessibilityRole="button"
          accessibilityState={{ disabled: !!(selected === null) }}
        >
          <Text style={sharedStyles.primaryButtonText}>
            {checked ? (isLast ? 'See results' : 'Next question') : 'Check answer'}
          </Text>
        </TouchableOpacity>
      </ScreenShell>
    );
  }

  // ------------------------- Case result -------------------------
  if (activeCase && finished) {
    const pct = total === 0 ? 0 : Math.round((score / total) * 100);
    const passed = pct >= PASS_MARK;
    return (
      <ScreenShell title={activeCase.title} showBack onBack={closeCase}>
        <Card style={styles.resultCard}>
          <Text style={styles.resultTitle} accessibilityLiveRegion="polite">
            {passed ? 'Well done!' : 'Keep practising!'}
          </Text>
          <Text style={styles.resultScore} accessibilityLiveRegion="polite">
            {score} / {total} correct ({pct}%)
          </Text>
          <Text style={styles.resultText}>
            {passed
              ? `You passed this case with ${pct}%. Review the lesson behind it to lock it in.`
              : `You need ${PASS_MARK}% to pass this case. Review the explanations and try again.`}
          </Text>
          <Text style={styles.resultTextAr}>
            {passed
              ? 'أحسنت! اجتزت هذه الحالة. راجع الدرس المرتبط بها لتثبيت المعلومة.'
              : 'تحتاج إلى 70% لاجتياز الحالة. راجع الشروحات وحاول مرة أخرى.'}
          </Text>
          <TouchableOpacity
            style={sharedStyles.primaryButton}
            onPress={() => openCase(activeCase)}
            accessibilityRole="button"
          >
            <Text style={sharedStyles.primaryButtonText}>Retry case</Text>
          </TouchableOpacity>
          {activeCase.reviewLessonId ? (
            <TouchableOpacity
              style={[sharedStyles.primaryButton, styles.backButton]}
              onPress={() =>
                navigation?.navigate?.('LessonDetail', { lessonId: activeCase.reviewLessonId })
              }
              accessibilityRole="button"
            >
              <Text style={sharedStyles.primaryButtonText}>Review the lesson</Text>
            </TouchableOpacity>
          ) : null}
          {activeCase.reviewDiseaseId ? (
            <TouchableOpacity
              style={[sharedStyles.outlineButton, styles.backButton]}
              onPress={() =>
                navigation?.navigate?.('DiseaseDetail', { diseaseId: activeCase.reviewDiseaseId })
              }
              accessibilityRole="button"
            >
              <Text style={sharedStyles.outlineButtonText}>Review the disease</Text>
            </TouchableOpacity>
          ) : null}
          <TouchableOpacity
            style={[sharedStyles.outlineButton, styles.backButton]}
            onPress={closeCase}
            accessibilityRole="button"
          >
            <Text style={sharedStyles.outlineButtonText}>Back to cases</Text>
          </TouchableOpacity>
        </Card>
        <Text style={styles.sourceNote}>{activeCase.sourceNote}</Text>
      </ScreenShell>
    );
  }

  // ------------------------- Case list -------------------------
  return (
    <ScreenShell
      title="Clinical Cases"
      subtitle="Analyze. Think. Decide. Improve."
      showBack
      onBack={() => navigation?.goBack?.()}
    >
      <Card style={styles.heroCard}>
        <Text style={styles.heroEyebrow}>Simulated Patients. Real Decision Practice.</Text>
        <Text style={styles.heroTitle}>Clinical Cases</Text>
        <Text style={styles.heroBody}>
          Build your clinical reasoning skills with real-world patient scenarios.
        </Text>
        <Text style={styles.heroQuote}>Better Nursing for a Healthier World</Text>
        <Text style={styles.heroQuoteAr}>تمريض أفضل لعالم أصحّ</Text>
      </Card>

      <View style={styles.statsRow}>
        <StatCard label="Total Cases" value={String(CLINICAL_CASES.length)} />
        <StatCard label="Completed" value={String(completedCount)} />
        <StatCard label="In Progress" value={String(inProgressCount)} />
        <StatCard label="Locked" value="0" sub="All cases open" />
      </View>

      <SearchBar value={query} onChangeText={setQuery} placeholder="Search cases..." />
      <View style={styles.chips}>
        <Chip label="All" selected={levelFilter === 'All'} onPress={() => setLevelFilter('All')} />
        {levels.map((level) => (
          <Chip
            key={level}
            label={`Level ${level}`}
            selected={levelFilter === String(level)}
            onPress={() => setLevelFilter(String(level))}
          />
        ))}
      </View>
      <View style={styles.chips}>
        <Chip
          label="All Specialties"
          selected={specialtyFilter === 'All'}
          onPress={() => setSpecialtyFilter('All')}
        />
        {specialties.map((specialty) => (
          <Chip
            key={specialty}
            label={specialty}
            selected={specialtyFilter === specialty}
            onPress={() => setSpecialtyFilter(specialty)}
          />
        ))}
      </View>

      <SectionHeader title="Cases" />
      {filtered.length === 0 ? (
        <EmptyState
          title="No cases match"
          message="Try a different search or clear the filters."
          actionLabel="Clear filters"
          onAction={() => {
            setQuery('');
            setLevelFilter('All');
            setSpecialtyFilter('All');
          }}
        />
      ) : (
        filtered.map((c) => {
          const attempt = quizAttempts[clinicalCaseSetId(c.id)];
          const status = statusOf(attempt);
          return (
            <Card key={c.id} style={styles.caseCard} onPress={() => openCase(c)}>
              <View style={styles.caseRow}>
                <View style={styles.caseThumb}>
                  <Text style={styles.caseThumbText}>
                    {c.level !== undefined ? `L${c.level}` : c.specialty.slice(0, 2).toUpperCase()}
                  </Text>
                </View>
                <View style={styles.caseMain}>
                  <Text style={styles.caseLevel}>
                    {c.level !== undefined ? `Level ${c.level}  •  ` : ''}
                    {c.specialty}
                  </Text>
                  <Text style={styles.caseTitle}>{c.title}</Text>
                  <Text style={styles.caseSummary}>{c.summary}</Text>
                  <Text style={styles.caseMeta}>{c.questions.length} questions · Case Study</Text>
                </View>
                <View style={styles.caseSide}>
                  {status ? (
                    <>
                      <Text
                        style={[
                          styles.statusBadge,
                          status.passed ? styles.statusPassed : styles.statusProgress,
                        ]}
                        accessibilityLiveRegion="polite"
                      >
                        {status.passed ? '✓ Completed' : '◷ In Progress'}
                      </Text>
                      <ProgressRing
                        progress={attempt!.pct / 100}
                        size={64}
                        thickness={6}
                        label={`${attempt!.pct}%`}
                      />
                      <Text style={styles.ringLabel}>
                        {status.passed ? 'Your Score' : 'Your Progress'}
                      </Text>
                    </>
                  ) : (
                    <TouchableOpacity
                      style={styles.startButton}
                      onPress={() => openCase(c)}
                      accessibilityRole="button"
                    >
                      <Text style={styles.startButtonText}>Start →</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            </Card>
          );
        })
      )}

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Showing 1 – {filtered.length} of {CLINICAL_CASES.length}
        </Text>
        <View style={styles.pages}>
          <Text style={[styles.pageIndicator, styles.pageActive]}>1</Text>
        </View>
      </View>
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
    writingDirection: 'rtl',
    marginTop: SPACING.xs,
  },
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  caseCard: {
    marginBottom: SPACING.md,
  },
  caseRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  caseThumb: {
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
  caseThumbText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  caseMain: {
    flex: 1,
  },
  caseLevel: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  caseTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
    marginTop: SPACING.xxs,
  },
  caseSummary: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.xs,
  },
  caseMeta: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.xs,
    marginTop: SPACING.sm,
  },
  caseSide: {
    alignItems: 'center',
    marginLeft: SPACING.sm,
    width: 76,
  },
  statusBadge: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.pill,
    overflow: 'hidden',
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  statusPassed: {
    color: COLORS.success,
    backgroundColor: COLORS.successDim,
  },
  statusProgress: {
    color: COLORS.cyan,
    backgroundColor: COLORS.cyanDim,
  },
  ringLabel: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    marginTop: SPACING.xxs,
    textAlign: 'center',
  },
  startButton: {
    minHeight: TOUCH.min,
    justifyContent: 'center',
    backgroundColor: COLORS.cyan,
    borderRadius: RADIUS.pill,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
  },
  startButtonText: {
    color: COLORS.background,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: SPACING.sm,
  },
  footerText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
  },
  pages: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  pageIndicator: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  pageActive: {
    color: COLORS.background,
    backgroundColor: COLORS.cyan,
    borderRadius: RADIUS.pill,
    overflow: 'hidden',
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
  presentationCard: {
    marginBottom: SPACING.md,
    borderColor: COLORS.cyan,
  },
  presentationLabel: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
    marginBottom: SPACING.sm,
  },
  presentationText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
  },
  presentationAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.sm,
  },
  vitalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
  },
  vital: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    backgroundColor: COLORS.surface3,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    overflow: 'hidden',
  },
  finding: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
    marginTop: SPACING.sm,
  },
  findingAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xs,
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
  optionsAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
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

export default function ClinicalCasesScreen({ navigation, route }: ClinicalCasesScreenProps) {
  return (
    <DetailFrame title="Clinical Cases" navigation={navigation} current="ClinicalCases">
      <ClinicalCasesFlow navigation={navigation} route={route} />
    </DetailFrame>
  );
}
