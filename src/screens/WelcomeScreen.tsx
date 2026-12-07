import React from 'react';
import { ScrollView, Text, View, ViewStyle, useWindowDimensions } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { AuthNavigation } from '../navigation/authRoutes';
import { CTA, Screen, UI } from '../ui/kit2';
import { Nura } from '../ui/Nura';
import { COLORS, cyanAlpha, whiteAlpha } from '../theme';

interface WelcomeScreenProps {
  navigation?: AuthNavigation;
}

type IconName = React.ComponentProps<typeof Ionicons>['name'];
const FEATURES: { icon: IconName; lines: [string, string] }[] = [
  { icon: 'school-outline', lines: ['Interactive', 'Lessons'] },
  { icon: 'clipboard-outline', lines: ['Practice', '& Assessments'] },
  { icon: 'trophy-outline', lines: ['Points, Badges', '& Progress'] },
  { icon: 'ribbon-outline', lines: ['Completion', 'certificates'] },
];

/**
 * Welcome / Get Started in the v5 design language (dark gradient, glass,
 * cyan accents, Nura the learning companion as hero). Same words and
 * destinations as before:
 * Get Started creates an on-device profile; "I Already Have an Account"
 * opens the local sign-in.
 *
 * Polish pass (owner directive 2026-12-06, guardrails §13): references are
 * the floor — locked navy/cyan identity, stronger
 * hierarchy, card depth/glow and typographic rhythm. English first,
 * Arabic underneath (§6). No new palette, logo, data or controls.
 */
export default function WelcomeScreen({ navigation }: WelcomeScreenProps) {
  // Responsive breakpoints: small phone / large phone / tablet / desktop.
  // The column widens and the feature grid reflows 2 -> 4 across; CTAs and
  // touch targets never shrink below 44pt.
  const { width: winW } = useWindowDimensions();
  const isSmall = winW < 380;
  const isTablet = winW >= 600 && winW < 1024;
  const isDesktop = winW >= 1024;
  const isWide = isTablet || isDesktop;
  return (
    <Screen>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          maxWidth: isDesktop ? 860 : isTablet ? 720 : 520,
          alignSelf: 'center',
          paddingHorizontal: isWide ? 32 : isSmall ? 18 : 24,
          paddingVertical: 32,
          gap: 12,
        }}
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Owner directive 2026-12-07 (refined): no heart-with-eyes; the
            hero is Nura, the original interactive nurse companion — tap
            her and she reacts. The wordmark below carries the brand name;
            BrandMark remains the locked logo in headers. */}
        <Nura state="welcome" tapCycle size={isSmall ? 128 : isWide ? 176 : 152} />
        <Text
          style={{
            color: UI.cyan,
            fontSize: 11,
            fontWeight: '700',
            letterSpacing: 2.4,
            textAlign: 'center',
            marginTop: 2,
          }}
        >
          GLOBAL NURSING EDUCATION
        </Text>
        <View style={{ alignItems: 'center', gap: 2 }}>
          <Text style={{ color: COLORS.textSoft, fontSize: 17, fontWeight: '600', letterSpacing: 0.2 }}>Welcome to</Text>
          <Text
            accessibilityRole="header"
            accessibilityLabel="Welcome to NurseVerse V3"
            style={{ fontSize: isSmall ? 31 : isWide ? 42 : 36, fontWeight: '800', letterSpacing: -0.4, lineHeight: isSmall ? 37 : isWide ? 48 : 42, textAlign: 'center' }}
          >
            <Text style={{ color: UI.cyan }}>NurseVerse</Text>
            <Text style={{ color: UI.text }}> V3</Text>
          </Text>
          <Text style={{ color: UI.text, fontSize: 16, fontWeight: '600', letterSpacing: 0.2, marginTop: 4 }}>
            Learn Today   <Text style={{ color: UI.cyan }}>•</Text>   Care Tomorrow
          </Text>
        </View>
        <View
          accessible={false}
          importantForAccessibility="no-hide-descendants"
          style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginVertical: 2 }}
        >
          <View style={{ width: 52, height: 2, borderRadius: 1, backgroundColor: cyanAlpha(0.35) }} />
          <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: UI.cyan }} />
          <View style={{ width: 52, height: 2, borderRadius: 1, backgroundColor: cyanAlpha(0.35) }} />
        </View>
        <View style={{ alignItems: 'center', gap: 6 }}>
          <Text style={{ color: COLORS.textSoft, fontSize: 14.5, lineHeight: 21, textAlign: 'center' }}>
            Your complete nursing learning journey —{'\n'}from the basics to advanced practice,{'\n'}with global
            standards and real-world skills.
          </Text>
          <Text
            style={{
              color: UI.muted,
              fontSize: 13,
              lineHeight: 20,
              textAlign: 'center',
              writingDirection: 'rtl',
            }}
          >
            رحلتك الكاملة في تعلّم التمريض — من الأساسيات إلى الممارسة المتقدمة بمعايير عالمية.
          </Text>
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginTop: 6 }}>
          {FEATURES.map((f) => (
            <View
              key={f.lines[0]}
              accessible
              accessibilityLabel={`${f.lines[0]} ${f.lines[1]}`}
              style={
                {
                  width: isWide ? '23%' : '46%',
                  flexGrow: isWide ? 1 : undefined,
                  minWidth: isWide ? 150 : undefined,
                  minHeight: 104,
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  paddingVertical: 14,
                  paddingHorizontal: 10,
                  borderRadius: 20,
                  backgroundColor: whiteAlpha(0.055),
                  borderWidth: 1,
                  borderColor: cyanAlpha(0.28),
                  boxShadow: `0 8px 22px ${cyanAlpha(0.12)}`,
                } as ViewStyle
              }
            >
              <View
                accessible={false}
                importantForAccessibility="no-hide-descendants"
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 22,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: COLORS.cyanDim,
                  borderWidth: 1,
                  borderColor: cyanAlpha(0.4),
                }}
              >
                <Ionicons name={f.icon} size={22} color={UI.cyan} />
              </View>
              <Text style={{ color: UI.text, fontSize: 12.5, fontWeight: '600', textAlign: 'center', lineHeight: 17 }}>
                {f.lines[0]}
                {'\n'}
                {f.lines[1]}
              </Text>
            </View>
          ))}
        </View>
        <View
          style={{
            alignSelf: 'stretch',
            marginTop: 10,
            flexDirection: isDesktop ? 'row' : 'column',
            gap: 12,
          }}
        >
          <View style={{ flex: isDesktop ? 1 : undefined }}>
            <CTA label="Get Started" trailing="arrow-forward" onPress={() => navigation?.navigate('CreateAccount')} />
          </View>
          <View style={{ flex: isDesktop ? 1 : undefined }}>
            <CTA ghost label="I Already Have an Account" onPress={() => navigation?.navigate('SignIn')} />
          </View>
        </View>
        <Text
          style={{
            color: UI.cyan,
            fontSize: 11,
            letterSpacing: 1.8,
            fontWeight: '700',
            marginTop: 8,
            textAlign: 'center',
          }}
        >
          BETTER NURSES  •  HEALTHIER TOMORROWS
        </Text>
      </ScrollView>
    </Screen>
  );
}
