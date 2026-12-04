import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { AuthNavigation } from '../navigation/authRoutes';
import DesignCanvas, { Box, useDesign, BrandLogo } from '../components/DesignCanvas';

interface WelcomeScreenProps {
  navigation?: AuthNavigation;
}

const CYAN = '#18E4F4';
const LABELS: { x: number; lines: [string, string] }[] = [
  { x: 120, lines: ['Interactive', 'Lessons'] },
  { x: 282, lines: ['Practice', '& Assessments'] },
  { x: 449, lines: ['Points, Badges', '& Progress'] },
  { x: 610, lines: ['Global', 'Certifications'] },
];

/**
 * Welcome / Get Started, laid out 1:1 on the owner's design_09 image
 * (738 x 1600). Logo, heart-globe hero and feature icons are the
 * owner's own artwork; text and buttons are live on top.
 * Local-only: Get Started creates an on-device profile; "I Already
 * Have an Account" opens the local sign-in.
 */
function Inner({ navigation }: WelcomeScreenProps) {
  const { u } = useDesign();
  return (
    <>
      <BrandLogo x={0} y={70} h={200} centerW={738} />
      <Box x={0.0} y={752.2} w={738.0}>
        <Text style={{ color: '#FFFFFF', fontSize: u(45.9), fontWeight: '700', textAlign: 'center', lineHeight: u(54.7) }}>
          Welcome to
        </Text>
      </Box>
      <Box x={0.0} y={805.9} w={738.0}>
        <Text style={{ fontSize: u(64.8), fontWeight: '700', textAlign: 'center', lineHeight: u(77.0), color: '#FFFFFF' }}>
          <Text style={{ color: CYAN }}>NurseVerse</Text> V3
        </Text>
      </Box>
      <Box x={0.0} y={883.0} w={738.0}>
        <Text style={{ color: '#FFFFFF', fontSize: u(28.2), textAlign: 'center', lineHeight: u(36.5) }}>
          Learn Today   <Text style={{ color: CYAN }}>.</Text>   Care Tomorrow
        </Text>
      </Box>
      <Box x={294.0} y={929.6} w={152.1} h={2.0} style={{ backgroundColor: 'rgba(24,228,244,0.55)' }} />
      <Box x={101.4} y={942.8} w={535.3}>
        <Text style={{ color: '#D7E6F8', fontSize: u(23.0), lineHeight: u(29.4), textAlign: 'center' }}>
          Your complete nursing learning journey —{'\n'}from the basics to advanced practice,{'\n'}with global
          standards and real-world skills.
        </Text>
      </Box>
      {LABELS.map((l) => (
        <Box key={l.lines[0]} x={(l.x - 90) * 1.0137} y={1172.9} w={182.5}>
          <Text style={{ color: '#FFFFFF', fontSize: u(19.4), lineHeight: u(22.3), textAlign: 'center' }}>
            {l.lines[0]}
            {'\n'}
            {l.lines[1]}
          </Text>
        </Box>
      ))}
      <Box x={96.3} y={1264.1} w={545.4} h={68.9}>
        <TouchableOpacity
          onPress={() => navigation?.navigate('CreateAccount')}
          accessibilityRole="button"
          style={{
            flex: 1,
            borderRadius: u(26.4),
            backgroundColor: '#1FE6F5',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
            shadowColor: CYAN,
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.6,
            shadowRadius: u(18.2),
          }}
        >
          <Text style={{ color: '#0A1A2A', fontSize: u(25.0), fontWeight: '600' }}>Get Started  </Text>
          <Ionicons name="arrow-forward" size={u(30.4)} color="#0A1A2A" />
        </TouchableOpacity>
      </Box>
      <Box x={96.3} y={1357.4} w={545.4} h={66.9}>
        <TouchableOpacity
          onPress={() => navigation?.navigate('SignIn')}
          accessibilityRole="button"
          style={{
            flex: 1,
            borderRadius: u(26.4),
            borderWidth: Math.max(1, u(2.0)),
            borderColor: 'rgba(0,200,230,0.6)',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(6,24,44,0.4)',
          }}
        >
          <Text style={{ color: '#FFFFFF', fontSize: u(21.9), fontWeight: '500' }}>I Already Have an Account</Text>
        </TouchableOpacity>
      </Box>
      <Box x={0.0} y={1500.3} w={738.0}>
        <Text style={{ color: CYAN, fontSize: u(15.7), letterSpacing: u(1.6), textAlign: 'center', fontWeight: '600' }}>
          BETTER NURSES  •  HEALTHIER TOMORROWS
        </Text>
      </Box>
    </>
  );
}

export default function WelcomeScreen(props: WelcomeScreenProps) {
  return (
    <DesignCanvas bg={require('../../assets/design/bg-welcome.jpg')} designW={738} designH={1600}>
      <Inner {...props} />
    </DesignCanvas>
  );
}
