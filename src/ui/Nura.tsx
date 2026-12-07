import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Pressable, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import Svg, { Circle, ClipPath, Defs, G, LinearGradient as SG, Path, Rect, Stop } from 'react-native-svg';
import { ART, COLORS, GRADIENTS, blackAlpha, cyanAlpha, whiteAlpha } from '../theme';

/**
 * Nura — the original NurseVerse learning companion (owner directive
 * 2026-12-07, refining the earlier mascot removal: an interactive
 * character in the spirit of gamified-learning companions, but an
 * original design, not a copy of any existing mascot, and never the
 * rejected heart-with-eyes).
 *
 * Design: a premium rounded nurse companion drawn as pure SVG vector —
 * soft round head, nurse cap with the identity-cyan cross, scrubs with
 * an ECG trace and pocket cross, and a stethoscope — seated in the same
 * glowing glass disc language as BrandMark. BrandMark stays the locked
 * logo for headers/brand identity; Nura is the character who greets,
 * reacts to answers and celebrates progress. All colours are theme
 * tokens (locked navy #04101F / cyan #00E5FF); no new palette, no deps.
 *
 * Motion is decorative (Animated transforms only) and stops entirely
 * when the OS/browser asks for reduced motion.
 */
export type NuraState = 'idle' | 'happy' | 'encouraging' | 'celebrating' | 'thinking';

export const NURA_STATES: NuraState[] = ['idle', 'happy', 'encouraging', 'celebrating', 'thinking'];

const STATE_PHRASE: Record<NuraState, string> = {
  idle: 'ready to learn with you',
  happy: 'happy',
  encouraging: 'encouraging you',
  celebrating: 'celebrating with you',
  thinking: 'thinking it through with you',
};

/** Bob amplitude (pt at size 120), sway (deg) and loop period per state. */
const MOTION: Record<NuraState, { amp: number; sway: number; period: number }> = {
  idle: { amp: 4, sway: 1, period: 1700 },
  happy: { amp: 8, sway: 2, period: 620 },
  encouraging: { amp: 3, sway: 2.2, period: 1500 },
  celebrating: { amp: 11, sway: 3.2, period: 560 },
  thinking: { amp: 2, sway: 2.6, period: 2100 },
};

const TAP_CYCLE: NuraState[] = ['happy', 'celebrating', 'thinking', 'encouraging', 'idle'];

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
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', (enabled: boolean) =>
      setReduced(enabled),
    );
    let media: { matches: boolean; addEventListener?: (t: string, f: (e: { matches: boolean }) => void) => void; removeEventListener?: (t: string, f: (e: { matches: boolean }) => void) => void } | undefined;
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

function Sparkle({ x, y, r, fill }: { x: number; y: number; r: number; fill: string }) {
  return (
    <Path
      d={`M${x} ${y - r} Q${x + r * 0.22} ${y - r * 0.22} ${x + r} ${y} Q${x + r * 0.22} ${y + r * 0.22} ${x} ${y + r} Q${x - r * 0.22} ${y + r * 0.22} ${x - r} ${y} Q${x - r * 0.22} ${y - r * 0.22} ${x} ${y - r} Z`}
      fill={fill}
    />
  );
}

