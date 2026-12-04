import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { AuthNavigation } from '../navigation/authRoutes';
import { COLORS } from '../theme';
import DesignCanvas, { Box, useDesign, BrandLogo } from '../components/DesignCanvas';
import { useProfileOptional } from '../state/ProfileContext';
import { FACEBOOK_LIVE, isBackendConfigured, SOCIAL_PROVIDERS_LIVE } from '../backend/config';
import { socialSignIn, PROVIDER_LABEL, type SocialProvider } from '../backend/socialAuth';

interface SignInScreenProps {
  navigation?: AuthNavigation;
}

/**
 * Welcome Back / Sign In — laid out 1:1 on the owner's design_21 image
 * (738 x 1600). The background is the design artwork with the live UI
 * erased; every element below sits at its design coordinates.
 *
 * LOCAL-ONLY TRUTH (named differences vs the design):
 * - Sign-in matches the name, email or student ID and the local PIN
 *   stored on this device. Nothing is checked against a server.
 * - "Forgot password?" has no server reset; it explains local recovery.
 * - The Google and Facebook rows run a real OAuth sign-in (the provider's page
 *   opens in the phone's browser and returns through `nurseverse://oauth`).
 *   Until the app's OAuth clients exist they keep the "Unavailable" pill and
 *   tapping one says so plainly instead of pretending to work.
 * - A social sign-in that has no local profile yet creates one from the name
 *   and email the provider shared, with the learner role; the role can be
 *   changed in Settings.
 * - Footer reads "Private · Local only · No cloud".
 */
const CYAN = '#18E4F4';

