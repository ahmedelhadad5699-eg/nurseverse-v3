import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import { ProgressProvider } from './src/state/ProgressContext';
import { StoreProvider } from './src/state/StoreContext';
import { ForumProvider } from './src/state/ForumContext';
import { ProfileProvider, useProfile } from './src/state/ProfileContext';
import { OwnerProvider } from './src/state/OwnerContext';
import { COLORS } from './src/theme';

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
        <Text style={styles.loadingTitle}>NurseVerse V3</Text>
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
