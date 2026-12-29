import React, { useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  ActivityIndicator,
  Animated,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import type { AuthNavigation } from '../navigation/authRoutes';
import { CONTENT_WIDTH, COLORS } from '../theme';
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
import {
  EyeIcon,
  FacebookIcon,
  GoogleIcon,
  IdentityBackground,
  LockIcon,
  LogoMark,
  MailIcon,
  ShieldIcon,
} from '../components/identityArt';
import { HalfCircles } from '../ui/kit2';

interface SignInScreenProps {
  navigation?: AuthNavigation;
}

/**
 * Welcome Back / Sign In in the locked identity (owner 2026-12-29: all real
 * code, zero raster images — background/heart-globe/logo/icons drawn as
 * SVG in components/identityArt, real Text/TextInput/Pressable over it).
 * Behavior unchanged:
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

  const fieldStyle = {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 12,
    minHeight: 56,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(0,195,230,0.45)',
    backgroundColor: 'rgba(2,26,54,0.59)',
    paddingHorizontal: 16,
  };
  const inputStyle = {
    flex: 1,
    minWidth: 0,
    color: '#F5FAFF',
    fontSize: 16,
    paddingVertical: 14,
    outlineStyle: 'none' as never,
  };

  return (
    <View style={{ flex: 1, overflow: 'hidden', backgroundColor: '#010A1E' }}>
      <IdentityBackground />
      <HalfCircles />
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          alignItems: 'center',
          paddingHorizontal: 20,
          paddingTop: 44,
          paddingBottom: 28,
        }}
        keyboardShouldPersistTaps="handled"
        style={{ flex: 1 }}
      >
        <Animated.View
          style={{
            width: '100%',
            maxWidth: CONTENT_WIDTH.narrow,
            opacity: entrance,
            transform: [
              { translateY: entrance.interpolate({ inputRange: [0, 1], outputRange: [14, 0] }) },
            ],
          }}
        >
          {/* Header: drawn heart-plus logo + real text (attachment geometry) */}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingLeft: 18 }}>
            <LogoMark size={58} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={{ color: '#F5FAFF', fontSize: 30, fontWeight: '800' }}>
                Nurse<Text style={{ color: '#00F0F8' }}>Verse</Text> V3
              </Text>
              <Text
                style={{ color: '#BED7EB', fontSize: 10, fontWeight: '700', letterSpacing: 3.2, marginTop: 3 }}
              >
                GLOBAL NURSING EDUCATION
              </Text>
            </View>
          </View>

          <View style={{ marginTop: 34, paddingLeft: 6, maxWidth: 250 }}>
            <Text style={{ color: '#F5FAFF', fontSize: 24, lineHeight: 30 }}>Learn Today</Text>
            <Text style={{ color: '#00F0F8', fontSize: 24, fontWeight: '800', lineHeight: 30 }}>
              Care Tomorrow
            </Text>
            <Text style={{ color: '#BED7EB', fontSize: 13, lineHeight: 18, marginTop: 8 }}>
              Your global platform for{'\n'}nursing education and{'\n'}professional growth.
            </Text>
            <View style={{ width: 44, height: 3, borderRadius: 2, backgroundColor: '#00F0F8', marginTop: 12 }} />
          </View>

          {/* breathing room so the drawn heart-on-globe shows, as in the attachment */}
          <View style={{ height: 92 }} />

          {/* Welcome Back card: dark navy glass, cyan border (identity tokens) */}
          <View
            style={{
              borderRadius: 20,
              borderWidth: 1,
              borderColor: 'rgba(0,195,230,0.47)',
              backgroundColor: 'rgba(0,20,45,0.78)',
              paddingHorizontal: 20,
              paddingVertical: 22,
              gap: 14,
            }}
          >
            <View>
              <Text accessibilityRole="header" style={{ color: '#F5FAFF', fontSize: 34, fontWeight: '800' }}>
                Welcome <Text style={{ color: '#00F0F8' }}>Back</Text>
              </Text>
              <Text style={{ color: '#BED7EB', fontSize: 15, marginTop: 6 }}>
                Sign in to continue your nursing journey.
              </Text>
              <Text
                style={{
                  color: '#BED7EB',
                  fontSize: 13,
                  marginTop: 4,
                  textAlign: 'right',
                  writingDirection: 'rtl',
                }}
              >
                أهلاً بيك من تاني — كمّل رحلتك في التمريض
              </Text>
            </View>

            {error ? (
              <View
                accessibilityLiveRegion="assertive"
                style={{
                  backgroundColor: COLORS.dangerDim,
                  borderWidth: 1,
                  borderColor: COLORS.danger,
                  borderRadius: 14,
                  padding: 14,
                }}
              >
                <Text style={{ color: COLORS.dangerText, fontSize: 14, fontWeight: '700', lineHeight: 19 }}>
                  {error}
                </Text>
              </View>
            ) : null}

            <View style={fieldStyle}>
              <MailIcon />
              <TextInput
                value={identifier}
                onChangeText={(v) => {
                  setIdentifier(v);
                  setError(null);
                }}
                placeholder="Gmail Address (@gmail.com)"
                placeholderTextColor="#9FC0E0"
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                accessibilityLabel="Gmail Address"
                style={inputStyle}
              />
            </View>
            <View style={fieldStyle}>
              <LockIcon />
              <TextInput
                value={pin}
                onChangeText={(v) => {
                  setPin(v);
                  setError(null);
                }}
                placeholder="Password"
                placeholderTextColor="#9FC0E0"
                secureTextEntry={!showPin}
                autoComplete="current-password"
                accessibilityLabel="Password"
                onSubmitEditing={handleSignIn}
                style={inputStyle}
              />
              <Pressable
                onPress={() => setShowPin((p) => !p)}
                accessibilityLabel={showPin ? 'Hide PIN' : 'Show PIN'}
                accessibilityRole="button"
                style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}
              >
                <EyeIcon slashed={!showPin} />
              </Pressable>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' }}>
              <Pressable
                onPress={() => setRememberMe((p) => !p)}
                accessibilityRole="checkbox"
                accessibilityLabel="Remember me"
                accessibilityState={{ checked: rememberMe }}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 9, minHeight: 44 }}
              >
                <View
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 6,
                    borderWidth: 2,
                    borderColor: '#00F0F8',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: rememberMe ? 'rgba(0,240,248,0.16)' : 'transparent',
                  }}
                >
                  {rememberMe ? (
                    <Text style={{ color: '#00F0F8', fontSize: 14, fontWeight: '800', lineHeight: 16 }}>✓</Text>
                  ) : null}
                </View>
                <Text style={{ color: '#F5FAFF', fontSize: 15 }}>Remember me</Text>
              </Pressable>
              <View style={{ flex: 1 }} />
              <Pressable
                onPress={() => setShowForgotHelp((p) => !p)}
                accessibilityLabel="Forgot password?"
                accessibilityRole="button"
                accessibilityState={{ expanded: showForgotHelp }}
                style={{ minHeight: 44, justifyContent: 'center', paddingHorizontal: 4 }}
              >
                <Text style={{ color: '#00F0F8', fontSize: 15, fontWeight: '700' }}>Forgot password?</Text>
              </Pressable>
            </View>

            <Pressable
              onPress={handleSignIn}
              disabled={busySignIn}
              accessibilityRole="button"
              accessibilityLabel="Sign In"
              accessibilityState={{ disabled: busySignIn, busy: busySignIn }}
              style={({ pressed }) => ({ opacity: busySignIn ? 0.6 : pressed ? 0.88 : 1 })}
            >
              <LinearGradient
                colors={['#00FBFC', '#00C8F0']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{
                  minHeight: 56,
                  borderRadius: 16,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 14,
                }}
              >
                {busySignIn ? <ActivityIndicator color="#FFFFFF" /> : null}
                <Text style={{ color: '#FFFFFF', fontSize: 19, fontWeight: '800' }}>
                  {busySignIn ? 'Signing in...' : 'Sign In'}
                </Text>
                <Text style={{ color: '#FFFFFF', fontSize: 18, fontWeight: '700' }}>→</Text>
              </LinearGradient>
            </Pressable>

            {showForgotHelp ? (
              <View style={{ gap: 12 }}>
                <Text style={{ color: '#F5FAFF', fontSize: 16, fontWeight: '700' }}>
                  Reset your password
                </Text>
                <Text style={{ color: '#BED7EB', fontSize: 13, lineHeight: 18 }}>
                  We email a one-time link to the address on your account. Open it and choose a new
                  password. This project sends at most 2 emails an hour, so a refusal here tells you
                  when to try again.
                </Text>
                <View style={fieldStyle}>
                  <MailIcon />
                  <TextInput
                    value={resetEmail}
                    onChangeText={(v) => {
                      setResetEmail(v);
                      setResetMessage(null);
                    }}
                    placeholder="Gmail address on the account"
                    placeholderTextColor="#9FC0E0"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    accessibilityLabel="Gmail address on the account"
                    style={inputStyle}
                  />
                </View>
                {resetMessage ? (
                  <Text style={{ color: COLORS.warning, fontSize: 13, lineHeight: 18 }}>{resetMessage}</Text>
                ) : null}
                <Pressable
                  disabled={resetBusy}
                  accessibilityRole="button"
                  accessibilityLabel="Send reset link"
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
                  style={({ pressed }) => ({ opacity: resetBusy ? 0.6 : pressed ? 0.88 : 1 })}
                >
                  <LinearGradient
                    colors={['#00FBFC', '#00C8F0']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={{ minHeight: 50, borderRadius: 14, alignItems: 'center', justifyContent: 'center' }}
                  >
                    <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '800' }}>
                      {resetBusy ? 'Sending...' : 'Send reset link'}
                    </Text>
                  </LinearGradient>
                </Pressable>
              </View>
            ) : (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                <View style={{ flex: 1, height: 1, backgroundColor: 'rgba(159,192,224,0.4)' }} />
                <Text style={{ color: '#BED7EB', fontSize: 14 }}>OR</Text>
                <View style={{ flex: 1, height: 1, backgroundColor: 'rgba(159,192,224,0.4)' }} />
              </View>
            )}

            {/* Social rows: official drawn marks; honestly gated until OAuth
                secrets are enabled (2026-12-11, backend/config.ts). */}
            {[
              {
                label: 'Continue with Facebook',
                sub: FACEBOOK_LIVE ? 'Fast, secure sign-in' : 'Not yet available',
                provider: 'facebook' as SocialProvider,
              },
              {
                label: 'Continue with Google',
                sub: SOCIAL_PROVIDERS_LIVE ? 'Fast, secure sign-in' : 'Not yet available',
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
                    gap: 14,
                    minHeight: 58,
                    borderRadius: 14,
                    borderWidth: 1,
                    borderColor: 'rgba(0,195,230,0.45)',
                    backgroundColor: 'rgba(2,26,54,0.59)',
                    paddingHorizontal: 16,
                    paddingVertical: 9,
                    opacity: busyProvider && !busy ? 0.5 : pressed ? 0.85 : 1,
                  })}
                >
                  {row.provider === 'facebook' ? <FacebookIcon /> : <GoogleIcon />}
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text style={{ color: '#F5FAFF', fontSize: 16 }}>
                      {busy ? `Opening ${PROVIDER_LABEL[row.provider]}…` : row.label}
                    </Text>
                    {!ready ? (
                      <Text style={{ color: '#FFBE50', fontSize: 11, textAlign: 'right', marginTop: 2 }}>
                        {row.sub}
                      </Text>
                    ) : null}
                  </View>
                  {busy ? (
                    <ActivityIndicator color="#00F0F8" accessibilityLabel={`Opening ${PROVIDER_LABEL[row.provider]}`} />
                  ) : ready ? (
                    <Text style={{ color: '#00F0F8', fontSize: 18 }}>→</Text>
                  ) : (
                    <Text
                      style={{
                        color: COLORS.warning,
                        fontSize: 11,
                        fontWeight: '700',
                        backgroundColor: COLORS.warningDim,
                        paddingHorizontal: 10,
                        paddingVertical: 6,
                        borderRadius: 10,
                        overflow: 'hidden',
                      }}
                    >
                      {row.provider === 'facebook' ? 'Coming soon' : 'Unavailable'}
                    </Text>
                  )}
                </Pressable>
              );
            })}

            <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}>
              <Text style={{ color: '#BED7EB', fontSize: 15 }}>New to NurseVerse? </Text>
              <Pressable
                onPress={() => navigation?.navigate('CreateAccount')}
                accessibilityRole="button"
                accessibilityLabel="Create account"
                style={{ minHeight: 44, justifyContent: 'center' }}
              >
                <Text style={{ color: '#00F0F8', fontSize: 15, fontWeight: '700' }}>Create account →</Text>
              </Pressable>
            </View>
          </View>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 10,
              marginTop: 26,
            }}
          >
            <ShieldIcon />
            <Text style={{ color: '#BED7EB', fontSize: 14 }}>Safe &nbsp;·&nbsp; Secure &nbsp;·&nbsp; Trusted</Text>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}
