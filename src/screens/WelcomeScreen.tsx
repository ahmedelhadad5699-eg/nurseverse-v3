import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { AuthNavigation } from '../navigation/authRoutes';
import { CTA, Logo, Mascot, Screen, UI } from '../ui/kit2';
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
 * cyan accents, the Nova mascot). Same words and destinations as before:
 * Get Started creates an on-device profile; "I Already Have an Account"
 * opens the local sign-in.
 */
export default function WelcomeScreen({ navigation }: WelcomeScreenProps) {
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 }} style={{ flex: 1 }}>
        <Logo h={92} />
        <Mascot size={88} mood="cheer" />
        <Text style={{ color: UI.text, fontSize: 25, fontWeight: '700' }}>Welcome to</Text>
        <Text accessibilityRole="header" accessibilityLabel="Welcome to NurseVerse V3" style={{ fontSize: 34, fontWeight: '800', letterSpacing: -0.3 }}>
          <Text style={{ color: UI.cyan }}>NurseVerse</Text>
          <Text style={{ color: UI.text }}> V3</Text>
        </Text>
        <Text style={{ color: UI.text, fontSize: 16 }}>
          Learn Today   <Text style={{ color: UI.cyan }}>.</Text>   Care Tomorrow
        </Text>
        <View style={{ width: 120, height: 2, backgroundColor: cyanAlpha(0.55) }} />
        <Text style={{ color: COLORS.textSoft, fontSize: 14, lineHeight: 20, textAlign: 'center' }}>
          Your complete nursing learning journey —{'\n'}from the basics to advanced practice,{'\n'}with global
          standards and real-world skills.
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10 }}>
          {FEATURES.map((f) => (
            <View
              key={f.lines[0]}
              style={{
                width: '46%',
                alignItems: 'center',
                gap: 6,
                paddingVertical: 12,
                borderRadius: 18,
                backgroundColor: whiteAlpha(0.055),
                borderWidth: 1,
                borderColor: COLORS.borderGlass,
              }}
            >
              <Ionicons name={f.icon} size={22} color={UI.cyan} />
              <Text style={{ color: UI.text, fontSize: 12, textAlign: 'center', lineHeight: 16 }}>
                {f.lines[0]}
                {'\n'}
                {f.lines[1]}
              </Text>
            </View>
          ))}
        </View>
        <View style={{ alignSelf: 'stretch', marginTop: 8 }}>
          <CTA label="Get Started" trailing="arrow-forward" onPress={() => navigation?.navigate('CreateAccount')} />
        </View>
        <View style={{ alignSelf: 'stretch' }}>
          <CTA ghost label="I Already Have an Account" onPress={() => navigation?.navigate('SignIn')} />
        </View>
        <Text style={{ color: UI.cyan, fontSize: 11, letterSpacing: 1.6, fontWeight: '600', marginTop: 4 }}>
          BETTER NURSES  •  HEALTHIER TOMORROWS
        </Text>
      </ScrollView>
    </Screen>
  );
}
