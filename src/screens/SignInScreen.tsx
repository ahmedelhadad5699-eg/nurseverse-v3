import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { AuthNavigation } from '../navigation/authRoutes';
import { COLORS, BRAND, cyanAlpha, whiteAlpha } from '../theme';
import { useProfileOptional } from '../state/ProfileContext';
import { FACEBOOK_LIVE, isBackendConfigured, SOCIAL_PROVIDERS_LIVE } from '../backend/config';
import { socialSignIn, PROVIDER_LABEL, type SocialProvider } from '../backend/socialAuth';
import { fetchMyProfile, requestPasswordReset, saveStudentProfile, signInStudent } from '../student/remote';
import { saveStudentSession } from '../student/account';
import { CTA, Glass, Input, Logo, Screen, UI } from '../ui/kit2';

interface SignInScreenProps {
  navigation?: AuthNavigation;
}

/**
 * Welcome Back / Sign In in the v5 design language. Behavior unchanged:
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
 * - Google runs real OAuth (native scheme / web return). Facebook is
 *   parked behind its "Coming soon" pill until the Meta app is Live.
 * - A social sign-in with no local profile yet creates one from the
 *   name and email the provider shared, with the learner role.
 */
export default function SignInScreen({ navigation }: SignInScreenProps) {
  const { profile, signIn, createProfile, adoptPasswordAndSignIn } = useProfileOptional();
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
  const socialReady = isBackendConfigured() && SOCIAL_PROVIDERS_LIVE;
  // Google is live; Facebook waits for a Meta app, so only its row says so.
  const providerReady = (provider: SocialProvider) =>
    socialReady && (provider === 'google' || FACEBOOK_LIVE);

  const handleSocial = async (provider: SocialProvider) => {
    if (!providerReady(provider)) {
      setError(`${PROVIDER_LABEL[provider]} sign-in is not live yet. Email sign-in and on-device learning still work.`);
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
    if (result.session) await saveStudentSession(result.session);
    if (!profile) {
      const generatedPin = String(Math.floor(100000 + Math.random() * 900000));
      createProfile({
        name: result.name || 'NurseVerse user',
        email: result.email ?? undefined,
        role: 'Nursing Student',
        academic: {},
        localPin: generatedPin,
      });
    }
    navigation?.reset({ index: 0, routes: [{ name: 'Main' }] });
  };

  const handleSignIn = async () => {
    if (busySignIn) return;
    setError(null);
    // A learner who signed up on another device, or who just reset their
    // password here, has a server account and nothing saved on this device.
    // Their account is the truth, so sign that in and build the local profile
    // from it rather than refusing them.
    if (!profile) {
      if (!isBackendConfigured()) {
        setError('No account on this device yet. Tap Create account below.');
        return;
      }
      if (!identifier.includes('@')) {
        setError('Enter the email on your account, and your password.');
        return;
      }
      setBusySignIn(true);
      const server = await signInStudent(identifier.trim(), pin);
      if (!server.ok) {
        setBusySignIn(false);
        setError(server.reason);
        return;
      }
      await saveStudentSession(server.session);
      const me = await fetchMyProfile(server.session);
      setBusySignIn(false);
      createProfile({
        name: me?.displayName?.trim() || server.session.email,
        email: server.session.email,
        role: 'Nursing Student',
        academic: {},
        localPin: pin,
      });
      navigation?.reset({ index: 0, routes: [{ name: 'Main' }] });
      return;
    }
    const result = signIn(identifier, pin, rememberMe);
    if (!result.ok) {
      // The password may have been reset by email (or changed on another
      // device): the server account is the truth. Try it before refusing.
      const email = (profile.email ?? '').trim();
      if (email && identifier.trim().toLowerCase() === email.toLowerCase()) {
        setBusySignIn(true);
        const server = await signInStudent(email, pin);
        setBusySignIn(false);
        if (server.ok) {
          await saveStudentSession(server.session);
          adoptPasswordAndSignIn(pin, rememberMe);
          navigation?.reset({ index: 0, routes: [{ name: 'Main' }] });
          return;
        }
      }
      setError(result.error);
      return;
    }
    setError(null);
    navigation?.reset({ index: 0, routes: [{ name: 'Main' }] });
    // The device is unlocked. If this learner has a server account, sign that in
    // too so their record syncs; a refusal here never blocks using the app.
    const email = (profile.email ?? '').trim();
    if (!email || !isBackendConfigured()) return;
    void signInStudent(email, pin).then(async (server) => {
      if (server.ok) {
        await saveStudentSession(server.session);
        void saveStudentProfile(server.session, profile.name);
        return;
      }
      if (/has not confirmed its email/.test(server.reason)) {
        setError('Signed in on this device. Your account is not confirmed yet - open the link in your email to sync your record.');
      }
    });
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 20, gap: 14 }} keyboardShouldPersistTaps="handled" style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <Logo h={54} />
          <View style={{ flex: 1 }}>
            <Text style={{ color: UI.text, fontSize: 18, fontWeight: '700' }}>
              Learn Today <Text style={{ color: UI.cyan }}>Care Tomorrow</Text>
            </Text>
            <Text style={{ color: UI.muted, fontSize: 12.5, marginTop: 2 }}>
              Your global platform for nursing education and professional growth.
            </Text>
          </View>
        </View>

        <Glass style={{ gap: 12 }}>
          <Text accessibilityRole="header" style={{ color: UI.text, fontSize: 30, fontWeight: '800' }}>
            Welcome <Text style={{ color: UI.cyan }}>Back</Text>
          </Text>
          {error ? (
            <Text style={{ color: COLORS.dangerText, fontSize: 13.5, fontWeight: '700', lineHeight: 19 }}>{error}</Text>
          ) : (
            <Text style={{ color: UI.muted, fontSize: 14 }}>Sign in to continue your nursing journey.</Text>
          )}

          <Input
            icon="mail-outline"
            value={identifier}
            onChangeText={(v) => {
              setIdentifier(v);
              setError(null);
            }}
            placeholder="Email or University ID"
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
              <Pressable onPress={() => setShowPin((p) => !p)} accessibilityLabel={showPin ? 'Hide PIN' : 'Show PIN'} accessibilityRole="button" style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name={showPin ? 'eye-outline' : 'eye-off-outline'} size={20} color={UI.muted} />
              </Pressable>
            }
          />

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Pressable
              onPress={() => setRememberMe((p) => !p)}
              accessibilityRole="checkbox"
              accessibilityLabel="Remember me"
              accessibilityState={{ checked: rememberMe }}
              hitSlop={11}
              style={{
                width: 22,
                height: 22,
                borderRadius: 6,
                borderWidth: 2,
                borderColor: UI.cyan,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: rememberMe ? cyanAlpha(0.14) : 'transparent',
              }}
            >
              {rememberMe ? <Ionicons name="checkmark" size={15} color={UI.cyan} /> : null}
            </Pressable>
            <Text style={{ color: UI.text, fontSize: 13.5 }}>Remember me</Text>
            <View style={{ flex: 1 }} />
            <Pressable onPress={() => setShowForgotHelp((p) => !p)} accessibilityRole="button" accessibilityLabel="Forgot password?" accessibilityState={{ expanded: showForgotHelp }} style={{ minHeight: 44, justifyContent: 'center' }}>
              <Text style={{ color: UI.cyan, fontSize: 13.5 }}>Forgot password?</Text>
            </Pressable>
          </View>

          <CTA
            label={busySignIn ? 'Signing in...' : 'Sign In'}
            trailing="arrow-forward"
            onPress={handleSignIn}
            disabled={busySignIn}
          />
        </Glass>

        {showForgotHelp ? (
          <Glass style={{ gap: 10 }}>
            <Text style={{ color: UI.text, fontSize: 14, fontWeight: '700' }}>Reset your password</Text>
            <Text style={{ color: UI.muted, fontSize: 12.5, lineHeight: 17 }}>
              We email a one-time link to the address on your account. Open it and choose a new password. This project
              sends at most 2 emails an hour, so a refusal here tells you when to try again.
            </Text>
            <Input
              icon="mail-outline"
              value={resetEmail}
              onChangeText={(v) => {
                setResetEmail(v);
                setResetMessage(null);
              }}
              placeholder="Email address on the account"
              keyboardType="email-address"
            />
            {resetMessage ? (
              <Text style={{ color: COLORS.warning, fontSize: 12.5, lineHeight: 17 }}>{resetMessage}</Text>
            ) : null}
            <CTA
              label={resetBusy ? 'Sending...' : 'Send reset link'}
              trailing="arrow-forward"
              onPress={() => {
                if (resetBusy) return;
                const email = (resetEmail || identifier).trim();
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
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <View style={{ flex: 1, height: 1, backgroundColor: COLORS.borderSoft }} />
            <Text style={{ color: UI.muted, fontSize: 13 }}>OR</Text>
            <View style={{ flex: 1, height: 1, backgroundColor: COLORS.borderSoft }} />
          </View>
        )}

        {/* Social rows: real OAuth when configured, honest pill until then */}
        {(
          [
            { label: 'Continue with Facebook', icon: 'logo-facebook' as const, color: BRAND.facebook, provider: 'facebook' as SocialProvider },
            { label: 'Continue with Google', icon: 'logo-google' as const, color: BRAND.google, provider: 'google' as SocialProvider },
          ]
        ).map((row) => (
          <Pressable
            key={row.label}
            onPress={() => handleSocial(row.provider)}
            disabled={busyProvider !== null}
            accessibilityRole="button"
            accessibilityLabel={providerReady(row.provider) ? row.label : `${row.label} — ${row.provider === 'facebook' ? 'coming soon' : 'unavailable'}, not available yet`}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
              height: 54,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: UI.line,
              backgroundColor: whiteAlpha(0.05),
              paddingHorizontal: 14,
              opacity: busyProvider && busyProvider !== row.provider ? 0.5 : 1,
            }} accessibilityState={{ disabled: !!(busyProvider !== null) }}>
            <Ionicons name={row.icon} size={22} color={row.color} />
            <Text style={{ flex: 1, color: UI.text, fontSize: 14.5 }}>
              {busyProvider === row.provider ? `Opening ${PROVIDER_LABEL[row.provider]}…` : row.label}
            </Text>
            {providerReady(row.provider) ? null : (
              <Text
                style={{
                  color: COLORS.warning,
                  fontSize: 11,
                  fontWeight: '700',
                  backgroundColor: COLORS.warningDim,
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  borderRadius: 12,
                  overflow: 'hidden',
                }}
              >
                {row.provider === 'facebook' ? 'Coming soon' : 'Unavailable'}
              </Text>
            )}
          </Pressable>
        ))}

        <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: UI.muted, fontSize: 13.5 }}>New to NurseVerse? </Text>
          <Pressable onPress={() => navigation?.navigate('CreateAccount')} accessibilityRole="button" style={{ minHeight: 44, justifyContent: 'center' }}>
            <Text style={{ color: UI.cyan, fontSize: 13.5, fontWeight: '700' }}> Create account →</Text>
          </Pressable>
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 6 }}>
          <Ionicons name="shield-checkmark-outline" size={16} color={UI.cyan} />
          <Text style={{ color: UI.muted, fontSize: 12 }}>Offline-first · Progress & competency sync when signed in</Text>
        </View>
      </ScrollView>
    </Screen>
  );
}
