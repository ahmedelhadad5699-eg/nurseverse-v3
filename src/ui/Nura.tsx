import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Image, Pressable, Text, View } from 'react-native';
import type { ImageSourcePropType, StyleProp, ViewStyle } from 'react-native';
import { COLORS, cyanAlpha } from '../theme';
import { NURA_POSE_URI } from './nuraPoses';

/**
 * Nura — the NurseVerse learning companion (owner character sheet,
 * أحمد 2026-12-07: the blue nurse bird — white nurse cap with red-cross
 * medical accent, white uniform, stethoscope — replacing the earlier
 * SVG companion he rejected). Poses are cropped from the owner's sheet
 * into transparent PNGs embedded in src/ui/nuraPoses.ts; blues were
 * harmonised toward the locked identity navy #04101F / cyan #00E5FF
 * and she sits on a soft cyan glow disc from theme tokens.
 *
 * Interactive, Duolingo-style: screens drive her state (correct ->
 * happy, wrong -> encouraging, level-up/streak -> celebrating,
 * simulation -> thinking, lesson -> reading, idle timeout -> sleeping)
 * and tapping her cycles expressions with a pop. Motion is decorative
 * (Animated transforms only) and stops entirely under reduced motion.
 */
export type NuraState =
  | 'welcome'
  | 'idle'
  | 'happy'
  | 'joyful'
  | 'encouraging'
  | 'sad'
  | 'celebrating'
  | 'thinking'
  | 'reading'
  | 'teaching'
  | 'laptop'
  | 'sleeping';

export const NURA_STATES: NuraState[] = [
  'welcome',
  'idle',
  'happy',
  'joyful',
  'encouraging',
  'sad',
  'celebrating',
  'thinking',
  'reading',
  'teaching',
  'laptop',
  'sleeping',
];

const POSE: Record<NuraState, ImageSourcePropType> = Object.fromEntries(
  Object.entries(NURA_POSE_URI).map(([k, uri]) => [k, { uri }]),
) as Record<NuraState, ImageSourcePropType>;

const STATE_PHRASE: Record<NuraState, string> = {
  welcome: 'welcoming you to NurseVerse',
  idle: 'ready to learn with you',
  happy: 'happy',
  joyful: 'joyful',
  encouraging: 'encouraging you',
  sad: 'sad with you, keep going',
  celebrating: 'celebrating with you',
  thinking: 'thinking it through with you',
  reading: 'reading with you',
  teaching: 'teaching you',
  laptop: 'studying with you',
  sleeping: 'sleeping, tap to wake her',
};

/** Bob amplitude (pt at size 120), sway (deg) and loop period per state. */
const MOTION: Record<NuraState, { amp: number; sway: number; period: number }> = {
  welcome: { amp: 5, sway: 1.4, period: 1500 },
  idle: { amp: 4, sway: 1, period: 1700 },
  happy: { amp: 8, sway: 2, period: 620 },
  joyful: { amp: 9, sway: 2.4, period: 580 },
  encouraging: { amp: 3, sway: 2.2, period: 1500 },
  sad: { amp: 2, sway: 0.8, period: 2200 },
  celebrating: { amp: 11, sway: 3.2, period: 560 },
  thinking: { amp: 2, sway: 2.6, period: 2100 },
  reading: { amp: 2.5, sway: 1, period: 1900 },
  teaching: { amp: 4, sway: 1.6, period: 1400 },
  laptop: { amp: 2.5, sway: 1, period: 1800 },
  sleeping: { amp: 1.5, sway: 0.5, period: 2600 },
};

const TAP_CYCLE: NuraState[] = [
  'happy',
  'joyful',
  'celebrating',
  'teaching',
  'thinking',
  'encouraging',
  'idle',
];

/** Speech-bubble lines shown on tap (English first, Arabic underneath). */
export const NURA_PHRASES: Record<NuraState, { en: string; ar: string }> = {
  welcome: { en: 'Welcome! Let us learn together.', ar: 'أهلاً بيك! يلا نتعلم سوا.' },
  idle: { en: 'Ready when you are!', ar: 'جاهزة وقت ما تحب!' },
  happy: { en: 'Great job, keep going!', ar: 'شغل عظيم، كمّل!' },
  joyful: { en: 'You are shining today!', ar: 'إنت منوّر النهاردة!' },
  encouraging: { en: 'One step at a time — you can do it.', ar: 'خطوة خطوة — إنت قدها.' },
  sad: { en: 'It is okay. We try again together.', ar: 'عادي، بنحاول تاني سوا.' },
  celebrating: { en: 'Amazing! That deserves a celebration!', ar: 'رائع! ده يستاهل احتفال!' },
  thinking: { en: 'Think it through — what comes first?', ar: 'فكّر كويس — إيه الأول؟' },
  reading: { en: 'Reading with you, line by line.', ar: 'بقرأ معاك سطر سطر.' },
  teaching: { en: 'Let me explain it simply.', ar: 'خليني أشرحها ببساطة.' },
  laptop: { en: 'Study mode: on!', ar: 'وضع المذاكرة: شغال!' },
  sleeping: { en: 'Five more minutes... okay, I am up!', ar: 'خمس دقايق بس... خلاص، صحيت!' },
};
const BURST = ['♥', '✦', '♥', '✦', '♥'];

