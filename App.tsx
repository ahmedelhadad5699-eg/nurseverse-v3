// MUST be first: installs Metro's async-require (__loadBundleAsync) so
// dynamic import() of lazy screen chunks can actually fetch them on web.
// Without it every lazy screen threw "unknown module", spun, retried and
// reloaded home — Ahmed's "many pages don't open" (2026-12-11).
import '@expo/metro-runtime';
import React, { useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { StatusBar } from 'expo-status-bar';
import {
  SafeAreaProvider,
  initialWindowMetrics,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { safeEdgePaddings } from './src/ui/safeArea';
import { BRAND_LOGO_SOURCE } from './src/ui/brandLogo';
import { bootAppearance } from './src/ui/appearance';
bootAppearance();
import AppNavigator from './src/navigation/AppNavigator';
import { parseBootShortcut } from './src/navigation/bootShortcut';
import ErrorBoundary from './src/reliability/ErrorBoundary';
import { installGlobalErrorHandlers, recordError } from './src/reliability/errorLog';
import { startPerfVitals } from './src/reliability/perfVitals';
import { ProgressProvider } from './src/state/ProgressContext';
import { StoreProvider } from './src/state/StoreContext';
import { ForumProvider } from './src/state/ForumContext';
import { ProfileProvider, useProfile } from './src/state/ProfileContext';
import { isFeatureEnabled } from './src/config/featureFlags';
import { startStudyReminderScheduler } from './src/reminders/reminderWorker';
import { CONTENT_WIDTH, COLORS } from './src/theme';
import { parseVerifyHash } from './src/engine/certificate';
import {
  cleanAuthUrl,
  hasAuthParams,
  parseAuthError,
  parseConfirmationLink,
  parseRecoveryLink,
  type AuthLinkError,
} from './src/student/authLinks';
import { sessionFromAccessToken } from './src/student/remote';
import { secureLocalSecret } from './src/security/authHardening';
import {
  loadValidStudentSession,
  saveStudentSession,
  signOutEverywhere,
} from './src/student/account';
import {
  DEVELOPMENT_MESSAGE,
  DEVELOPMENT_MESSAGE_AR,
  GUEST_OPEN_END_UTC,
  OWNER_ONLY_MESSAGE,
  OWNER_ONLY_MESSAGE_AR,
  isBlockedNonOwner,
  isGuestOpenDay,
  isOwnerDevice,
  showsDevelopmentNotice,
} from './src/security/ownerGate';
import {
  clearRememberedOAuthProvider,
  finishOAuthReturn,
  PROVIDER_LABEL,
  recalledOAuthProvider,
  socialSignIn,
  type SocialProvider,
} from './src/backend/socialAuth';

/**
 * A verification link must open the certificate on a cold load, with no account
 * and nothing else in the way. The hash is read once, before React mounts: by the
 * time the profile gate has finished loading, the SPA has already been through a
 * render or two and reading it later loses the link.
 */
const BOOT_HASH: string =
  typeof window !== 'undefined' && window.location ? (window.location.hash ?? '') : '';
const BOOT_VERIFY_ID: string | null = parseVerifyHash(BOOT_HASH);
/** A recovery link lands on the set-a-new-password screen, not on Home. */
const BOOT_RECOVERY = parseRecoveryLink(BOOT_HASH);
/** A confirmation/invite link carries a session: adopt it, don't drop it. */
const BOOT_CONFIRMATION = parseConfirmationLink(BOOT_HASH);
/** A web OAuth return carries ?code=… on the app address. */
const BOOT_URL: string =
  typeof window !== 'undefined' && window.location ? window.location.href : '';
const BOOT_SEARCH: string =
  typeof window !== 'undefined' && window.location ? (window.location.search ?? '') : '';
const BOOT_OAUTH_CODE = /[?&]code=/.test(BOOT_URL);
/**
 * The provider the learner last tapped, remembered before the browser left
 * for the provider page — the return URL itself never names it.
 */
const BOOT_PROVIDER: SocialProvider | null = recalledOAuthProvider();
/**
 * A failed auth return must say what it was. OAuth errors arrive in the
 * query string (?error=…&error_code=…) and sometimes the fragment; email
 * link errors arrive in the fragment. Both are read, and the wording
 * matches the kind — a failed Google sign-in is not a dead email link.
 */
const BOOT_AUTH_ERROR: AuthLinkError | null = parseAuthError(
  BOOT_HASH,
  BOOT_SEARCH,
  BOOT_PROVIDER ? PROVIDER_LABEL[BOOT_PROVIDER] : null,
);
/**
 * Implicit-flow tokens with no email-link type: not adopted (see
 * socialAuth.finishSession — PKCE only, anti session-fixation), but the
 * learner is told and offered a retry instead of a silent landing.
 */
const BOOT_IMPLICIT_TOKENS =
  !BOOT_AUTH_ERROR &&
  !BOOT_RECOVERY &&
  !BOOT_CONFIRMATION &&
  /(?:^|[#?&])access_token=/.test(BOOT_URL);
const BOOT_IMPLICIT_ERROR: AuthLinkError | null = BOOT_IMPLICIT_TOKENS
  ? {
      code: 'implicit_token_return_refused',
      kind: 'oauth',
      provider: BOOT_PROVIDER ? PROVIDER_LABEL[BOOT_PROVIDER] : null,
      title: `${BOOT_PROVIDER ? PROVIDER_LABEL[BOOT_PROVIDER] : 'Social'} sign-in didn't finish`,
      message:
        'Sign-in came back in an unexpected format and was not accepted, for your security. Tap the provider button again to retry in this same browser.',
      messageAr: 'تسجيل الدخول رجع بصيغة غير متوقعة واترفض لأمانك. جرّب تاني من نفس المتصفح.',
      detail: 'implicit_token_return_refused',
    }
  : null;
/**
 * A shared lesson link looks like `?lesson=NV-L04-001`. Read it at boot, before
 * the first render, so the lesson opens on the way in rather than after a flash
 * of Home. A path-style link (/Main/Lesson) needs a server rewrite GitHub Pages
 * does not do, so the query string is the link format that actually works.
 */
const BOOT_LESSON: string | null =
  typeof window !== 'undefined' && window.location
    ? new URLSearchParams(window.location.search).get('lesson')
    : null;
/** PWA home-screen shortcut (`?go=community` etc., manifest shortcuts). */
const BOOT_SHORTCUT =
  typeof window !== 'undefined' && window.location
    ? parseBootShortcut(window.location.search)
    : null;
// Owner Console removed from the platform entirely (Ahmed, 2026-12-11):
// it lives as a separate standalone page outside this app/bundle.

// The layouts are pixel-matched to the owner's artwork, so system font size
// is honoured only up to 1.15x; beyond that the live text would spill out of
// the art's boxes.
// Phase 8 QA: no global font-scaling cap — Dynamic Type / large text
// must work for low-vision learners; layouts wrap instead.

/**
 * First-launch gating. "Signed in" means the on-device profile is
 * unlocked; the server account session is separate and renewed/adopted
 * in the effect below. While the stored profile is still loading, show
 * a loading splash; with no profile (or a locked one) the stack starts
 * at Welcome, otherwise at Main (the tabs).
 */
function GatedNavigator() {
  const { loaded, profile, signedIn, createProfile, signOut } = useProfile();
  // Boot/auth/loading chrome sits outside the navigator, so it reads the
  // root provider's insets itself (notch / home indicator / PWA cover).
  const insets = useSafeAreaInsets();
  const bootPadding = safeEdgePaddings({ top: 24, bottom: 24, left: 16, right: 16 }, insets);
  // A failed auth return (OAuth or email link) is shown as what it is, with
  // a working retry / way out — never a silent landing on Home or Welcome.
  const [bootError, setBootError] = useState<AuthLinkError | null>(
    BOOT_AUTH_ERROR ?? BOOT_IMPLICIT_ERROR,
  );
  const [forceWelcome, setForceWelcome] = useState(false);
  // Development notice entry (Ahmed, 2026-12-29): which real auth route
  // the visitor chose from the «قيد التطوير الآن» screen.
  const [entryRoute, setEntryRoute] = useState<'SignIn' | 'CreateAccount' | null>(null);
  const [serverSessionChecked, setServerSessionChecked] = useState(false);
  const [hasServerSession, setHasServerSession] = useState(false);
  const [sessionEmail, setSessionEmail] = useState<string | null>(null);
  const [retryBusy, setRetryBusy] = useState(false);
  // One-day guest opening (Ahmed, 2026-12-22 Africa/Cairo only): anyone
  // enters without login today; at Cairo midnight the owner-only gate
  // returns automatically, even in an already-open tab.
  const [nowMs, setNowMs] = useState(() => Date.now());
  const guestOpen = isGuestOpenDay(new Date(nowMs));
  // Ahmed (owner, 2026-12-29): the platform must never lock in front of
  // him — his signed-in profile or server session always enters, even
  // while the session check is pending or if it fails/expired.
  const ownerDevice = isOwnerDevice({
    signedIn,
    sessionEmail,
    profileEmail: profile?.email ?? null,
  });
  useEffect(() => {
    const ms = GUEST_OPEN_END_UTC - Date.now();
    if (ms <= 0) return undefined;
    const timer = setTimeout(() => setNowMs(Date.now()), ms + 250);
    return () => clearTimeout(timer);
  }, []);
  const entrance = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    let cancelled = false;
    void AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (cancelled) return;
      if (reduce) {
        entrance.setValue(1);
        return;
      }
      Animated.timing(entrance, {
        toValue: 1,
        duration: 420,
        useNativeDriver: true,
      }).start();
    });
    return () => {
      cancelled = true;
    };
  }, [entrance]);

  // One-time codes/tokens/errors must not stay in the address bar or
  // history, or replay on reload. They were captured at boot above;
  // erase every auth parameter now, keeping lesson/verify links intact.
  useEffect(() => {
    if (typeof window === 'undefined' || !window.location || !window.history) return;
    if (hasAuthParams(BOOT_HASH, BOOT_SEARCH)) {
      window.history.replaceState(
        null,
        '',
        cleanAuthUrl(window.location.pathname, BOOT_SEARCH, BOOT_HASH),
      );
    }
  }, []);

  // Adopt the session a confirmation/invite link or a web OAuth return
  // carried back, so a confirmed learner actually syncs. Identity fields
  // come from the server, never from the URL. (The old flow re-signed-in
  // with a plaintext password stored in the profile; that storage is gone.)
  // A failure here is surfaced on the retry screen, never swallowed.
  useEffect(() => {
    if (!loaded) return;
    let cancelled = false;
    // Boot deadline (Ahmed 2026-12-29: «المنصة مش بتفتح»): never sit
    // on plain navy waiting for the session check. After 5s the first
    // interface shows anyway (development notice / Welcome, with real
    // Sign in); when the check settles it still updates the session
    // state and a registered learner goes straight in.
    const bootDeadline = setTimeout(() => {
      if (!cancelled) setServerSessionChecked(true);
    }, 5_000);
    void (async () => {
      try {
        if (BOOT_CONFIRMATION) {
          const session = await sessionFromAccessToken(
            BOOT_CONFIRMATION.accessToken,
            BOOT_CONFIRMATION.refreshToken,
          );
          if (cancelled) return;
          if (session) {
            await saveStudentSession(session);
            setHasServerSession(true);
            setSessionEmail(session.email);
            if (!profile)
              createProfile({
                name: session.email,
                email: session.email,
                role: 'Nursing Student',
                academic: {},
                localPin: secureLocalSecret(),
              });
          } else {
            setBootError({
              code: 'confirmation_session_failed',
              kind: 'email-link',
              provider: null,
              title: 'That link did not work',
              message:
                'Your email link was accepted but the session could not be loaded. Sign in with your email and password — your account is confirmed.',
              messageAr: 'الرابط اتقبل بس الجلسة ماتحمّلتش. سجّل دخولك بالإيميل وكلمة السر.',
              detail: 'confirmation_session_failed',
            });
          }
          return;
        }
        if (BOOT_OAUTH_CODE && !BOOT_AUTH_ERROR) {
          const identity = await finishOAuthReturn(BOOT_URL);
          clearRememberedOAuthProvider();
          if (cancelled) return;
          if (!identity || 'error' in identity) {
            const who = BOOT_PROVIDER ? PROVIDER_LABEL[BOOT_PROVIDER] : 'Social';
            setBootError({
              code: 'oauth_finish_failed',
              kind: 'oauth',
              provider: BOOT_PROVIDER ? PROVIDER_LABEL[BOOT_PROVIDER] : null,
              title: `${who} sign-in didn't finish`,
              message:
                identity && 'error' in identity
                  ? identity.error
                  : 'Sign-in came back without completing. Tap the provider button again to retry.',
              messageAr: 'تسجيل الدخول ماكملش. جرّب تاني من نفس المتصفح.',
              detail: identity && 'error' in identity ? (identity.detail ?? null) : null,
            });
            return;
          }
          if (identity.session) {
            await saveStudentSession(identity.session);
            setHasServerSession(true);
            setSessionEmail(identity.session.email);
          }
          if (!profile) {
            createProfile({
              name: identity.name || 'NurseVerse user',
              email: identity.email ?? undefined,
              role: 'Nursing Student',
              academic: {},
              localPin: secureLocalSecret(),
            });
          }
          return;
        }
        if (BOOT_AUTH_ERROR || BOOT_IMPLICIT_ERROR) clearRememberedOAuthProvider();
        // Renew a stored session that is about to expire, once per launch.
        const stored = await loadValidStudentSession();
        if (!cancelled) {
          setHasServerSession(!!stored);
          setSessionEmail(stored?.email ?? null);
        }
      } finally {
        clearTimeout(bootDeadline);
        if (!cancelled) setServerSessionChecked(true);
      }
    })();
    return () => {
      cancelled = true;
      clearTimeout(bootDeadline);
    };
    // Boot links are captured once; profile is read for the OAuth branch.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded]);

  const goToSignIn = () => {
    if (typeof window !== 'undefined' && window.location && window.history) {
      window.history.replaceState(
        null,
        '',
        cleanAuthUrl(window.location.pathname, window.location.search, window.location.hash),
      );
    }
    setBootError(null);
    setForceWelcome(true);
  };

  const retryProvider = async () => {
    if (!BOOT_PROVIDER || retryBusy) return;
    setRetryBusy(true);
    const result = await socialSignIn(BOOT_PROVIDER);
    // On web a successful start navigates away to the provider; reaching
    // here means it could not start (or native returned) — say so.
    setRetryBusy(false);
    if (!result.ok && result.reason !== 'cancelled') {
      setBootError((prev) =>
        prev ? { ...prev, message: result.message, detail: prev.detail } : prev,
      );
    }
  };

  // A verification link outranks the profile gate: an employer with no account
  // still has to see the record.
  if (BOOT_VERIFY_ID) return <AppNavigator verifyId={BOOT_VERIFY_ID} initialRouteName="Main" />;
  if (bootError && !ownerDevice) {
    const canRetry = bootError.kind === 'oauth' && BOOT_PROVIDER !== null;
    const who = BOOT_PROVIDER ? PROVIDER_LABEL[BOOT_PROVIDER] : null;
    return (
      <ScrollView
        style={styles.bootScroll}
        contentContainerStyle={[styles.bootScrollContent, bootPadding]}
        accessibilityLiveRegion="assertive"
      >
        <Animated.View
          style={[
            styles.bootCard,
            {
              opacity: entrance,
              transform: [
                { translateY: entrance.interpolate({ inputRange: [0, 1], outputRange: [14, 0] }) },
              ],
            },
          ]}
        >
          <Image
            source={BRAND_LOGO_SOURCE}
            style={styles.bootLogo}
            resizeMode="contain"
            accessibilityLabel="NurseVerse V3"
            accessibilityRole="image"
          />
          <View
            style={styles.bootIconDisc}
            accessible={false}
            importantForAccessibility="no-hide-descendants"
          >
            <Ionicons
              name={
                bootError.kind === 'email-link' ? 'mail-unread-outline' : 'refresh-circle-outline'
              }
              size={30}
              color={COLORS.cyan}
            />
          </View>
          <Text style={styles.bootTitle} accessibilityRole="header">
            {bootError.title}
          </Text>
          <Text style={styles.bootBody}>{bootError.message}</Text>
          <Text style={styles.bootBodyAr}>{bootError.messageAr}</Text>
          {bootError.detail ? (
            <Text style={styles.bootDetail} selectable>
              Details: {bootError.detail}
            </Text>
          ) : null}
          {canRetry && who ? (
            <Pressable
              onPress={retryProvider}
              disabled={retryBusy}
              accessibilityRole="button"
              accessibilityLabel={`Try ${who} sign-in again`}
              accessibilityState={{ disabled: retryBusy, busy: retryBusy }}
              style={({ pressed }) => [
                styles.bootPrimary,
                pressed && styles.bootPressed,
                retryBusy && styles.bootDisabled,
              ]}
            >
              <Ionicons
                name={BOOT_PROVIDER === 'google' ? 'logo-google' : 'logo-facebook'}
                size={20}
                color={COLORS.background}
                accessible={false}
                importantForAccessibility="no-hide-descendants"
              />
              <Text style={styles.bootPrimaryText}>
                {retryBusy ? `Opening ${who}…` : `Try ${who} again`}
              </Text>
            </Pressable>
          ) : null}
          <Pressable
            onPress={goToSignIn}
            accessibilityRole="button"
            accessibilityLabel="Go to sign in"
            style={({ pressed }) => [
              canRetry ? styles.bootSecondary : styles.bootPrimary,
              pressed && styles.bootPressed,
            ]}
          >
            <Text style={canRetry ? styles.bootSecondaryText : styles.bootPrimaryText}>
              Go to sign in
            </Text>
            <Ionicons
              name="arrow-forward"
              size={18}
              color={canRetry ? COLORS.cyan : COLORS.background}
              accessible={false}
              importantForAccessibility="no-hide-descendants"
            />
          </Pressable>
        </Animated.View>
      </ScrollView>
    );
  }
  if (BOOT_RECOVERY) {
    return <AppNavigator recoveryToken={BOOT_RECOVERY.accessToken} initialRouteName="Main" />;
  }
  if (!loaded || (!serverSessionChecked && !ownerDevice)) {
    // v136 (Ahmed 2026-12-29: no loading screen at all, no neon):
    // plain navy only while fonts/session settle, then straight to
    // the first interface (Welcome) \u2014 no logo, no Loading text.
    return <View style={[styles.loading, bootPadding]} />;
  }
  // Owner-only gate (Ahmed, 2026-12-21), lifted for guests/non-owners
  // only on 2026-12-22 Africa/Cairo (see ownerGate.ts expiry). After
  // that day every account except the owner is stopped here again.
  if (
    isBlockedNonOwner(
      {
        sessionEmail,
        profileEmail: profile?.email ?? null,
        signedIn,
      },
      new Date(nowMs),
    )
  ) {
    return (
      <ScrollView
        style={styles.bootScroll}
        contentContainerStyle={[styles.bootScrollContent, bootPadding]}
        accessibilityLiveRegion="assertive"
      >
        <View style={styles.bootCard}>
          <Image
            source={BRAND_LOGO_SOURCE}
            style={styles.bootLogo}
            resizeMode="contain"
            accessibilityLabel="NurseVerse V3"
            accessibilityRole="image"
          />
          <View
            style={styles.bootIconDisc}
            accessible={false}
            importantForAccessibility="no-hide-descendants"
          >
            <Ionicons name="lock-closed-outline" size={30} color={COLORS.cyan} />
          </View>
          <Text style={styles.bootTitle} accessibilityRole="header">
            Under development
          </Text>
          <Text style={styles.bootBody}>{OWNER_ONLY_MESSAGE}</Text>
          <Text style={styles.bootBodyAr}>{OWNER_ONLY_MESSAGE_AR}</Text>
          <Pressable
            onPress={() => {
              void signOutEverywhere();
              setSessionEmail(null);
              setHasServerSession(false);
              signOut();
              setForceWelcome(true);
            }}
            accessibilityRole="button"
            accessibilityLabel="Sign out"
            style={({ pressed }) => [styles.bootPrimary, pressed && styles.bootPressed]}
          >
            <Text style={styles.bootPrimaryText}>Sign out</Text>
          </Pressable>
        </View>
      </ScrollView>
    );
  }
  // Development mode (Ahmed, 2026-12-29): platform opens only for
  // registered accounts; everyone else first sees «المنصة قيد التطوير
  // الآن» with real Sign in / Create account entry. Signed-in
  // registered accounts go straight in below.
  if (!entryRoute && !guestOpen && showsDevelopmentNotice({
        signedIn,
        hasServerSession,
        sessionEmail,
        profileEmail: profile?.email ?? null,
      })) {
    return (
      <ScrollView
        style={styles.bootScroll}
        contentContainerStyle={[styles.bootScrollContent, bootPadding]}
        accessibilityLiveRegion="assertive"
      >
        <View style={styles.bootCard}>
          <Image
            source={BRAND_LOGO_SOURCE}
            style={styles.bootLogo}
            resizeMode="contain"
            accessibilityLabel="NurseVerse V3"
            accessibilityRole="image"
          />
          <Text style={styles.bootTitle} accessibilityRole="header">
            {DEVELOPMENT_MESSAGE_AR}
          </Text>
          <Text style={styles.bootBody}>{DEVELOPMENT_MESSAGE}</Text>
          <Pressable
            onPress={() => setEntryRoute('SignIn')}
            accessibilityRole="button"
            accessibilityLabel="Sign in"
            style={({ pressed }) => [styles.bootPrimary, pressed && styles.bootPressed]}
          >
            <Text style={styles.bootPrimaryText}>Sign in</Text>
          </Pressable>
          <Pressable
            onPress={() => setEntryRoute('CreateAccount')}
            accessibilityRole="button"
            accessibilityLabel="Create account"
            style={({ pressed }) => [styles.bootSecondary, pressed && styles.bootPressed]}
          >
            <Text style={styles.bootSecondaryText}>Create account</Text>
          </Pressable>
        </View>
      </ScrollView>
    );
  }
  return (
    <AppNavigator
      initialRouteName={
        entryRoute ??
        (!forceWelcome && (guestOpen || ownerDevice || (profile && signedIn && hasServerSession))
          ? 'Main'
          : 'Welcome')
      }
      initialLessonId={
        !entryRoute && (guestOpen || ownerDevice || (profile && signedIn && hasServerSession))
          ? BOOT_LESSON
          : null
      }
      initialShortcut={
        !entryRoute && (guestOpen || ownerDevice || (profile && signedIn && hasServerSession))
          ? BOOT_SHORTCUT
          : null
      }
    />
  );
}

export default function App() {
  // Phase 22: local study-reminder timer for the open app. It never
  // prompts for permission and shows nothing unless the learner has
  // already granted it (src/reminders/reminderWorker.ts).
  useEffect(() => {
    if (!isFeatureEnabled('studyReminders')) return undefined;
    return startStudyReminderScheduler();
  }, []);
  // Free error monitoring: scrubbed crashes go to the capped on-device
  // log only. External sending is opt-in/off by default in Settings
  // (src/reliability/errorLog.ts) — nothing leaves the device here.
  useEffect(() => installGlobalErrorHandlers(), []);
  // Local Web Vitals (web only): real LCP/CLS/INP/FCP/TTFB measured in
  // this browser, stored on-device only, never sent. Started at idle so
  // it can never block first paint; buffered entries recover early
  // metrics. No-op on native (src/reliability/perfVitals.ts).
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    let stop: (() => void) | undefined;
    const start = () => {
      stop = startPerfVitals();
    };
    const idle = globalThis as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof idle.requestIdleCallback === 'function') {
      const id = idle.requestIdleCallback(start, { timeout: 3000 });
      return () => {
        idle.cancelIdleCallback?.(id);
        stop?.();
      };
    }
    const timer = setTimeout(start, 1500);
    return () => {
      clearTimeout(timer);
      stop?.();
    };
  }, []);
  return (
    // Root safe-area provider: every shell/tab bar/drawer below reads
    // real device insets from here (native notch + home indicator, web
    // env(safe-area-inset-*) once patch-web-html sets viewport-fit=cover).
    // initialWindowMetrics avoids a first-frame jump on native; it is
    // null on web, where the provider measures CSS env() instead.
    // StatusBar light: native status text/icons must read on locked navy.
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <StatusBar style="light" />
      <ErrorBoundary
        onError={(error, componentStack) => {
          void recordError(error, { source: 'error-boundary', componentStack });
        }}
      >
        <ProgressProvider>
          <StoreProvider>
            <ForumProvider>
              <ProfileProvider>
                <GatedNavigator />
              </ProfileProvider>
            </ForumProvider>
          </StoreProvider>
        </ProgressProvider>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingTitle: {
    color: COLORS.text,
    fontSize: 26,
    fontWeight: '800',
  },
  loadingSub: {
    color: COLORS.cyan,
    fontSize: 15,
    marginTop: 8,
  },
  // Auth retry screen: fluid from a 320px phone to desktop — full width on
  // small screens, a centred max-width card on tablet/desktop, scrollable
  // so large text never clips. Identity tokens only (#030D19 / #00F2FE).
  bootScroll: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  bootScrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  bootCard: {
    width: '100%',
    maxWidth: CONTENT_WIDTH.narrow,
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  bootLogo: {
    width: '72%',
    maxWidth: 220,
    aspectRatio: 4 / 3,
  },
  bootIconDisc: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.cyanDim,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  bootTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 14,
  },
  bootBody: {
    color: COLORS.muted,
    fontSize: 14.5,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 8,
  },
  bootBodyAr: {
    color: COLORS.muted,
    fontSize: 13.5,
    lineHeight: 21,
    textAlign: 'center',
    writingDirection: 'rtl',
    marginTop: 6,
  },
  bootDetail: {
    color: COLORS.mutedDark,
    fontSize: 11.5,
    lineHeight: 16,
    textAlign: 'center',
    marginTop: 12,
  },
  bootPrimary: {
    width: '100%',
    minHeight: 54,
    borderRadius: 999,
    backgroundColor: COLORS.cyan,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 16,
    marginTop: 20,
  },
  bootPrimaryText: {
    color: COLORS.background,
    fontSize: 15,
    fontWeight: '800',
    textAlign: 'center',
    flexShrink: 1,
  },
  bootSecondary: {
    width: '100%',
    minHeight: 54,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 16,
    marginTop: 12,
  },
  bootSecondaryText: {
    color: COLORS.cyan,
    fontSize: 15,
    fontWeight: '800',
    textAlign: 'center',
    flexShrink: 1,
  },
  bootPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.985 }],
  },
  bootDisabled: {
    opacity: 0.55,
  },
});
