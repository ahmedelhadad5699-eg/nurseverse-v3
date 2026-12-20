/**
 * NurseVerse V3 — live-pulse home components (Phase 2 GUI).
 *
 * ECG motif, daily mission cards and the swipe-to-decide clinical
 * micro-challenge. All data arrives as props derived from real learner
 * state (see src/gui/phase2Logic.ts); these components invent nothing.
 * Motion respects the OS reduced-motion setting, and every gesture has
 * a tap alternative with an accessibility label.
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, PanResponder, Pressable, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import Svg, { Path } from 'react-native-svg';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles } from '../../theme';
import { ecgStripPath } from '../../utils/ecgWaveform';
import type { DailyMission, GuiRoute, MicroChallenge } from '../../gui/phase2Logic';

type IconName = keyof typeof Ionicons.glyphMap;

/** True when the OS/browser asks for reduced motion; decorative animation stops. */
export function useReducedMotion(): boolean {
  // Seed synchronously from the browser setting (web) so reduced-motion
  // learners never see a first frame of ECG/galaxy animation while the
  // async AccessibilityInfo check is still in flight.
  const [reduced, setReduced] = useState<boolean>(() => {
    try {
      const mm = (globalThis as { matchMedia?: (q: string) => { matches: boolean } }).matchMedia;
      return typeof mm === 'function' && mm('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return false;
    }
  });
  useEffect(() => {
    let alive = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (alive && enabled) setReduced(true);
      })
      .catch(() => undefined);
    const subscription = AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      (enabled: boolean) => setReduced(enabled),
    );
    let media:
      | {
          matches: boolean;
          addEventListener?: (t: string, f: (e: { matches: boolean }) => void) => void;
          removeEventListener?: (t: string, f: (e: { matches: boolean }) => void) => void;
        }
      | undefined;
    const onMedia = (e: { matches: boolean }) => setReduced(e.matches);
    try {
      const mm = (globalThis as { matchMedia?: (q: string) => typeof media }).matchMedia;
      if (typeof mm === 'function') {
        media = mm('(prefers-reduced-motion: reduce)');
        if (media?.matches) setReduced(true);
        media?.addEventListener?.('change', onMedia);
      }
    } catch {
      media = undefined;
    }
    return () => {
      alive = false;
      subscription?.remove?.();
      media?.removeEventListener?.('change', onMedia);
    };
  }, []);
  return reduced;
}

/**
 * Two whole normal-sinus beats (rounded P, flat PR, small Q, tall
 * narrow R, S below baseline, flat ST, rounded broader T) from the
 * shared morphology in src/utils/ecgWaveform.ts — the same P-QRS-T
 * shape taught in the ECG lessons, stroked in identity cyan.
 * 200 units/s, beats 0.8 s apart (~75/min), baseline at y=32.
 */
const ECG_PATH = ecgStripPath({
  width: 340,
  baselineY: 32,
  amplitude: 24,
  beatStartXs: [28, 188],
  pxPerSecond: 200,
});

/**
 * Animated ECG trace with a travelling pulse dot. Decorative only:
 * hidden from assistive tech, static when reduced motion is on.
 */
export function EcgPulse({ height = 46 }: { height?: number }) {
  const reducedMotion = useReducedMotion();
  const [width, setWidth] = useState(0);
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (reducedMotion || width === 0) {
      progress.setValue(0);
      return undefined;
    }
    const loop = Animated.loop(
      Animated.timing(progress, {
        toValue: 1,
        duration: 2400,
        useNativeDriver: true,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [progress, reducedMotion, width]);

  const dotX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, Math.max(0, width - 12)],
  });

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
      style={{ height, justifyContent: 'center' }}
    >
      <Svg width="100%" height={height} viewBox="0 0 340 46" preserveAspectRatio="none">
        <Path
          d={ECG_PATH}
          stroke={COLORS.cyan}
          strokeWidth={2}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.75}
        />
      </Svg>
      <Animated.View
        style={{
          position: 'absolute',
          left: 0,
          // Dot rides the ECG baseline (y=32 of the 46-unit viewBox).
          top: height * (32 / 46) - 6,
          width: 12,
          height: 12,
          borderRadius: RADIUS.xs,
          backgroundColor: COLORS.cyanSoft,
          opacity: reducedMotion ? 0.9 : 1,
          transform: [{ translateX: reducedMotion ? 8 : dotX }],
        }}
      />
    </View>
  );
}

