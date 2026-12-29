import React, { useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Easing,
  Image,
  Platform,
  Pressable,
  Text,
  View,
} from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path } from 'react-native-svg';
import type { AuthNavigation } from '../navigation/authRoutes';
import { isGuestOpenDay } from '../security/ownerGate';
import { COLORS, useResponsive } from '../theme';
import { WELCOME_ICON_PATHS, WELCOME_LOGO_PATHS } from './welcomeV18Paths';
import type { WelcomePath } from './welcomeV18Paths';

interface Props {
  navigation?: AuthNavigation;
}

// Welcome v18 — Ahmed's own nurseverse_app HTML applied verbatim
// (2026-12-28: «طبق نفس اللى بعتهولك بدون تغيير فيه», then
// «تمام، ادمج وانشر الترحيب»): same layout (space-between blocks,
// top padding clamp(28px,5.5dvh,56px)), same SVG heart logo and
// hexagonal icons (path data extracted from his file into
// welcomeV18Paths.ts), same 2556x1749 transparent hero scene
// integrated into the navy/cyan radial gradient, same animations
// (staggered entrance, floating icons, heart beat glow, ECG run,
// stars) and effects (mask fade on the hero, glow shadows). Every
// word is real <Text>. The only integration change: the two buttons
// route to the platform's real CreateAccount/SignIn instead of the
// file's demo register/login sections. Web hero is served as base64
// WebP text (public/welcome-v18-hero.b64, in the SW shell precache
// for offline) because the gh-pages publish pipeline is UTF-8-only;
// native uses assets/welcome/v18-hero-scene.webp. Guest entry only
// while isGuestOpenDay() is true (2026-12-22 only).
const HERO_NATIVE: ImageSourcePropType = require('../../assets/welcome/v18-hero-scene.webp');

function heroUrl(): string {
  const file = 'welcome-v18-hero.b64';
  if (typeof document !== 'undefined') {
    const script = document.querySelector('script[src*="_expo/"]');
    const src = (script as HTMLScriptElement | null)?.src;
    if (src && src.includes('_expo/')) return src.split('_expo/')[0] + file;
    return new URL(file, window.location.href).toString();
  }
  return file;
}

function useHero(): ImageSourcePropType | undefined {
  const [web, setWeb] = useState<ImageSourcePropType | undefined>(undefined);
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    let alive = true;
    fetch(heroUrl())
      .then((res) => (res.ok ? res.text() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((b64) => {
        if (alive) setWeb({ uri: `data:image/webp;base64,${b64.replace(/\s+/g, '')}` });
      })
      .catch(() => {
        // Gradient stage + real text/buttons stay usable if the hero
        // fetch fails; never block entry on decoration.
      });
    return () => {
      alive = false;
    };
  }, []);
  return Platform.OS === 'web' ? web : HERO_NATIVE;
}

const FEATURES = [
  'Interactive\nLessons',
  'Practice\n& Assessments',
  'Points, Badges\n& Progress',
  'Global\nCertifications',
];

// Deterministic star field (his file: 45 canvas stars twinkling).
const STARS = Array.from({ length: 45 }, (_, i) => ({
  left: ((i * 37.7) % 100) / 100,
  top: ((i * 53.3 + 11) % 100) / 100,
  size: 1 + ((i * 7) % 3) * 0.7,
  phase: (i % 6) / 6,
}));

function SvgPaths({ paths }: { paths: WelcomePath[] }) {
  return (
    <>
      {paths.map((p, i) => (
        <Path
          key={i}
          d={p.d}
          fill={p.fill}
          fillOpacity={p.fillOpacity}
          fillRule={p.fillRule}
          stroke={p.stroke}
          strokeWidth={p.strokeWidth}
        />
      ))}
    </>
  );
}

