import { DetailFrame } from '../ui/PageShell';
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { COLORS, FONT_SIZE, SPACING, sharedStyles } from '../theme';
import Card from '../components/Card';
import Chip from '../components/Chip';
import EmptyState from '../components/EmptyState';
import ScreenShell from '../components/ScreenShell';
import SearchBar from '../components/SearchBar';
import SectionHeader from '../components/SectionHeader';
import StatCard from '../components/StatCard';
import {
  buildDoctorChannels,
  filterChannels,
  type ChannelFilter,
  type DoctorChannel,
} from '../utils/doctorChannels';

// 'DoctorChannels' / 'Community' / 'Library' are registered routes
// (src/navigation/types.ts + AppNavigator.tsx); the local extension
// below is now redundant but harmless, kept for minimal diff.
type AppNavigation = NavigationProp<
  RootStackParamList & TabParamList & { DoctorChannels: undefined; Community: undefined; Library: undefined }
>;

interface DoctorChannelsScreenProps {
  navigation?: AppNavigation;
}

const FILTERS: { label: string; value: ChannelFilter }[] = [
  { label: 'All Channels', value: 'All' },
  { label: 'Specialty Tracks', value: 'Specialty' },
  { label: 'Core Levels', value: 'Core' },
  { label: 'With Quiz', value: 'With Quiz' },
];

