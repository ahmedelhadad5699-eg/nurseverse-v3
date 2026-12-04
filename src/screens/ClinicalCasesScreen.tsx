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
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles } from '../theme';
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

function statusOf(
  attempt: { pct: number } | undefined,
): { label: string; passed: boolean } | null {
  if (!attempt) return null;
  return { label: attempt.pct >= PASS_MARK ? 'Completed' : 'In Progress', passed: attempt.pct >= PASS_MARK };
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
          .filter((q) => selectedAnswers[q.id] !== undefined && selectedAnswers[q.id] !== q.correctIndex)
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
        <View style={styles.progressTrack}>
          <View
            style={[styles.progressFill, { width: `${((index + (checked ? 1 : 0)) / total) * 100}%` }]}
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
          {question.questionAr ? <Text style={styles.questionAr}>{question.questionAr}</Text> : null}
        </Card>

        {question.options.map((option, optionIndex) => (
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
                { color: selected === question.correctIndex ? COLORS.success : COLORS.danger },
              ]}
            >
              {selected === question.correctIndex
                ? 'Correct!'
                : 'Not quite — the correct answer is highlighted above.'}
            </Text>
            <Text style={styles.explanationText}>{question.explanation}</Text>
            <Text style={styles.explanationAr}>{question.explanationAr}</Text>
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
          <Text style={styles.resultTitle}>{passed ? 'Well done!' : 'Keep practising!'}</Text>
          <Text style={styles.resultScore}>
            {score} / {total} correct ({pct}%)
          </Text>
          <Text style={styles.resultText}>
            {passed
              ? `You passed this case with ${pct}%. Review the lesson behind it to lock it in.`
              : `You need ${PASS_MARK}% to pass this case. Review the explanations and try again.`}
          </Text>
          <Text style={styles.resultTextAr}>
            {passed ? 'أحسنت! اجتزت هذه الحالة. راجع الدرس المرتبط بها لتثبيت المعلومة.' : 'تحتاج إلى 70% لاجتياز الحالة. راجع الشروحات وحاول مرة أخرى.'}
          </Text>
          <TouchableOpacity
            style={sharedStyles.primaryButton}
            onPress={() => openCase(activeCase)}
          >
            <Text style={sharedStyles.primaryButtonText}>Retry case</Text>
          </TouchableOpacity>
          {activeCase.reviewLessonId ? (
            <TouchableOpacity
              style={[sharedStyles.primaryButton, styles.backButton]}
              onPress={() =>
                navigation?.navigate?.('LessonDetail', { lessonId: activeCase.reviewLessonId })
              }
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
            >
              <Text style={sharedStyles.outlineButtonText}>Review the disease</Text>
            </TouchableOpacity>
          ) : null}
          <TouchableOpacity
            style={[sharedStyles.outlineButton, styles.backButton]}
            onPress={closeCase}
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
        <Text style={styles.heroEyebrow}>Real Patients. Real Decisions.</Text>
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
                  <Text style={styles.caseMeta}>
                    {c.questions.length} questions · Case Study
                  </Text>
                </View>
                <View style={styles.caseSide}>
                  {status ? (
                    <>
                      <Text
                        style={[
                          styles.statusBadge,
                          status.passed ? styles.statusPassed : styles.statusProgress,
                        ]}
                      >
                        {status.passed ? '✓ Completed' : '◷ In Progress'}
                      </Text>
                      <ProgressRing progress={attempt!.pct / 100} size={64} thickness={6} label={`${attempt!.pct}%`} />
                      <Text style={styles.ringLabel}>
                        {status.passed ? 'Your Score' : 'Your Progress'}
                      </Text>
                    </>
                  ) : (
                    <TouchableOpacity
                      style={styles.startButton}
                      onPress={() => openCase(c)}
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
          <Text style={[styles.pageButton, styles.pageActive]}>1</Text>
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
    marginTop: 2,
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
    paddingVertical: 4,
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
    fontSize: 10,
    marginTop: 2,
    textAlign: 'center',
  },
  startButton: {
    backgroundColor: COLORS.cyan,
    borderRadius: RADIUS.pill,
    paddingVertical: 10,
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
  pageButton: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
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
    paddingVertical: 4,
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
// Design 08 (Clinical Cases), laid out 1:1 on the owner's artwork. Rows are the
// app's 6 real cases (title, summary, level, specialty, question count and
// status all come from the case data and the learner's own attempts); the
// mockup's 48 / 22 / 12 / 14 counts, its 20-minute durations and its locked
// cases are not shown because the app has none of them. Thumbnails reuse the
// owner's art for the matching body system. Tapping a row opens the real
// case runner (ClinicalCasesFlow).
// ---------------------------------------------------------------------------
import { Ionicons } from '@expo/vector-icons';
import DesignCanvas, { Box, DText, Hit, DInput, useDesign } from '../components/DesignCanvas';
import DesignShell from '../components/DesignShell';
import DesignRing from '../components/DesignRing';
import { useShellCounts } from '../state/useShellCounts';

const K = 1.0554;
const kx = (n: number) => n * K;
const TEAL = '#3CCACB';
const SHELL_08 = {
  items: [230, 281, 333, 385, 436, 489, 540, 591, 643, 694, 746, 799, 851, 909, 961, 1017].map((y, i) => ({
    y: Math.round(y * K),
    ...([{ tab: 'Home' }, { tab: 'Learn' }, { stack: 'Specialties' }, { tab: 'Quizzes' }, { stack: 'ClinicalCases' },
      { stack: 'SimulationLab' }, { stack: 'StudyPlan' }, { stack: 'Store' }, { stack: 'Forum' }, { stack: 'DoctorChannels' },
      { stack: 'Challenges' }, { stack: 'Community' }, { stack: 'Library' }, { stack: 'Messages' }, { stack: 'Notifications' },
      { stack: 'Settings' }][i] as object),
  })),
  tabs: [
    { x: 279, tab: 'Home', label: 'Home' }, { x: 384, tab: 'Learn', label: 'Learn' }, { x: 487, stack: 'Store', label: 'Store' },
    { x: 587, stack: 'Forum', label: 'Forum' }, { x: 690, tab: 'More', label: 'More' },
  ].map((t) => ({ ...t, x: Math.round(t.x * K) })),
  sidebarW: Math.round(218 * K), itemH: 50, badgeX: Math.round(190 * K), badgeYs: [Math.round(909 * K), Math.round(961 * K)], badgeR: 14,
  user: { nameX: 87, nameY: 1296, roleY: 1319, avatarX: 43, avatarY: 1315, w: 125, cardY: 1287, cardH: 57, size: 13 },
  logoutY: Math.round(1310 * K), tabY: 1530, tabH: 70, current: 'ClinicalCases',
};
const ROW_TOP = [435, 566, 695, 823, 947, 1071];
const ROW_H = [119, 118, 116, 116, 115, 115];
const THUMB: Record<string, string> = {
  dka: 'icu', stemi: 'heart', 'pulmonary-embolism': 'xray', appendicitis: 'surgery', stroke: 'brain', hypoglycemia: 'elder',
};
const THUMB_SRC: Record<string, number> = {
  icu: require('../../assets/design/case-icu.jpg'),
  heart: require('../../assets/design/case-heart.jpg'),
  xray: require('../../assets/design/case-xray.jpg'),
  surgery: require('../../assets/design/case-surgery.jpg'),
  brain: require('../../assets/design/case-brain.jpg'),
  elder: require('../../assets/design/case-elder.jpg'),
};
const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).replace(/[\s(—,:;-]+$/, '')}…` : s);

function ClinicalCasesScreenDesign({ navigation, route }: ClinicalCasesScreenProps) {
  const [openId, setOpenId] = useState<string | undefined>(route?.params?.caseId);
  if (openId) {
    return (
      <ClinicalCasesFlow
        navigation={navigation}
        route={{ params: { caseId: openId } }}
        onClose={() => setOpenId(undefined)}
      />
    );
  }
  return (
    <DesignCanvas bg={require('../../assets/design/bg-cases.jpg')} designW={800} designH={1600}>
      <CasesBody navigation={navigation} open={setOpenId} />
    </DesignCanvas>
  );
}

function CasesBody({ navigation, open }: { navigation?: Nav; open: (id: string) => void }) {
  const { u } = useDesign();
  const { quizAttempts } = useProgressOptional();
  const { unread } = useShellCounts();
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState('All');
  const [specialty, setSpecialty] = useState('All');
  const levels = useMemo(
    () => ['All', ...Array.from(new Set(CLINICAL_CASES.map((c) => c.level).filter((l): l is number => l !== undefined))).sort((a, b) => a - b).map(String)],
    [],
  );
  const specialties = useMemo(() => ['All', ...clinicalCaseSpecialties()], []);
  const cycle = (list: string[], cur: string) => list[(list.indexOf(cur) + 1) % list.length];
  const pctOf = (c: ClinicalCase) => quizAttempts[clinicalCaseSetId(c.id)]?.pct;
  const completed = CLINICAL_CASES.filter((c) => (pctOf(c) ?? -1) >= PASS_MARK).length;
  const inProgress = CLINICAL_CASES.filter((c) => { const p = pctOf(c); return p !== undefined && p < PASS_MARK; }).length;
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CLINICAL_CASES.filter((c) =>
      (level === 'All' || c.level === Number(level)) &&
      (specialty === 'All' || c.specialty === specialty) &&
      (!q || c.title.toLowerCase().includes(q) || c.summary.toLowerCase().includes(q) || c.specialty.toLowerCase().includes(q)));
  }, [query, level, specialty]);
  const stat = (x: number, n: number) => (
    <DText x={kx(x)} y={kx(309)} w={kx(60)} size={kx(19)} weight="700" color="#2BE3E8">{String(n)}</DText>
  );
  const border = Math.max(1, u(1.4));
  const shown = rows.length;
  return (
    <>
      <DesignShell navigation={navigation as never} cfg={SHELL_08 as never} />
      <Hit x={kx(236)} y={kx(55)} w={kx(40)} h={kx(40)} onPress={() => navigation?.goBack?.()} label="Back" />
      <Hit x={kx(587)} y={kx(55)} w={kx(40)} h={kx(40)} onPress={() => setQuery('')} label="Clear search" />
      <Hit x={kx(636)} y={kx(55)} w={kx(40)} h={kx(40)} onPress={() => { setLevel('All'); setSpecialty('All'); setQuery(''); }} label="Reset filters" />
      <Hit x={kx(679)} y={kx(55)} w={kx(40)} h={kx(40)} onPress={() => navigation?.navigate?.('Notifications')} label="Notifications" />
      {unread > 0 ? (
        <Box x={kx(701)} y={kx(55)} w={kx(14)} h={kx(14)} style={{ borderRadius: 999, backgroundColor: '#E5383B', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: '#fff', fontSize: u(kx(8)), fontWeight: '700' }}>{unread > 9 ? '9+' : String(unread)}</Text>
        </Box>
      ) : null}
      {stat(298, CLINICAL_CASES.length)}
      {stat(428, completed)}
      {stat(560, inProgress)}
      {stat(686, 0)}
      <Hit x={kx(237)} y={kx(373)} w={kx(78)} h={kx(46)} onPress={() => { setLevel('All'); setSpecialty('All'); setQuery(''); }} label="All cases" />
      <Hit x={kx(322)} y={kx(373)} w={kx(120)} h={kx(46)} onPress={() => setLevel(cycle(levels, level))} label="By Level" />
      <DText x={kx(367)} y={kx(388)} w={kx(70)} size={kx(10.8)} weight="500" color="#D7E8F7">{level === 'All' ? 'By Level' : `Level ${level}`}</DText>
      <Hit x={kx(452)} y={kx(373)} w={kx(140)} h={kx(46)} onPress={() => setSpecialty(cycle(specialties, specialty))} label="By Speciality" />
      <DText x={kx(497)} y={kx(388)} w={kx(90)} size={kx(10.8)} weight="500" color="#D7E8F7">{specialty === 'All' ? 'By Speciality' : clip(specialty, 12)}</DText>
      <DInput x={kx(640)} y={kx(386)} w={kx(92)} h={kx(18)} size={kx(11.5)} value={query} onChangeText={setQuery} placeholder="Search cases..." placeholderColor="#2FD6DD" />
      {shown === 0 ? <DText x={kx(260)} y={kx(560)} w={kx(460)} size={kx(14)} color="#BBD3EA" align="center">No cases match.</DText> : null}
      {rows.map((c, i) => {
        const T = ROW_TOP[i];
        const H = ROW_H[i];
        const pct = pctOf(c);
        const done = pct !== undefined && pct >= PASS_MARK;
        const prog = pct !== undefined && pct < PASS_MARK;
        const nQ = c.questions.length;
        const cy = T + H / 2;
        return (
          <React.Fragment key={c.id}>
            <Box x={kx(237)} y={kx(T)} w={kx(503)} h={kx(H)} style={{ borderRadius: u(kx(15)), borderWidth: border, borderColor: 'rgba(40,160,215,0.5)', backgroundColor: 'rgba(2,34,62,0.92)' }} />
            <Box x={kx(248)} y={kx(T + 11)} w={kx(92)} h={kx(H - 22)} style={{ borderRadius: u(kx(11)), borderWidth: Math.max(1, u(1.6)), borderColor: 'rgba(40,200,230,0.8)', overflow: 'hidden' }}>
              <Image source={THUMB_SRC[THUMB[c.id] ?? 'icu']} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
            </Box>
            <DText x={kx(355)} y={kx(T + 12)} w={kx(250)} size={kx(12.4)} weight="500" color={TEAL}>
              {c.level !== undefined ? `Level ${c.level}  •  ${clip(c.specialty, 24)}` : clip(c.specialty, 30)}
            </DText>
            <DText x={kx(355)} y={kx(T + 32)} w={kx(268)} size={kx(15.6)} weight="700">{clip(c.title, 29)}</DText>
            <DText x={kx(355)} y={kx(T + 55)} w={kx(268)} size={kx(11.8)} lh={kx(15.5)} color="#C9DAEA">{clip(c.summary, 92)}</DText>
            <Ionicons name="clipboard-outline" size={u(kx(17))} color="#DDEBFA" style={{ position: 'absolute', left: u(kx(355)), top: u(kx(T + 91)) }} />
            <DText x={kx(376)} y={kx(T + 93)} w={kx(90)} size={kx(11.8)} color="#DDEBFA">{`${nQ} questions`}</DText>
            <Ionicons name="document-text-outline" size={u(kx(17))} color="#DDEBFA" style={{ position: 'absolute', left: u(kx(468)), top: u(kx(T + 91)) }} />
            <DText x={kx(490)} y={kx(T + 93)} w={kx(80)} size={kx(11.8)} color="#DDEBFA">Case Study</DText>
            {done || prog ? (
              <>
                <Box x={kx(630)} y={kx(T + 14)} w={kx(90)} h={kx(25)} style={{ borderRadius: 999, borderWidth: border, borderColor: done ? '#18C982' : '#33B8E8', backgroundColor: done ? 'rgba(20,150,100,0.45)' : 'rgba(10,50,90,0.4)', flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                  <Ionicons name={done ? 'checkmark-circle' : 'time-outline'} size={u(kx(15))} color={done ? '#19E6A0' : '#33B8E8'} />
                  <Text style={{ color: done ? '#E9FFF6' : '#BFE6FF', fontSize: u(kx(11)), fontWeight: '500', marginLeft: u(kx(4)) }}>{done ? 'Completed' : 'In Progress'}</Text>
                </Box>
                <Box x={kx(661)} y={kx(T + 45)} w={kx(48)} h={kx(48)}>
                  <DesignRing progress={(pct ?? 0) / 100} size={u(kx(48))} thickness={u(kx(5))} color={done ? '#19D68A' : '#19D8F2'} track="rgba(70,110,140,0.35)">
                    <Text style={{ color: '#fff', fontSize: u(kx(13)), fontWeight: '700' }}>{`${pct}%`}</Text>
                  </DesignRing>
                </Box>
                <DText x={kx(620)} y={kx(T + 95)} w={kx(130)} size={kx(10.5)} color={done ? '#19D68A' : '#6FA6C8'} align="center">{done ? 'Your Score' : 'Your Progress'}</DText>
              </>
            ) : (
              <Box x={kx(640)} y={kx(cy - 14)} w={kx(74)} h={kx(28)} style={{ borderRadius: 999, backgroundColor: '#1BDDD5', alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: '#03223A', fontSize: u(kx(12.5)), fontWeight: '800' }}>Start  →</Text>
              </Box>
            )}
            <Box x={kx(719)} y={kx(cy - 12)} w={kx(14)} h={kx(24)} style={{ alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#2FC4E8', fontSize: u(kx(20)) }}>›</Text>
            </Box>
            <Hit x={kx(237)} y={kx(T)} w={kx(503)} h={kx(H)} onPress={() => open(c.id)} label={`Case ${c.title}`} />
          </React.Fragment>
        );
      })}
      <Box x={kx(340)} y={kx(1409)} w={kx(24)} h={kx(24)} style={{ borderRadius: 999, backgroundColor: '#1BDDD5', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: '#03223A', fontSize: u(kx(12)), fontWeight: '700' }}>1</Text>
      </Box>
      <DText x={kx(620)} y={kx(1414)} w={kx(116)} size={kx(10.5)} color="#7FB0D0" align="right">
        {shown === 0 ? `Showing 0 of ${CLINICAL_CASES.length}` : `Showing 1 - ${shown} of ${CLINICAL_CASES.length}`}
      </DText>
    </>
  );
}


export default function ClinicalCasesScreen({ navigation, route }: ClinicalCasesScreenProps) {
  return (
    <DetailFrame title="Clinical Cases" navigation={navigation} current="ClinicalCases">
      <ClinicalCasesFlow navigation={navigation} route={route} />
    </DetailFrame>
  );
}
