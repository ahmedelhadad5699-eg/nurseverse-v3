import React from 'react';
import { Image, ScrollView, Text, View, ViewStyle } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { AuthNavigation } from '../navigation/authRoutes';
import { CTA, Screen, UI } from '../ui/kit2';
import { PLATFORM_ICON_URI } from '../ui/platformIcon';
import {
  CONTENT_WIDTH,
  COLORS,
  cyanAlpha,
  whiteAlpha,
  FONT_SIZE,
  SPACING,
  RADIUS,
  useResponsive,
} from '../theme';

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
  const { width: winW, height: winH, gutter: themeGutter } = useResponsive(CONTENT_WIDTH.focus);
  const isSmall = winW < 380;
  const isTablet = winW >= 600 && winW < 1024;
  const isDesktop = winW >= 1024;
  const isWide = isTablet || isDesktop;
  // Landscape phones / short windows: shrink the hero and vertical rhythm so
  // the CTAs stay reachable without a long scroll; targets stay >= 44pt.
  const isShort = winH < 500;
  return (
    <Screen>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          maxWidth: isDesktop
            ? CONTENT_WIDTH.focus
            : isTablet
              ? CONTENT_WIDTH.reading
              : CONTENT_WIDTH.narrow,
          alignSelf: 'center',
          paddingHorizontal: isSmall ? SPACING.md : themeGutter,
          paddingVertical: isShort ? SPACING.lg : SPACING.xxxl,
          gap: isShort ? SPACING.sm : SPACING.md,
        }}
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Owner directive 2026-12-11: platform icon as the Welcome hero,
            replacing the bird mascot here. */}
        <Image
          source={{ uri: PLATFORM_ICON_URI }}
          accessibilityLabel="NurseVerse platform icon"
          style={{
            width: isShort ? 96 : isSmall ? 128 : isWide ? 176 : 152,
            height: isShort ? 96 : isSmall ? 128 : isWide ? 176 : 152,
            borderRadius: RADIUS.xl,
            borderWidth: 1,
            borderColor: cyanAlpha(0.35),
          }}
          resizeMode="cover"
        />
        <Text
          style={{
            color: UI.cyan,
            fontSize: FONT_SIZE.xs,
            fontWeight: '700',
            letterSpacing: 2.4,
            textAlign: 'center',
            marginTop: SPACING.xxs,
          }}
        >
          GLOBAL NURSING EDUCATION
        </Text>
        <View style={{ alignItems: 'center', gap: SPACING.xxs }}>
          <Text
            style={{
              color: COLORS.textSoft,
              fontSize: FONT_SIZE.lg,
              fontWeight: '600',
              letterSpacing: 0.2,
            }}
          >
            Welcome to
          </Text>
          <Text
            accessibilityRole="header"
            accessibilityLabel="Welcome to NurseVerse V3"
            style={{
              fontSize: isShort ? 30 : isSmall ? 31 : isWide ? 42 : 36,
              fontWeight: '800',
              letterSpacing: -0.4,
              lineHeight: isShort ? 36 : isSmall ? 37 : isWide ? 48 : 42,
              textAlign: 'center',
            }}
          >
            <Text style={{ color: UI.cyan }}>NurseVerse</Text>
            <Text style={{ color: UI.text }}> V3</Text>
          </Text>
          <Text
            style={{
              color: UI.text,
              fontSize: FONT_SIZE.md,
              fontWeight: '600',
              letterSpacing: 0.2,
              marginTop: SPACING.xs,
            }}
          >
            Learn Today <Text style={{ color: UI.cyan }}>•</Text> Care Tomorrow
          </Text>
        </View>
        <View
          accessible={false}
          importantForAccessibility="no-hide-descendants"
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: SPACING.sm,
            marginVertical: SPACING.xxs,
          }}
        >
          <View
            style={{ width: 52, height: 2, borderRadius: 1, backgroundColor: cyanAlpha(0.35) }}
          />
          <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: UI.cyan }} />
          <View
            style={{ width: 52, height: 2, borderRadius: 1, backgroundColor: cyanAlpha(0.35) }}
          />
        </View>
        <View
          style={{
            alignItems: 'center',
            gap: SPACING.sm,
            width: '100%',
            maxWidth: CONTENT_WIDTH.narrow,
            alignSelf: 'center',
          }}
        >
          <Text
            style={{
              color: COLORS.textSoft,
              fontSize: FONT_SIZE.md,
              lineHeight: 21,
              textAlign: 'center',
            }}
          >
            Your complete nursing learning journey —{'\n'}from the basics to advanced practice,
            {'\n'}with global standards and real-world skills.
          </Text>
          <Text
            style={{
              color: UI.muted,
              fontSize: FONT_SIZE.sm,
              lineHeight: 20,
              textAlign: 'center',
              writingDirection: 'rtl',
            }}
          >
            رحلتك الكاملة في تعلّم التمريض — من الأساسيات إلى الممارسة المتقدمة بمعايير عالمية.
          </Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: SPACING.md,
            marginTop: SPACING.sm,
          }}
        >
          {FEATURES.map((f) => (
            <View
              key={f.lines[0]}
              accessible
              accessibilityLabel={`${f.lines[0]} ${f.lines[1]}`}
              style={
                {
                  width: isWide ? '23%' : '46%',
                  flexGrow: isWide ? 1 : undefined,
                  minWidth: winW >= 768 ? 150 : undefined,
                  minHeight: isShort ? 88 : 104,
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: SPACING.sm,
                  paddingVertical: isShort || isSmall ? SPACING.md : SPACING.lg,
                  paddingHorizontal: SPACING.md,
                  borderRadius: RADIUS.xl,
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
                  borderRadius: RADIUS.card,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: COLORS.cyanDim,
                  borderWidth: 1,
                  borderColor: cyanAlpha(0.4),
                }}
              >
                <Ionicons name={f.icon} size={22} color={UI.cyan} />
              </View>
              <Text
                style={{
                  color: UI.text,
                  fontSize: FONT_SIZE.sm,
                  fontWeight: '600',
                  textAlign: 'center',
                  lineHeight: 17,
                }}
              >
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
            marginTop: SPACING.md,
            flexDirection: isWide ? 'row' : 'column',
            gap: SPACING.md,
          }}
        >
          <View style={{ flex: isWide ? 1 : undefined, minWidth: 0 }}>
            <CTA
              label="Get Started"
              trailing="arrow-forward"
              onPress={() => navigation?.navigate('CreateAccount')}
            />
          </View>
          <View style={{ flex: isWide ? 1 : undefined, minWidth: 0 }}>
            <CTA
              ghost
              label="I Already Have an Account"
              onPress={() => navigation?.navigate('SignIn')}
            />
          </View>
        </View>
        <Text
          style={{
            color: UI.cyan,
            fontSize: FONT_SIZE.xs,
            letterSpacing: isSmall ? 1 : 1.8,
            fontWeight: '700',
            marginTop: SPACING.sm,
            textAlign: 'center',
          }}
        >
          BETTER NURSES • HEALTHIER TOMORROWS
        </Text>
      </ScrollView>
    </Screen>
  );
}