export function DoctorChannelsDetail({ navigation }: DoctorChannelsScreenProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<ChannelFilter>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const channels = useMemo(() => buildDoctorChannels(), []);
  const filtered = useMemo(
    () => filterChannels(channels, query, filter),
    [channels, query, filter],
  );
  const totalLessons = channels.reduce((sum, c) => sum + c.lessons.length, 0);
  const totalQuizzes = channels.reduce((sum, c) => sum + c.quizSets.length, 0);

  const renderChannel = (channel: DoctorChannel) => {
    const expanded = expandedId === channel.id;
    const initials = channel.name
      .split(/[\s()]+/)
      .filter(Boolean)
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    return (
      <Card key={channel.id} style={styles.channelCard}>
        <TouchableOpacity
          onPress={() => setExpandedId(expanded ? null : channel.id)}
          accessibilityLabel={`${expanded ? 'Hide' : 'Show'} lessons in ${channel.name}`}
        >
          <View style={styles.channelHeader}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
            <View style={styles.channelMeta}>
              <Text style={styles.channelName}>{channel.name}</Text>
              {channel.nameAr ? <Text style={styles.channelNameAr}>{channel.nameAr}</Text> : null}
              <Text style={styles.channelTag}>
                {channel.kind === 'Specialty' ? 'Specialty Track' : 'Core Level'} · {channel.tagline}
              </Text>
            </View>
            <Text style={styles.chevron}>{expanded ? '▴' : '▾'}</Text>
          </View>
          <Text style={styles.channelDesc}>{channel.description}</Text>
          {channel.taglineAr ? <Text style={styles.channelDescAr}>{channel.taglineAr}</Text> : null}
          <Text style={styles.channelStats}>
            {channel.lessons.length} lesson{channel.lessons.length === 1 ? '' : 's'}
            {channel.quizSets.length > 0
              ? ` · ${channel.quizSets.length} quiz${channel.quizSets.length === 1 ? '' : 'zes'}`
              : ''}
            {channel.deckCount > 0
              ? ` · ${channel.deckCount} flashcard deck${channel.deckCount === 1 ? '' : 's'}`
              : ''}
          </Text>
        </TouchableOpacity>
        {expanded ? (
          <View style={styles.lessonsSection}>
            {channel.lessons.map((lesson) => (
              <TouchableOpacity
                key={lesson.id}
                style={styles.lessonRow}
                onPress={() => navigation?.navigate('LessonDetail', { lessonId: lesson.id })}
              >
                <View style={styles.lessonText}>
                  <Text style={styles.lessonTitle}>{lesson.title}</Text>
                  <Text style={styles.lessonSub}>
                    Level {lesson.level} · {lesson.durationMin} min · {lesson.sections.length} sections
                  </Text>
                </View>
                <Text style={styles.lessonAction}>Open ›</Text>
              </TouchableOpacity>
            ))}
            {channel.quizSets.map((set) => (
              <TouchableOpacity
                key={set.id}
                style={[sharedStyles.outlineButton, styles.quizButton]}
                onPress={() => navigation?.navigate('QuizRunner', { setId: set.id })}
              >
                <Text style={sharedStyles.outlineButtonText}>
                  Take the quiz: {set.title} · {set.questions.length} questions
                </Text>
              </TouchableOpacity>
            ))}
            {channel.trackId ? (
              <TouchableOpacity
                style={[sharedStyles.primaryButton, styles.quizButton]}
                onPress={() => navigation?.navigate('SpecialtyDetail', { trackId: channel.trackId! })}
              >
                <Text style={sharedStyles.primaryButtonText}>Open full track ›</Text>
              </TouchableOpacity>
            ) : null}
          </View>
        ) : null}
      </Card>
    );
  };

  return (
    <ScreenShell
      title="Doctor Channels"
      subtitle="Learn from the best — trusted doctors and healthcare experts. Follow trusted doctors and healthcare experts for real insights, practical tips and the latest medical knowledge."
      showBack
      onBack={() => navigation?.goBack()}
    >
      <Card style={styles.honestNote}>
        <Text style={styles.honestTitle}>In-app educational channels</Text>
        <Text style={styles.honestText}>
          These channels are NurseVerse&apos;s own lessons and specialty tracks — not live doctors.
          There are no real doctors, subscribers or live sessions in this app, so none are shown.
        </Text>
        <Text style={styles.honestTextAr}>
          هذه القنوات هي دروس NurseVerse ومساراتها التخصصية — وليست أطباء حقيقيين أو بثاً مباشراً.
        </Text>
      </Card>

      <View style={styles.statsRow}>
        <StatCard label="Channels" value={String(channels.length)} />
        <StatCard label="Lessons" value={String(totalLessons)} />
        <StatCard label="Quizzes" value={String(totalQuizzes)} />
      </View>

      <TouchableOpacity
        style={[sharedStyles.primaryButton, styles.browseButton]}
        onPress={() => {
          setFilter('All');
          setQuery('');
        }}
      >
        <Text style={sharedStyles.primaryButtonText}>Browse Channels</Text>
      </TouchableOpacity>

      <SearchBar
        value={query}
        onChangeText={setQuery}
        placeholder="Search channels, specialties or topics..."
      />
      <View style={styles.chips}>
        {FILTERS.map((f) => (
          <Chip
            key={f.value}
            label={f.label}
            selected={filter === f.value}
            onPress={() => setFilter(f.value)}
          />
        ))}
      </View>

      <SectionHeader title={`${filtered.length} channel${filtered.length === 1 ? '' : 's'}`} />
      {filtered.length === 0 ? (
        <EmptyState title="No channels found" message="Try a different search term or filter." />
      ) : (
        filtered.map(renderChannel)
      )}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  honestNote: {
    borderColor: COLORS.warning,
    backgroundColor: COLORS.warningDim,
    marginBottom: SPACING.md,
  },
  honestTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  honestText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: 4,
  },
  honestTextAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  browseButton: {
    marginBottom: SPACING.md,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  channelCard: {
    marginBottom: SPACING.md,
  },
  channelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.surface3,
    borderWidth: 1,
    borderColor: COLORS.cyan,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  avatarText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  channelMeta: {
    flex: 1,
  },
  channelName: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  channelNameAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    textAlign: 'right',
  },
  channelTag: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
    marginTop: 2,
  },
  chevron: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.lg,
    fontWeight: '700',
  },
  channelDesc: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.sm,
  },
  channelDescAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    marginTop: 4,
  },
  channelStats: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.sm,
  },
  lessonsSection: {
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
  },
  lessonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surface2,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
  },
  lessonText: {
    flex: 1,
    marginRight: SPACING.sm,
  },
  lessonTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  lessonSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: 2,
  },
  lessonAction: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  quizButton: {
    marginTop: SPACING.sm,
  },
});


export default function DoctorChannelsScreen({ navigation }: DoctorChannelsScreenProps) {
  return (
    <DetailFrame title="Doctor Channels" navigation={navigation} current="DoctorChannels">
      <DoctorChannelsDetail navigation={navigation} />
    </DetailFrame>
  );
}
