/**
 * NurseVerse V3 — Study Plan pedagogy card.
 *
 * Two evidence-based study methods on the plan screen, computed from
 * the learner's own progress (src/engine/pedagogy.ts):
 * - Adaptive focus: the next best actions in order — due Smart Review
 *   questions, due flashcards, then the weakest attempted quiz set.
 * - Mastery gate: whether the current level's evidence (lessons
 *   completed, quiz sets attempted, quiz average) says "ready to move
 *   on", and exactly what is missing when it does not. Advisory only:
 *   every lesson stays open; the gate never locks content and is not
 *   a certification or pass guarantee.
 *
 * Identity tokens only (navy #04101F / cyan #00E5FF), responsive
 * wrapping layout, labelled controls.
 */

import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Glass, UI } from '../ui/kit2';
import { COLORS, FONT_SIZE, SPACING, RADIUS, TYPE } from '../theme';
import { MASTERY_GATE } from '../engine/pedagogy';
import type { LevelMasteryGate } from '../engine/pedagogy';

export interface StudyPlanPedagogyData {
  /** First level not yet at its mastery gate, or null when all are ready. */
  gate: LevelMasteryGate | null;
  readyLevels: number;
  totalLevels: number;
  /** Missed questions due in Smart Review today (all levels). */
  dueReviewCount: number;
  /** Flashcards due or new today (all decks). */
  dueCardCount: number;
  /** Weakest attempted quiz set below the gate mean, if any. */
  weakestQuiz: { setId: string; title: string; pct: number } | null;
}

export interface StudyPlanPedagogyCardProps {
  data: StudyPlanPedagogyData;
  onReview: () => void;
  onFlashcards: () => void;
  onWeakestQuiz: (setId: string) => void;
}

const GATE_STATUS_LABEL: Record<LevelMasteryGate['status'], string> = {
  'not-started': 'Not started',
  building: 'Building',
  ready: 'Ready',
};

