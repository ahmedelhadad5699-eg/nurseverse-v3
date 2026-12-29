import React from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  ViewStyle,
} from 'react-native';
import type { StyleProp } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Circle, Defs, LinearGradient as SG, Path, Stop } from 'react-native-svg';
import Ionicons from '@expo/vector-icons/Ionicons';
import { UI } from './kit';
import { BRAND_MARK_SOURCE } from './brandMark';
import { BRAND_LOGO_SOURCE } from './brandLogo';
import {
  COLORS,
  CATEGORY,
  ELEVATION,
  FONT_SIZE,
  RADIUS,
  SPACING,
  STATUS,
  TOUCH,
  TYPE,
  blackAlpha,
  cyanAlpha,
  focusBorder,
  pressFeedback,
  whiteAlpha,
  withAlpha,
  GRADIENTS,
} from '../theme';
import { ecgStripPath } from '../utils/ecgWaveform';

// One whole normal-sinus beat (rounded P, flat PR, small Q, tall
// narrow R, S below baseline, flat ST, rounded broader T) from the
// shared morphology in src/utils/ecgWaveform.ts, in identity cyan.
const HERO_ECG_PATH = ecgStripPath({
  width: 340,
  baselineY: 34,
  amplitude: 24,
  beatStartXs: [118],
  pxPerSecond: 200,
});

export { UI };
type IconName = React.ComponentProps<typeof Ionicons>['name'];

/**
 * Owner decision 2026-12-29: the translucent half-circles behind the
 * cards apply on every interface. One shared component, same geometry
 * and alpha everywhere, flat translucent cyan — no neon glow.
 */
