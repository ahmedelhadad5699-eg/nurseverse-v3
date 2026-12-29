import React, { useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  ActivityIndicator,
  Animated,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { AuthNavigation } from '../navigation/authRoutes';
import {
  CONTENT_WIDTH,
  COLORS,
  BRAND,
  cyanAlpha,
  whiteAlpha,
  FONT_SIZE,
  SPACING,
  RADIUS,
} from '../theme';
import { useProfileOptional } from '../state/ProfileContext';
import {
  FACEBOOK_GATE_REASON,
  FACEBOOK_LIVE,
  isBackendConfigured,
  SOCIAL_PROVIDERS_LIVE,
} from '../backend/config';
import { socialSignIn, PROVIDER_LABEL, type SocialProvider } from '../backend/socialAuth';
import {
  fetchMyProfile,
  requestPasswordReset,
  saveStudentProfile,
  signInStudent,
} from '../student/remote';
import { saveStudentSession } from '../student/account';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  clearPendingRegistration,
  loadPendingRegistration,
} from '../student/pendingRegistration';
import { secureLocalSecret } from '../security/authHardening';
import { GMAIL_ONLY_MESSAGE, isGmailAddress } from '../security/registrationPolicy';
import { OWNER_ONLY_MESSAGE, canEnterPlatform } from '../security/ownerGate';
import { CTA, Glass, Input, Logo, Screen, UI } from '../ui/kit2';
import Button from '../components/Button';

interface SignInScreenProps {
  navigation?: AuthNavigation;
}

/**
 * Welcome Back / Sign In — previous design restored by owner order
 * 2026-12-29. The heart-on-globe sign-in design was removed from source
 * permanently and must not be reintroduced in any publish. Behavior:
 *
 * Two identities, kept in step:
 * - The on-device profile unlocks with the account password (only its
 *   hash is stored). When a server account exists, sign-in also signs
 *   that in so progress/competency sync; a server refusal never blocks
 *   using the app on this device, but it is said plainly.
 * - If the local unlock fails (e.g. the password was reset by email),
 *   the server account is tried and, on success, the local hash adopts
 *   the new password — otherwise a reset strands the learner.
 * - "Forgot password?" emails a one-time reset link.
 * - Google/Facebook run real OAuth when configured; since 2026-12-11
 *   both are honestly gated (providers not yet set up on the new
 *   Supabase project — see backend/config.ts). Email sign-in works.
 * - A social sign-in with no local profile yet creates one from the
 *   name and email the provider shared, with the learner role.
 */