function Inner({ navigation }: SignInScreenProps) {
  const { u } = useDesign();
  const { profile, signIn, createProfile } = useProfileOptional();
  const [identifier, setIdentifier] = useState('');
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForgotHelp, setShowForgotHelp] = useState(false);
  const [busyProvider, setBusyProvider] = useState<SocialProvider | null>(null);
  const socialReady = isBackendConfigured() && SOCIAL_PROVIDERS_LIVE;
  // Google is live; Facebook waits for a Meta app, so only its row says so.
  const providerReady = (provider: SocialProvider) =>
    socialReady && (provider === 'google' || FACEBOOK_LIVE);

  const handleSocial = async (provider: SocialProvider) => {
    if (!providerReady(provider)) {
      setError(
        `${PROVIDER_LABEL[provider]} sign-in is not live yet. Everything you learn stays on this device.`,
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
    navigation?.navigate('Main');
  };

  const handleSignIn = () => {
    if (!profile) {
      setError('No account on this device yet. Tap Create account below.');
      return;
    }
    const result = signIn(identifier, pin, rememberMe);
    if (result.ok) {
      setError(null);
      navigation?.navigate('Main');
    } else {
      setError(result.error);
    }
  };

  const fieldStyle = {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    borderWidth: Math.max(1, u(2)),
    borderColor: 'rgba(0,200,230,0.55)',
    borderRadius: u(26),
    backgroundColor: 'rgba(6,24,44,0.55)',
    paddingLeft: u(26),
    paddingRight: u(24),
    height: u(73),
  };
  const inputStyle = {
    flex: 1,
    color: '#E8F4FF',
    fontSize: u(22),
    marginLeft: u(32),
    paddingVertical: 0,
    outlineStyle: 'none',
  } as never;

  return (
    <>
      <BrandLogo x={55} y={70} h={190} />
      {/* Left hero copy */}
      <Box x={55} y={286} w={260}>
        <Text style={{ color: '#FFFFFF', fontSize: u(35), lineHeight: u(40) }}>Learn Today</Text>
        <Text style={{ color: CYAN, fontSize: u(35), lineHeight: u(44) }}>Care Tomorrow</Text>
      </Box>
      <Box x={55} y={392} w={235}>
        <Text style={{ color: '#D7E6F5', fontSize: u(19.5), lineHeight: u(24) }}>
          Your global platform for nursing education and professional growth.
        </Text>
      </Box>
      <Box x={55} y={483} w={66} h={3} style={{ backgroundColor: CYAN }} />

      {/* Card heading */}
      <Box x={85} y={648} w={560}>
        <Text style={{ color: '#FFFFFF', fontSize: u(54), fontWeight: '800', lineHeight: u(62) }}>
          Welcome <Text style={{ color: CYAN }}>Back</Text>
        </Text>
      </Box>
      <Box x={85} y={715} w={560}>
        {error ? (
          <Text style={{ color: COLORS.danger, fontSize: u(21), fontWeight: '700', lineHeight: u(26) }}>
            {error}
          </Text>
        ) : (
          <Text style={{ color: '#B9CCE3', fontSize: u(23), lineHeight: u(28) }}>
            Sign in to continue your nursing journey.
          </Text>
        )}
      </Box>

      <>
          {/* Email or University ID */}
          <Box x={85} y={777} w={560} h={73}>
            <View style={fieldStyle}>
              <Ionicons name="mail-outline" size={u(36)} color={CYAN} />
              <TextInput
                style={inputStyle}
                value={identifier}
                onChangeText={(v) => {
                  setIdentifier(v);
                  setError(null);
                }}
                placeholder="Email or University ID"
                placeholderTextColor="#8FA9C6"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
              />
            </View>
          </Box>
          {/* Password (local PIN) */}
          <Box x={85} y={866} w={560} h={73}>
            <View style={fieldStyle}>
              <Ionicons name="lock-closed-outline" size={u(36)} color={CYAN} />
              <TextInput
                style={inputStyle}
                value={pin}
                onChangeText={(v) => {
                  setPin(v);
                  setError(null);
                }}
                placeholder="Password"
                placeholderTextColor="#8FA9C6"
                secureTextEntry={!showPin}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="go"
                onSubmitEditing={handleSignIn}
              />
              <TouchableOpacity
                onPress={() => setShowPin((p) => !p)}
                accessibilityLabel={showPin ? 'Hide PIN' : 'Show PIN'}
              >
                <Ionicons name={showPin ? 'eye-outline' : 'eye-off-outline'} size={u(36)} color="#C7D8EA" />
              </TouchableOpacity>
            </View>
          </Box>
          {/* Remember me / Forgot */}
          <Box x={86} y={960} w={30} h={30}>
            <TouchableOpacity
              onPress={() => setRememberMe((p) => !p)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: rememberMe }}
              style={{
                width: u(30),
                height: u(30),
                borderRadius: u(7),
                borderWidth: Math.max(1, u(2.5)),
                borderColor: CYAN,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: rememberMe ? 'rgba(24,228,244,0.12)' : 'transparent',
              }}
            >
              {rememberMe ? <Ionicons name="checkmark" size={u(24)} color={CYAN} /> : null}
            </TouchableOpacity>
          </Box>
          <Box x={133} y={962} w={200}>
            <Text style={{ color: '#E8F4FF', fontSize: u(21) }}>Remember me</Text>
          </Box>
          <Box x={460} y={962} w={188}>
            <TouchableOpacity onPress={() => setShowForgotHelp((p) => !p)}>
              <Text style={{ color: CYAN, fontSize: u(21), textAlign: 'right' }}>Forgot password?</Text>
            </TouchableOpacity>
          </Box>
          {/* Sign In button */}
          <Box x={85} y={1021} w={560} h={80}>
            <TouchableOpacity
              onPress={handleSignIn}
              style={{
                flex: 1,
                borderRadius: u(26),
                backgroundColor: '#1CDDE6',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'row',
                shadowColor: CYAN,
                shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 0.55,
                shadowRadius: u(16),
              }}
            >
              <Text style={{ color: '#F4FEFF', fontSize: u(26), fontWeight: '600' }}>Sign In </Text>
              <Ionicons name="arrow-forward" size={u(30)} color="#F4FEFF" />
            </TouchableOpacity>
          </Box>
      </>

      {showForgotHelp ? (
        <Box x={85} y={1112} w={560}>
          <Text style={{ color: COLORS.warning, fontSize: u(17), lineHeight: u(22) }}>
            There is no server reset. The PIN lives only on this device. Delete the local profile in
            Settings, then create a new one.
          </Text>
        </Box>
      ) : (
        <>
          <Box x={85} y={1139} w={236} h={2} style={{ backgroundColor: 'rgba(120,170,220,0.4)' }} />
          <Box x={325} y={1124} w={78}>
            <Text style={{ color: '#D7E6F5', fontSize: u(21), textAlign: 'center' }}>OR</Text>
          </Box>
          <Box x={405} y={1139} w={240} h={2} style={{ backgroundColor: 'rgba(120,170,220,0.4)' }} />
        </>
      )}

      {/* Social rows: real OAuth when configured, honest "Unavailable" until then */}
      {[
        { y: 1177, label: 'Continue with Facebook', icon: 'logo-facebook' as const, color: '#1877F2', provider: 'facebook' as SocialProvider },
        { y: 1261, label: 'Continue with Google', icon: 'logo-google' as const, color: '#EA4335', provider: 'google' as SocialProvider },
      ].map((row) => (
        <Box key={row.label} x={85} y={row.y} w={560} h={68}>
          <TouchableOpacity
            onPress={() => handleSocial(row.provider)}
            disabled={busyProvider !== null}
            accessibilityRole="button"
            accessibilityLabel={row.label}
            style={[fieldStyle, { height: u(68), opacity: busyProvider && busyProvider !== row.provider ? 0.5 : 0.85 }]}
          >
            <Ionicons name={row.icon} size={u(44)} color={row.color} />
            <Text style={{ flex: 1, color: '#E8F4FF', fontSize: u(22), marginLeft: u(28) }}>
              {busyProvider === row.provider ? `Opening ${PROVIDER_LABEL[row.provider]}…` : row.label}
            </Text>
            {providerReady(row.provider) ? null : (
              <Text
                style={{
                  color: COLORS.warning,
                  fontSize: u(15),
                  fontWeight: '700',
                  backgroundColor: COLORS.warningDim,
                  paddingHorizontal: u(14),
                  paddingVertical: u(6),
                  borderRadius: u(20),
                  overflow: 'hidden',
                }}
              >
                {row.provider === 'facebook' ? 'Coming soon' : 'Unavailable'}
              </Text>
            )}
          </TouchableOpacity>
        </Box>
      ))}

      {/* Create account link */}
      <Box x={85} y={1367} w={560}>
        <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: '#D7E6F5', fontSize: u(20) }}>New to NurseVerse? </Text>
          <TouchableOpacity onPress={() => navigation?.navigate('CreateAccount')}>
            <Text style={{ color: CYAN, fontSize: u(21), fontWeight: '600' }}>
              {'  '}Create account <Ionicons name="arrow-forward" size={u(21)} color={CYAN} />
            </Text>
          </TouchableOpacity>
        </View>
      </Box>

      {/* Footer */}
      <Box x={205} y={1452} w={330}>
        <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
          <Ionicons name="shield-checkmark-outline" size={u(34)} color={CYAN} />
          <Text style={{ color: '#D7E6F5', fontSize: u(18), marginLeft: u(14) }}>
            Private · Local only · No cloud
          </Text>
        </View>
      </Box>
    </>
  );
}

export default function SignInScreen({ navigation }: SignInScreenProps) {
  return (
    <DesignCanvas bg={require('../../assets/design/bg-signin.jpg')} designW={738} designH={1600} coordScale={1.0139}>
      <Inner navigation={navigation} />
    </DesignCanvas>
  );
}