function WelcomeScreenNative({ navigation }: Props) {
  const { width, height } = useResponsive(600);
  const hero = useHero();
  const stageW = Math.min(width, 600); // his file: svg max-width 600
  const u = stageW / 852; // his file's viewBox width
  const topPad = Math.min(56, Math.max(28, height * 0.055));

  const enter = useRef(new Animated.Value(0)).current;
  const floatY = useRef(new Animated.Value(0)).current;
  const beat = useRef(new Animated.Value(0.2)).current;
  const ecg = useRef(new Animated.Value(0)).current;
  const twinkle = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    let alive = true;
    const loops: Animated.CompositeAnimation[] = [];
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (!alive || reduce) {
        enter.setValue(1);
        return;
      }
      Animated.timing(enter, {
        toValue: 1,
        duration: 800,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
      loops.push(
        Animated.loop(
          Animated.sequence([
            Animated.timing(floatY, {
              toValue: -6,
              duration: 1800,
              easing: Easing.inOut(Easing.sin),
              useNativeDriver: true,
            }),
            Animated.timing(floatY, {
              toValue: 0,
              duration: 1800,
              easing: Easing.inOut(Easing.sin),
              useNativeDriver: true,
            }),
          ]),
        ),
        Animated.loop(
          Animated.sequence([
            Animated.timing(beat, { toValue: 1, duration: 160, useNativeDriver: true }),
            Animated.timing(beat, { toValue: 0.8, duration: 288, useNativeDriver: true }),
            Animated.timing(beat, { toValue: 0.2, duration: 1152, useNativeDriver: true }),
          ]),
        ),
        Animated.loop(
          Animated.sequence([
            Animated.timing(ecg, {
              toValue: 1,
              duration: 2500,
              easing: Easing.linear,
              useNativeDriver: false,
            }),
            Animated.timing(ecg, { toValue: 0, duration: 0, useNativeDriver: false }),
          ]),
        ),
        Animated.loop(
          Animated.sequence([
            Animated.timing(twinkle, {
              toValue: 1,
              duration: 1400,
              easing: Easing.inOut(Easing.sin),
              useNativeDriver: true,
            }),
            Animated.timing(twinkle, {
              toValue: 0,
              duration: 1400,
              easing: Easing.inOut(Easing.sin),
              useNativeDriver: true,
            }),
          ]),
        ),
      );
      loops.forEach((l) => l.start());
    });
    return () => {
      alive = false;
      loops.forEach((l) => l.stop());
    };
  }, [enter, floatY, beat, ecg, twinkle]);

  const block = (delay: number) => ({
    opacity: enter.interpolate({
      inputRange: [delay, Math.min(1, delay + 0.55)],
      outputRange: [0, 1],
      extrapolate: 'clamp' as const,
    }),
    transform: [
      {
        translateY: enter.interpolate({
          inputRange: [delay, Math.min(1, delay + 0.55)],
          outputRange: [24, 0],
          extrapolate: 'clamp' as const,
        }),
      },
    ],
  });

  const ecgOffset = ecg.interpolate({ inputRange: [0, 1], outputRange: [100, 0] });
  const AnimatedPath = Animated.createAnimatedComponent(Path);

  return (
    <View style={{ flex: 1, alignItems: 'center', backgroundColor: '#020b1f', overflow: 'hidden' }}>
      <LinearGradient
        colors={['#0b3470', '#051836', '#020b1f']}
        locations={[0, 0.55, 1]}
        style={{ position: 'absolute', width: '100%', height: '55%' }}
      />
      {STARS.map((s, i) => (
        <Animated.View
          key={i}
          style={{
            position: 'absolute',
            left: s.left * width,
            top: s.top * height,
            width: s.size,
            height: s.size,
            borderRadius: s.size,
            backgroundColor: '#7ff7ff',
            opacity: twinkle.interpolate({
              inputRange: [0, 1],
              outputRange: [0.15 + s.phase * 0.3, 0.5 - s.phase * 0.3],
            }),
          }}
        />
      ))}
      <View
        style={{
          width: stageW,
          height,
          justifyContent: 'space-between',
          paddingTop: topPad,
          paddingBottom: 14,
        }}
      >
        {/* Header (his viewBox 0 135 852 150) */}
        <Animated.View style={[{ height: 150 * u }, block(0)]}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
            <Svg
              width={158 * u}
              height={147 * u}
              viewBox="0 0 158 147"
              style={{ marginLeft: 72 * u, marginTop: 13 * u }}
            >
              <SvgPaths paths={WELCOME_LOGO_PATHS} />
            </Svg>
            <View style={{ marginLeft: 10 * u, marginTop: 38 * u }}>
              <Text style={{ color: '#fff', fontSize: 76 * u, fontWeight: '800' }}>
                Nurse<Text style={{ color: '#00f2fe' }}>Verse</Text> V3
              </Text>
              <Text
                style={{
                  color: '#fff',
                  fontSize: 23 * u,
                  letterSpacing: 4 * u,
                  marginTop: 14 * u,
                }}
              >
                GLOBAL NURSING EDUCATION
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Hero scene (his .hr: flex, max-height min(70vw,420px), mask fade) */}
        <Animated.View
          accessible
          accessibilityLabel="Glowing anatomical heart inside a digital globe, with nursing books and a stethoscope"
          style={[
            {
              flex: 1,
              minHeight: 0,
              maxHeight: Math.min(width * 0.7, 420),
              overflow: 'hidden',
            },
            block(0.12),
          ]}
        >
          <Image
            source={hero}
            resizeMode="cover"
            style={{ width: stageW, height: '100%', transform: [{ scale: 1.03 }] }}
          />
          <Animated.View
            style={{
              position: 'absolute',
              alignSelf: 'center',
              top: '18%',
              width: 250 * u,
              height: 340 * u,
              borderRadius: 170 * u,
              backgroundColor: '#00cfff',
              opacity: beat.interpolate({ inputRange: [0.2, 1], outputRange: [0.06, 0.3] }),
              transform: [{ scale: beat.interpolate({ inputRange: [0.2, 1], outputRange: [1, 1.08] }) }],
            }}
          />
          <LinearGradient
            colors={['#051836', 'transparent']}
            style={{ position: 'absolute', top: 0, width: '100%', height: '7%' }}
          />
          <LinearGradient
            colors={['transparent', '#020b1f']}
            style={{ position: 'absolute', bottom: 0, width: '100%', height: '10%' }}
          />
        </Animated.View>

        {/* Copy (his viewBox 0 868 852 320) */}
        <Animated.View style={[{ alignItems: 'center', height: 320 * u }, block(0.24)]}>
          <Text style={{ color: '#fff', fontSize: 50 * u, fontWeight: '700', textAlign: 'center' }}>
            Welcome to
          </Text>
          <Text
            style={{
              color: '#fff',
              fontSize: 66 * u,
              fontWeight: '800',
              textAlign: 'center',
              marginTop: 8 * u,
            }}
          >
            <Text style={{ color: '#00f2fe' }}>NurseVerse</Text> V3
          </Text>
          <Text style={{ color: '#fff', fontSize: 32 * u, textAlign: 'center', marginTop: 18 * u }}>
            Learn Today <Text style={{ color: '#00f2fe' }}>•</Text> Care Tomorrow
          </Text>
          <LinearGradient
            colors={['transparent', '#00f2fe', 'transparent']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ width: 476 * u, height: 2, marginTop: 20 * u }}
          />
          <Text
            style={{
              color: '#c9d8f5',
              fontSize: 24 * u,
              lineHeight: 33 * u,
              textAlign: 'center',
              marginTop: 16 * u,
            }}
          >
            Your complete nursing learning journey —{'\n'}from the basics to advanced practice,
            {'\n'}with global standards and real-world skills.
          </Text>
        </Animated.View>

        {/* Features (his viewBox 0 1208 852 205) */}
        <Animated.View
          style={[{ flexDirection: 'row', height: 205 * u, paddingHorizontal: 30 * u }, block(0.36)]}
        >
          {FEATURES.map((label, i) => (
            <View key={label} style={{ flex: 1, alignItems: 'center' }}>
              <Animated.View style={{ transform: [{ translateY: floatY }] }}>
                <Svg width={128 * u} height={132 * u} viewBox="0 0 128 138">
                  <SvgPaths paths={WELCOME_ICON_PATHS[i]} />
                </Svg>
              </Animated.View>
              <Text
                style={{
                  color: '#fff',
                  fontSize: 24 * u,
                  lineHeight: 30 * u,
                  textAlign: 'center',
                  marginTop: 10 * u,
                }}
              >
                {label}
              </Text>
            </View>
          ))}
        </Animated.View>

        {/* Buttons (his viewBox 0 1448 852 207) */}
        <Animated.View style={[{ alignItems: 'center', height: 207 * u }, block(0.48)]}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Get Started"
            onPress={() => navigation?.navigate('CreateAccount')}
            style={({ pressed }) => ({
              width: 628 * u,
              height: 78 * u,
              borderRadius: 30 * u,
              overflow: 'hidden',
              transform: [{ scale: pressed ? 0.96 : 1 }],
              shadowColor: '#00f2fe',
              shadowOpacity: 0.8,
              shadowRadius: 20,
              shadowOffset: { width: 0, height: 0 },
            })}
          >
            <LinearGradient
              colors={['#5dfdff', '#00e4f5']}
              style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 14 * u,
              }}
            >
              <Text style={{ color: '#04122a', fontSize: 27 * u, fontWeight: '600' }}>
                Get Started
              </Text>
              <Svg width={30 * u} height={24 * u} viewBox="0 0 30 24">
                <Path d="M1 12h25m-10-10 10 10-10 10" stroke="#04122a" strokeWidth={3} fill="none" />
              </Svg>
            </LinearGradient>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="I Already Have an Account"
            onPress={() => navigation?.navigate('SignIn')}
            style={({ pressed }) => ({
              width: 626 * u,
              height: 76 * u,
              borderRadius: 30 * u,
              borderWidth: 2,
              borderColor: '#00f2fe',
              backgroundColor: 'rgba(0,242,254,0.03)',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: 29 * u,
              transform: [{ scale: pressed ? 0.96 : 1 }],
            })}
          >
            <Text style={{ color: '#fff', fontSize: 25 * u, fontWeight: '500' }}>
              I Already Have an Account
            </Text>
          </Pressable>
        </Animated.View>

        {/* Footer (his viewBox 0 1672 852 88) */}
        <Animated.View style={[{ alignItems: 'center', height: 88 * u }, block(0.6)]}>
          <Svg width={stageW} height={40 * u} viewBox="0 1672 852 40">
            <Path
              d="M150 1707H362l12-15 10 17 14-9 12 4 12-19 9 34 7-14 6 4 7-12 9 14 9-7 8 2H705"
              fill="none"
              stroke="#00bfe8"
              strokeWidth={1.5}
            />
            <AnimatedPath
              d="M150 1707H362l12-15 10 17 14-9 12 4 12-19 9 34 7-14 6 4 7-12 9 14 9-7 8 2H705"
              fill="none"
              stroke="#8ffcff"
              strokeWidth={3}
              strokeDasharray="18 82"
              strokeDashoffset={ecgOffset}
            />
          </Svg>
          <Text
            style={{
              color: '#00f2fe',
              fontSize: 17 * u,
              fontWeight: '600',
              letterSpacing: 2 * u,
              textAlign: 'center',
            }}
          >
            BETTER NURSES • HEALTHIER TOMORROWS
          </Text>
        </Animated.View>
      </View>
      {isGuestOpenDay() ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Continue as Guest — no login needed today"
          onPress={() => navigation?.reset({ index: 0, routes: [{ name: 'Main' }] })}
          style={{
            position: 'absolute',
            bottom: 12,
            width: '74%',
            height: 48,
            borderRadius: 999,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1,
            borderColor: COLORS.cyan,
            backgroundColor: COLORS.background,
          }}
        >
          <Text style={{ color: COLORS.cyan, fontSize: 14, fontWeight: '700' }}>
            Continue as Guest
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

// Welcome v19 (2026-12-28, Ahmed: «طبق نفس اللى بعتهولك بدون تغيير
// فيه» then «تمام، ادمج وانشر طبق الأصل»): on web his own file is
// served exactly as-is (public/welcome.html, byte-for-byte his
// nurseverse_app HTML) in a full-screen frame — no re-implementation,
// which is what made v128 deviate. The only integration: the frame's
// two buttons (#CreateAccount / #SignIn in his file) are intercepted
// from outside the frame and routed to the platform's real
// CreateAccount/SignIn screens; his file itself is untouched. Native
// keeps the v18 React Native rendering (no HTML frame on device).
function welcomeHtmlUrl(): string {
  const file = 'welcome.html';
  if (typeof document !== 'undefined') {
    const script = document.querySelector('script[src*="_expo/"]');
    const src = (script as HTMLScriptElement | null)?.src;
    if (src && src.includes('_expo/')) return src.split('_expo/')[0] + file;
    return new URL(file, window.location.href).toString();
  }
  return file;
}

export default function WelcomeScreen({ navigation }: Props) {
  if (Platform.OS !== 'web') return <WelcomeScreenNative navigation={navigation} />;
  const attach = (frame: HTMLIFrameElement | null) => {
    const doc = frame?.contentDocument;
    if (!doc) return;
    doc.querySelectorAll('a[href="#CreateAccount"], a[href="#SignIn"]').forEach((a) => {
      const link = a as HTMLAnchorElement & { __nvRouted?: boolean };
      if (link.__nvRouted) return;
      link.__nvRouted = true;
      link.addEventListener('click', (e) => {
        e.preventDefault();
        navigation?.navigate(
          link.getAttribute('href') === '#CreateAccount' ? 'CreateAccount' : 'SignIn',
        );
      });
    });
  };
  const onLoad = (event: { currentTarget: HTMLIFrameElement }) => attach(event.currentTarget);
  return React.createElement('iframe', {
    src: welcomeHtmlUrl(),
    title: 'Welcome to NurseVerse V3',
    onLoad,
    ref: (frame: HTMLIFrameElement | null) => {
      attach(frame);
      if (frame) {
        let tries = 0;
        const timer = setInterval(() => {
          attach(frame);
          tries += 1;
          if (tries >= 20) clearInterval(timer);
        }, 250);
      }
    },
    style: {
      border: 0,
      width: '100%',
      height: '100%',
      flex: 1,
      display: 'block',
      backgroundColor: '#020b1f',
    },
  });
}
