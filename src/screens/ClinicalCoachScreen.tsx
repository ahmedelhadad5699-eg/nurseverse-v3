/**
 * Clinical Coach — Phase 7B.
 *
 * What the learner should work on next, and why. Everything on this screen is
 * derived from the evidence store: the patterns, the gap classification, the
 * strengths and the plan. There is no canned advice and no invented content —
 * every step in the plan points at a real lesson, question set, skill or case,
 * and tapping it opens that item.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import ScreenShell from '../components/ScreenShell';
import Button from '../components/Button';
import { Glass } from '../ui/kit2';
import { COLORS, FONT_SIZE, RADIUS, SPACING, TOUCH } from '../theme';
import { loadEvidence } from '../state/evidence';
import type { EvidenceRecord } from '../engine/evidence';
import {
  analyseEvidence,
  coachMessage,
  GAP_LABELS,
  remediationPlan,
  type PlanStep,
} from '../engine/coach';
import { remediationPath } from '../data/graph';
import { SKILLS } from '../data/skills';
import { useProgressOptional } from '../state/ProgressContext';
import { competenciesForSet, COMPETENCIES, type CompetencyId } from '../engine/competency';
import {
  buildRemediationPlan,
  evaluateRemediationExit,
  ERROR_TYPE_LABELS,
  type RemediationContentRef,
  type RemediationOutcome,
  type RemediationPlan,
  type RemediationTopic,
} from '../engine/remediation';
import { markedStepCount, type RemediationExitSnapshot } from '../engine/remediationProgress';
import {
  estimateAllTopics,
  rankNextBestActions,
  MASTERY_LEVEL_LABELS,
  type TopicAttempt,
  type TopicMasteryState,
  type NextBestAction,
} from '../engine/masteryLoop';
import { rerunDueList, type RerunDueItem } from '../engine/simRerun';
import { SCENARIOS } from '../data/scenarios';
import { buildDueQueue, type DueItem, type DueQueue } from '../engine/dueQueue';
import { learningAnalytics, type LearningAnalytics } from '../engine/learningAnalytics';

type Props = {
  navigation?: NativeStackScreenProps<RootStackParamList, 'ClinicalCoach'>['navigation'];
};

/**
 * Exit inputs measurable from the stores this screen already holds: due
 * Smart Review count, evidence mastery, and the latest attempt on the
 * retest set — the last only when confidence was rated, because without
 * ratings confident errors are unknown, not zero. Spaced-recheck streak
 * and failed-retest count are not derivable here, so a previously saved
 * snapshot's values are carried over and otherwise stay unmeasured.
 */
function currentExitOutcome(
  topic: RemediationTopic,
  quizAttempts: ReturnType<typeof useProgressOptional>['quizAttempts'],
  saved: RemediationExitSnapshot | undefined,
): RemediationOutcome {
  const outcome: RemediationOutcome = { dueReviewRemaining: topic.reviewDue };
  if (topic.mastery !== null) outcome.masteryAfterPct = topic.mastery;
  if (saved?.spacedRechecksPassed !== undefined)
    outcome.spacedRechecksPassed = saved.spacedRechecksPassed;
  if (saved?.failedRetests !== undefined) outcome.failedRetests = saved.failedRetests;
  const retestTarget = topic.steps.find((step) => step.kind === 'retest')?.target;
  const attempt = retestTarget?.kind === 'question-set' ? quizAttempts[retestTarget.id] : undefined;
  if (attempt?.confidenceByQuestionId && Object.keys(attempt.confidenceByQuestionId).length > 0) {
    outcome.retest = {
      pct: attempt.pct,
      totalQuestions: attempt.total,
      confidentErrors: attempt.wrongQuestionIds.filter(
        (id) => attempt.confidenceByQuestionId?.[id] === 'sure',
      ).length,
    };
  }
  return outcome;
}

const KIND_LABEL: Record<PlanStep['kind'], string> = {
  lesson: 'Lesson',
  practice: 'Question practice',
  skill: 'Skills lab',
  simulation: 'Simulation',
  reassess: 'Reassess',
};

