/**
 * NurseVerse V3 — auth / profile / settings routes.
 *
 * The integrator adds these five routes to `src/navigation/types.ts`
 * (RootStackParamList) and `src/navigation/AppNavigator.tsx`, mounts
 * <ProfileProvider> in App.tsx, and gates first launch on the stored
 * profile (see the gating note at the bottom of this file).
 *
 * Screens use AuthNavigation so `navigate('Welcome')` etc. typecheck
 * before the integrator lands the route entries in types.ts.
 */

import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from './types';

export type AuthStackParamList = RootStackParamList & {
  /** First-launch splash. No params. */
  Welcome: undefined;
  /** Unlock the on-device profile. No params. */
  SignIn: undefined;
  /** 4-step local profile creation. No params. */
  CreateAccount: undefined;
  /** Real local profile + real progress. No params. */
  Profile: undefined;
  /** Real working settings. No params. */
  Settings: undefined;
};

export type AuthNavigation = NavigationProp<AuthStackParamList & TabParamList>;

export const AUTH_ROUTES = {
  Welcome: 'Welcome',
  SignIn: 'SignIn',
  CreateAccount: 'CreateAccount',
  Profile: 'Profile',
  Settings: 'Settings',
} as const;

/**
 * First-launch gating (for the integrator, in App.tsx / AppNavigator):
 *
 *   const { profile, signedIn, loaded } = useProfile();
 *   if (!loaded) render a loading splash.
 *   if (!profile || !signedIn) render the auth stack
 *     (Welcome -> SignIn / CreateAccount) as the initial route.
 *   else render Main (the bottom tabs).
 *
 * "Signed in" here only means the on-device profile is unlocked.
 * There is no server, no account and no cloud: everything lives in
 * AsyncStorage on this device.
 */
