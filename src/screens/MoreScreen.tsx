import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { COLORS, FONT_SIZE, SPACING } from '../theme';
import Card from '../components/Card';
import ScreenShell from '../components/ScreenShell';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface MoreScreenProps {
  navigation?: AppNavigation;
}

interface MoreLink {
  id: string;
  title: string;
  sub: string;
  onPress?: () => void;
  badge?: string;
}

export default function MoreScreen({ navigation }: MoreScreenProps) {
  // Links to areas owned by other screens/agents. Routes marked "soon" have no
  // screen yet and show a badge instead of navigating.
  const MORE_LINKS: MoreLink[] = [
    { id: 'library', title: 'Library & Resources', sub: 'Books, guides and study files', onPress: () => navigation?.navigate('Diseases') },
    { id: 'dka', title: 'DKA Care Plan', sub: 'Full nursing care plan with hourly monitoring', onPress: () => navigation?.navigate('DKACarePlan') },
    { id: 'flashcards', title: 'Flashcards', sub: '5 decks — flip, review and master', onPress: () => navigation?.navigate('Flashcards') },
    { id: 'tools', title: 'Clinical Tools', sub: 'Bedside calculators for daily practice', onPress: () => navigation?.navigate('Tools') },
    { id: 'store', title: 'Store', sub: 'Scrubs, books & supplies', onPress: () => navigation?.navigate('Store') },
    { id: 'forum', title: 'Forum', sub: 'Ask & discuss with nurses', onPress: () => navigation?.navigate('Forum') },
    { id: 'doctors', title: 'Doctor Channels', sub: 'Learn from specialists', badge: 'Soon' },
    { id: 'challenges', title: 'Challenges', sub: 'Weekly quiz streaks and badges', onPress: () => navigation?.navigate('Quizzes') },
    { id: 'community', title: 'Community', sub: 'Groups, events and top contributors', badge: 'Soon' },
    { id: 'messages', title: 'Messages', sub: 'Chat with mentors and study groups', badge: '3 new' },
    { id: 'notifications', title: 'Notifications', sub: 'Replies, reminders and updates', badge: '5 new' },
    { id: 'settings', title: 'Settings', sub: 'Account, language and preferences', badge: 'Soon' },
    { id: 'about', title: 'About NurseVerse V3', sub: 'Global Nursing Education · Version 3.0', badge: 'Soon' },
  ];

  return (
    <ScreenShell title="More" subtitle="Everything else in NurseVerse — library, tools, channels and settings.">
      <Card style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>SA</Text>
        </View>
        <View style={styles.profileText}>
          <Text style={styles.profileName}>Sarah Ahmed</Text>
          <Text style={styles.profileSub}>Nursing Student · Level 4 · 65% complete</Text>
        </View>
      </Card>

      {MORE_LINKS.map((link) => (
        <Card
          key={link.id}
          style={styles.linkCard}
          onPress={link.onPress}
        >
          <View style={styles.linkRow}>
            <View style={styles.linkText}>
              <Text style={styles.linkTitle}>{link.title}</Text>
              <Text style={styles.linkSub}>{link.sub}</Text>
            </View>
            {link.badge ? <Text style={styles.badge}>{link.badge}</Text> : <Text style={styles.chevron}>›</Text>}
          </View>
        </Card>
      ))}

      <Text style={styles.footer}>NurseVerse V3 — Global Nursing Education{'\n'}Learn Today · Care Tomorrow</Text>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.cyanDim,
    borderWidth: 1,
    borderColor: COLORS.cyan,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  avatarText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  profileText: {
    flex: 1,
  },
  profileName: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  profileSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: 2,
  },
  linkCard: {
    marginBottom: SPACING.sm,
    paddingVertical: SPACING.md,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  linkText: {
    flex: 1,
    marginRight: SPACING.md,
  },
  linkTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  linkSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: 2,
  },
  badge: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
    backgroundColor: COLORS.cyanDim,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: 999,
    overflow: 'hidden',
  },
  chevron: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xl,
    fontWeight: '700',
  },
  footer: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: SPACING.lg,
  },
});
