import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { AuthNavigation } from '../navigation/authRoutes';
import { COLORS, FONT_SIZE, SPACING, sharedStyles } from '../theme';
import AuthHeader from '../components/AuthHeader';
import Card from '../components/Card';

interface WelcomeScreenProps {
  navigation?: AuthNavigation;
}

const FEATURES: { glyph: string; title: string }[] = [
  { glyph: '▤', title: 'Interactive\nLessons' },
  { glyph: '✓', title: 'Practice\n& Assessments' },
  { glyph: '★', title: 'Points, Badges\n& Progress' },
  { glyph: '◍', title: 'Global\nCertifications' },
];

/**
 * Welcome / Get Started splash (reference _7).
 *
 * Sections, in reference order: logo lockup · glowing heart-and-globe
 * hero · "Welcome to NurseVerse V3" · "Learn Today · Care Tomorrow" ·
 * description · 4 feature tiles · Get Started (cyan) · "I Already
 * Have an Account" (outline) · "BETTER NURSES • HEALTHIER TOMORROWS"
 * footer. The reference's photographic heart/globe artwork has no
 * image asset in the repo, so the hero is a glowing ring panel in
 * the same navy + cyan language (named difference, not a cut).
 *
 * Local-only: nothing here creates an account on a server. Get
 * Started opens the on-device profile creation; "I Already Have an
 * Account" unlocks the profile already stored on this device.
 */
export default function WelcomeScreen({ navigation }: WelcomeScreenProps) {
  return (
    <ScrollView
      style={sharedStyles.screenContainer}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <AuthHeader />

      <View style={styles.hero}>
        <View style={styles.orbitOuter}>
          <View style={styles.orbitInner}>
            <Text style={styles.heroHeart}>♥</Text>
            <Text style={styles.heroCross}>✚</Text>
          </View>
        </View>
        <Text style={styles.heroCaption}>Learn Today · Care Tomorrow</Text>
      </View>

      <Text style={styles.title}>
        Welcome to{'\n'}
        <Text style={styles.titleCyan}>NurseVerse V3</Text>
      </Text>
      <Text style={styles.tagline}>Learn Today · Care Tomorrow</Text>
      <Text style={styles.description}>
        Your complete nursing learning journey — from the basics to advanced practice, with
        global standards and real-world skills.
      </Text>
      <Text style={sharedStyles.arabicText}>
        رحلتك الكاملة لتعلم التمريض — من الأساسيات حتى الممارسة المتقدمة، بمعايير عالمية ومهارات
        واقعية.
      </Text>

      <View style={styles.features}>
        {FEATURES.map((feature) => (
          <Card key={feature.title} style={styles.featureCard}>
            <View style={styles.featureGlyphWrap}>
              <Text style={styles.featureGlyph}>{feature.glyph}</Text>
            </View>
            <Text style={styles.featureTitle}>{feature.title}</Text>
          </Card>
        ))}
      </View>

      <TouchableOpacity
        style={[sharedStyles.primaryButton, styles.getStarted]}
        onPress={() => navigation?.navigate('CreateAccount')}
      >
        <Text style={sharedStyles.primaryButtonText}>Get Started →</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={sharedStyles.outlineButton}
        onPress={() => navigation?.navigate('SignIn')}
      >
        <Text style={sharedStyles.outlineButtonText}>I Already Have an Account</Text>
      </TouchableOpacity>

      <Card style={styles.localNote}>
        <Text style={styles.localNoteText}>
          Local-only app: your profile lives on this device only. No account, no server, no
          cloud — nothing leaves this phone.
        </Text>
        <Text style={styles.localNoteAr}>
          التطبيق محلي فقط: ملفك الشخصي على جهازك فقط، بلا حساب وبلا خادم وبلا سحابة.
        </Text>
      </Card>

      <Text style={styles.footer}>— ∿ —{'\n'}BETTER NURSES • HEALTHIER TOMORROWS</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xxxl,
  },
  hero: {
    alignItems: 'center',
    marginTop: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  orbitOuter: {
    width: 190,
    height: 190,
    borderRadius: 95,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orbitInner: {
    width: 138,
    height: 138,
    borderRadius: 69,
    borderWidth: 1,
    borderColor: COLORS.cyan,
    backgroundColor: COLORS.cyanDim,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroHeart: {
    color: COLORS.cyan,
    fontSize: 64,
    lineHeight: 70,
  },
  heroCross: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '800',
    marginTop: -58,
  },
  heroCaption: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.md,
    fontWeight: '600',
  },
  title: {
    color: COLORS.text,
    fontSize: 32,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 40,
  },
  titleCyan: {
    color: COLORS.cyan,
  },
  tagline: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: SPACING.md,
  },
  description: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    lineHeight: 24,
    textAlign: 'center',
    marginTop: SPACING.sm,
  },
  features: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.xl,
    marginBottom: SPACING.xl,
  },
  featureCard: {
    flex: 1,
    minWidth: '47%',
    alignItems: 'center',
    paddingVertical: SPACING.lg,
  },
  featureGlyphWrap: {
    width: 56,
    height: 56,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.cyan,
    backgroundColor: COLORS.cyanDim,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureGlyph: {
    color: COLORS.cyan,
    fontSize: 26,
    fontWeight: '800',
  },
  featureTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: SPACING.sm,
    lineHeight: 19,
  },
  getStarted: {
    marginBottom: SPACING.md,
    paddingVertical: 16,
  },
  localNote: {
    marginTop: SPACING.xl,
    borderColor: COLORS.borderSoft,
    backgroundColor: COLORS.surface2,
  },
  localNoteText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'center',
  },
  localNoteAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 4,
  },
  footer: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
    letterSpacing: 1.5,
    textAlign: 'center',
    marginTop: SPACING.xl,
    lineHeight: 22,
  },
});