export function HalfCircles() {
  return (
    <>
      <View
        pointerEvents="none"
        accessible={false}
        importantForAccessibility="no-hide-descendants"
        style={{
          position: 'absolute',
          top: -90,
          right: -70,
          width: 260,
          height: 260,
          borderRadius: 130,
          backgroundColor: cyanAlpha(0.1),
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <View
        pointerEvents="none"
        accessible={false}
        importantForAccessibility="no-hide-descendants"
        style={{
          position: 'absolute',
          top: 260,
          left: -120,
          width: 240,
          height: 240,
          borderRadius: 120,
          backgroundColor: cyanAlpha(0.07),
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
    </>
  );
}

export function Screen({
  children,
  contentWidth,
}: {
  children: React.ReactNode;
  contentWidth?: number;
}) {
  return (
    <LinearGradient
      colors={[...GRADIENTS.screen]}
      style={{ flex: 1, overflow: 'hidden', minWidth: 0 }}
    >
      <HalfCircles />
      {contentWidth ? (
        <View
          style={{
            flex: 1,
            width: '100%',
            minWidth: 0,
            maxWidth: contentWidth,
            alignSelf: 'center',
          }}
        >
          {children}
        </View>
      ) : (
        children
      )}
    </LinearGradient>
  );
}
export function Logo({ h = 40 }: { h?: number }) {
  return (
    <Image
      source={BRAND_LOGO_SOURCE}
      style={{ height: h, width: h * 1.33, maxWidth: '100%', flexShrink: 1 }}
      resizeMode="contain"
      accessibilityRole="image"
      accessibilityLabel="NurseVerse V3"
    />
  );
}
export function Glass({
  children,
  style,
  glow,
  variant,
  onPress,
  disabled,
  accessibilityLabel,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  glow?: boolean;
  variant?: 'default' | 'raised' | 'selected' | 'glow' | 'flat';
  onPress?: () => void;
  disabled?: boolean;
  accessibilityLabel?: string;
}) {
  const [focused, setFocused] = React.useState(false);
  const base = [
    s.glass,
    variant === 'raised' && s.glassRaised,
    variant === 'flat' && s.glassFlat,
    (glow || variant === 'glow' || variant === 'selected') && s.glow,
  ];
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityState={{ disabled: !!disabled }}
        style={({ pressed }) => [
          ...base,
          { minHeight: TOUCH.min, minWidth: 0, maxWidth: '100%' },
          focused && !disabled ? { borderColor: COLORS.cyan } : null,
          pressed && !disabled ? { borderColor: cyanAlpha(0.65) } : null,
          pressFeedback(pressed, { disabled }),
          style,
        ]}
      >
        {children}
      </Pressable>
    );
  }
  return <View style={[...base, { minWidth: 0, maxWidth: '100%' }, style]}>{children}</View>;
}
export function Hero({
  children,
  colors = [...GRADIENTS.hero] as string[],
  style,
}: {
  children: React.ReactNode;
  colors?: string[];
  style?: ViewStyle;
}) {
  return (
    <LinearGradient
      colors={colors as [string, string, ...string[]]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[s.hero, style]}
    >
      {/* Soft circles fill the card; the ECG line is pinned to a short band at the
          bottom edge so it never stretches across the text of a tall card. */}
      <Svg
        width="100%"
        height="100%"
        style={StyleSheet.absoluteFill}
        accessible={false}
        importantForAccessibility="no-hide-descendants"
        viewBox="0 0 340 200"
        preserveAspectRatio="xMaxYMax slice"
      >
        <Circle cx="300" cy="30" r="90" fill={blackAlpha(0.16)} />
        <Circle cx="330" cy="170" r="60" fill={blackAlpha(0.1)} />
      </Svg>
      <View
        pointerEvents="none"
        accessible={false}
        importantForAccessibility="no-hide-descendants"
        style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 44 }}
      >
        <Svg width="100%" height="44" viewBox="0 0 340 44" preserveAspectRatio="none">
          <Path
            d={HERO_ECG_PATH}
            stroke={cyanAlpha(0.28)}
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      </View>
      <View style={{ paddingBottom: SPACING.xxl, minWidth: 0 }}>{children}</View>
    </LinearGradient>
  );
}
export function CTA({
  label,
  icon,
  trailing,
  ghost,
  onPress,
  disabled,
  loading,
}: {
  label: string;
  icon?: IconName;
  trailing?: IconName;
  ghost?: boolean;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
}) {
  const [focused, setFocused] = React.useState(false);
  const isDisabled = !!disabled || !!loading;
  const a11y = {
    accessibilityRole: 'button' as const,
    accessibilityLabel: label,
    accessibilityState: { disabled: isDisabled, busy: !!loading },
  };
  if (ghost)
    return (
      <Pressable
        onPress={onPress}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        disabled={isDisabled}
        {...a11y}
        style={({ pressed }) => [
          s.cta,
          {
            borderWidth: 2,
            borderColor: focused && !isDisabled ? COLORS.cyan : COLORS.border,
            backgroundColor: COLORS.glass1,
          },
          pressFeedback(pressed, { disabled: isDisabled }),
        ]}
      >
        {loading ? (
          <ActivityIndicator color={UI.cyan} />
        ) : icon ? (
          <Ionicons name={icon} size={20} color={UI.text} />
        ) : null}
        <Text style={[s.ctaT, { color: UI.text }]}>{label}</Text>
        {trailing && !loading ? <Ionicons name={trailing} size={20} color={UI.text} /> : null}
      </Pressable>
    );
  return (
    <Pressable
      onPress={onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      disabled={isDisabled}
      {...a11y}
      style={({ pressed }) => [
        s.ctaShadow,
        focusBorder(focused && !isDisabled),
        pressFeedback(pressed, { disabled: isDisabled }),
      ]}
    >
      <LinearGradient colors={[...GRADIENTS.cta]} style={s.cta}>
        {loading ? (
          <ActivityIndicator color={COLORS.onCyan} />
        ) : icon ? (
          <Ionicons name={icon} size={20} color={COLORS.onCyan} />
        ) : null}
        <Text style={[s.ctaT, { color: COLORS.onCyan }]}>{label}</Text>
        {trailing && !loading ? <Ionicons name={trailing} size={20} color={COLORS.onCyan} /> : null}
      </LinearGradient>
    </Pressable>
  );
}
/** Live text field in the v5 glass style. */
export function Input({
  icon,
  value,
  onChangeText,
  placeholder,
  secure,
  onSubmitEditing,
  keyboardType,
  autoCapitalize,
  autoComplete,
  textContentType,
  returnKeyType,
  right,
  error,
  helperText,
  accessibilityLabel,
}: {
  icon: IconName;
  value: string;
  onChangeText: (v: string) => void;
  placeholder: string;
  secure?: boolean;
  onSubmitEditing?: () => void;
  keyboardType?: 'default' | 'email-address';
  autoCapitalize?: 'none' | 'words';
  right?: React.ReactNode;
  error?: string;
  helperText?: string;
  accessibilityLabel?: string;
  autoComplete?: React.ComponentProps<typeof TextInput>['autoComplete'];
  textContentType?: React.ComponentProps<typeof TextInput>['textContentType'];
  returnKeyType?: React.ComponentProps<typeof TextInput>['returnKeyType'];
}) {
  const [focused, setFocused] = React.useState(false);
  // RN 0.76 types omit aria-invalid / accessibilityState.invalid, but
  // RN-web forwards aria-invalid to the DOM input; native ignores both.
  const invalidProps = error
    ? ({ 'aria-invalid': true, accessibilityState: { invalid: true } } as unknown as Partial<
        React.ComponentProps<typeof TextInput>
      >)
    : undefined;
  return (
    <View style={{ minWidth: 0, maxWidth: '100%' }}>
      <View style={[s.field, focused && s.fieldFocused, error ? s.fieldError : null]}>
        <Ionicons
          name={icon}
          size={20}
          color={error ? STATUS.danger.fg : UI.cyan}
          accessible={false}
          importantForAccessibility="no-hide-descendants"
        />
        <TextInput
          style={s.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={UI.muted}
          secureTextEntry={secure}
          onSubmitEditing={onSubmitEditing}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize ?? 'none'}
          autoComplete={autoComplete}
          textContentType={textContentType}
          returnKeyType={returnKeyType}
          {...invalidProps}
          autoCorrect={false}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          accessibilityLabel={accessibilityLabel ?? placeholder}
          accessibilityHint={error ?? helperText}
        />
        {right}
      </View>
      {error ? (
        <Text style={s.fieldMsgError} accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : helperText ? (
        <Text style={s.fieldMsg}>{helperText}</Text>
      ) : null}
    </View>
  );
}
export function Ring({
  pct: rawPct,
  size = 64,
  label,
}: {
  pct: number;
  size?: number;
  label?: string;
}) {
  const pct = Number.isNaN(rawPct) ? 0 : Math.max(0, Math.min(100, Math.round(rawPct))); // NaN -> 0%
  const safeSize = Number.isFinite(size) && size > 0 ? size : 64;
  const gid = 'rg' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const r = Math.max(0, (safeSize - 10) / 2);
  const c = 2 * Math.PI * r;
  return (
    <View
      style={{
        width: safeSize,
        height: safeSize,
        maxWidth: '100%',
        aspectRatio: 1,
        alignItems: 'center',
        justifyContent: 'center',
      }}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label ? `${label}: ${pct}%` : `Progress ${pct}%`}
      accessibilityValue={{
        min: 0,
        max: 100,
        now: Math.max(0, Math.min(100, pct)),
        text: `${pct}%`,
      }}
    >
      <Svg
        width={safeSize}
        height={safeSize}
        style={StyleSheet.absoluteFill}
        accessible={false}
        importantForAccessibility="no-hide-descendants"
      >
        <Defs>
          <SG id={gid} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={GRADIENTS.ring[0]} />
            <Stop offset="1" stopColor={GRADIENTS.ring[1]} />
          </SG>
        </Defs>
        <Circle
          cx={safeSize / 2}
          cy={safeSize / 2}
          r={r}
          stroke={COLORS.glass3}
          strokeWidth={6}
          fill="none"
        />
        <Circle
          cx={safeSize / 2}
          cy={safeSize / 2}
          r={r}
          stroke={`url(#${gid})`}
          strokeWidth={6}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${(c * pct) / 100} ${c}`}
          transform={`rotate(-90 ${safeSize / 2} ${safeSize / 2})`}
        />
      </Svg>
      <Text
        style={{
          color: UI.text,
          fontWeight: '800',
          fontSize: Math.max(11, Math.min(FONT_SIZE.xl, safeSize / 4)),
          textAlign: 'center',
          maxWidth: Math.max(0, safeSize - 16),
        }}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.7}
      >
        {label ?? `${pct}%`}
      </Text>
    </View>
  );
}
export function Stat({
  icon,
  value,
  label,
  tint,
}: {
  icon: IconName;
  value: string;
  label: string;
  tint: string;
}) {
  return (
    <Glass style={{ flex: 1, minWidth: 0, padding: SPACING.md }}>
      <View accessible accessibilityLabel={`${label}: ${value}`} style={{ minWidth: 0 }}>
        <View
          style={{
            width: 34,
            height: 34,
            borderRadius: RADIUS.md,
            backgroundColor: withAlpha(tint, 0.15),
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: SPACING.sm,
          }}
        >
          <Ionicons name={icon} size={19} color={tint} />
        </View>
        <Text
          style={{ color: UI.text, fontSize: FONT_SIZE.xl, lineHeight: 28, fontWeight: '800' }}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.7}
        >
          {value}
        </Text>
        <Text style={{ ...TYPE.muted, marginTop: SPACING.xxs, flexShrink: 1 }}>{label}</Text>
      </View>
    </Glass>
  );
}
export function Tile({
  icon,
  title,
  sub,
  c1,
  c2,
  onPress,
}: {
  icon: IconName;
  title: string;
  sub: string;
  c1: string;
  c2: string;
  onPress?: () => void;
}) {
  return (
    <Glass
      onPress={onPress}
      accessibilityLabel={`${title}. ${sub}`}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.md,
        padding: SPACING.lg,
        minHeight: TOUCH.min,
      }}
    >
      <LinearGradient
        colors={[c1, c2]}
        style={{
          flexShrink: 0,
          width: 46,
          height: 46,
          borderRadius: RADIUS.lg,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Ionicons name={icon} size={23} color={COLORS.onCyan} />
      </LinearGradient>
      <View style={{ flex: 1, minWidth: 0 }}>
        {/* 3 lines: 2-col tiles at 320dp ellipsised long titles ("DKA & Distinctive Presentations"). */}
        <Text
          style={{
            color: UI.text,
            fontSize: FONT_SIZE.md,
            lineHeight: 21,
            fontWeight: '700',
            flexShrink: 1,
            minWidth: 0,
          }}
          numberOfLines={3}
        >
          {title}
        </Text>
        <Text style={{ ...TYPE.muted, marginTop: SPACING.xxs, flexShrink: 1 }} numberOfLines={2}>
          {sub}
        </Text>
      </View>
      {onPress ? (
        <Ionicons name="chevron-forward" size={18} color={UI.muted} style={{ flexShrink: 0 }} />
      ) : null}
    </Glass>
  );
}
export function Pill({
  label,
  on,
  icon,
  onPress,
  disabled,
  tone,
}: {
  label: string;
  on?: boolean;
  icon?: IconName;
  onPress?: () => void;
  disabled?: boolean;
  tone?: 'default' | 'hero';
}) {
  const [focused, setFocused] = React.useState(false);
  // On the hero gradient the default muted/cyan-wash pairing fails AA
  // (muted 3.33:1, cyan on its own wash 3.64:1 on the lightest stop);
  // tone="hero" seats the label on dark artwork glass instead, where
  // textSoft/cyanSoft clear AA with margin. See theme TYPE.hero*.
  const hero = tone === 'hero';
  const fg = hero ? (on ? COLORS.cyanSoft : COLORS.textSoft) : on ? UI.cyan : UI.muted;
  const inner = (
    <>
      {icon ? <Ionicons name={icon} size={14} color={fg} style={{ flexShrink: 0 }} /> : null}
      <Text style={{ ...TYPE.label, color: fg, flexShrink: 1, minWidth: 0, textAlign: 'center' }}>
        {label}
      </Text>
    </>
  );
  const pillStyle = [
    s.pill,
    hero && { backgroundColor: COLORS.surfaceArtwork, borderColor: on ? UI.cyan : cyanAlpha(0.45) },
    !hero && on && { backgroundColor: cyanAlpha(0.16), borderColor: UI.cyan },
    on && ELEVATION.cta,
  ];
  if (!onPress) return <View style={pillStyle}>{inner}</View>;
  return (
    <Pressable
      onPress={onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: !!on, disabled: !!disabled }}
      style={({ pressed }) => [
        ...pillStyle,
        focused && !disabled ? { borderColor: COLORS.cyan } : null,
        pressFeedback(pressed, { disabled, small: true }),
      ]}
    >
      {inner}
    </Pressable>
  );
}

/** Thin cyan progress bar; pct is clamped and announced as a progressbar. */
export function ProgressBar({
  pct: rawPct,
  label,
  height = 8,
}: {
  pct: number;
  label?: string;
  height?: number;
}) {
  const pct = Number.isNaN(rawPct) ? 0 : Math.max(0, Math.min(100, rawPct)); // NaN -> 0%
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label ? `${label}: ${Math.round(pct)}%` : `Progress ${Math.round(pct)}%`}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(pct), text: `${Math.round(pct)}%` }}
      style={{
        height: Number.isFinite(height) && height > 0 ? Math.min(height, 16) : 8,
        width: '100%',
        maxWidth: '100%',
        minWidth: 0,
        borderRadius: RADIUS.pill,
        backgroundColor: COLORS.track,
        overflow: 'hidden',
      }}
    >
      <View
        style={{
          width: `${pct}%`,
          height: '100%',
          borderRadius: RADIUS.pill,
          backgroundColor: UI.cyan,
        }}
      />
    </View>
  );
}

/** Section heading with optional eyebrow + real "View all" action. */
export function SectionTitle({
  eyebrow,
  title,
  actionLabel,
  onAction,
}: {
  eyebrow?: string;
  title: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  const [focused, setFocused] = React.useState(false);
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: SPACING.md,
        minWidth: 0,
        maxWidth: '100%',
      }}
    >
      <View style={{ flex: 1, minWidth: 0 }}>
        {eyebrow ? <Text style={TYPE.eyebrow}>{eyebrow}</Text> : null}
        <Text style={TYPE.h3} accessibilityRole="header">
          {title}
        </Text>
      </View>
      {actionLabel && onAction ? (
        <Pressable
          onPress={onAction}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          style={({ pressed }) => [
            {
              minHeight: TOUCH.min,
              minWidth: TOUCH.min,
              flexShrink: 1,
              maxWidth: '45%',
              justifyContent: 'center',
              paddingHorizontal: SPACING.sm,
              borderRadius: RADIUS.sm,
              borderWidth: 1,
              borderColor: focused ? COLORS.cyan : 'transparent',
            },
            pressFeedback(pressed, { small: true }),
          ]}
        >
          <Text style={{ ...TYPE.label, color: UI.cyan, textAlign: 'right', flexShrink: 1 }}>
            {actionLabel}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}
const s = StyleSheet.create({
  glass: {
    borderRadius: RADIUS.card,
    backgroundColor: whiteAlpha(0.055),
    borderWidth: 1,
    borderColor: COLORS.borderGlass,
    padding: SPACING.lg,
    ...ELEVATION.card,
  },
  glassRaised: {
    backgroundColor: COLORS.surface2,
    borderColor: COLORS.border,
    ...ELEVATION.raised,
  },
  glassFlat: {
    backgroundColor: COLORS.glass1,
    borderColor: COLORS.borderSoft,
    shadowOpacity: 0,
    elevation: 0,
  },
  glow: { borderColor: cyanAlpha(0.45), boxShadow: `0 0 24px ${cyanAlpha(0.18)}` } as ViewStyle,
  hero: {
    borderRadius: RADIUS.hero,
    padding: SPACING.xl,
    overflow: 'hidden',
    maxWidth: '100%',
    minWidth: 0,
    boxShadow: `0 12px 30px ${cyanAlpha(0.3)}`,
  } as ViewStyle,
  cta: {
    minHeight: TOUCH.cta,
    minWidth: 0,
    maxWidth: '100%',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
  },
  ctaShadow: {
    borderRadius: RADIUS.pill,
    minWidth: 0,
    maxWidth: '100%',
    boxShadow: `0 8px 22px ${cyanAlpha(0.3)}`,
  } as ViewStyle,
  ctaT: {
    fontSize: FONT_SIZE.md,
    lineHeight: 21,
    fontWeight: '800',
    flexShrink: 1,
    minWidth: 0,
    textAlign: 'center',
  },
  pill: {
    alignSelf: 'flex-start',
    flexShrink: 1,
    maxWidth: '100%',
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    minHeight: TOUCH.min,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: UI.line,
    backgroundColor: COLORS.glass1,
  },
  field: {
    minHeight: TOUCH.input,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: cyanAlpha(0.45),
    backgroundColor: whiteAlpha(0.05),
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingHorizontal: SPACING.lg,
  },
  fieldFocused: { borderColor: UI.cyan, ...ELEVATION.glow },
  fieldError: { borderColor: COLORS.danger },
  fieldMsg: { ...TYPE.caption, color: UI.muted, marginTop: SPACING.xs, marginLeft: SPACING.xs },
  fieldMsgError: {
    color: STATUS.danger.fg,
    fontSize: FONT_SIZE.sm,
    lineHeight: 18,
    fontWeight: '600',
    marginTop: SPACING.xs,
    marginLeft: SPACING.xs,
  },
  input: {
    flex: 1,
    minWidth: 0,
    minHeight: TOUCH.min,
    color: UI.text,
    fontSize: FONT_SIZE.md,
    paddingVertical: 0,
    outlineStyle: 'none',
  } as never,
});

/**
 * BrandMark: the locked NurseVerse identity mark — heart outline with a
 * medical cross and stethoscope (assets/brand/icon-transparent.png, the
 * mark from the logo lockup) — seated in a glowing glass disc.
 * Owner directive 2026-12-07: the cartoon heart mascot ("Nova", eyes and
 * smile) was removed everywhere. Refined the same day: the interactive
 * character is Nura (src/ui/Nura.tsx), an original nurse companion;
 * BrandMark remains the locked logo wherever brand identity belongs.
 * Decorative: surrounding text carries the meaning for assistive tech.
 */
export function BrandMark({ size = 96 }: { size?: number }) {
  const inset = Math.round(size * 0.13);
  return (
    <View
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      style={
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: 1,
          borderColor: cyanAlpha(0.45),
          boxShadow: `0 10px 28px ${cyanAlpha(0.28)}, inset 0 0 0 1px ${whiteAlpha(0.06)}`,
        } as ViewStyle
      }
    >
      <LinearGradient
        colors={[...GRADIENTS.hero]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          flex: 1,
          borderRadius: size / 2,
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        <View
          style={{
            position: 'absolute',
            top: inset / 2,
            left: inset / 2,
            right: inset / 2,
            bottom: inset / 2,
            borderRadius: size / 2,
            borderWidth: 1,
            borderColor: cyanAlpha(0.22),
          }}
        />
        <Image
          source={BRAND_MARK_SOURCE}
          resizeMode="contain"
          accessible={false}
          importantForAccessibility="no-hide-descendants"
          style={{ width: size - inset * 2, height: size - inset * 2 }}
        />
      </LinearGradient>
    </View>
  );
}
export function Badge({
  icon,
  label,
  on,
  c1,
  c2,
}: {
  icon: IconName;
  label: string;
  on?: boolean;
  c1: string;
  c2: string;
}) {
  return (
    <View
      style={{
        alignItems: 'center',
        flexBasis: 76,
        flexShrink: 1,
        minWidth: 60,
        maxWidth: 76,
        gap: SPACING.sm,
      }}
      accessible
      accessibilityLabel={`${label}${on ? ', earned' : ', locked'}`}
    >
      <LinearGradient
        colors={on ? [c1, c2] : [COLORS.surface3, COLORS.surface2]}
        style={{
          opacity: on ? 1 : 0.55,
          width: 62,
          height: 62,
          borderRadius: 31,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 3,
          borderColor: on ? whiteAlpha(0.35) : whiteAlpha(0.08),
        }}
      >
        <Ionicons name={on ? icon : 'lock-closed'} size={26} color={COLORS.white} />
      </LinearGradient>
      <Text
        style={{
          ...TYPE.caption,
          color: on ? UI.text : UI.muted,
          fontWeight: '700',
          textAlign: 'center',
          alignSelf: 'stretch',
        }}
        numberOfLines={2}
      >
        {label}
      </Text>
    </View>
  );
}
export function Confetti() {
  const c = [COLORS.cyan, COLORS.warning, COLORS.danger, CATEGORY.violet, COLORS.success];
  const pts = Array.from({ length: 34 }, (_, i) => ({
    x: ((i * 53) % 370) + 8,
    y: ((i * 97) % 300) + 10,
    r: (i * 37) % 360,
    c: c[i % 5],
    w: 6 + (i % 3) * 3,
  }));
  return (
    <Svg
      width="100%"
      height={320}
      pointerEvents="none"
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      style={{ position: 'absolute', top: 0, left: 0 }}
      viewBox="0 0 390 320"
      preserveAspectRatio="xMidYMid slice"
    >
      {pts.map((p, i) => (
        <Path
          key={i}
          d={`M${p.x} ${p.y} l${p.w} ${p.w / 2}`}
          stroke={p.c}
          strokeWidth={4}
          strokeLinecap="round"
          transform={`rotate(${p.r} ${p.x} ${p.y})`}
          opacity={0.85}
        />
      ))}
    </Svg>
  );
}