/** OS (AccessibilityInfo) or browser (matchMedia) reduced-motion setting. */
function useReducedMotion(): boolean | null {
  // null = not known yet; no motion starts until the setting is known,
  // so reduced-motion users never see a flash of animation.
  const [reduced, setReduced] = useState<boolean | null>(null);
  useEffect(() => {
    let alive = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (alive) setReduced((prev) => prev || enabled);
      })
      .catch(() => {
        if (alive) setReduced((prev) => prev ?? false);
      });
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

export interface NuraProps {
  /** Emotional state; screens drive it (correct -> happy, wrong -> encouraging...). */
  state?: NuraState;
  /** Rendered size in pt; callers scale it responsively by width. */
  size?: number;
  /** Tap handler; receives the state Nura shows next when tapCycle is on. */
  onPress?: (nextState: NuraState) => void;
  /** Tapping cycles her through her states (a real, visible reaction). */
  tapCycle?: boolean;
  /** Override the accessibility label (tappable or image). */
  accessibilityLabel?: string;
  /** Hide from assistive tech when adjacent text already says it (quiz feedback). */
  decorative?: boolean;
  testID?: string;
  style?: StyleProp<ViewStyle>;
}

export function Nura({
  state = 'idle',
  size = 120,
  onPress,
  tapCycle = false,
  accessibilityLabel,
  decorative = false,
  testID = 'nura',
  style,
}: NuraProps) {
  const reducedSetting = useReducedMotion();
  const reducedMotion = reducedSetting === true;
  const motionKnown = reducedSetting !== null;
  const [override, setOverride] = useState<NuraState | null>(null);
  const [bubble, setBubble] = useState(false);
  const [taps, setTaps] = useState(0);
  const [hovered, setHovered] = useState(false);
  const burst = useRef(new Animated.Value(0)).current;
  const bubbleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const displayState = override ?? state;
  const tappable = tapCycle || !!onPress;

  const motion = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;

  // A new controlled state (e.g. next quiz answer) wins over a tap cycle.
  useEffect(() => {
    setOverride(null);
  }, [state]);

  // Idle timeout: she dozes off (sleeping pose) after a minute untouched;
  // any tap wakes her through the tap cycle.
  useEffect(() => {
    if (state !== 'idle' || override !== null) return undefined;
    const t = setTimeout(() => setOverride('sleeping'), 60000) as unknown as { unref?: () => void };
    t.unref?.();
    return () => clearTimeout(t as unknown as ReturnType<typeof setTimeout>);
  }, [state, override]);

  // Gentle bob + sway loop, tuned per state; static under reduced motion.
  useEffect(() => {
    if (!motionKnown || reducedMotion) {
      motion.setValue(0);
      return undefined;
    }
    const { period } = MOTION[displayState];
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(motion, { toValue: 1, duration: period / 2, useNativeDriver: true }),
        Animated.timing(motion, { toValue: 0, duration: period / 2, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [displayState, motion, motionKnown, reducedMotion]);

  // Small pop whenever her state changes so feedback registers.
  useEffect(() => {
    if (!motionKnown || reducedMotion) {
      scale.setValue(1);
      return;
    }
    scale.setValue(0.92);
    Animated.spring(scale, {
      toValue: 1,
      friction: 5,
      tension: 140,
      useNativeDriver: true,
    }).start();
  }, [displayState, motionKnown, reducedMotion, scale]);

  const react = useCallback(
    (next: NuraState) => {
      if (tapCycle) setOverride(next);
      setBubble(true);
      if (bubbleTimer.current) clearTimeout(bubbleTimer.current);
      bubbleTimer.current = setTimeout(() => setBubble(false), 2600);
      if (!reducedMotion) {
        burst.setValue(0);
        Animated.timing(burst, { toValue: 1, duration: 750, useNativeDriver: true }).start();
      }
    },
    [burst, reducedMotion, tapCycle],
  );

  const handlePress = useCallback(() => {
    const count = taps + 1;
    setTaps(count);
    // Every 5th tap is a celebration with a heart burst.
    const next =
      count % 5 === 0
        ? 'celebrating'
        : (TAP_CYCLE[(TAP_CYCLE.indexOf(displayState) + 1) % TAP_CYCLE.length] ?? 'happy');
    react(next);
    if (!reducedMotion) {
      Animated.sequence([
        Animated.timing(scale, { toValue: 0.9, duration: 90, useNativeDriver: true }),
        Animated.spring(scale, { toValue: 1, friction: 4, tension: 160, useNativeDriver: true }),
      ]).start();
    }
    onPress?.(tapCycle ? next : displayState);
  }, [displayState, onPress, react, reducedMotion, scale, tapCycle, taps]);

  const handleLongPress = useCallback(() => {
    react('celebrating');
    onPress?.('celebrating');
  }, [onPress, react]);

  const { amp, sway } = MOTION[displayState];
  const unit = size / 120;
  const translateY = motion.interpolate({ inputRange: [0, 1], outputRange: [0, -amp * unit] });
  const rotate = motion.interpolate({
    inputRange: [0, 1],
    outputRange: [`${-sway}deg`, `${sway}deg`],
  });

  const artwork = (
    <Animated.View
      style={{
        width: size,
        height: size,
        transform: reducedMotion
          ? [{ scale: hovered ? 1.04 : 1 }]
          : [{ translateY }, { rotate }, { scale: Animated.multiply(scale, hovered ? 1.05 : 1) }],
      }}
    >
      {/* Soft cyan glow disc from identity tokens behind the character. */}
      <View
        style={{
          position: 'absolute',
          width: size * 0.92,
          height: size * 0.92,
          left: size * 0.04,
          top: size * 0.04,
          borderRadius: size * 0.46,
          backgroundColor: cyanAlpha(0.1),
          borderWidth: 1,
          borderColor: cyanAlpha(0.35),
        }}
      />
      {bubble && tappable ? (
        <View
          testID="nura-bubble"
          style={{
            position: 'absolute',
            bottom: size * 0.92,
            alignSelf: 'center',
            zIndex: 5,
            minWidth: Math.max(size * 1.15, 120),
            maxWidth: 220,
            paddingHorizontal: 10,
            paddingVertical: 7,
            borderRadius: 14,
            backgroundColor: COLORS.surface,
            borderWidth: 1,
            borderColor: cyanAlpha(0.55),
          }}
        >
          <Text
            style={{ color: COLORS.text, fontSize: 12, fontWeight: '700', textAlign: 'center' }}
          >
            {NURA_PHRASES[displayState].en}
          </Text>
          <Text
            style={{
              color: COLORS.textSoft,
              fontSize: 11,
              textAlign: 'center',
              writingDirection: 'rtl',
            }}
          >
            {NURA_PHRASES[displayState].ar}
          </Text>
        </View>
      ) : null}
      {bubble && !reducedMotion
        ? BURST.map((glyph, i) => (
            <Animated.Text
              key={i}
              accessible={false}
              style={{
                position: 'absolute',
                left: size * (0.18 + i * 0.16),
                top: size * 0.1,
                zIndex: 4,
                color: COLORS.cyan,
                fontSize: 13 + (i % 2) * 4,
                fontWeight: '800',
                opacity: burst.interpolate({ inputRange: [0, 0.25, 1], outputRange: [0, 1, 0] }),
                transform: [
                  {
                    translateY: burst.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, -size * 0.42],
                    }),
                  },
                ],
              }}
            >
              {glyph}
            </Animated.Text>
          ))
        : null}
      <Image
        source={POSE[displayState]}
        style={{ width: size, height: size }}
        resizeMode="contain"
        accessible={false}
        importantForAccessibility="no-hide-descendants"
      />
    </Animated.View>
  );

  const label =
    accessibilityLabel ??
    (tappable
      ? `Nura, your NurseVerse companion, ${STATE_PHRASE[displayState]}. Tap to say hello.`
      : `Nura, your NurseVerse companion, ${STATE_PHRASE[displayState]}.`);

  if (tappable && !decorative) {
    return (
      <Pressable
        testID={testID}
        onPress={handlePress}
        onLongPress={handleLongPress}
        onHoverIn={() => setHovered(true)}
        onHoverOut={() => setHovered(false)}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityHint="Nura reacts and changes expression"
        hitSlop={size < 44 ? Math.ceil((44 - size) / 2) : 4}
        style={({ pressed }) => [
          {
            width: Math.max(size, 44),
            height: Math.max(size, 44),
            alignItems: 'center',
            justifyContent: 'center',
            opacity: pressed ? 0.92 : 1,
          },
          style,
        ]}
      >
        {artwork}
      </Pressable>
    );
  }
  return (
    <View
      testID={testID}
      accessible={!decorative}
      accessibilityRole={decorative ? undefined : 'image'}
      accessibilityLabel={decorative ? undefined : label}
      importantForAccessibility={decorative ? 'no-hide-descendants' : 'auto'}
      style={[{ width: size, height: size }, style]}
    >
      {artwork}
    </View>
  );
}

export default Nura;