function ActionButton({
  label,
  sub,
  onPress,
}: {
  label: string;
  sub: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${label}. ${sub}`}
      style={{
        flexGrow: 1,
        flexBasis: '47%',
        minHeight: 52,
        borderRadius: RADIUS.md,
        borderWidth: 1,
        borderColor: COLORS.border,
        backgroundColor: COLORS.cyanDim,
        justifyContent: 'center',
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
      }}
    >
      <Text style={{ color: COLORS.cyan, fontSize: FONT_SIZE.md, fontWeight: '800' }}>{label}</Text>
      <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, marginTop: SPACING.xxs }}>{sub}</Text>
    </Pressable>
  );
}

function GateRow({ label, value, met }: { label: string; value: string; met: boolean }) {
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: SPACING.md,
        marginTop: SPACING.sm,
      }}
      accessible
      accessibilityLabel={`${label}: ${value}${met ? ', met' : ', not yet met'}`}
    >
      <Text
        style={{ color: UI.muted, fontSize: FONT_SIZE.sm, lineHeight: 19, flex: 1, minWidth: 0 }}
      >
        {label}
      </Text>
      <Text
        style={{
          color: met ? COLORS.success : COLORS.warning,
          fontSize: FONT_SIZE.sm,
          lineHeight: 19,
          fontWeight: '800',
          flexShrink: 1,
          textAlign: 'right',
        }}
      >
        {`${met ? '✓ ' : ''}${value}`}
      </Text>
    </View>
  );
}

export default function StudyPlanPedagogyCard({
  data,
  onReview,
  onFlashcards,
  onWeakestQuiz,
}: StudyPlanPedagogyCardProps) {
  const { gate, readyLevels, totalLevels, dueReviewCount, dueCardCount, weakestQuiz } = data;
  const hasActions = dueReviewCount > 0 || dueCardCount > 0 || weakestQuiz !== null;

  return (
    <View>
      <Text
        style={{
          color: UI.text,
          fontSize: FONT_SIZE.lg,
          fontWeight: '800',
          marginTop: SPACING.xl,
          marginBottom: SPACING.md,
        }}
        accessibilityRole="header"
      >
        Adaptive focus
      </Text>
      <Glass style={{ padding: SPACING.lg }}>
        <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, lineHeight: 19 }}>
          Ordered from your own results: what is due first, then your weakest quiz.
        </Text>
        {hasActions ? (
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: SPACING.md,
              marginTop: SPACING.md,
            }}
          >
            {dueReviewCount > 0 ? (
              <ActionButton
                label={`Review ${dueReviewCount} due question${dueReviewCount === 1 ? '' : 's'}`}
                sub="Smart Review · interleaved across sets"
                onPress={onReview}
              />
            ) : null}
            {dueCardCount > 0 ? (
              <ActionButton
                label={`${dueCardCount} flashcard${dueCardCount === 1 ? '' : 's'} due or new`}
                sub="Graded recall · Again to Easy"
                onPress={onFlashcards}
              />
            ) : null}
            {weakestQuiz ? (
              <ActionButton
                label="Retake weakest quiz"
                sub={`${weakestQuiz.title} · last attempt ${weakestQuiz.pct}%`}
                onPress={() => onWeakestQuiz(weakestQuiz.setId)}
              />
            ) : null}
          </View>
        ) : (
          <Text
            style={{
              color: UI.text,
              fontSize: FONT_SIZE.sm,
              lineHeight: 20,
              marginTop: SPACING.md,
            }}
          >
            Nothing due and no weak quiz on record. Take a lesson quiz and your focus list builds
            itself from the result.
          </Text>
        )}
      </Glass>

      <Text
        style={{
          color: UI.text,
          fontSize: FONT_SIZE.lg,
          fontWeight: '800',
          marginTop: SPACING.xl,
          marginBottom: SPACING.md,
        }}
        accessibilityRole="header"
      >
        Mastery gate
      </Text>
      <Glass style={{ padding: SPACING.lg }}>
        {gate ? (
          <>
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between', gap: SPACING.md }}
            >
              <Text
                style={{
                  color: UI.text,
                  fontSize: FONT_SIZE.md,
                  lineHeight: 21,
                  fontWeight: '800',
                  flex: 1,
                  minWidth: 0,
                }}
              >
                {`Level ${gate.level} · ${gate.levelName}`}
              </Text>
              <Text
                style={{
                  color: COLORS.cyan,
                  fontSize: FONT_SIZE.sm,
                  lineHeight: 19,
                  fontWeight: '800',
                  flexShrink: 1,
                }}
              >
                {GATE_STATUS_LABEL[gate.status]}
              </Text>
            </View>
            <GateRow
              label={`Lessons completed (gate ${MASTERY_GATE.lessonCompletionPct}%)`}
              value={`${gate.lessonsCompleted}/${gate.lessonsTotal} · ${gate.lessonCompletionPct}%`}
              met={gate.lessonCompletionPct >= MASTERY_GATE.lessonCompletionPct}
            />
            <GateRow
              label={`Quiz sets attempted (gate ${MASTERY_GATE.quizCoveragePct}%)`}
              value={`${gate.quizSetsAttempted}/${gate.quizSetsTotal} · ${gate.quizCoveragePct}%`}
              met={gate.quizSetsTotal === 0 || gate.quizCoveragePct >= MASTERY_GATE.quizCoveragePct}
            />
            <GateRow
              label={`Quiz average, last attempts (gate ${MASTERY_GATE.quizMeanPct}%)`}
              value={gate.quizMeanPct === null ? 'no attempts yet' : `${gate.quizMeanPct}%`}
              met={gate.quizMeanPct !== null && gate.quizMeanPct >= MASTERY_GATE.quizMeanPct}
            />
            {gate.dueReviewCount > 0 ? (
              <Text
                style={{
                  color: COLORS.warning,
                  fontSize: FONT_SIZE.sm,
                  lineHeight: 18,
                  marginTop: SPACING.sm,
                }}
              >
                {`${gate.dueReviewCount} missed question${gate.dueReviewCount === 1 ? '' : 's'} from this level ${gate.dueReviewCount === 1 ? 'is' : 'are'} due in Smart Review.`}
              </Text>
            ) : null}
            {gate.missing.map((line, i) => (
              <View key={line} style={{ marginTop: SPACING.sm }}>
                <Text
                  style={{ color: UI.text, fontSize: FONT_SIZE.sm, lineHeight: 19 }}
                >{`• ${line}`}</Text>
                {gate.missingAr[i] ? (
                  <Text
                    style={{ ...TYPE.arabic, alignSelf: 'stretch', flexShrink: 1, minWidth: 0 }}
                  >
                    {gate.missingAr[i]}
                  </Text>
                ) : null}
              </View>
            ))}
          </>
        ) : (
          <Text style={{ color: UI.text, fontSize: FONT_SIZE.md, lineHeight: 20 }}>
            Every level is at its mastery gate. Keep the review queue clear to stay there.
          </Text>
        )}
        <Text
          style={{ color: UI.muted, fontSize: FONT_SIZE.sm, lineHeight: 17, marginTop: SPACING.md }}
        >
          {`${readyLevels} of ${totalLevels} levels at their gate. Advisory only — every lesson stays open, and the gate is study guidance from your own scores, not a certification or exam guarantee.`}
        </Text>
      </Glass>
    </View>
  );
}
