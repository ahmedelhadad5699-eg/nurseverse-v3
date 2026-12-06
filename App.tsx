import React, { useEffect } from 'react';
import { Image, StyleSheet, Text, TextInput, View } from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import { ProgressProvider } from './src/state/ProgressContext';
import { StoreProvider } from './src/state/StoreContext';
import { ForumProvider } from './src/state/ForumContext';
import { ProfileProvider, useProfile } from './src/state/ProfileContext';
import { OwnerProvider } from './src/state/OwnerContext';
import { COLORS } from './src/theme';
import { parseVerifyHash } from './src/engine/certificate';
import {
  parseAuthError,
  parseConfirmationLink,
  parseRecoveryLink,
  hashWithoutAuth,
} from './src/student/authLinks';
import { sessionFromAccessToken } from './src/student/remote';
import { loadValidStudentSession, saveStudentSession } from './src/student/account';
import { finishOAuthReturn } from './src/backend/socialAuth';

/**
 * A verification link must open the certificate on a cold load, with no account
 * and nothing else in the way. The hash is read once, before React mounts: by the
 * time the profile gate has finished loading, the SPA has already been through a
 * render or two and reading it later loses the link.
 */
const BOOT_HASH: string = typeof window !== 'undefined' && window.location ? window.location.hash ?? '' : '';
const BOOT_VERIFY_ID: string | null = parseVerifyHash(BOOT_HASH);
/** A recovery link lands on the set-a-new-password screen, not on Home. */
const BOOT_RECOVERY = parseRecoveryLink(BOOT_HASH);
/** A confirmation/invite link carries a session: adopt it, don't drop it. */
const BOOT_CONFIRMATION = parseConfirmationLink(BOOT_HASH);
/** A web OAuth return carries ?code=… on the app address. */
const BOOT_URL: string =
  typeof window !== 'undefined' && window.location ? window.location.href : '';
const BOOT_OAUTH_CODE = /[?&]code=/.test(BOOT_URL);
/** An expired or already-used confirmation/recovery link must say so. */
const BOOT_AUTH_ERROR = parseAuthError(BOOT_HASH);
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

// The layouts are pixel-matched to the owner's artwork, so system font size
// is honoured only up to 1.15x; beyond that the live text would spill out of
// the art's boxes.
const TextAny = Text as unknown as { defaultProps?: Record<string, unknown> };
// Phase 8 QA: no global font-scaling cap — Dynamic Type / large text
// must work for low-vision learners; layouts wrap instead.
const InputAny = TextInput as unknown as { defaultProps?: Record<string, unknown> };


/**
 * First-launch gating. "Signed in" means the on-device profile is
 * unlocked; the server account session is separate and renewed/adopted
 * in the effect below. While the stored profile is still loading, show
 * a loading splash; with no profile (or a locked one) the stack starts
 * at Welcome, otherwise at Main (the tabs).
 */
function GatedNavigator() {
  const { loaded, profile, signedIn, createProfile } = useProfile();

  // One-time tokens must not stay in the address bar / history or replay
  // on reload. They were captured at boot above; erase them now.
  useEffect(() => {
    if (typeof window === 'undefined' || !window.location || !window.history) return;
    if (BOOT_RECOVERY || BOOT_CONFIRMATION) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    } else if (BOOT_OAUTH_CODE) {
      const params = new URLSearchParams(window.location.search);
      params.delete('code');
      params.delete('state');
      const query = params.toString();
      window.history.replaceState(
        null,
        '',
        window.location.pathname + (query ? `?${query}` : '') + window.location.hash,
      );
    }
  }, []);

  // Adopt the session a confirmation/invite link or a web OAuth return
  // carried back, so a confirmed learner actually syncs. Identity fields
  // come from the server, never from the URL. (The old flow re-signed-in
  // with a plaintext password stored in the profile; that storage is gone.)
  useEffect(() => {
    if (!loaded) return;
    let cancelled = false;
    void (async () => {
      if (BOOT_CONFIRMATION) {
        const session = await sessionFromAccessToken(
          BOOT_CONFIRMATION.accessToken,
          BOOT_CONFIRMATION.refreshToken,
        );
        if (!cancelled && session) await saveStudentSession(session);
        return;
      }
      if (BOOT_OAUTH_CODE) {
        const identity = await finishOAuthReturn(BOOT_URL);
        if (cancelled || !identity || 'error' in identity) return;
        if (identity.session) await saveStudentSession(identity.session);
        if (!profile) {
          createProfile({
            name: identity.name || 'NurseVerse user',
            email: identity.email ?? undefined,
            role: 'Nursing Student',
            academic: {},
            localPin: String(Math.floor(100000 + Math.random() * 900000)),
          });
        }
        return;
      }
      // Renew a stored session that is about to expire, once per launch.
      await loadValidStudentSession();
    })();
    return () => {
      cancelled = true;
    };
    // Boot links are captured once; profile is read for the OAuth branch.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded]);
  // A verification link outranks the profile gate: an employer with no account
  // still has to see the record.
  if (BOOT_VERIFY_ID) return <AppNavigator verifyId={BOOT_VERIFY_ID} initialRouteName="Main" />;
  // A failed link is shown as what it is, with a way out, instead of dropping the
  // learner on Home as if nothing had happened.
  if (BOOT_AUTH_ERROR) {
    return (
      <View style={styles.loading}>
        <Image
          source={require('./assets/brand/logo.png')}
          style={{ width: 200, height: 150 }}
          resizeMode="contain"
          accessibilityLabel="NurseVerse V3" accessibilityRole="image" />
        <Text style={styles.bootTitle} accessibilityRole="header" accessibilityLiveRegion="assertive">That link did not work</Text>
        <Text style={styles.bootBody}>{BOOT_AUTH_ERROR.message}</Text>
        <Text
          style={styles.bootAction}
          accessibilityRole="button"
          accessibilityLabel="Go to sign in"
          onPress={() => {
            if (typeof window !== 'undefined' && window.location) {
              window.location.hash = hashWithoutAuth(BOOT_HASH);
              window.location.reload();
            }
          }}
        >
          Go to sign in
        </Text>
      </View>
    );
  }
  if (BOOT_RECOVERY) {
    return <AppNavigator recoveryToken={BOOT_RECOVERY.accessToken} initialRouteName="Main" />;
  }
  if (!loaded) {
    return (
      <View style={styles.loading}>
        <Image
          source={require('./assets/brand/logo.png')}
          style={{ width: 220, height: 165 }}
          resizeMode="contain"
          accessibilityLabel="NurseVerse V3" accessibilityRole="image" />
        <Text style={styles.loadingSub} accessibilityLiveRegion="polite" accessibilityLabel="Loading NurseVerse">Loading…</Text>
      </View>
    );
  }
  return (
    <AppNavigator initialRouteName={profile && signedIn ? 'Main' : 'Welcome'} initialLessonId={BOOT_LESSON} />
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <StoreProvider>
        <ForumProvider>
          <ProfileProvider>
            <OwnerProvider>
              <GatedNavigator />
            </OwnerProvider>
          </ProfileProvider>
        </ForumProvider>
      </StoreProvider>
    </ProgressProvider>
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
  bootTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
    paddingHorizontal: 24,
    marginTop: 10,
  },
  bootBody: {
    color: COLORS.muted,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    paddingHorizontal: 28,
    marginTop: 8,
  },
  bootAction: {
    color: COLORS.cyan,
    fontSize: 15,
    fontWeight: '800',
    marginTop: 20,
    textDecorationLine: 'underline',
  },
});
