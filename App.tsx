import React from 'react';
import { Image, StyleSheet, Text, TextInput, View } from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import { ProgressProvider } from './src/state/ProgressContext';
import { StoreProvider } from './src/state/StoreContext';
import { ForumProvider } from './src/state/ForumContext';
import { ProfileProvider, useProfile } from './src/state/ProfileContext';
import { OwnerProvider } from './src/state/OwnerContext';
import { COLORS } from './src/theme';

// The layouts are pixel-matched to the owner's artwork, so system font size
// is honoured only up to 1.15x; beyond that the live text would spill out of
// the art's boxes.
const TextAny = Text as unknown as { defaultProps?: Record<string, unknown> };
TextAny.defaultProps = { ...(TextAny.defaultProps ?? {}), maxFontSizeMultiplier: 1.15 };
const InputAny = TextInput as unknown as { defaultProps?: Record<string, unknown> };
InputAny.defaultProps = { ...(InputAny.defaultProps ?? {}), maxFontSizeMultiplier: 1.15 };

/**
 * First-launch gating. "Signed in" only means the on-device profile
 * is unlocked — there is no server. While the stored profile is
 * still loading, show a loading splash; with no profile (or a locked
 * one) the stack starts at Welcome, otherwise at Main (the tabs).
 */
function GatedNavigator() {
  const { loaded, profile, signedIn } = useProfile();
  if (!loaded) {
    return (
      <View style={styles.loading}>
        <Image
          source={require('./assets/brand/logo.png')}
          style={{ width: 220, height: 165 }}
          resizeMode="contain"
          accessibilityLabel="NurseVerse V3"
        />
        <Text style={styles.loadingSub}>Loading…</Text>
      </View>
    );
  }
  return (
    <AppNavigator initialRouteName={profile && signedIn ? 'Main' : 'Welcome'} />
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
});
