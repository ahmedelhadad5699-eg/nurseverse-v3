/**
 * Generated case player + authoring preview — Phase 7C.
 *
 * One screen, two modes. As a learner you pick a case, a difficulty and a
 * patient seed, then play it: the presentation, the decisions, what each
 * decision did to the patient, and the debrief at the end. As an author you open
 * the same case in preview mode, where the validation panel is shown and nothing
 * is recorded — you can step a template through before anyone reviews it.
 *
 * Nothing here is canned: every patient, every number and every consequence
 * comes from the template through `generateCase` / `resolveDecision`.
 */
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import ScreenShell from '../components/ScreenShell';
import Button from '../components/Button';
import { Glass } from '../ui/kit2';
import { COLORS, FONT_SIZE, RADIUS, SPACING, whiteAlpha, TOUCH } from '../theme';
import { CASE_TEMPLATES } from '../data/caseTemplates';
import {
  DIFFICULTIES,
  advance,
  caseDebrief,
  caseOutcome,
  generateCase,
  initialState,
  resolveDecision,
  validateTemplate,
  type CaseInstance,
  type CaseResolution,
  type CaseState,
  type Difficulty,
} from '../engine/caseFactory';
import { recordEvidence } from '../state/evidence';
import { useProgressOptional } from '../state/ProgressContext';

type ScreenProps = NativeStackScreenProps<RootStackParamList, 'GeneratedCase'>;
type Props = { navigation?: ScreenProps['navigation']; route?: ScreenProps['route'] };

const STATE_LABEL: Record<CaseState['state'], string> = {
  stable: 'Stable',
  improving: 'Improving',
  deteriorating: 'Deteriorating',
  critical: 'Critical',
  recovered: 'Recovered',
};

const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  foundation: 'Foundation',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