function NuraArtwork({ state, blinking, gid }: { state: NuraState; blinking: boolean; gid: string }) {
  const raised = state === 'happy' || state === 'celebrating';
  const arcEyes = raised;
  const pupilDx = state === 'thinking' ? 3 : 0;
  const pupilDy = state === 'thinking' ? -2 : 0;
  const ink = COLORS.background;
  return (
    <Svg width="100%" height="100%" viewBox="0 0 200 200" accessible={false} importantForAccessibility="no-hide-descendants">
      <Defs>
        <SG id={`${gid}-disc`} x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor={GRADIENTS.hero[0]} />
          <Stop offset="0.55" stopColor={GRADIENTS.hero[1]} />
          <Stop offset="1" stopColor={GRADIENTS.hero[2]} />
        </SG>
        <SG id={`${gid}-scrubs`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={COLORS.surface3} />
          <Stop offset="1" stopColor={COLORS.surface} />
        </SG>
        <ClipPath id={`${gid}-clip`}>
          <Circle cx="100" cy="100" r="94" />
        </ClipPath>
      </Defs>

      {/* Glowing glass disc, same language as BrandMark */}
      <Circle cx="100" cy="100" r="94" fill={`url(#${gid}-disc)`} stroke={cyanAlpha(0.45)} strokeWidth="1.5" />
      <Circle cx="100" cy="100" r="84" fill="none" stroke={whiteAlpha(0.07)} strokeWidth="1" />
      <Circle cx="100" cy="100" r="94" fill={cyanAlpha(0.05)} />
      <G clipPath={`url(#${gid}-clip)`}>
      {/* Ground shadow */}
      <G transform="translate(100 186) scale(1 0.2)">
        <Circle cx="0" cy="0" r="44" fill={blackAlpha(0.35)} />
      </G>

      {/* State decorations behind the character */}
      {state === 'celebrating' ? (
        <G>
          <Sparkle x={32} y={52} r={9} fill={COLORS.warning} />
          <Sparkle x={168} y={44} r={10} fill={COLORS.cyan} />
          <Sparkle x={160} y={104} r={6} fill={COLORS.cyanSoft} />
          <Sparkle x={36} y={112} r={6} fill={COLORS.successBright} />
          <Circle cx="48" cy="30" r="3.5" fill={COLORS.danger} />
          <Circle cx="150" cy="24" r="3" fill={COLORS.warning} />
          <Circle cx="178" cy="78" r="3" fill={COLORS.successBright} />
          <Circle cx="24" cy="82" r="3" fill={COLORS.cyanSoft} />
        </G>
      ) : null}
      {state === 'happy' ? (
        <G>
          <Sparkle x={36} y={58} r={7} fill={COLORS.cyan} />
          <Sparkle x={164} y={52} r={8} fill={COLORS.warning} />
        </G>
      ) : null}
      {state === 'thinking' ? (
        <G>
          <Circle cx="148" cy="42" r="4" fill={whiteAlpha(0.14)} stroke={cyanAlpha(0.5)} />
          <Circle cx="162" cy="28" r="7" fill={whiteAlpha(0.14)} stroke={cyanAlpha(0.5)} />
          <Circle cx="162" cy="28" r="2.4" fill={COLORS.cyan} />
        </G>
      ) : null}
      {state === 'encouraging' ? <Sparkle x={164} y={60} r={6} fill={COLORS.cyanSoft} /> : null}

      {/* Arms (sleeve stroke + hand) */}
      {raised ? (
        <G strokeLinecap="round" fill="none">
          <Path d="M60 132 Q36 116 32 90" stroke={COLORS.surface3} strokeWidth="15" />
          <Path d="M140 132 Q164 116 168 90" stroke={COLORS.surface3} strokeWidth="15" />
        </G>
      ) : state === 'thinking' ? (
        <G strokeLinecap="round" fill="none">
          <Path d="M60 132 Q42 144 44 160" stroke={COLORS.surface3} strokeWidth="15" />
          <Path d="M140 132 Q162 122 140 106" stroke={COLORS.surface3} strokeWidth="15" />
        </G>
      ) : state === 'encouraging' ? (
        <G strokeLinecap="round" fill="none">
          <Path d="M60 132 Q42 144 44 160" stroke={COLORS.surface3} strokeWidth="15" />
          <Path d="M140 132 Q164 118 162 94" stroke={COLORS.surface3} strokeWidth="15" />
        </G>
      ) : (
        <G strokeLinecap="round" fill="none">
          <Path d="M60 132 Q42 144 44 160" stroke={COLORS.surface3} strokeWidth="15" />
          <Path d="M140 132 Q158 144 156 160" stroke={COLORS.surface3} strokeWidth="15" />
        </G>
      )}
      <Circle cx={raised ? 32 : 44} cy={raised ? 86 : 164} r="8" fill={ART.skin} />
      <Circle
        cx={raised ? 168 : state === 'thinking' ? 136 : state === 'encouraging' ? 162 : 156}
        cy={raised ? 86 : state === 'thinking' ? 104 : state === 'encouraging' ? 90 : 164}
        r="8"
        fill={ART.skin}
      />

      {/* Scrubs */}
      <Path
        d="M56 196 L60 142 Q62 122 84 115 L116 115 Q138 122 140 142 L144 196 Z"
        fill={`url(#${gid}-scrubs)`}
        stroke={cyanAlpha(0.35)}
        strokeWidth="1.5"
      />
      <Path d="M86 115 L100 136 L114 115 L106 115 L100 126 L94 115 Z" fill={ART.skin} />
      <Path d="M86 115 L100 136 L114 115" fill="none" stroke={COLORS.cyan} strokeWidth="3" strokeLinejoin="round" />
      {/* ECG trace + pocket cross: the brand motifs, worn not copied */}
      <Path
        d="M66 164 h7 l4 -7 l5 12 l4 -5 h7"
        fill="none"
        stroke={COLORS.cyan}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Rect x="116" y="158" width="18" height="17" rx="4" fill={whiteAlpha(0.07)} stroke={cyanAlpha(0.4)} />
      <Rect x="123" y="161.5" width="4" height="10" rx="1.6" fill={COLORS.cyan} />
      <Rect x="120" y="164.5" width="10" height="4" rx="1.6" fill={COLORS.cyan} />

      {/* Stethoscope */}
      <Path
        d="M78 117 Q74 148 94 155 Q116 162 124 144"
        fill="none"
        stroke={COLORS.cyanSoft}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <Path d="M122 117 Q127 130 126 140" fill="none" stroke={COLORS.cyanSoft} strokeWidth="5" strokeLinecap="round" />
      <Circle cx="78" cy="115" r="4.5" fill={COLORS.cyan} />
      <Circle cx="122" cy="115" r="4.5" fill={COLORS.cyan} />
      <Circle cx="126" cy="146" r="9.5" fill={COLORS.surface} stroke={COLORS.cyan} strokeWidth="3" />
      <Circle cx="126" cy="146" r="3.6" fill={COLORS.cyan} />

      {/* Neck, ears, head */}
      <Rect x="92" y="102" width="16" height="18" rx="7" fill={ART.skin} />
      <Circle cx="57" cy="84" r="9" fill={ART.skin} />
      <Circle cx="143" cy="84" r="9" fill={ART.skin} />
      <Circle cx="100" cy="80" r="44" fill={ART.skin} />
      {/* Hair: soft navy sweep + bun, kept clear of the face */}
      <Circle cx="141" cy="46" r="13" fill={COLORS.surface3} stroke={cyanAlpha(0.2)} />
      <Path
        d="M56 84 Q52 38 100 35 Q148 38 144 84 Q145 58 126 49 Q100 39 74 49 Q55 58 56 84 Z"
        fill={COLORS.surface3}
        stroke={cyanAlpha(0.2)}
        strokeWidth="1"
      />
      <Path d="M56 84 Q55 100 61 108 Q58 92 60 80 Z" fill={COLORS.surface3} />
      <Path d="M144 84 Q145 100 139 108 Q142 92 140 80 Z" fill={COLORS.surface3} />

      {/* Nurse cap with identity-cyan cross */}
      <G transform="rotate(-6 100 36)">
        <Path d="M71 45 Q73 21 100 19 Q127 21 129 45 Q100 37 71 45 Z" fill={COLORS.white} />
        <Rect x="69" y="42" width="62" height="10" rx="5" fill={COLORS.white} stroke={COLORS.borderSoft} />
        <Rect x="96.5" y="24" width="7" height="16" rx="2" fill={COLORS.cyan} />
        <Rect x="92" y="28.5" width="16" height="7" rx="2" fill={COLORS.cyan} />
      </G>

      {/* Brows */}
      {state === 'thinking' ? (
        <G stroke={ink} strokeWidth="3.5" strokeLinecap="round" fill="none">
          <Path d="M75 69 Q83 65 91 68" />
          <Path d="M109 66 Q117 61 125 65" />
        </G>
      ) : state === 'encouraging' ? (
        <G stroke={ink} strokeWidth="3.5" strokeLinecap="round" fill="none">
          <Path d="M75 68 Q83 63 91 67" />
          <Path d="M109 67 Q117 63 125 68" />
        </G>
      ) : !arcEyes ? (
        <G stroke={ink} strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.75">
          <Path d="M76 70 Q84 66 92 70" />
          <Path d="M108 70 Q116 66 124 70" />
        </G>
      ) : null}

      {/* Eyes */}
      {arcEyes ? (
        <G stroke={ink} strokeWidth="4.5" strokeLinecap="round" fill="none">
          <Path d="M75 85 Q84 74 93 85" />
          <Path d="M107 85 Q116 74 125 85" />
        </G>
      ) : blinking ? (
        <G stroke={ink} strokeWidth="4" strokeLinecap="round" fill="none">
          <Path d="M77 83 Q84 86 91 83" />
          <Path d="M109 83 Q116 86 123 83" />
        </G>
      ) : (
        <G>
          <Circle cx={84 + pupilDx} cy={82 + pupilDy} r="5.6" fill={ink} />
          <Circle cx={116 + pupilDx} cy={82 + pupilDy} r="5.6" fill={ink} />
          <Circle cx={86 + pupilDx} cy={80 + pupilDy} r="1.9" fill={COLORS.white} />
          <Circle cx={118 + pupilDx} cy={80 + pupilDy} r="1.9" fill={COLORS.white} />
        </G>
      )}

      {/* Nose + blush */}
      <Path d="M100 88 Q102.5 92 99.5 94.5" fill="none" stroke={blackAlpha(0.35)} strokeWidth="2.4" strokeLinecap="round" />
      <G transform="translate(69 96) scale(1 0.55)">
        <Circle cx="0" cy="0" r="8.5" fill={COLORS.danger} opacity="0.26" />
      </G>
      <G transform="translate(131 96) scale(1 0.55)">
        <Circle cx="0" cy="0" r="8.5" fill={COLORS.danger} opacity="0.26" />
      </G>

      {/* Mouth per state */}
      {state === 'celebrating' ? (
        <G>
          <Path d="M86 99 Q100 118 114 99 Q100 106 86 99 Z" fill={ink} />
          <G transform="translate(100 109) scale(1 0.55)">
            <Circle cx="0" cy="0" r="6.5" fill={COLORS.danger} opacity="0.85" />
          </G>
        </G>
      ) : state === 'happy' ? (
        <Path d="M88 99 Q100 113 112 99 Q100 105 88 99 Z" fill={ink} />
      ) : state === 'thinking' ? (
        <Circle cx="103" cy="103" r="4.2" fill="none" stroke={ink} strokeWidth="3" />
      ) : state === 'encouraging' ? (
        <Path d="M87 100 Q100 111 113 100" fill="none" stroke={ink} strokeWidth="3.8" strokeLinecap="round" />
      ) : (
        <Path d="M90 100 Q100 108.5 110 100" fill="none" stroke={ink} strokeWidth="3.6" strokeLinecap="round" />
      )}
      </G>
    </Svg>
  );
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
  const [blinking, setBlinking] = useState(false);
  const displayState = override ?? state;
  const tappable = tapCycle || !!onPress;
  const gid = 'nura' + React.useId().replace(/[^a-zA-Z0-9]/g, '');

  const motion = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;

  // A new controlled state (e.g. next quiz answer) wins over a tap cycle.
  useEffect(() => {
    setOverride(null);
  }, [state]);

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
    Animated.spring(scale, { toValue: 1, friction: 5, tension: 140, useNativeDriver: true }).start();
  }, [displayState, motionKnown, reducedMotion, scale]);

  // Blink only while her eyes are open in the artwork.
  useEffect(() => {
    if (!motionKnown || reducedMotion || displayState === 'happy' || displayState === 'celebrating') {
      setBlinking(false);
      return undefined;
    }
    let closeTimer: ReturnType<typeof setTimeout> | undefined;
    const interval = setInterval(() => {
      setBlinking(true);
      closeTimer = setTimeout(() => setBlinking(false), 140);
    }, 3400);
    return () => {
      clearInterval(interval);
      if (closeTimer) clearTimeout(closeTimer);
    };
  }, [displayState, motionKnown, reducedMotion]);

  const handlePress = useCallback(() => {
    const next = TAP_CYCLE[(TAP_CYCLE.indexOf(displayState) + 1) % TAP_CYCLE.length] ?? 'happy';
    if (tapCycle) setOverride(next);
    if (!reducedMotion) {
      Animated.sequence([
        Animated.timing(scale, { toValue: 0.9, duration: 90, useNativeDriver: true }),
        Animated.spring(scale, { toValue: 1, friction: 4, tension: 160, useNativeDriver: true }),
      ]).start();
    }
    onPress?.(tapCycle ? next : displayState);
  }, [displayState, onPress, reducedMotion, scale, tapCycle]);

  const { amp, sway } = MOTION[displayState];
  const unit = size / 120;
  const translateY = motion.interpolate({ inputRange: [0, 1], outputRange: [0, -amp * unit] });
  const rotate = motion.interpolate({ inputRange: [0, 1], outputRange: [`${-sway}deg`, `${sway}deg`] });

  const artwork = (
    <Animated.View
      style={{
        width: size,
        height: size,
        transform: reducedMotion ? [{ scale: 1 }] : [{ translateY }, { rotate }, { scale }],
      }}
    >
      <NuraArtwork state={displayState} blinking={blinking} gid={gid} />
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
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityHint="Nura reacts and changes expression"
        hitSlop={size < 44 ? Math.ceil((44 - size) / 2) : 4}
        style={({ pressed }) => [
          { width: Math.max(size, 44), height: Math.max(size, 44), alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.92 : 1 },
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