export default function ClinicalCoachScreen({ navigation }: Props) {
  const [records, setRecords] = useState<EvidenceRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    setRecords(await loadEvidence());
    setLoading(false);
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const progress = useProgressOptional();
  const analysis = useMemo(() => analyseEvidence(records), [records]);
  const [remediation, setRemediation] = useState<RemediationPlan | null>(null);
  const [mastery, setMastery] = useState<{
    states: TopicMasteryState[];
    actions: NextBestAction[];
  }>({ states: [], actions: [] });
  const [simDue, setSimDue] = useState<RerunDueItem[]>([]);
  const [dueQueue, setDueQueue] = useState<DueQueue | null>(null);
  const [analytics, setAnalytics] = useState<LearningAnalytics | null>(null);
  useEffect(() => {
    let alive = true;
    void (async () => {
      if (!alive) return;
      const ratedAnswers: {
        questionId: string;
        setId: string;
        confidence: NonNullable<
          import('../state/ProgressContext').QuizAttempt['confidenceByQuestionId']
        >[string];
        correct: boolean;
      }[] = [];
      const setCompetency: Record<string, CompetencyId> = {};
      const attempts: TopicAttempt[] = [];
      for (const attempt of Object.values(progress.quizAttempts)) {
        const comp = competenciesForSet(attempt.setId)[0];
        if (comp) setCompetency[attempt.setId] = comp;
        for (const [questionId, confidence] of Object.entries(
          attempt.confidenceByQuestionId ?? {},
        )) {
          ratedAnswers.push({
            questionId,
            setId: attempt.setId,
            confidence,
            correct: !attempt.wrongQuestionIds.includes(questionId),
          });
        }
        if (comp) {
          for (const questionId of attempt.questionIds ?? []) {
            attempts.push({
              topicId: comp,
              questionId,
              correct: !attempt.wrongQuestionIds.includes(questionId),
              confidence: attempt.confidenceByQuestionId?.[questionId] ?? null,
              atISO: attempt.dateISO,
            });
          }
        }
      }
      setRemediation(
        buildRemediationPlan({
          evidence: records,
          ratedAnswers,
          reviewItems: progress.reviewItems,
          setCompetency,
          contentFor: (id) => remediationPath(id),
        }),
      );
      const states = estimateAllTopics(
        attempts,
        new Date().toISOString(),
        COMPETENCIES.map((c) => c.id),
      ).filter((st) => st.attempts > 0);
      setMastery({
        states,
        actions: rankNextBestActions(states, new Date().toISOString(), { limit: 3 }),
      });
      setSimDue(rerunDueList(progress.simulationProgress, new Date().toISOString()));
      setDueQueue(
        buildDueQueue(
          {
            reviewItems: progress.reviewItems,
            cardReviews: progress.cardReviews,
            simulationProgress: progress.simulationProgress,
            ratedAnswers,
            evidence: records,
          },
          { today: new Date().toISOString().slice(0, 10), limit: 8 },
        ),
      );
      const observations = Object.values(progress.quizAttempts).flatMap((attempt) =>
        (attempt.questionIds ?? []).map((questionId) => ({
          questionId,
          topicId: competenciesForSet(attempt.setId)[0],
          correct: !attempt.wrongQuestionIds.includes(questionId),
          confidence: attempt.confidenceByQuestionId?.[questionId],
          atISO: attempt.dateISO,
        })),
      );
      setAnalytics(learningAnalytics(observations));
    })();
    return () => {
      alive = false;
    };
  }, [
    records,
    progress.quizAttempts,
    progress.reviewItems,
    progress.cardReviews,
    progress.simulationProgress,
  ]);
  const openRef = (ref: RemediationContentRef | null) => {
    if (!ref) return;
    if (ref.kind === 'lesson') navigation?.navigate('LessonDetail', { lessonId: ref.id });
    else if (ref.kind === 'question-set') navigation?.navigate('QuizRunner', { setId: ref.id });
    else if (ref.kind === 'skill') navigation?.navigate('SkillsLab', { skillId: ref.id });
    else navigation?.navigate('VirtualPatient', { scenarioId: ref.id });
  };
  const plan = useMemo(
    () => remediationPlan(analysis, (competencyId) => remediationPath(competencyId)),
    [analysis],
  );
  const mode = coachMessage('study', analysis);

  const open = (step: PlanStep) => {
    if (!step.id) return;
    if (step.kind === 'lesson') navigation?.navigate('LessonDetail', { lessonId: step.id });
    else if (step.kind === 'practice' || step.kind === 'reassess')
      navigation?.navigate('QuizRunner', { setId: step.id });
    else if (step.kind === 'skill') navigation?.navigate('SkillsLab', { skillId: step.id });
    else if (step.kind === 'simulation')
      navigation?.navigate('VirtualPatient', { scenarioId: step.id });
  };

  const openSkillOrCase = (id: string) => {
    if (SKILLS.some((skill) => skill.id === id)) navigation?.navigate('SkillsLab', { skillId: id });
    else if (SCENARIOS.some((scenario) => scenario.id === id))
      navigation?.navigate('VirtualPatient', { scenarioId: id });
  };

  const openDue = (item: DueItem) => {
    if (item.kind === 'question' && item.parentId)
      navigation?.navigate('QuizRunner', { setId: item.parentId });
    else if (item.kind === 'flashcard' && item.parentId)
      navigation?.navigate('FlashcardDeck', { deckId: item.parentId, reviewOnly: true });
    else if (item.kind === 'flashcard') navigation?.navigate('Review');
    else if (item.kind === 'simulation')
      navigation?.navigate('SimulationLab', { simId: item.sourceId });
    else if (item.kind === 'lesson')
      navigation?.navigate('LessonDetail', { lessonId: item.sourceId });
  };

  return (
    <ScreenShell title="Clinical coach" showBack onBack={() => navigation?.goBack()}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Glass style={styles.card}>
          <Text style={styles.cardTitle}>{'What your evidence says'}</Text>
          <Text style={styles.cardSub}>{loading ? 'Reading your evidence…' : mode.text}</Text>
          <Text style={styles.note}>
            {`${records.length} recorded ${records.length === 1 ? 'result' : 'results'} on this device. The coach reads only what you have actually done: questions, skills, simulations and shifts.`}
          </Text>
          <Button
            variant="secondary"
            size="sm"
            style={{ alignSelf: 'flex-start' }}
            label="Refresh"
            onPress={() => void refresh()}
          />
        </Glass>

        {dueQueue ? (
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>{'Due now — one queue'}</Text>
            <Text style={styles.note}>{'قائمة واحدة لكل ما يستحق المراجعة الآن'}</Text>
            {dueQueue.items.length === 0 ? (
              <Text style={styles.note}>
                {dueQueue.summary.nextDueDay
                  ? `Nothing due today. Next review: ${dueQueue.summary.nextDueDay}.`
                  : 'Nothing due yet — reviews appear here from your real attempts, cards and simulations.'}
              </Text>
            ) : (
              dueQueue.items.map((item) => (
                <Pressable
                  key={item.id}
                  onPress={() => openDue(item)}
                  style={styles.step}
                  accessibilityRole="button"
                  accessibilityLabel={`Open due ${item.kindLabel.en}: ${item.label.en}`}
                >
                  <Text
                    style={styles.stepKind}
                  >{`${item.kindLabel.en} · ${item.overdueDays > 0 ? `${item.overdueDays}d overdue` : 'due today'}`}</Text>
                  <Text style={styles.stepLabel}>{item.label.en}</Text>
                  <Text style={styles.note}>{item.reasons[0]?.en ?? ''}</Text>
                  <Text style={styles.note}>{item.reasons[0]?.ar ?? ''}</Text>
                </Pressable>
              ))
            )}
          </Glass>
        ) : null}

        {analytics ? (
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>{analytics.readiness.labelEn}</Text>
            <Text style={styles.note}>{analytics.readiness.labelAr}</Text>
            <Text style={styles.cardSub}>
              {analytics.readiness.readinessPct === null
                ? analytics.readiness.explanationEn
                : `${analytics.readiness.readinessPct}% observed accuracy${analytics.readiness.interval ? ` · likely range ${analytics.readiness.interval.lowPct}–${analytics.readiness.interval.highPct}%` : ''}`}
            </Text>
            <Text style={styles.note}>{analytics.readiness.explanationAr}</Text>
            <Text style={styles.note}>{analytics.disclaimerEn}</Text>
            <Text style={styles.note}>{analytics.disclaimerAr}</Text>
          </Glass>
        ) : null}

        {analysis.patterns.length > 0 ? (
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>{`Needs work — ${analysis.patterns.length}`}</Text>
            {analysis.patterns.map((pattern) => (
              <View key={pattern.competencyId} style={styles.row}>
                <Text style={styles.rowTitle}>{pattern.title}</Text>
                <Text style={styles.badge}>{GAP_LABELS[pattern.kind]}</Text>
                <Text style={styles.note}>{pattern.detail}</Text>
                {pattern.recurring ? (
                  <Text style={styles.warn}>
                    {'Recurring: the same activity produced this more than once.'}
                  </Text>
                ) : null}
              </View>
            ))}
          </Glass>
        ) : null}

        {plan.length > 0 ? (
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>{'Your plan'}</Text>
            <Text style={styles.cardSub}>
              {
                'Performance → weakness → lesson → practice → skill → simulation → reassess. Each step opens the real item.'
              }
            </Text>
            {plan.map((step) => (
              <Pressable
                key={`${step.kind}-${step.id ?? step.label}`}
                onPress={() => open(step)}
                style={styles.step}
                accessibilityRole="button"
              >
                <Text style={styles.stepKind}>{KIND_LABEL[step.kind]}</Text>
                <Text style={styles.stepLabel}>{step.label}</Text>
                <Text style={styles.note}>{step.why}</Text>
              </Pressable>
            ))}
          </Glass>
        ) : null}

        {analysis.strengths.length > 0 ? (
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>{'Holding up'}</Text>
            {analysis.strengths.map((strength) => (
              <Text
                key={strength.competencyId}
                style={styles.note}
              >{`• ${strength.title} — ${strength.score}%`}</Text>
            ))}
            <Text style={styles.note}>
              {
                'A strength is only current while the evidence is: the score fades on a 30-day half-life, so one practice set keeps it honest.'
              }
            </Text>
          </Glass>
        ) : null}

        {remediation && remediation.topics.length > 0 ? (
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>{'Remediation loop'}</Text>
            <Text style={styles.cardSub}>{remediation.summaryEn}</Text>
            <Text style={styles.note}>{remediation.summaryAr}</Text>
            {remediation.topics.map((topic) => {
              const saved = progress.remediationProgress[topic.competencyId];
              const marked = markedStepCount(saved);
              const exitOutcome = currentExitOutcome(
                topic,
                progress.quizAttempts,
                saved?.exitSnapshot,
              );
              const exitCheck = evaluateRemediationExit(topic, saved?.exitSnapshot ?? exitOutcome);
              return (
                <View key={topic.competencyId} style={styles.row}>
                  <Text
                    style={styles.rowTitle}
                  >{`${topic.title} — ${ERROR_TYPE_LABELS[topic.errorType].en}`}</Text>
                  <Text style={styles.note}>{ERROR_TYPE_LABELS[topic.errorType].ar}</Text>
                  <Text
                    style={styles.note}
                  >{`Saved on this device: ${marked} of ${topic.steps.length} steps marked done by you. A mark is your word, not verified completion — exit is judged only from measured evidence below.`}</Text>
                  <Text style={styles.note}>
                    {
                      'محفوظ على هذا الجهاز: الخطوات المُعلَّمة بكلمتك أنت، وليست إتماماً مُتحققاً منه — الخروج يُحكم عليه من الدليل المقاس فقط.'
                    }
                  </Text>
                  {topic.steps.map((step) => {
                    const mark = saved?.steps[step.kind];
                    return (
                      <View key={step.order} style={styles.step}>
                        <Pressable
                          disabled={!step.target}
                          onPress={() => openRef(step.target)}
                          accessibilityRole="button"
                          accessibilityLabel={`Open step ${step.order}: ${step.titleEn}`}
                        >
                          <Text style={styles.stepKind}>{`${step.order}. ${step.titleEn}`}</Text>
                          <Text style={styles.stepLabel}>{step.instructionEn}</Text>
                          <Text style={styles.note}>{step.instructionAr}</Text>
                          <Text style={styles.note}>{step.completionEn}</Text>
                        </Pressable>
                        <Text style={mark ? styles.badge : styles.note}>
                          {mark
                            ? `Marked done by you on ${mark.completedAtISO.slice(0, 10)} (not verified)`
                            : 'Not marked yet'}
                        </Text>
                        <Button
                          variant="secondary"
                          size="sm"
                          style={{ alignSelf: 'flex-start' }}
                          label={mark ? 'Unmark' : 'Mark done'}
                          accessibilityLabel={
                            mark
                              ? `Unmark step ${step.order}: ${step.titleEn}`
                              : `Mark step ${step.order} done: ${step.titleEn}`
                          }
                          onPress={() =>
                            progress.markRemediationStep(topic.competencyId, step.kind, !mark)
                          }
                        />
                      </View>
                    );
                  })}
                  <Text
                    style={styles.note}
                  >{`Spaced rechecks: ${topic.spacedRechecks.map((r) => `+${r.afterDays}d`).join(' · ')} — pass ${topic.spacedRechecks[0]?.passThresholdPct ?? 80}% with zero confident errors.`}</Text>
                  <Text style={styles.note}>
                    {`Exit check ${saved?.exitSnapshot ? `saved ${saved.exitSnapshot.recordedAtISO.slice(0, 10)}` : 'from current evidence (not saved yet)'}: ${exitCheck.en}`}
                  </Text>
                  <Text style={styles.note}>{exitCheck.ar}</Text>
                  {exitCheck.unmeasured.length > 0 ? (
                    <Text
                      style={styles.warn}
                    >{`Not measured yet, so exit is blocked: ${exitCheck.unmeasured.join(', ')}.`}</Text>
                  ) : null}
                  <Button
                    variant="secondary"
                    size="sm"
                    style={{ alignSelf: 'flex-start' }}
                    label="Save exit check from current evidence"
                    accessibilityLabel={`Save exit check for ${topic.title} from current evidence`}
                    onPress={() =>
                      progress.recordRemediationExitSnapshot(topic.competencyId, exitOutcome)
                    }
                  />
                </View>
              );
            })}
          </Glass>
        ) : null}

        {mastery.states.length > 0 ? (
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>{'Mastery & retention'}</Text>
            <Text style={styles.cardSub}>
              {
                'Mastery needs spaced success on different days — one sitting never proves it. الإتقان يحتاج نجاحاً متباعداً في أيام مختلفة.'
              }
            </Text>
            {mastery.states.map((st) => (
              <View key={st.topicId} style={styles.row}>
                <Text
                  style={styles.rowTitle}
                >{`${COMPETENCIES.find((c) => c.id === st.topicId)?.title ?? st.topicId} — ${MASTERY_LEVEL_LABELS[st.level].en} ${st.estimatePct}%`}</Text>
                <Text style={styles.note}>{MASTERY_LEVEL_LABELS[st.level].ar}</Text>
                {st.missingForNextLevel.length > 0 ? (
                  <Text
                    style={styles.note}
                  >{`Next level needs: ${st.missingForNextLevel.join('; ')}`}</Text>
                ) : null}
                {st.decay.reviewDueDay ? (
                  <Text
                    style={styles.note}
                  >{`Review due ${st.decay.reviewDueDay} before it fades.`}</Text>
                ) : null}
              </View>
            ))}
            {mastery.actions.map((action) => (
              <Text
                key={`${action.topicId}-${action.kind}`}
                style={styles.note}
              >{`• ${action.reasonEn} (${action.dueDay})`}</Text>
            ))}
          </Glass>
        ) : null}

        {simDue.length > 0 ? (
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>{'Simulation re-runs'}</Text>
            <Text style={styles.cardSub}>
              {
                'Spaced re-runs keep emergency decisions current. إعادة المحاكاة المتباعدة تثبّت قرارات الطوارئ.'
              }
            </Text>
            {simDue.map((item) => (
              <Text key={item.scenarioId} style={item.isDue ? styles.warn : styles.note}>
                {`${item.label.en} — ${item.isDue ? `due now (${item.daysOverdue}d overdue)` : `due ${item.dueAtISO.slice(0, 10)}`}`}
              </Text>
            ))}
            <Button
              variant="secondary"
              size="sm"
              style={{ alignSelf: 'flex-start' }}
              label="Open simulations"
              onPress={() => navigation?.navigate('VirtualPatient')}
            />
          </Glass>
        ) : null}

        <Glass style={styles.card}>
          <Text style={styles.cardTitle}>{'After a run'}</Text>
          <Text style={styles.note}>
            {
              'A simulation or a shift ends with a five-part debrief: what happened, why the decision mattered, what risk it created, what to improve, and what to practise next. Coaching stays silent during a timed assessment — an answer mid-exam is a leaked answer.'
            }
          </Text>
          <View style={styles.rowTight}>
            <Button
              variant="secondary"
              size="sm"
              style={{ alignSelf: 'flex-start' }}
              label="Open a virtual patient"
              onPress={() => navigation?.navigate('VirtualPatient')}
            />
            <Button
              variant="secondary"
              size="sm"
              style={{ alignSelf: 'flex-start' }}
              label="Start a shift"
              onPress={() => navigation?.navigate('Hospital')}
            />
          </View>
        </Glass>

        {analysis.focus ? (
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>{'Practice this now'}</Text>
            {remediationPath(analysis.focus.competencyId)
              .filter((node) => node.kind === 'skill' || node.kind === 'scenario')
              .slice(0, 3)
              .map((node) => (
                <Pressable
                  key={node.id}
                  onPress={() => openSkillOrCase(node.id)}
                  style={styles.step}
                  accessibilityRole="button"
                >
                  <Text style={styles.stepKind}>
                    {node.kind === 'skill' ? 'Skills lab' : 'Simulation'}
                  </Text>
                  <Text style={styles.stepLabel}>{node.label}</Text>
                </Pressable>
              ))}
          </Glass>
        ) : null}
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: SPACING.lg, paddingBottom: SPACING.xxxl, gap: SPACING.md },
  card: { padding: SPACING.lg, gap: SPACING.sm },
  cardTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700' },
  cardSub: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 19 },
  note: { color: COLORS.mutedDark, fontSize: FONT_SIZE.xs, lineHeight: 16 },
  warn: { color: COLORS.warning, fontSize: FONT_SIZE.xs, fontWeight: '700', lineHeight: 16 },
  row: { gap: SPACING.xs, paddingVertical: SPACING.sm },
  rowTight: { flexDirection: 'row', gap: SPACING.sm, flexWrap: 'wrap' },
  rowTitle: { color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  badge: { color: COLORS.cyan, fontSize: FONT_SIZE.xs, fontWeight: '700' },
  step: {
    minHeight: TOUCH.min,
    justifyContent: 'center',
    gap: SPACING.xxs,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.sm,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.glass1,
  },
  stepKind: { color: COLORS.cyan, fontSize: FONT_SIZE.xs, fontWeight: '700' },
  stepLabel: { color: COLORS.text, fontSize: FONT_SIZE.sm },
});
