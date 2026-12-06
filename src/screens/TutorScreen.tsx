/**
 * NurseVerse V4 — AI tutor.
 *
 * One place to ask about anything in the platform. The answer always comes from
 * NurseVerse's own content: the retriever finds the passages first, a specialist
 * profile shapes the instructions, and the answer carries the lesson or question
 * ids it was built from. With no model key configured the engine still answers,
 * by quoting those passages, and says so instead of pretending a model spoke.
 *
 * This is education, not clinical advice for a real patient, and nothing here
 * can approve content: clinical text stays marked until a clinician reviews it.
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { RootStackParamList } from '../navigation/types';
import ScreenShell from '../components/ScreenShell';
import { Glass, UI } from '../ui/kit2';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles, cyanAlpha, whiteAlpha } from '../theme';
import { AGENTS, agentById } from '../ai/agents';
import type { AgentId } from '../ai/agents';
import { askTutor } from '../ai/tutor';
import { planFor } from '../ai/orchestrator';
import type { OrchestratorPlan, OrchestratorStep } from '../ai/orchestrator';
import { allStates } from '../engine/evidence';
import type { CompetencyEvidenceState } from '../engine/evidence';
import { loadEvidence } from '../state/evidence';
import type { AiAnswer } from '../ai/types';
import { isAiConfigured } from '../ai/config';
import { LESSON_INDEX } from '../data/catalog-index';
import { competencyProfile, weakestCompetency } from '../engine/competency';
import { useProgressOptional } from '../state/ProgressContext';

type TutorScreenProps = {
  navigation?: NativeStackScreenProps<RootStackParamList, 'Tutor'>['navigation'];
  route?: NativeStackScreenProps<RootStackParamList, 'Tutor'>['route'];
};

type Message = {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  answer?: AiAnswer;
  plan?: OrchestratorPlan;
};

const SUGGESTIONS = [
  'Explain the first-line management of status epilepticus',
  'What are the rights of medication administration?',
  'How do I prioritise two deteriorating patients?',
];

export default function TutorScreen({ navigation, route }: TutorScreenProps) {
  const { completedLessonIds, quizAttempts } = useProgressOptional();
  const [agentId, setAgentId] = useState<AgentId | undefined>(route?.params?.agentId as AgentId | undefined);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const [states, setStates] = useState<CompetencyEvidenceState[]>([]);
  const scroll = useRef<ScrollView | null>(null);
  const agent = agentById(agentId);
  const configured = isAiConfigured();

  const weakest = useMemo(() => {
    const profile = competencyProfile({ completedLessonIds, quizAttempts });
    return weakestCompetency(profile);
  }, [completedLessonIds, quizAttempts]);

  useEffect(() => {
    void loadEvidence().then((records) => setStates(allStates(records)));
  }, []);

  const openStep = (step: OrchestratorStep) => {
    if (!step.id) return;
    if (step.kind === 'lesson') navigation?.navigate('LessonDetail', { lessonId: step.id });
    else if (step.kind === 'practice' || step.kind === 'reassess') navigation?.navigate('QuizRunner', { setId: step.id });
    else if (step.kind === 'skill') navigation?.navigate('SkillsLab', { skillId: step.id });
    else if (step.kind === 'simulation') navigation?.navigate('VirtualPatient', { scenarioId: step.id });
  };

  const send = async (text: string) => {
    const question = text.trim();
    if (question.length === 0 || busy) return;
    setBusy(true);
    setDraft('');
    const plan = planFor(question, { states });
    const userMessage: Message = { id: `u-${Date.now()}`, role: 'user', text: question };
    setMessages((prev) => [...prev, userMessage]);
    try {
      const answer = await askTutor(question, { agentId });
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: 'assistant', text: answer.text, answer, plan },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: 'Something went wrong while searching the content. Try again in a moment.',
        },
      ]);
    }
    setBusy(false);
    setTimeout(() => scroll.current?.scrollToEnd({ animated: true }), 60);
  };

  const openCitation = (id: string, kind: string) => {
    if (kind !== 'lesson') return;
    if (!LESSON_INDEX.some((lesson) => lesson.id === id)) return;
    navigation?.navigate('LessonDetail', { lessonId: id });
  };

  return (
    <ScreenShell
      title="AI tutor"
      subtitle={configured ? 'Answers from NurseVerse content' : 'Quoting NurseVerse content (no model key)'}
      showBack
      onBack={() => navigation?.goBack()}
    >
      <ScrollView
        ref={scroll}
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {AGENTS.map((item) => {
            const on = agent.id === item.id;
            return (
              <Pressable
                key={item.id}
                onPress={() => setAgentId(item.id)}
                accessibilityRole="button"
                accessibilityLabel={`${item.title} agent`}
                style={[styles.chip, on && styles.chipOn]}
              >
                <Ionicons name={item.icon as never} size={15} color={on ? COLORS.cyan : UI.muted} />
                <Text style={[styles.chipText, on && styles.chipTextOn]}>{item.title}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <Glass style={styles.card}>
          <Text style={styles.cardTitle}>{agent.title}</Text>
          <Text style={styles.cardSub}>{agent.blurb}</Text>
          <Text style={styles.cardNote}>
            {configured
              ? 'A free-tier model writes the explanation, but only from the passages retrieved below.'
              : 'No model key is configured, so answers are quotes from the lesson text with their sources. Add a free Groq, OpenRouter or Google AI Studio key to enable written explanations.'}
          </Text>
        </Glass>

        {messages.length === 0 ? (
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>Ask about anything in the curriculum</Text>
            {weakest ? (
              <Text style={styles.cardSub}>
                {`Your weakest proven competency is ${weakest.title} at ${weakest.mastery}%. Ask about it, or open the lesson it points to.`}
              </Text>
            ) : null}
            {SUGGESTIONS.map((suggestion) => (
              <Pressable
                key={suggestion}
                onPress={() => send(suggestion)}
                accessibilityRole="button"
                style={styles.suggestion}
              >
                <Ionicons name="sparkles-outline" size={15} color={COLORS.cyan} />
                <Text style={styles.suggestionText}>{suggestion}</Text>
              </Pressable>
            ))}
          </Glass>
        ) : null}

        {messages.map((message) => (
          <View
            key={message.id}
            style={[styles.bubble, message.role === 'user' ? styles.bubbleUser : styles.bubbleAi]}
          >
            <Text style={message.role === 'user' ? styles.userText : styles.aiText} accessibilityLiveRegion="polite">{message.text}</Text>
            {message.answer?.reviewNotice ? (
              <Text style={styles.reviewRequired}>{`REVIEW REQUIRED · ${message.answer.reviewNotice}`}</Text>
            ) : null}
            {message.answer ? (
              <View style={styles.meta}>
                <Text style={styles.metaText}>
                  {message.answer.fellBack
                    ? `Quoted from NurseVerse content · agent: ${agentById(message.answer.agentId as never).title}`
                    : `${message.answer.provider}${message.answer.model ? ` · ${message.answer.model}` : ''} · agent: ${agentById(message.answer.agentId as never).title}`}
                </Text>
                {message.answer.citations.slice(0, 4).map((citation) => {
                  const label = `${citation.kind === 'lesson' ? 'Lesson' : 'Question'} ${citation.id}${citation.section ? ` · ${citation.section}` : ''}${citation.reviewRequired ? ' · under review' : ''}`;
                  // Only lesson citations open anything; question
                  // citations are plain text, not dead buttons.
                  return citation.kind === 'lesson' ? (
                    <Pressable
                      key={`${message.id}-${citation.id}-${citation.section ?? ''}`}
                      onPress={() => openCitation(citation.id, citation.kind)}
                      accessibilityRole="button"
                      accessibilityLabel={`Open ${label}`}
                      style={styles.citation}
                    >
                      <Text style={styles.citationText}>{label}</Text>
                    </Pressable>
                  ) : (
                    <View
                      key={`${message.id}-${citation.id}-${citation.section ?? ''}`}
                      style={styles.citation}
                    >
                      <Text style={styles.citationText}>{label}</Text>
                    </View>
                  );
                })}
                {message.answer.citations.length === 0 ? (
                  <Text style={styles.metaText}>
                    No matching content was found, so there is nothing to ground an answer in.
                  </Text>
                ) : null}
              </View>
            ) : null}
            {message.plan ? (
              <View style={styles.planCard}>
                <Text style={styles.planTitle}>
                  {`Plan · ${agentById(message.plan.primaryAgent).title}${
                    message.plan.supportingAgents.length
                      ? ` + ${message.plan.supportingAgents.map((id) => agentById(id).title).join(' + ')}`
                      : ''
                  }`}
                </Text>
                <Text style={styles.planReason}>{message.plan.reason}</Text>
                {message.plan.steps.map((step, index) => {
                  const actionable = Boolean(step.id) && step.kind !== 'answer';
                  const inner = (
                    <>
                      <Text style={styles.planStepIndex}>{index + 1}</Text>
                      <Text style={styles.planStepText}>{step.label}</Text>
                    </>
                  );
                  return actionable ? (
                    <Pressable
                      key={`${message.id}-step-${index}`}
                      onPress={() => openStep(step)}
                      accessibilityRole="button"
                      accessibilityLabel={`${step.kind}: ${step.label}`}
                      style={styles.planStep}
                    >
                      {inner}
                    </Pressable>
                  ) : (
                    <View key={`${message.id}-step-${index}`} style={styles.planStep}>
                      {inner}
                    </View>
                  );
                })}
              </View>
            ) : null}
          </View>
        ))}

        {busy ? <Text style={styles.busy}>Searching NurseVerse content…</Text> : null}

        <Text style={styles.footnote}>
          Educational use only. Answers are limited to NurseVerse content and never replace local
          policy, supervision or clinical advice for a real patient.
        </Text>
      </ScrollView>

      <View style={styles.composer}>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          placeholder="Ask a question…"
          placeholderTextColor={UI.muted}
          style={styles.input}
          onSubmitEditing={() => send(draft)}
          accessibilityLabel="Your question"
          multiline
        />
        <Pressable
          onPress={() => send(draft)}
          disabled={busy || draft.trim().length === 0}
          accessibilityRole="button"
          accessibilityLabel="Send question"
          style={[styles.send, (busy || draft.trim().length === 0) && styles.sendOff]} accessibilityState={{ disabled: !!(busy || draft.trim().length === 0) }}>
          <Ionicons name="send" size={18} color={COLORS.onCyan} />
        </Pressable>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  planCard: {
    marginTop: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: cyanAlpha(0.18),
    gap: 4,
  },
  planTitle: { color: COLORS.cyan, fontSize: FONT_SIZE.xs, fontWeight: '800', letterSpacing: 0.3 },
  planReason: { color: COLORS.muted, fontSize: FONT_SIZE.xs, lineHeight: 16 },
  planStep: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 4 },
  planStepIndex: { color: COLORS.mutedDark, fontSize: FONT_SIZE.xs, width: 12 },
  planStepText: { color: COLORS.text, fontSize: FONT_SIZE.xs, flex: 1 },
  scroll: { padding: SPACING.md, paddingBottom: 140, gap: 10 },
  chips: { gap: 8, paddingVertical: 4 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 99,
    borderWidth: 1,
    borderColor: COLORS.glass3,
  },
  chipOn: { borderColor: COLORS.cyan, backgroundColor: COLORS.cyanDim },
  chipText: { color: UI.muted, fontSize: 12, fontWeight: '700' },
  chipTextOn: { color: COLORS.cyan },
  card: { padding: 14, gap: 8 },
  cardTitle: { color: UI.text, fontSize: 14.5, fontWeight: '800' },
  cardSub: { color: UI.muted, fontSize: 12.5, lineHeight: 18 },
  cardNote: { color: UI.muted, fontSize: 11.5, lineHeight: 16 },
  suggestion: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 10,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: whiteAlpha(0.08),
  },
  suggestionText: { color: UI.text, fontSize: 12.5, flex: 1 },
  bubble: { padding: 12, borderRadius: RADIUS.lg, gap: 8, maxWidth: '94%' },
  bubbleUser: { alignSelf: 'flex-end', backgroundColor: cyanAlpha(0.14) },
  bubbleAi: { alignSelf: 'flex-start', backgroundColor: COLORS.glass1 },
  userText: { color: UI.text, fontSize: 13.5, lineHeight: 19 },
  aiText: { color: UI.text, fontSize: 13.5, lineHeight: 20 },
  meta: { gap: 4, borderTopWidth: 1, borderTopColor: whiteAlpha(0.08), paddingTop: 8 },
  metaText: { color: UI.muted, fontSize: 11 },
  reviewRequired: { color: COLORS.warning, fontSize: 11.5, fontWeight: '700', lineHeight: 16, marginTop: 6 },
  citation: { paddingVertical: 2 },
  citationText: { color: COLORS.cyan, fontSize: 11.5, fontWeight: '700' },
  busy: { color: COLORS.cyan, fontSize: 12.5, fontWeight: '700' },
  footnote: { color: UI.muted, fontSize: 11, lineHeight: 16 },
  composer: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 14,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  input: {
    flex: 1,
    minHeight: 44,
    maxHeight: 110,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.glass3,
    color: UI.text,
    fontSize: 13.5,
  },
  send: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.cyan,
  },
  sendOff: { opacity: 0.4 },
});
