import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { AuthNavigation } from '../navigation/authRoutes';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles } from '../theme';
import AuthHeader from '../components/AuthHeader';
import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import { useProfileOptional } from '../state/ProfileContext';

interface SignInScreenProps {
  navigation?: AuthNavigation;
}

/**
 * Welcome Back / Sign In (reference _9).
 *
 * Sections, in reference order: "Learn Today / Care Tomorrow" header
 * · "Welcome Back" card · identifier field · local PIN field with
 * show/hide · Remember me + Forgot password? · Sign In button · OR
 * divider · Facebook / Google rows · "New to NurseVerse? Create
 * account" · trust footer.
 *
 * LOCAL-ONLY TRUTH (named differences vs the reference):
 * - "Email or University ID" becomes "Name, email or student ID":
 *   sign-in matches the name, email or student ID stored in the
 *   on-device profile. Nothing is checked against a server.
 * - "Password" is the local PIN created in step 1. It is checked
 *   against AsyncStorage on this device only.
 * - "Forgot password?" has no server reset: the help text says the
 *   PIN lives only on this device and the only recovery is deleting
 *   the local profile in Settings and creating a new one.
 * - Facebook / Google rows are shown disabled with an "Unavailable"
 *   badge: social sign-in needs a server and does not exist in this
 *   local-only app. They never pretend to work.
 * - Footer reads "Private · Local only · No cloud" instead of the
 *   reference's "Safe · Secure · Trusted".
 */