export default function SignInScreen({ navigation }: SignInScreenProps) {
  const { profile, createProfile, adoptPasswordAndSignIn } = useProfileOptional();
  const [identifier, setIdentifier] = useState('');
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForgotHelp, setShowForgotHelp] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetBusy, setResetBusy] = useState(false);
  const [resetMessage, setResetMessage] = useState<string | null>(null);
  const [busyProvider, setBusyProvider] = useState<SocialProvider | null>(null);
  const [busySignIn, setBusySignIn] = useState(false);
  // Gentle entrance (fade + rise); skipped entirely under reduced motion.
  const entrance = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    let cancelled = false;
    void AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (cancelled) return;
      if (reduce) entrance.setValue(1);
      else Animated.timing(entrance, { toValue: 1, duration: 420, useNativeDriver: true }).start();
    });
    return () => {
      cancelled = true;
    };
  }, [entrance]);
  const socialReady = isBackendConfigured() && SOCIAL_PROVIDERS_LIVE;
  // 2026-12-11: providers not yet configured on the new Supabase project (config.ts).
  const providerReady = (provider: SocialProvider) =>
    socialReady && (provider === 'google' || FACEBOOK_LIVE);

  const handleSocial = async (provider: SocialProvider) => {
    if (!providerReady(provider)) {
      setError(
        provider === 'facebook'
          ? FACEBOOK_GATE_REASON
          : `${PROVIDER_LABEL[provider]} sign-in is not live yet. Email sign-in and on-device learning still work.`,
      );
      return;
    }
    setBusyProvider(provider);
    setError(null);
    const result = await socialSignIn(provider);
    setBusyProvider(null);
    if (!result.ok) {
      if (result.reason !== 'cancelled') setError(result.message);
      return;
    }
    if (!result.session) {
      setError('Sign-in did not create a confirmed session, so entry stays closed. Try again.');
      return;
    }
    if (!canEnterPlatform(result.session.email)) {
      setError(OWNER_ONLY_MESSAGE);
      return;
    }
    await saveStudentSession(result.session);
    if (!profile) {
      const generatedPin = secureLocalSecret();
      // Registration details held across email confirmation win over
      // the bare provider identity when they belong to this address.
      const pending = result.email
        ? await loadPendingRegistration(AsyncStorage, result.email)
        : null;
      createProfile({
        name: pending?.name || result.name || 'NurseVerse user',
        email: result.email ?? undefined,
        phone: pending?.phone,
        dateOfBirth: pending?.dateOfBirth,
        gender: pending?.gender,
        country: pending?.country,
        role: pending?.role ?? 'Nursing Student',
        academic: pending?.academic ?? {},
        localPin: generatedPin,
      });
      if (pending) void clearPendingRegistration(AsyncStorage);
    }
    navigation?.reset({ index: 0, routes: [{ name: 'Main' }] });
  };

  const handleSignIn = async () => {
    if (busySignIn) return;
    setError(null);
    const email = identifier.trim();
    if (!isGmailAddress(email)) {
      setError(GMAIL_ONLY_MESSAGE);
      return;
    }
    if (!canEnterPlatform(email)) {
      setError(OWNER_ONLY_MESSAGE);
      return;
    }
    if (!isBackendConfigured()) {
      setError('Sign-in is not configured in this build.');
      return;
    }
    setBusySignIn(true);
    const server = await signInStudent(email, pin);
    if (!server.ok) {
      setBusySignIn(false);
      setError(
        server.code === 'email_not_confirmed'
          ? 'Confirm your Gmail first: open the confirmation link we emailed you, then sign in.'
          : server.reason,
      );
      return;
    }
    await saveStudentSession(server.session);
    const me = await fetchMyProfile(server.session);
    setBusySignIn(false);
    if (!profile || (profile.email ?? '').toLowerCase() !== server.session.email.toLowerCase()) {
      // First sign-in after email confirmation: restore the details
      // typed at registration (held on-device, password never stored)
      // instead of creating a bare profile named after the email.
      const pending = await loadPendingRegistration(AsyncStorage, server.session.email);
      const chosenName =
        pending?.name || me?.displayName?.trim() || profile?.name || server.session.email;
      createProfile({
        name: chosenName,
        email: server.session.email,
        phone: pending?.phone ?? profile?.phone,
        dateOfBirth: pending?.dateOfBirth ?? profile?.dateOfBirth,
        gender: pending?.gender ?? profile?.gender,
        country: pending?.country ?? profile?.country,
        role: pending?.role ?? profile?.role ?? 'Nursing Student',
        academic: pending?.academic ?? profile?.academic ?? {},
        localPin: pin,
      });
      if (pending) {
        void clearPendingRegistration(AsyncStorage);
        void saveStudentProfile(server.session, chosenName);
      }
    } else {
      adoptPasswordAndSignIn(pin, rememberMe);
      void saveStudentProfile(server.session, profile.name);
    }
    navigation?.reset({ index: 0, routes: [{ name: 'Main' }] });
  };

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          alignItems: 'center',
          paddingHorizontal: SPACING.lg,
          paddingVertical: SPACING.xxl,
        }}
        keyboardShouldPersistTaps="handled"
        style={{ flex: 1 }}
      >
        <Animated.View
          style={{
            width: '100%',
            maxWidth: CONTENT_WIDTH.narrow,
            gap: SPACING.lg,
            opacity: entrance,
            transform: [
              { translateY: entrance.interpolate({ inputRange: [0, 1], outputRange: [14, 0] }) },
            ],
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING.lg }}>
            <Logo h={54} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={{ color: UI.text, fontSize: FONT_SIZE.lg, fontWeight: '700' }}>
                Learn Today <Text style={{ color: UI.cyan }}>Care Tomorrow</Text>
              </Text>
              <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, marginTop: SPACING.xxs }}>
                Your global platform for nursing education and professional growth.
              </Text>
            </View>
          </View>

          <Glass glow style={{ gap: SPACING.lg, padding: SPACING.xl }}>
            <Text
              accessibilityRole="header"
              style={{ color: UI.text, fontSize: FONT_SIZE.xxl, fontWeight: '800' }}
            >
              Welcome <Text style={{ color: UI.cyan }}>Back</Text>
            </Text>
            <Text
              style={{
                color: UI.muted,
                fontSize: FONT_SIZE.sm,
                lineHeight: 20,
                textAlign: 'right',
                writingDirection: 'rtl',
              }}
            >
              أهلاً بيك من تاني — كمّل رحلتك في التمريض
            </Text>
            {error ? (
              <View
                accessibilityLiveRegion="assertive"
                style={{
                  flexDirection: 'row',
                  gap: SPACING.md,
                  alignItems: 'flex-start',
                  backgroundColor: COLORS.dangerDim,
                  borderWidth: 1,
                  borderColor: COLORS.danger,
                  borderRadius: 14,
                  padding: SPACING.md,
                }}
              >
                <Ionicons
                  name="alert-circle-outline"
                  size={20}
                  color={COLORS.dangerText}
                  accessible={false}
                  importantForAccessibility="no-hide-descendants"
                />
                <Text
                  style={{
                    flex: 1,
                    minWidth: 0,
                    color: COLORS.dangerText,
                    fontSize: FONT_SIZE.sm,
                    fontWeight: '700',
                    lineHeight: 19,
                  }}
                >
                  {error}
                </Text>
              </View>
            ) : (
              <Text style={{ color: UI.muted, fontSize: FONT_SIZE.md, lineHeight: 20 }}>
                Sign in to continue your nursing journey.
              </Text>
            )}

            <Input
              icon="mail-outline"
              value={identifier}
              onChangeText={(v) => {
                setIdentifier(v);
                setError(null);
              }}
              placeholder="Gmail Address (@gmail.com)"
            />
            <Input
              icon="lock-closed-outline"
              value={pin}
              onChangeText={(v) => {
                setPin(v);
                setError(null);
              }}
              placeholder="Password"
              secure={!showPin}
              onSubmitEditing={handleSignIn}
              right={
                <Pressable
                  onPress={() => setShowPin((p) => !p)}
                  accessibilityLabel={showPin ? 'Hide PIN' : 'Show PIN'}
                  accessibilityRole="button"
                  style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}
                >
                  <Ionicons
                    name={showPin ? 'eye-outline' : 'eye-off-outline'}
                    size={20}
                    color={UI.muted}
                  />
                </Pressable>
              }
            />

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: SPACING.sm,
                flexWrap: 'wrap',
              }}
            >
              <Pressable
                onPress={() => setRememberMe((p) => !p)}
                accessibilityRole="checkbox"
                accessibilityLabel="Remember me"
                accessibilityState={{ checked: rememberMe }}
                style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}
              >
                <View
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: RADIUS.xs,
                    borderWidth: 2,
                    borderColor: UI.cyan,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: rememberMe ? cyanAlpha(0.14) : 'transparent',
                  }}
                >
                  {rememberMe ? <Ionicons name="checkmark" size={15} color={UI.cyan} /> : null}
                </View>
              </Pressable>
              <Text style={{ color: UI.text, fontSize: FONT_SIZE.sm }}>Remember me</Text>
              <View style={{ flex: 1 }} />
              <Button
                variant="ghost"
                size="sm"
                label="Forgot password?"
                accessibilityLabel="Forgot password?"
                accessibilityState={{ expanded: showForgotHelp }}
                onPress={() => setShowForgotHelp((p) => !p)}
                style={{ paddingHorizontal: SPACING.xs }}
              />
            </View>

            <CTA
              label={busySignIn ? 'Signing in...' : 'Sign In'}
              trailing="arrow-forward"
              onPress={handleSignIn}
              disabled={busySignIn}
            />
          </Glass>

          {showForgotHelp ? (
            <Glass style={{ gap: SPACING.md }}>
              <Text style={{ color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '700' }}>
                Reset your password
              </Text>
              <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, lineHeight: 17 }}>
                We email a one-time link to the address on your account. Open it and choose a new
                password. This project sends at most 2 emails an hour, so a refusal here tells you
                when to try again.
              </Text>
              <Input
                icon="mail-outline"
                value={resetEmail}
                onChangeText={(v) => {
                  setResetEmail(v);
                  setResetMessage(null);
                }}
                placeholder="Gmail address on the account"
                keyboardType="email-address"
              />
              {resetMessage ? (
                <Text style={{ color: COLORS.warning, fontSize: FONT_SIZE.sm, lineHeight: 17 }}>
                  {resetMessage}
                </Text>
              ) : null}
              <CTA
                label={resetBusy ? 'Sending...' : 'Send reset link'}
                trailing="arrow-forward"
                onPress={() => {
                  if (resetBusy) return;
                  const email = (resetEmail || identifier).trim();
                  if (!isGmailAddress(email)) {
                    setResetMessage(GMAIL_ONLY_MESSAGE);
                    return;
                  }
                  setResetBusy(true);
                  setResetMessage(null);
                  void requestPasswordReset(email).then((result) => {
                    setResetBusy(false);
                    setResetMessage(
                      result.ok
                        ? `If ${email} has an account, a reset link is on its way. Open it on this device and choose a new password.`
                        : result.reason,
                    );
                  });
                }}
              />
            </Glass>
          ) : (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING.md }}>
              <View style={{ flex: 1, height: 1, backgroundColor: COLORS.borderSoft }} />
              <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm }}>OR</Text>
              <View style={{ flex: 1, height: 1, backgroundColor: COLORS.borderSoft }} />
            </View>
          )}

          {/* Social rows: real OAuth when configured, honest pill until then
            (2026-12-11: providers not yet configured on new project). */}
          {[
            {
              label: 'Continue with Facebook',
              sub: FACEBOOK_LIVE ? 'Fast, secure sign-in' : 'Not yet available',
              subAr: FACEBOOK_LIVE ? 'تسجيل دخول سريع وآمن' : 'غير متاح حالياً',
              icon: 'logo-facebook' as const,
              color: BRAND.facebook,
              provider: 'facebook' as SocialProvider,
            },
            {
              label: 'Continue with Google',
              sub: SOCIAL_PROVIDERS_LIVE ? 'Fast, secure sign-in' : 'Not yet available',
              subAr: SOCIAL_PROVIDERS_LIVE ? 'تسجيل دخول سريع وآمن' : 'غير متاح حالياً',
              icon: 'logo-google' as const,
              color: BRAND.google,
              provider: 'google' as SocialProvider,
            },
          ].map((row) => {
            const ready = providerReady(row.provider);
            const busy = busyProvider === row.provider;
            return (
              <Pressable
                key={row.label}
                onPress={() => handleSocial(row.provider)}
                disabled={busyProvider !== null}
                accessibilityRole="button"
                accessibilityLabel={
                  ready
                    ? row.label
                    : `${row.label} — ${row.provider === 'facebook' ? 'coming soon, not yet available' : 'unavailable'}, not available yet`
                }
                accessibilityState={{ disabled: busyProvider !== null, busy }}
                style={({ pressed }) => ({
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: SPACING.md,
                  minHeight: 64,
                  borderRadius: 18,
                  borderWidth: 1,
                  borderColor: ready ? cyanAlpha(0.45) : UI.line,
                  backgroundColor: whiteAlpha(0.05),
                  paddingHorizontal: SPACING.lg,
                  paddingVertical: SPACING.md,
                  opacity: busyProvider && !busy ? 0.5 : pressed ? 0.82 : 1,
                  transform: [{ scale: pressed ? 0.985 : 1 }],
                })}
              >
                <View
                  accessible={false}
                  importantForAccessibility="no-hide-descendants"
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 21,
                    backgroundColor: whiteAlpha(0.08),
                    borderWidth: 1,
                    borderColor: UI.line,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name={row.icon} size={22} color={row.color} />
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={{ color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '700' }}>
                    {busy ? `Opening ${PROVIDER_LABEL[row.provider]}…` : row.label}
                  </Text>
                  <Text
                    style={{
                      color: UI.muted,
                      fontSize: FONT_SIZE.sm,
                      lineHeight: 16,
                      marginTop: 1,
                    }}
                  >
                    {ready ? row.sub : row.provider === 'facebook' ? row.sub : 'Not available yet'}
                  </Text>
                  <Text
                    style={{
                      color: UI.muted,
                      fontSize: FONT_SIZE.xs,
                      lineHeight: 16,
                      textAlign: 'right',
                      writingDirection: 'rtl',
                    }}
                  >
                    {row.subAr}
                  </Text>
                </View>
                {busy ? (
                  <ActivityIndicator
                    color={UI.cyan}
                    accessibilityLabel={`Opening ${PROVIDER_LABEL[row.provider]}`}
                  />
                ) : ready ? (
                  <Ionicons
                    name="chevron-forward"
                    size={20}
                    color={UI.cyan}
                    accessible={false}
                    importantForAccessibility="no-hide-descendants"
                  />
                ) : (
                  <Text
                    style={{
                      color: COLORS.warning,
                      fontSize: FONT_SIZE.xs,
                      fontWeight: '700',
                      backgroundColor: COLORS.warningDim,
                      paddingHorizontal: SPACING.md,
                      paddingVertical: SPACING.sm,
                      borderRadius: RADIUS.md,
                      overflow: 'hidden',
                      flexShrink: 1,
                      textAlign: 'center',
                    }}
                  >
                    {row.provider === 'facebook' ? 'Coming soon' : 'Unavailable'}
                  </Text>
                )}
              </Pressable>
            );
          })}

          <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm }}>New to NurseVerse? </Text>
            <Button
              variant="ghost"
              size="sm"
              label="Create account →"
              onPress={() => navigation?.navigate('CreateAccount')}
              style={{ paddingHorizontal: SPACING.xs }}
            />
          </View>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              gap: SPACING.sm,
            }}
          >
            <Ionicons name="shield-checkmark-outline" size={16} color={UI.cyan} />
            <Text
              style={{
                color: UI.muted,
                fontSize: FONT_SIZE.sm,
                flexShrink: 1,
                textAlign: 'center',
              }}
            >
              Offline-first · Progress & competency sync when signed in
            </Text>
          </View>
        </Animated.View>
      </ScrollView>
    </Screen>
  );
}
