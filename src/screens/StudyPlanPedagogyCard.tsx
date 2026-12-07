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
import { COLORS } from '../theme';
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
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLORS.border,
        backgroundColor: COLORS.cyanDim,
        justifyContent: 'center',
        paddingHorizontal: 12,
        paddingVertical: 8,
      }}
    >
      <Text style={{ color: COLORS.cyan, fontSize: 14, fontWeight: '800' }}>{label}</Text>
      <Text style={{ color: UI.muted, fontSize: 12, marginTop: 2 }}>{sub}</Text>
    </Pressable>
  );
}

function GateRow({ label, value, met }: { label: string; value: string; met: boolean }) {
  return (
    <View
      style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 10, marginTop: 6 }}
      accessible
      accessibilityLabel={`${label}: ${value}${met ? ', met' : ', not yet met'}`}
    >
      <Text style={{ color: UI.muted, fontSize: 13, flex: 1 }}>{label}</Text>
      <Text style={{ color: met ? COLORS.success : COLORS.warning, fontSize: 13, fontWeight: '800' }}>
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
        style={{ color: UI.text, fontSize: 17, fontWeight: '800', marginTop: 20, marginBottom: 10 }}
        accessibilityRole="header"
      >
        Adaptive focus
      </Text>
      <Glass style={{ padding: 14 }}>
        <Text style={{ color: UI.muted, fontSize: 13, lineHeight: 19 }}>
          Ordered from your own results: what is due first, then your weakest quiz.
        </Text>
        {hasActions ? (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 12 }}>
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
          <Text style={{ color: UI.text, fontSize: 13.5, lineHeight: 20, marginTop: 10 }}>
            Nothing due and no weak quiz on record. Take a lesson quiz and your focus list builds
            itself from the result.
          </Text>
        )}
      </Glass>

      <Text
        style={{ color: UI.text, fontSize: 17, fontWeight: '800', marginTop: 20, marginBottom: 10 }}
        accessibilityRole="header"
      >
        Mastery gate
      </Text>
      <Glass style={{ padding: 14 }}>
        {gate ? (
          <>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 10 }}>
              <Text style={{ color: UI.text, fontSize: 15, fontWeight: '800', flex: 1 }}>
                {`Level ${gate.level} · ${gate.levelName}`}
              </Text>
              <Text style={{ color: COLORS.cyan, fontSize: 13, fontWeight: '800' }}>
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
              <Text style={{ color: COLORS.warning, fontSize: 12.5, lineHeight: 18, marginTop: 8 }}>
                {`${gate.dueReviewCount} missed question${gate.dueReviewCount === 1 ? '' : 's'} from this level ${gate.dueReviewCount === 1 ? 'is' : 'are'} due in Smart Review.`}
              </Text>
            ) : null}
            {gate.missing.map((line, i) => (
              <View key={line} style={{ marginTop: 8 }}>
                <Text style={{ color: UI.text, fontSize: 13, lineHeight: 19 }}>{`• ${line}`}</Text>
                {gate.missingAr[i] ? (
                  <Text
                    style={{ color: UI.muted, fontSize: 12.5, lineHeight: 19, textAlign: 'right' }}
                  >
                    {gate.missingAr[i]}
                  </Text>
                ) : null}
              </View>
            ))}
          </>
        ) : (
          <Text style={{ color: UI.text, fontSize: 14, lineHeight: 20 }}>
            Every level is at its mastery gate. Keep the review queue clear to stay there.
          </Text>
        )}
        <Text style={{ color: UI.muted, fontSize: 12, lineHeight: 17, marginTop: 12 }}>
          {`${readyLevels} of ${totalLevels} levels at their gate. Advisory only — every lesson stays open, and the gate is study guidance from your own scores, not a certification or exam guarantee.`}
        </Text>
      </Glass>
    </View>
  );
}