export default function SignInScreen({ navigation }: SignInScreenProps) {
  const { profile, signIn } = useProfileOptional();
  const [identifier, setIdentifier] = useState('');
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForgotHelp, setShowForgotHelp] = useState(false);

  const handleSignIn = () => {
    if (!profile) return;
    const result = signIn(identifier, pin, rememberMe);
    if (result.ok) {
      setError(null);
      navigation?.navigate('Main');
    } else {
      setError(result.error);
    }
  };

  return (
    <ScrollView
      style={sharedStyles.screenContainer}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <AuthHeader compact />

      <View style={styles.hero}>
        <Image
          source={require('../../assets/hero-account.png')}
          style={styles.heroArt}
          resizeMode="contain"
          accessibilityIgnoresInvertColors
        />
        <Text style={styles.heroTitle}>
          Learn Today{'\n'}
          <Text style={styles.heroTitleCyan}>Care Tomorrow</Text>
        </Text>
        <View style={styles.heroRule} />
        <Text style={styles.heroSub}>
          Your global platform for nursing education and professional growth.
        </Text>
        <Text style={sharedStyles.arabicText}>
          منصتك العالمية لتعليم التمريض والتطور المهني.
        </Text>
      </View>

      <Card style={styles.card}>
        <Text style={styles.cardTitle}>
          Welcome <Text style={styles.cardTitleCyan}>Back</Text>
        </Text>
        <Text style={styles.cardSub}>Sign in to continue your nursing journey.</Text>
        <Text style={sharedStyles.arabicText}>سجّل الدخول لمتابعة رحلتك في التمريض.</Text>

        {!profile ? (
          <EmptyState
            title="No local profile on this device yet"
            message="There is no profile stored on this phone. Create one — it takes less than a minute and never leaves this device."
            actionLabel="Create a local profile"
            onAction={() => navigation?.navigate('CreateAccount')}
          />
        ) : (
          <>
            <Text style={styles.storedLine}>
              Profile on this device: {profile.name} · {profile.role}
            </Text>

            <Text style={styles.label}>Name, email or student ID</Text>
            <View style={styles.fieldRow}>
              <Ionicons name="mail-outline" size={22} color={COLORS.cyan} />
            <TextInput
              style={styles.fieldInput}
              value={identifier}
              onChangeText={(value) => {
                setIdentifier(value);
                setError(null);
              }}
              placeholder="Your name, email or student ID"
              placeholderTextColor={COLORS.mutedDark}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="next"
            />
            </View>

            <Text style={styles.label}>Local PIN</Text>
            <View style={styles.fieldRow}>
              <Ionicons name="lock-closed-outline" size={22} color={COLORS.cyan} />
              <TextInput
                style={styles.fieldInput}
                value={pin}
                onChangeText={(value) => {
                  setPin(value);
                  setError(null);
                }}
                placeholder="The PIN you created"
                placeholderTextColor={COLORS.mutedDark}
                secureTextEntry={!showPin}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="go"
                onSubmitEditing={handleSignIn}
              />
              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => setShowPin((prev) => !prev)}
                accessibilityLabel={showPin ? 'Hide PIN' : 'Show PIN'}
              >
                <Ionicons
                  name={showPin ? 'eye-outline' : 'eye-off-outline'}
                  size={22}
                  color={COLORS.muted}
                />
              </TouchableOpacity>
            </View>
            <Text style={styles.hint}>
              Checked only against this device. Nothing is sent to a server.
            </Text>

            <View style={styles.rememberRow}>
              <TouchableOpacity
                style={styles.rememberToggle}
                onPress={() => setRememberMe((prev) => !prev)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: rememberMe }}
              >
                <View style={[styles.checkbox, rememberMe ? styles.checkboxOn : null]}>
                  {rememberMe ? <Ionicons name="checkmark" size={16} color={COLORS.cyan} /> : null}
                </View>
                <Text style={styles.rememberText}>Remember me</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setShowForgotHelp((prev) => !prev)}>
                <Text style={styles.forgotText}>Forgot PIN?</Text>
              </TouchableOpacity>
            </View>
            {showForgotHelp ? (
              <Card style={styles.helpCard}>
                <Text style={styles.helpText}>
                  There is no server to reset your PIN — it lives only on this device. If you
                  forgot it, delete the local profile in Settings → Reset all local data, then
                  create a new profile. Your learning progress is erased with it.
                </Text>
              </Card>
            ) : null}

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <TouchableOpacity
              style={[sharedStyles.primaryButton, styles.signInButton]}
              onPress={handleSignIn}
            >
              <Text style={sharedStyles.primaryButtonText}>Sign In </Text>
              <Ionicons name="arrow-forward" size={20} color={COLORS.background} />
            </TouchableOpacity>
          </>
        )}

        <View style={styles.dividerRow}>
          <View style={sharedStyles.divider} />
          <Text style={styles.orText}>OR</Text>
          <View style={sharedStyles.divider} />
        </View>

        <TouchableOpacity style={[styles.socialButton, styles.socialDisabled]} disabled>
          <Ionicons name="logo-facebook" size={26} color="#1877F2" />
          <Text style={styles.socialText}>Continue with Facebook</Text>
          <Text style={styles.unavailableBadge}>Unavailable</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.socialButton, styles.socialDisabled]} disabled>
          <Ionicons name="logo-google" size={24} color="#EA4335" />
          <Text style={styles.socialText}>Continue with Google</Text>
          <Text style={styles.unavailableBadge}>Unavailable</Text>
        </TouchableOpacity>
        <Text style={styles.socialNote}>
          Social sign-in needs a server account — this app is local-only, so it is not available.
        </Text>

        <View style={styles.createRow}>
          <Text style={styles.createText}>New to NurseVerse?</Text>
          <TouchableOpacity onPress={() => navigation?.navigate('CreateAccount')}>
            <Text style={styles.createLink}>
              Create account <Ionicons name="arrow-forward" size={14} color={COLORS.cyan} />
            </Text>
          </TouchableOpacity>
        </View>
      </Card>

      <View style={styles.footerRow}>
        <Ionicons name="shield-checkmark-outline" size={22} color={COLORS.cyan} />
        <Text style={styles.footer}>Private · Local only · No cloud</Text>
      </View>
      <Text style={styles.footerAr}>خاص · محلي فقط · بلا سحابة</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xxxl,
  },
  hero: {
    minHeight: 250,
    justifyContent: 'center',
    marginTop: SPACING.sm,
  },
  heroArt: {
    position: 'absolute',
    right: -70,
    top: -10,
    width: 250,
    height: 250,
    opacity: 0.9,
  },
  heroRule: {
    width: 44,
    height: 2,
    backgroundColor: COLORS.cyan,
    marginTop: SPACING.sm,
  },
  fieldRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.cyan,
    borderRadius: 18,
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.surface,
  },
  fieldInput: {
    flex: 1,
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    paddingVertical: 14,
    marginLeft: SPACING.md,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    marginTop: SPACING.xl,
  },
  heroTitle: {
    color: COLORS.text,
    fontSize: 30,
    fontWeight: '800',
    lineHeight: 38,
    marginTop: SPACING.sm,
  },
  heroTitleCyan: {
    color: COLORS.cyan,
  },
  heroSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
    marginTop: SPACING.sm,
  },
  card: {
    marginTop: SPACING.lg,
    borderColor: COLORS.cyan,
    borderRadius: 24,
    shadowColor: COLORS.cyan,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 4,
  },
  cardTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xxl,
    fontWeight: '800',
  },
  cardTitleCyan: {
    color: COLORS.cyan,
  },
  cardSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    marginTop: SPACING.xs,
  },
  storedLine: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.lg,
  },
  label: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.lg,
    marginBottom: SPACING.xs,
  },
  pinRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pinInput: {
    flex: 1,
  },
  eyeButton: {
    marginLeft: SPACING.sm,
    padding: SPACING.xs,
  },
  eyeText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  hint: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.xs,
    lineHeight: 19,
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: SPACING.lg,
  },
  rememberToggle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: COLORS.cyan,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.sm,
  },
  checkboxOn: {
    backgroundColor: COLORS.cyanDim,
  },
  checkMark: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  rememberText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
  },
  forgotText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  helpCard: {
    marginTop: SPACING.md,
    borderColor: COLORS.warning,
    backgroundColor: COLORS.warningDim,
  },
  helpText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
  },
  error: {
    color: COLORS.danger,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.md,
    lineHeight: 19,
  },
  signInButton: {
    marginTop: SPACING.lg,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    shadowColor: COLORS.cyan,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.lg,
    gap: SPACING.sm,
  },
  orText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: SPACING.lg,
    gap: SPACING.md,
    marginTop: SPACING.sm,
    backgroundColor: COLORS.surface,
  },
  socialDisabled: {
    opacity: 0.6,
  },
  socialText: {
    flex: 1,
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '600',
  },
  unavailableBadge: {
    color: COLORS.warning,
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
    backgroundColor: COLORS.warningDim,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: 999,
    overflow: 'hidden',
  },
  socialNote: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 19,
    marginTop: SPACING.sm,
    textAlign: 'center',
  },
  createRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    marginTop: SPACING.lg,
  },
  createText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
  },
  createLink: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  footer: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    textAlign: 'center',
  },
  footerAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    textAlign: 'center',
    marginTop: 4,
  },
});
