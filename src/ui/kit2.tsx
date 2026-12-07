import React from 'react';
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, TextInput, View, ViewStyle } from 'react-native';
import type { StyleProp } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Circle, Defs, LinearGradient as SG, Path, Stop } from 'react-native-svg';
import Ionicons from '@expo/vector-icons/Ionicons';
import { UI } from './kit';
import { COLORS, CATEGORY, ELEVATION, RADIUS, SPACING, STATUS, TOUCH, TYPE, cyanAlpha, pressFeedback, whiteAlpha, GRADIENTS } from '../theme';

export { UI };
type IconName = React.ComponentProps<typeof Ionicons>['name'];
const LOGO = require('../../assets/brand/logo.png');
const BRAND_MARK = require('../../assets/brand/icon-transparent.png');

export function Screen({ children, contentWidth }: { children: React.ReactNode; contentWidth?: number }) {
  return (
    <LinearGradient colors={[...GRADIENTS.screen]} style={{ flex: 1 }}>
      <View pointerEvents="none" accessible={false} importantForAccessibility="no-hide-descendants" style={{ position: 'absolute', top: -90, right: -70, width: 260, height: 260, borderRadius: 130, backgroundColor: cyanAlpha(0.10) }} />
      <View pointerEvents="none" accessible={false} importantForAccessibility="no-hide-descendants" style={{ position: 'absolute', top: 260, left: -120, width: 240, height: 240, borderRadius: 120, backgroundColor: cyanAlpha(0.07) }} />
      {contentWidth ? (
        <View style={{ flex: 1, width: '100%', maxWidth: contentWidth, alignSelf: 'center' }}>{children}</View>
      ) : (
        children
      )}
    </LinearGradient>
  );
}
export function Logo({ h = 40 }: { h?: number }) {
  return <Image source={LOGO} style={{ height: h, width: h * 1.33 }} resizeMode="contain" accessibilityRole="image" accessibilityLabel="NurseVerse V3" />;
}
export function Top({ title, left = 'menu', right, logo }: { title?: string; left?: IconName; right?: IconName; logo?: boolean }) {
  return (
    <View style={s.top}>
      <View style={s.glassBtn} accessible={false} importantForAccessibility="no-hide-descendants"><Ionicons name={left} size={22} color={UI.text} /></View>
      {logo ? <Logo h={40} /> : <Text style={s.topT} accessibilityRole="header">{title}</Text>}
      <View style={{ flex: 1 }} />
      {right ? <View style={s.glassBtn} accessible={false} importantForAccessibility="no-hide-descendants"><Ionicons name={right} size={20} color={UI.text} /></View> : null}
    </View>
  );
}
export function Glass({ children, style, glow, variant, onPress, disabled, accessibilityLabel }: {
  children: React.ReactNode; style?: StyleProp<ViewStyle>; glow?: boolean;
  variant?: 'default' | 'raised' | 'glow' | 'flat';
  onPress?: () => void; disabled?: boolean; accessibilityLabel?: string;
}) {
  const base = [s.glass, variant === 'raised' && s.glassRaised, variant === 'flat' && s.glassFlat, (glow || variant === 'glow') && s.glow];
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityState={{ disabled: !!disabled }}
        style={({ pressed }) => [...base, { minHeight: TOUCH.min }, pressed && !disabled ? { borderColor: cyanAlpha(0.65) } : null, pressFeedback(pressed, { disabled }), style]}
      >
        {children}
      </Pressable>
    );
  }
  return <View style={[...base, style]}>{children}</View>;
}
export function Hero({ children, colors = [...GRADIENTS.hero] as string[], style }: { children: React.ReactNode; colors?: string[]; style?: ViewStyle }) {
  return (
    <LinearGradient colors={colors as [string, string, ...string[]]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[s.hero, style]}>
      {/* Soft circles fill the card; the ECG line is pinned to a short band at the
          bottom edge so it never stretches across the text of a tall card. */}
      <Svg width="100%" height="100%" style={StyleSheet.absoluteFill} accessible={false} importantForAccessibility="no-hide-descendants" viewBox="0 0 340 200" preserveAspectRatio="xMaxYMax slice">
        <Circle cx="300" cy="30" r="90" fill={COLORS.dividerGlass} />
        <Circle cx="330" cy="170" r="60" fill={COLORS.cyanDim} />
      </Svg>
      <View pointerEvents="none" accessible={false} importantForAccessibility="no-hide-descendants" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 44 }}>
        <Svg width="100%" height="44" viewBox="0 0 340 44" preserveAspectRatio="none">
          <Path d="M0 36 L120 36 L138 22 L156 42 L174 10 L192 36 L340 36" stroke={cyanAlpha(0.28)} strokeWidth="2" fill="none" strokeLinejoin="round" />
        </Svg>
      </View>
      <View style={{ paddingBottom: 26 }}>{children}</View>
    </LinearGradient>
  );
}
export function CTA({ label, icon, trailing, ghost, onPress, disabled, loading }: { label: string; icon?: IconName; trailing?: IconName; ghost?: boolean; onPress?: () => void; disabled?: boolean; loading?: boolean }) {
  const isDisabled = !!disabled || !!loading;
  const a11y = { accessibilityRole: 'button' as const, accessibilityLabel: label, accessibilityState: { disabled: isDisabled, busy: !!loading } };
  if (ghost)
    return (
      <Pressable onPress={onPress} disabled={isDisabled} {...a11y} style={({ pressed }) => [s.cta, { borderWidth: 1, borderColor: UI.line, backgroundColor: COLORS.glass1 }, pressFeedback(pressed, { disabled: isDisabled })]}>
        {loading ? <ActivityIndicator color={UI.cyan} /> : icon ? <Ionicons name={icon} size={20} color={UI.text} /> : null}<Text style={[s.ctaT, { color: UI.text }]}>{label}</Text>{trailing && !loading ? <Ionicons name={trailing} size={20} color={UI.text} /> : null}
      </Pressable>
    );
  return (
    <Pressable onPress={onPress} disabled={isDisabled} {...a11y} style={({ pressed }) => [s.ctaShadow, pressFeedback(pressed, { disabled: isDisabled })]}>
      <LinearGradient colors={[...GRADIENTS.cta]} style={s.cta}>
        {loading ? <ActivityIndicator color={COLORS.onCyan} /> : icon ? <Ionicons name={icon} size={20} color={COLORS.onCyan} /> : null}<Text style={[s.ctaT, { color: COLORS.onCyan }]}>{label}</Text>{trailing && !loading ? <Ionicons name={trailing} size={20} color={COLORS.onCyan} /> : null}
      </LinearGradient>
    </Pressable>
  );
}
/** Live text field in the v5 glass style. */
export function Input({ icon, value, onChangeText, placeholder, secure, onSubmitEditing, keyboardType, autoCapitalize, right, error, helperText, accessibilityLabel }: {
  icon: IconName; value: string; onChangeText: (v: string) => void; placeholder: string; secure?: boolean;
  onSubmitEditing?: () => void; keyboardType?: 'default' | 'email-address'; autoCapitalize?: 'none' | 'words'; right?: React.ReactNode;
  error?: string; helperText?: string; accessibilityLabel?: string;
}) {
  const [focused, setFocused] = React.useState(false);
  return (
    <View>
      <View style={[s.field, focused && s.fieldFocused, error ? s.fieldError : null]}>
        <Ionicons name={icon} size={20} color={error ? STATUS.danger.fg : UI.cyan} accessible={false} importantForAccessibility="no-hide-descendants" />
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
          autoCorrect={false}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          accessibilityLabel={accessibilityLabel ?? placeholder}
          accessibilityHint={error ?? helperText}
        />
        {right}
      </View>
      {error ? (
        <Text style={s.fieldMsgError} accessibilityLiveRegion="polite">{error}</Text>
      ) : helperText ? (
        <Text style={s.fieldMsg}>{helperText}</Text>
      ) : null}
    </View>
  );
}
export function Ring({ pct: rawPct, size = 64, label }: { pct: number; size?: number; label?: string }) {
  const pct = Math.max(0, Math.min(100, Math.round(rawPct)));
  const gid = 'rg' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const r = (size - 10) / 2; const c = 2 * Math.PI * r;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }} accessible accessibilityRole="progressbar" accessibilityLabel={label ? `${label}: ${pct}%` : `Progress ${pct}%`} accessibilityValue={{ min: 0, max: 100, now: Math.max(0, Math.min(100, pct)), text: `${pct}%` }}>
      <Svg width={size} height={size} style={StyleSheet.absoluteFill} accessible={false} importantForAccessibility="no-hide-descendants">
        <Defs><SG id={gid} x1="0" y1="0" x2="1" y2="1"><Stop offset="0" stopColor={GRADIENTS.ring[0]} /><Stop offset="1" stopColor={GRADIENTS.ring[1]} /></SG></Defs>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={COLORS.glass3} strokeWidth={6} fill="none" />
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={`url(#${gid})`} strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray={`${c * pct / 100} ${c}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      </Svg>
      <Text style={{ color: UI.text, fontWeight: '800', fontSize: size / 4 }}>{label ?? `${pct}%`}</Text>
    </View>
  );
}
export function Stat({ icon, value, label, tint }: { icon: IconName; value: string; label: string; tint: string }) {
  return (
    <Glass style={{ flex: 1, padding: 14 }}>
      <View accessible accessibilityLabel={`${label}: ${value}`}>
      <View style={{ width: 34, height: 34, borderRadius: 11, backgroundColor: tint + '26', alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}><Ionicons name={icon} size={19} color={tint} /></View>
      <Text style={{ color: UI.text, fontSize: 20, fontWeight: '800' }}>{value}</Text>
      <Text style={{ color: UI.muted, fontSize: 12, marginTop: 2 }}>{label}</Text>
      </View>
    </Glass>
  );
}
export function Tile({ icon, title, sub, c1, c2, onPress }: { icon: IconName; title: string; sub: string; c1: string; c2: string; onPress?: () => void }) {
  return (
    <Glass onPress={onPress} accessibilityLabel={`${title}. ${sub}`} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14 }}>
      <LinearGradient colors={[c1, c2]} style={{ width: 46, height: 46, borderRadius: 15, alignItems: 'center', justifyContent: 'center' }}><Ionicons name={icon} size={23} color={COLORS.white} /></LinearGradient>
      <View style={{ flex: 1 }}><Text style={{ color: UI.text, fontSize: 16, fontWeight: '700' }} numberOfLines={1}>{title}</Text><Text style={{ color: UI.muted, fontSize: 12, marginTop: 2 }} numberOfLines={1}>{sub}</Text></View>
      <Ionicons name="chevron-forward" size={18} color={UI.muted} />
    </Glass>
  );
}
export function Pill({ label, on, icon, onPress, disabled }: { label: string; on?: boolean; icon?: IconName; onPress?: () => void; disabled?: boolean }) {
  const inner = <>{icon ? <Ionicons name={icon} size={14} color={on ? UI.cyan : UI.muted} /> : null}<Text style={{ color: on ? UI.cyan : UI.muted, fontSize: 12, fontWeight: '700' }}>{label}</Text></>;
  const pillStyle = [s.pill, on && { backgroundColor: cyanAlpha(0.16), borderColor: UI.cyan }, on && ELEVATION.cta];
  if (!onPress) return <View style={pillStyle}>{inner}</View>;
  return (
    <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ selected: !!on, disabled: !!disabled }} style={({ pressed }) => [...pillStyle, pressFeedback(pressed, { disabled, small: true })]}>
      {inner}
    </Pressable>
  );
}

/** Thin cyan progress bar; pct is clamped and announced as a progressbar. */
export function ProgressBar({ pct: rawPct, label, height = 8 }: { pct: number; label?: string; height?: number }) {
  const pct = Math.max(0, Math.min(100, rawPct));
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label ? `${label}: ${Math.round(pct)}%` : `Progress ${Math.round(pct)}%`}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(pct), text: `${Math.round(pct)}%` }}
      style={{ height, borderRadius: RADIUS.pill, backgroundColor: COLORS.track, overflow: 'hidden' }}
    >
      <View style={{ width: `${pct}%`, height: '100%', borderRadius: RADIUS.pill, backgroundColor: UI.cyan }} />
    </View>
  );
}

/** Loading placeholder block (decorative; pair with a labelled LoadingState). */
export function Skeleton({ height = 16, width = '100%', style }: { height?: number; width?: number | `${number}%`; style?: StyleProp<ViewStyle> }) {
  return <View accessible={false} importantForAccessibility="no-hide-descendants" style={[{ height, width, borderRadius: RADIUS.md, backgroundColor: COLORS.glass2, borderWidth: 1, borderColor: COLORS.borderSoft }, style]} />;
}

/**
 * Shared empty / loading / error state for kit2 screens (mirrors
 * components/EmptyState): spinner for loading, danger triplet + text for
 * error, real retry action only when onAction is supplied.
 */
export function StateView({ variant = 'empty', icon, title, message, actionLabel, onAction }: {
  variant?: 'empty' | 'loading' | 'error'; icon?: IconName; title: string; message?: string;
  actionLabel?: string; onAction?: () => void;
}) {
  const isError = variant === 'error';
  return (
    <Glass
      variant={isError ? 'flat' : 'default'}
      style={[{ alignItems: 'center', paddingVertical: SPACING.xxxl, paddingHorizontal: SPACING.xl }, isError ? { backgroundColor: STATUS.danger.bg, borderColor: STATUS.danger.border } : null]}
    >
      <View accessibilityLiveRegion="polite" accessibilityState={variant === 'loading' ? { busy: true } : undefined} style={{ alignItems: 'center' }}>
        {variant === 'loading' ? (
          <ActivityIndicator size="large" color={UI.cyan} accessibilityLabel={title} style={{ marginBottom: SPACING.lg }} />
        ) : icon ? (
          <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: isError ? STATUS.danger.bg : UI.cyanDim, borderWidth: 1, borderColor: isError ? STATUS.danger.border : cyanAlpha(0.4), alignItems: 'center', justifyContent: 'center', marginBottom: SPACING.md }} accessible={false} importantForAccessibility="no-hide-descendants">
            <Ionicons name={icon} size={26} color={isError ? STATUS.danger.fg : UI.cyan} />
          </View>
        ) : null}
        <Text style={[TYPE.h3, { textAlign: 'center' }, isError ? { color: STATUS.danger.fg } : null]} accessibilityRole="header">{title}</Text>
        {message ? <Text style={[TYPE.muted, { textAlign: 'center', marginTop: SPACING.sm }]}>{message}</Text> : null}
        {actionLabel && onAction ? (
          <View style={{ marginTop: SPACING.lg, alignSelf: 'stretch' }}>
            <CTA ghost label={actionLabel} onPress={onAction} />
          </View>
        ) : null}
      </View>
    </Glass>
  );
}

/** Section heading with optional eyebrow + real "View all" action. */
export function SectionTitle({ eyebrow, title, actionLabel, onAction }: { eyebrow?: string; title: string; actionLabel?: string; onAction?: () => void }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: SPACING.md }}>
      <View style={{ flex: 1, minWidth: 0 }}>
        {eyebrow ? <Text style={TYPE.eyebrow}>{eyebrow}</Text> : null}
        <Text style={TYPE.h3} accessibilityRole="header">{title}</Text>
      </View>
      {actionLabel && onAction ? (
        <Pressable onPress={onAction} accessibilityRole="button" accessibilityLabel={actionLabel} style={({ pressed }) => [{ minHeight: TOUCH.min, justifyContent: 'center', paddingHorizontal: SPACING.sm }, pressFeedback(pressed, { small: true })]}>
          <Text style={{ color: UI.cyan, fontSize: 13, fontWeight: '700' }}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
export function Tabs2({ active }: { active: string }) {
  const t: [string, IconName, IconName][] = [['Home', 'home', 'home-outline'], ['Learn', 'book', 'book-outline'], ['Quizzes', 'flash', 'flash-outline'], ['Cards', 'albums', 'albums-outline'], ['More', 'grid', 'grid-outline']];
  return (
    <View style={s.tabWrap}>
      <View style={s.tabs}>
        {t.map(([n, on, off]) => (
          <View key={n} style={s.tab}>
            <View style={n === active ? s.tabOn : undefined}><Ionicons name={n === active ? on : off} size={22} color={n === active ? COLORS.onCyan : UI.muted} /></View>
            <Text style={{ fontSize: 10.5, marginTop: 3, color: n === active ? UI.cyan : UI.muted, fontWeight: '700' }}>{n}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
const s = StyleSheet.create({
  top: { height: 60, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, gap: 10 },
  topT: { color: UI.text, fontSize: 20, fontWeight: '800' },
  glassBtn: { width: 44, height: 44, borderRadius: 14, backgroundColor: COLORS.glass2, borderWidth: 1, borderColor: UI.line, alignItems: 'center', justifyContent: 'center' },
  glass: { borderRadius: RADIUS.card, backgroundColor: whiteAlpha(0.055), borderWidth: 1, borderColor: COLORS.borderGlass, padding: SPACING.lg, ...ELEVATION.card },
  glassRaised: { backgroundColor: COLORS.surface2, borderColor: COLORS.border, ...ELEVATION.raised },
  glassFlat: { backgroundColor: COLORS.glass1, borderColor: COLORS.borderSoft, shadowOpacity: 0, elevation: 0 },
  glow: { borderColor: cyanAlpha(0.45), boxShadow: `0 0 24px ${cyanAlpha(0.18)}` } as ViewStyle,
  hero: { borderRadius: 26, padding: 20, overflow: 'hidden', boxShadow: `0 12px 30px ${cyanAlpha(0.30)}` } as ViewStyle,
  cta: { minHeight: TOUCH.cta, borderRadius: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  ctaShadow: { borderRadius: 18, boxShadow: `0 8px 22px ${cyanAlpha(0.30)}` } as ViewStyle,
  ctaT: { fontSize: 16, fontWeight: '800' },
  pill: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 12, minHeight: 44, borderRadius: 999, borderWidth: 1, borderColor: UI.line, backgroundColor: COLORS.glass1 },
  field: { minHeight: TOUCH.input, borderRadius: RADIUS.lg, borderWidth: 1, borderColor: cyanAlpha(0.45), backgroundColor: whiteAlpha(0.05), flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14 },
  fieldFocused: { borderColor: UI.cyan, ...ELEVATION.glow },
  fieldError: { borderColor: COLORS.danger },
  fieldMsg: { ...TYPE.caption, color: UI.muted, marginTop: SPACING.xs, marginLeft: SPACING.xs },
  fieldMsgError: { color: STATUS.danger.fg, fontSize: 13, lineHeight: 18, fontWeight: '600', marginTop: SPACING.xs, marginLeft: SPACING.xs },
  input: { flex: 1, minWidth: 0, minHeight: TOUCH.min, color: UI.text, fontSize: 15, paddingVertical: 0, outlineStyle: 'none' } as never,
  tabWrap: { paddingHorizontal: 14, paddingBottom: 10, paddingTop: 4 },
  tabs: { height: 66, flexDirection: 'row', borderRadius: 24, backgroundColor: COLORS.surface, borderWidth: 1, borderColor: UI.line },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabOn: { width: 44, height: 30, borderRadius: 15, backgroundColor: UI.cyan, alignItems: 'center', justifyContent: 'center' },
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
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        borderWidth: 1,
        borderColor: cyanAlpha(0.45),
        boxShadow: `0 10px 28px ${cyanAlpha(0.28)}, inset 0 0 0 1px ${whiteAlpha(0.06)}`,
      } as ViewStyle}
    >
      <LinearGradient
        colors={[...GRADIENTS.hero]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ flex: 1, borderRadius: size / 2, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}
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
          source={BRAND_MARK}
          resizeMode="contain"
          style={{ width: size - inset * 2, height: size - inset * 2 }}
        />
      </LinearGradient>
    </View>
  );
}
export function Badge({ icon, label, on, c1, c2 }: { icon: IconName; label: string; on?: boolean; c1: string; c2: string }) {
  return (
    <View style={{ alignItems: 'center', width: 76, gap: 6, opacity: on ? 1 : 0.45 }} accessible accessibilityLabel={`${label}${on ? ', earned' : ', locked'}`}>
      <LinearGradient colors={on ? [c1, c2] : [COLORS.surface3, COLORS.surface2]} style={{ width: 62, height: 62, borderRadius: 31, alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: on ? whiteAlpha(0.35) : whiteAlpha(0.08) }}>
        <Ionicons name={on ? icon : 'lock-closed'} size={26} color={COLORS.white} />
      </LinearGradient>
      <Text style={{ color: UI.text, fontSize: 11, fontWeight: '700', textAlign: 'center' }} numberOfLines={2}>{label}</Text>
    </View>
  );
}
export function Confetti() {
  const c = [COLORS.cyan, COLORS.warning, COLORS.danger, CATEGORY.violet, COLORS.success];
  const pts = Array.from({ length: 34 }, (_, i) => ({ x: (i * 53) % 370 + 8, y: (i * 97) % 300 + 10, r: (i * 37) % 360, c: c[i % 5], w: 6 + (i % 3) * 3 }));
  return (
    <Svg width="100%" height={320} accessible={false} importantForAccessibility="no-hide-descendants" style={{ position: 'absolute', top: 0, left: 0 }} viewBox="0 0 390 320">
      {pts.map((p, i) => <Path key={i} d={`M${p.x} ${p.y} l${p.w} ${p.w / 2}`} stroke={p.c} strokeWidth={4} strokeLinecap="round" transform={`rotate(${p.r} ${p.x} ${p.y})`} opacity={0.85} />)}
    </Svg>
  );
}