export default function GeneratedCaseScreen({ navigation, route }: Props) {
  const params = route?.params ?? {};
  const progress = useProgressOptional();
  const preview = params.preview === true;
  const [templateId, setTemplateId] = useState<string>(params.templateId ?? CASE_TEMPLATES[0].id);
  const [difficulty, setDifficulty] = useState<Difficulty>('intermediate');
  const [seed, setSeed] = useState(1);
  const [instance, setInstance] = useState<CaseInstance | null>(null);
  const [state, setState] = useState<CaseState | null>(null);
  const [last, setLast] = useState<CaseResolution | null>(null);
  const [previous, setPrevious] = useState<CaseState | null>(null);
  const [finished, setFinished] = useState(false);

  const template = CASE_TEMPLATES.find((item) => item.id === templateId) ?? CASE_TEMPLATES[0];
  const issues = useMemo(() => validateTemplate(template), [template]);

  const begin = (nextSeed = seed) => {
    const generated = generateCase(template, { difficulty, seed: nextSeed });
    setInstance(generated);
    setState(initialState(generated));
    setLast(null);
    setPrevious(null);
    setFinished(false);
  };

  const choose = (decisionId: string) => {
    if (!instance || !state) return;
    const resolution = resolveDecision(instance, state, decisionId);
    if (!resolution) return;
    setPrevious(state);
    setState(resolution.state);
    setLast(resolution);
  };

  const wait = () => {
    if (!instance || !state) return;
    setPrevious(state);
    setState(advance(instance, state, 15));
    setLast(null);
  };

  const finish = async () => {
    if (!instance || !state) return;
    setFinished(true);
    if (preview) return;
    const outcome = caseOutcome(instance, state);
    progress?.recordQuizAttempt({
      setId: instance.id,
      score: outcome.correct,
      total: Math.max(1, outcome.total),
      pct: outcome.score,
      dateISO: new Date().toISOString(),
      wrongQuestionIds: [],
    });
    await recordEvidence(
      instance.competencyIds.map((competencyId) => ({
        competencyId,
        source: 'simulation' as const,
        sourceId: instance.id,
        score: outcome.score,
        note: `generated case ${instance.id} (${instance.difficulty}, seed ${instance.seed})`,
      })),
    );
  };

  const outcome = instance && state ? caseOutcome(instance, state) : null;
  const debrief = instance && state ? caseDebrief(instance, state) : null;

  const delta = (fieldId: string, kind: 'vitals' | 'labs') => {
    if (!instance || !state || !previous) return null;
    const before = previous[kind][fieldId];
    const after = state[kind][fieldId];
    if (before === undefined || after === undefined || before === after) return null;
    const diff = Math.round((after - before) * 10) / 10;
    return `${diff > 0 ? '+' : ''}${diff}`;
  };

  return (
    <ScreenShell
      title={preview ? 'Case authoring preview' : 'Generated cases'}
      showBack
      onBack={() => navigation?.goBack()}
    >
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Glass style={styles.card}>
          <Text style={styles.cardTitle}>{'Case'}</Text>
          {CASE_TEMPLATES.map((item) => (
            <Pressable
              key={item.id}
              onPress={() => {
                setTemplateId(item.id);
                setInstance(null);
                setState(null);
                setLast(null);
                setFinished(false);
              }}
              style={[styles.chip, item.id === templateId && styles.chipOn]}
              accessibilityRole="button"
            >
              <Text style={[styles.chipText, item.id === templateId && styles.chipTextOn]}>
                {item.title}
              </Text>
            </Pressable>
          ))}
          <View style={styles.chipRow}>
            {DIFFICULTIES.map((level) => (
              <Pressable
                key={level}
                onPress={() => {
                  setDifficulty(level);
                  setInstance(null);
                  setState(null);
                }}
                style={[styles.chip, level === difficulty && styles.chipOn]}
                accessibilityRole="button"
              >
                <Text style={[styles.chipText, level === difficulty && styles.chipTextOn]}>
                  {DIFFICULTY_LABEL[level]}
                </Text>
              </Pressable>
            ))}
          </View>
          <View style={styles.chipRow}>
            <Text style={styles.note}>{`Patient seed ${seed}`}</Text>
            <Button
              variant="secondary"
              size="sm"
              label="New patient"
              onPress={() => {
                const next = seed + 1;
                setSeed(next);
                begin(next);
              }}
            />
            {!instance ? (
              <Button
                variant="secondary"
                size="sm"
                label={preview ? 'Preview this case' : 'Start case'}
                onPress={() => begin()}
              />
            ) : null}
          </View>
          <Text
            style={styles.note}
          >{`Source: ${template.source.title} · ${template.source.organisation} · v${template.source.version}`}</Text>
          <Text style={styles.warn}>
            {template.source.reviewStatus === 'approved'
              ? 'Reviewed clinical content.'
              : 'DRAFT — no named clinician has reviewed this case. It is for practice only, never for assessment.'}
          </Text>
          {preview ? (
            <View style={styles.block}>
              <Text style={styles.cardTitle}>{'Validation'}</Text>
              {issues.length === 0 ? (
                <Text style={styles.note}>
                  {
                    'No validation issues. It still cannot be published until a named reviewer with credentials signs it.'
                  }
                </Text>
              ) : (
                issues.map((issue) => (
                  <Text
                    key={`${issue.code}-${issue.message}`}
                    style={styles.warn}
                  >{`${issue.code}: ${issue.message}`}</Text>
                ))
              )}
            </View>
          ) : null}
        </Glass>

        {instance && state ? (
          <>
            <Glass style={styles.card}>
              <Text style={styles.cardTitle}>{instance.title}</Text>
              <Text style={styles.note}>
                {`${instance.demographics.age}-year-old ${instance.demographics.sex} · ${instance.demographics.context} · ${DIFFICULTY_LABEL[instance.difficulty]} · seed ${instance.seed}`}
              </Text>
              <Text style={styles.cardSub}>{instance.presentation}</Text>
              <Text style={styles.note}>{`History: ${instance.history.join('; ')}`}</Text>
              <View style={styles.readoutRow}>
                {Object.entries(instance.vitals).map(([id, field]) => {
                  const change = delta(id, 'vitals');
                  return (
                    <Text key={id} style={styles.readout}>
                      {`${field.label} ${state.vitals[id]}${field.unit ? ` ${field.unit}` : ''}${change ? ` (${change})` : ''}`}
                    </Text>
                  );
                })}
                {Object.entries(instance.labs).map(([id, field]) => {
                  const change = delta(id, 'labs');
                  return (
                    <Text key={id} style={styles.readout}>
                      {`${field.label} ${state.labs[id]}${field.unit ? ` ${field.unit}` : ''}${change ? ` (${change})` : ''}`}
                    </Text>
                  );
                })}
              </View>
              <Text style={styles.cardSub}>
                {`${STATE_LABEL[state.state]} · ${state.atMin} min into the case`}
              </Text>
            </Glass>

            {!finished ? (
              <Glass style={styles.card}>
                <Text style={styles.cardTitle}>{'What do you do?'}</Text>
                {instance.decisions
                  .filter((decision) => !state.taken.includes(decision.id))
                  .map((decision) => (
                    <Pressable
                      key={decision.id}
                      onPress={() => choose(decision.id)}
                      style={styles.step}
                      accessibilityRole="button"
                    >
                      <Text style={styles.stepLabel}>{decision.label}</Text>
                    </Pressable>
                  ))}
                <View style={styles.chipRow}>
                  <Button
                    variant="secondary"
                    size="sm"
                    label="Wait 15 minutes and reassess"
                    onPress={wait}
                  />
                  <Button
                    variant="secondary"
                    size="sm"
                    label="End the case"
                    onPress={() => void finish()}
                  />
                </View>
              </Glass>
            ) : null}

            {last ? (
              <Glass style={styles.card}>
                <Text style={styles.cardTitle}>
                  {last.unsafe
                    ? 'Unsafe action'
                    : last.correct
                      ? 'Right decision'
                      : 'Not the right call'}
                </Text>
                <Text style={styles.cardSub}>{last.why}</Text>
                {last.state.findings.slice(previous?.findings.length ?? 0).map((finding) => (
                  <Text key={finding} style={styles.note}>{`Finding: ${finding}`}</Text>
                ))}
                {last.state.risks.slice(previous?.risks.length ?? 0).map((risk) => (
                  <Text key={risk} style={styles.warn}>{`Risk created: ${risk}`}</Text>
                ))}
                {last.state.events.slice(previous?.events.length ?? 0).map((event) => (
                  <Text key={event} style={styles.warn}>{`Event: ${event}`}</Text>
                ))}
                <Text
                  style={styles.cardSub}
                >{`Patient is now ${STATE_LABEL[last.state.state].toLowerCase()} at ${last.state.atMin} minutes.`}</Text>
              </Glass>
            ) : null}

            {finished && debrief && outcome ? (
              <Glass style={styles.card}>
                <Text style={styles.cardTitle}>{'Debrief'}</Text>
                <Text
                  style={styles.cardSub}
                >{`Score ${outcome.score}% · ${outcome.correct} of ${outcome.total} safe decisions · ${outcome.unsafe} unsafe · ended ${STATE_LABEL[outcome.endState].toLowerCase()} at ${outcome.minutes} min`}</Text>
                <Text style={styles.label}>{'What happened'}</Text>
                <Text style={styles.note}>{debrief.whatHappened}</Text>
                <Text style={styles.label}>{'Why it mattered'}</Text>
                <Text style={styles.note}>{debrief.whyItMattered}</Text>
                <Text style={styles.label}>{'Risk created'}</Text>
                <Text style={styles.note}>{debrief.riskCreated}</Text>
                <Text style={styles.label}>{'What to improve'}</Text>
                <Text style={styles.note}>{debrief.improve}</Text>
                <Text style={styles.label}>{'Practise next'}</Text>
                <Text style={styles.note}>{debrief.practiseNext}</Text>
                {preview ? (
                  <Text style={styles.warn}>
                    {'Preview: nothing was recorded to your competency evidence.'}
                  </Text>
                ) : (
                  <Text style={styles.note}>
                    {'Recorded to your competency evidence for this case.'}
                  </Text>
                )}
                <View style={styles.chipRow}>
                  <Button
                    variant="secondary"
                    size="sm"
                    label="Play a new patient"
                    onPress={() => begin(seed + 1)}
                  />
                  <Button
                    variant="secondary"
                    size="sm"
                    label="Open the coach"
                    onPress={() => navigation?.navigate('ClinicalCoach')}
                  />
                </View>
              </Glass>
            ) : null}
          </>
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
  label: { color: COLORS.cyan, fontSize: FONT_SIZE.xs, fontWeight: '700', marginTop: SPACING.xs },
  chipRow: { flexDirection: 'row', gap: SPACING.sm, flexWrap: 'wrap', alignItems: 'center' },
  chip: {
    minHeight: TOUCH.min,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: whiteAlpha(0.16),
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.sm,
  },
  chipOn: { borderColor: COLORS.cyan, backgroundColor: COLORS.cyanDim },
  chipText: { color: COLORS.muted, fontSize: FONT_SIZE.xs, fontWeight: '600' },
  chipTextOn: { color: COLORS.cyan },
  readoutRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  readout: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xs,
    backgroundColor: COLORS.dividerGlass,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  step: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.sm,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.glass1,
  },
  stepLabel: { color: COLORS.text, fontSize: FONT_SIZE.sm },
  block: { gap: SPACING.xs, marginTop: SPACING.sm },
});