export function DailyMissions({
  missions,
  onOpen,
}: {
  missions: DailyMission[];
  onOpen: (route: GuiRoute) => void;
}) {
  return (
    <View style={{ gap: SPACING.sm }}>
      {missions.map((mission) => {
        const done = mission.state === 'done';
        return (
          <Pressable
            key={mission.id}
            onPress={() => onOpen(mission.route)}
            accessibilityRole="button"
            accessibilityLabel={`${mission.title}. ${mission.progressLabel}. ${mission.actionLabel}`}
            style={({ pressed }) => [
              sharedStyles.card,
              {
                flexDirection: 'row',
                gap: SPACING.md,
                alignItems: 'flex-start',
                borderColor: done ? COLORS.success : COLORS.border,
                opacity: pressed ? 0.8 : 1,
                minHeight: 44,
              },
            ]}
          >
            <View
              style={{
                width: 42,
                height: 42,
                borderRadius: RADIUS.md,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: done ? COLORS.successDim : COLORS.cyanDim,
              }}
            >
              <Ionicons
                name={(done ? 'checkmark-circle' : mission.icon) as IconName}
                size={22}
                color={done ? COLORS.success : COLORS.cyan}
              />
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: SPACING.sm,
                }}
              >
                <Text
                  style={{
                    color: COLORS.text,
                    fontSize: FONT_SIZE.md,
                    fontWeight: '800',
                    flex: 1,
                  }}
                >
                  {mission.title}
                </Text>
                <Text
                  style={{
                    color: done ? COLORS.success : COLORS.cyan,
                    fontSize: FONT_SIZE.xs,
                    fontWeight: '800',
                  }}
                  accessibilityLiveRegion="polite"
                >
                  {mission.progressLabel}
                </Text>
              </View>
              <Text style={[sharedStyles.arabicText, { fontSize: FONT_SIZE.xs }]}>
                {mission.titleAr}
              </Text>
              <Text
                style={{
                  color: COLORS.muted,
                  fontSize: FONT_SIZE.sm,
                  lineHeight: 19,
                  marginTop: SPACING.xs,
                }}
              >
                {mission.detail}
              </Text>
              <Text style={[sharedStyles.arabicText, { fontSize: FONT_SIZE.xs }]}>
                {mission.detailAr}
              </Text>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: SPACING.xs,
                  marginTop: SPACING.sm,
                }}
              >
                <Text style={{ color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '800' }}>
                  {mission.actionLabel}
                </Text>
                <Ionicons name="arrow-forward" size={15} color={COLORS.cyan} />
              </View>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

interface AnswerState {
  /** What the learner judged: true = "the proposed answer is correct". */
  judgedCorrect: boolean;
  wasRight: boolean;
}

export function SwipeChallenge({
  challenges,
  onOpenLesson,
  onOpenDiagnostic,
}: {
  challenges: MicroChallenge[];
  onOpenLesson: (lessonId: string) => void;
  onOpenDiagnostic: () => void;
}) {
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<AnswerState | null>(null);
  const [answered, setAnswered] = useState(0);
  const [right, setRight] = useState(0);
  const translateX = useRef(new Animated.Value(0)).current;

  const setKey = useMemo(() => challenges.map((c) => c.question.id).join(','), [challenges]);
  useEffect(() => {
    setIndex(0);
    setAnswer(null);
    setAnswered(0);
    setRight(0);
    translateX.setValue(0);
  }, [setKey, translateX]);

  const challenge = challenges[index];
  const finished = challenges.length > 0 && index >= challenges.length;

  const decide = useCallback(
    (judgedCorrect: boolean) => {
      if (!challenge || answer) return;
      const wasRight = judgedCorrect === challenge.proposedIsCorrect;
      setAnswer({ judgedCorrect, wasRight });
      setAnswered((value) => value + 1);
      if (wasRight) setRight((value) => value + 1);
      if (reducedMotion) {
        translateX.setValue(0);
      } else {
        Animated.spring(translateX, {
          toValue: judgedCorrect ? 18 : -18,
          useNativeDriver: true,
          friction: 6,
        }).start(() => translateX.setValue(0));
      }
    },
    [answer, challenge, reducedMotion, translateX],
  );
  const decideRef = useRef(decide);
  decideRef.current = decide;
  const answerRef = useRef(answer);
  answerRef.current = answer;

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_event, gesture) =>
          !answerRef.current &&
          Math.abs(gesture.dx) > 14 &&
          Math.abs(gesture.dx) > Math.abs(gesture.dy) * 1.4,
        onPanResponderMove: (_event, gesture) => {
          translateX.setValue(Math.max(-110, Math.min(110, gesture.dx)));
        },
        onPanResponderRelease: (_event, gesture) => {
          if (gesture.dx > 72) decideRef.current(true);
          else if (gesture.dx < -72) decideRef.current(false);
          else if (reducedMotion) translateX.setValue(0);
          else {
            Animated.spring(translateX, {
              toValue: 0,
              useNativeDriver: true,
              friction: 7,
            }).start();
          }
        },
        onPanResponderTerminate: () => translateX.setValue(0),
      }),
    [reducedMotion, translateX],
  );

  if (challenges.length === 0) {
    return (
      <View style={sharedStyles.card}>
        <Text style={{ color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '800' }}>
          No micro-challenge available
        </Text>
        <Text style={{ color: COLORS.muted, fontSize: FONT_SIZE.sm, marginTop: SPACING.xs }}>
          The diagnostic question bank is empty on this build.
        </Text>
      </View>
    );
  }

  if (finished) {
    return (
      <View style={[sharedStyles.card, { borderColor: COLORS.cyan }]}>
        <Text style={{ color: COLORS.cyan, fontSize: FONT_SIZE.xs, fontWeight: '800' }}>
          MICRO-CHALLENGE COMPLETE
        </Text>
        <Text
          style={{
            color: COLORS.text,
            fontSize: FONT_SIZE.xl,
            fontWeight: '800',
            marginTop: SPACING.xs,
          }}
        >
          {`You judged ${right} of ${answered} correctly`}
        </Text>
        <Text style={[sharedStyles.arabicText, { fontSize: FONT_SIZE.sm }]}>
          أحسنت — واصل التدرب على الحكم السريري كل يوم.
        </Text>
        <Text style={{ color: COLORS.muted, fontSize: FONT_SIZE.sm, marginTop: SPACING.sm }}>
          Session practice only — this does not change your diagnostic result.
        </Text>
        <View
          style={{ flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.md, flexWrap: 'wrap' }}
        >
          <Pressable
            onPress={() => {
              setIndex(0);
              setAnswer(null);
              setAnswered(0);
              setRight(0);
            }}
            accessibilityRole="button"
            accessibilityLabel="Practice the micro-challenges again"
            style={sharedStyles.outlineButton}
          >
            <Text style={sharedStyles.outlineButtonText}>Practice again</Text>
          </Pressable>
          <Pressable
            onPress={onOpenDiagnostic}
            accessibilityRole="button"
            accessibilityLabel="Open the full NCLEX diagnostic"
            style={sharedStyles.primaryButton}
          >
            <Text style={sharedStyles.primaryButtonText}>Full diagnostic</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  const correctText = challenge.question.options[challenge.question.correctIndex];

  return (
    <View
      style={[sharedStyles.card, { borderColor: COLORS.border, padding: 0, overflow: 'hidden' }]}
    >
      <View style={{ padding: SPACING.lg, paddingBottom: 0 }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: SPACING.sm,
          }}
        >
          <Text style={{ color: COLORS.cyan, fontSize: FONT_SIZE.xs, fontWeight: '800' }}>
            {`CHALLENGE ${index + 1} OF ${challenges.length}`}
          </Text>
          <Text style={{ color: COLORS.muted, fontSize: FONT_SIZE.xs, fontWeight: '700' }}>
            {answered > 0 ? `Session ${right}/${answered}` : 'Swipe or tap'}
          </Text>
        </View>
        <Text style={{ color: COLORS.muted, fontSize: FONT_SIZE.xs, marginTop: SPACING.xs }}>
          {challenge.fromMissedDiagnostic
            ? 'From a question you missed in the diagnostic'
            : 'From the NCLEX diagnostic question bank'}
          {` · ${challenge.question.topic}`}
        </Text>
      </View>

      <Animated.View
        {...panResponder.panHandlers}
        accessibilityLabel={`Clinical micro-challenge. ${challenge.question.stem} Proposed answer: ${challenge.proposedText}. Swipe right or tap Correct answer if the proposal is right. Swipe left or tap Wrong answer if it is not.`}
        style={{
          margin: SPACING.lg,
          marginBottom: 0,
          padding: SPACING.lg,
          borderRadius: RADIUS.lg,
          borderWidth: 1,
          borderColor: answer ? (answer.wasRight ? COLORS.success : COLORS.danger) : COLORS.border,
          backgroundColor: COLORS.surface2,
          transform: [{ translateX }],
        }}
      >
        <Text
          style={{ color: COLORS.text, fontSize: FONT_SIZE.md, lineHeight: 22, fontWeight: '700' }}
        >
          {challenge.question.stem}
        </Text>
        <Text
          style={{
            color: COLORS.cyan,
            fontSize: FONT_SIZE.xs,
            fontWeight: '800',
            marginTop: SPACING.md,
          }}
        >
          PROPOSED ANSWER
        </Text>
        <Text
          style={{
            color: COLORS.text,
            fontSize: FONT_SIZE.md,
            lineHeight: 22,
            marginTop: SPACING.xs,
          }}
        >
          {challenge.proposedText}
        </Text>
        <Text style={{ color: COLORS.muted, fontSize: FONT_SIZE.xs, marginTop: SPACING.md }}>
          Swipe right if this is the correct answer · swipe left if it is wrong
        </Text>
        <Text style={[sharedStyles.arabicText, { fontSize: FONT_SIZE.xs }]}>
          اسحب يميناً إذا كانت الإجابة المقترحة صحيحة، ويساراً إذا كانت خاطئة.
        </Text>
      </Animated.View>

      {!answer ? (
        <View
          style={{
            flexDirection: 'row',
            gap: SPACING.sm,
            padding: SPACING.lg,
          }}
        >
          <Pressable
            onPress={() => decide(false)}
            accessibilityRole="button"
            accessibilityLabel="Wrong answer — the proposed answer is not correct"
            style={({ pressed }) => [
              sharedStyles.outlineButton,
              { flex: 1, borderColor: COLORS.danger, opacity: pressed ? 0.75 : 1, minHeight: 48 },
            ]}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING.xs }}>
              <Ionicons name="close" size={18} color={COLORS.danger} />
              <Text style={[sharedStyles.outlineButtonText, { color: COLORS.dangerText }]}>
                Wrong answer
              </Text>
            </View>
          </Pressable>
          <Pressable
            onPress={() => decide(true)}
            accessibilityRole="button"
            accessibilityLabel="Correct answer — the proposed answer is correct"
            style={({ pressed }) => [
              sharedStyles.primaryButton,
              { flex: 1, opacity: pressed ? 0.8 : 1, minHeight: 48 },
            ]}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING.xs }}>
              <Ionicons name="checkmark" size={18} color={COLORS.background} />
              <Text style={sharedStyles.primaryButtonText}>Correct answer</Text>
            </View>
          </Pressable>
        </View>
      ) : (
        <View style={{ padding: SPACING.lg }}>
          <View
            style={{
              borderRadius: RADIUS.md,
              padding: SPACING.md,
              backgroundColor: answer.wasRight ? COLORS.successDim : COLORS.dangerDim,
            }}
          >
            <Text
              style={{
                color: answer.wasRight ? COLORS.success : COLORS.dangerText,
                fontSize: FONT_SIZE.md,
                fontWeight: '800',
              }}
              accessibilityLiveRegion="polite"
            >
              {answer.wasRight ? 'Correct call' : 'Not quite'}
            </Text>
            <Text
              style={{
                color: COLORS.text,
                fontSize: FONT_SIZE.sm,
                lineHeight: 20,
                marginTop: SPACING.xs,
              }}
            >
              {challenge.proposedIsCorrect
                ? 'The proposed answer is the correct one.'
                : `The proposed answer is wrong. Correct answer: ${correctText}`}
            </Text>
            <Text
              style={{
                color: COLORS.muted,
                fontSize: FONT_SIZE.sm,
                lineHeight: 20,
                marginTop: SPACING.sm,
              }}
            >
              {challenge.question.rationale}
            </Text>
            <Text style={[sharedStyles.arabicText, { marginTop: SPACING.xs }]}>
              {challenge.question.rationaleAr}
            </Text>
          </View>
          <View
            style={{
              flexDirection: 'row',
              gap: SPACING.sm,
              marginTop: SPACING.md,
              flexWrap: 'wrap',
            }}
          >
            <Pressable
              onPress={() => onOpenLesson(challenge.question.lessonId)}
              accessibilityRole="button"
              accessibilityLabel="Open the lesson for this challenge"
              style={sharedStyles.outlineButton}
            >
              <Text style={sharedStyles.outlineButtonText}>Open linked lesson</Text>
            </Pressable>
            <Pressable
              onPress={() => {
                setAnswer(null);
                setIndex((value) => value + 1);
                translateX.setValue(0);
              }}
              accessibilityRole="button"
              accessibilityLabel={
                index + 1 >= challenges.length
                  ? 'See micro-challenge result'
                  : 'Next micro-challenge'
              }
              style={sharedStyles.primaryButton}
            >
              <Text style={sharedStyles.primaryButtonText}>
                {index + 1 >= challenges.length ? 'See result' : 'Next challenge'}
              </Text>
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
}
