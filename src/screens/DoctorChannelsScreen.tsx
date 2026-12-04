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

// ---------------------------------------------------------------------------
// Design view (design_16). The mockup's invented doctors, photos, subscriber
// counts and Follow buttons are NOT shown: each row is a real in-app channel
// (name, kind, description, real lesson / quiz / deck counts, initials avatar)
// and "Open" opens it. Filters: All, Specialties, Core Levels, With Quiz.
// ---------------------------------------------------------------------------
import { TextInput } from 'react-native';
import DesignCanvas, { Box, DText, Hit, useDesign } from '../components/DesignCanvas';
import DesignShell from '../components/DesignShell';
import { DesignList, DesignRow } from '../components/DesignList';

const K = 1.0554;
const kx = (n: number) => n * K;
const CYN = '#19E6F4';
const SHELL_16 = {
  items: [195, 244, 294, 340, 390, 438, 486, 533, 589, 641, 695, 747, 801, 854, 911].map((y, i) => ({
    y: Math.round(y * K),
    ...([{ tab: 'Home' }, { tab: 'Learn' }, { stack: 'Specialties' }, { tab: 'Quizzes' }, { stack: 'ClinicalCases' },
      { stack: 'SimulationLab' }, { stack: 'Store' }, { stack: 'Forum' }, { stack: 'DoctorChannels' }, { stack: 'Challenges' },
      { stack: 'Community' }, { stack: 'Library' }, { stack: 'Messages' }, { stack: 'Notifications' }, { stack: 'Settings' }][i] as object),
  })),
  tabs: [
    { x: 262, tab: 'Home', label: 'Home' }, { x: 364, tab: 'Learn', label: 'Learn' }, { x: 473, stack: 'Store', label: 'Store' },
    { x: 583, stack: 'Forum', label: 'Forum' }, { x: 695, tab: 'More', label: 'More' },
  ].map((t) => ({ ...t, x: Math.round(t.x * K) })),
  sidebarW: 215, itemH: 50, badgeX: Math.round(178 * K), badgeYs: [Math.round(801 * K), Math.round(854 * K)], badgeR: 13,
  user: { nameX: 82, nameY: 1172, roleY: 1190, avatarX: 36, avatarY: 1174, w: 110, cardY: 1146, cardH: 56, size: 12 },
  logoutY: 1234, tabY: 1530, tabH: 70, current: 'DoctorChannels',
};
const ROW_CY = [440, 552, 664, 775, 885, 985, 1090, 1195, 1297, 1397];
const CHIPS: { x: number; w: number; f: ChannelFilter; label?: string }[] = [
  { x: 221, w: 116, f: 'All' }, { x: 349, w: 120, f: 'Specialty' }, { x: 481, w: 124, f: 'Core', label: 'Core Levels' },
  { x: 617, w: 125, f: 'With Quiz', label: 'With Quiz' },
];

function DoctorChannelsScreenDesign({ navigation }: DoctorChannelsScreenProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<ChannelFilter>('All');
  const [detail, setDetail] = useState(false);
  const channels = useMemo(() => buildDoctorChannels(), []);
  const rows = useMemo(() => filterChannels(channels, query, filter), [channels, query, filter]);
  if (detail) {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.background }}>
        <TouchableOpacity onPress={() => setDetail(false)} accessibilityLabel="Back to Doctor Channels" style={{ padding: SPACING.md }}>
          <Text style={{ color: COLORS.cyan, fontSize: FONT_SIZE.md }}>‹ Doctor Channels</Text>
        </TouchableOpacity>
        <DoctorChannelsDetail navigation={navigation} />
      </View>
    );
  }
  const open = (c: DoctorChannel) => {
    if (c.trackId) navigation?.navigate('SpecialtyDetail', { trackId: c.trackId });
    else setDetail(true);
  };
  return (
    <DesignCanvas bg={require('../../assets/design/bg-doctor.jpg')} designW={800} designH={1600}>
      <Body navigation={navigation} rows={rows} filter={filter} setFilter={setFilter} query={query} setQuery={setQuery} open={open} setDetail={setDetail} />
    </DesignCanvas>
  );
}

function Body({ navigation, rows, filter, setFilter, query, setQuery, open, setDetail }: {
  navigation?: AppNavigation; rows: DoctorChannel[]; filter: ChannelFilter; setFilter: (f: ChannelFilter) => void;
  query: string; setQuery: (q: string) => void; open: (c: DoctorChannel) => void; setDetail: (b: boolean) => void;
}) {
  const { u } = useDesign();
  return (
    <>
      <DesignShell navigation={navigation as never} cfg={SHELL_16 as never} />
      <Hit x={kx(212)} y={kx(22)} w={kx(40)} h={kx(40)} onPress={() => navigation?.goBack()} label="Back" />
      <Hit x={kx(222)} y={kx(205)} w={kx(166)} h={kx(40)} onPress={() => setDetail(true)} label="Browse Channels" />
      {CHIPS.map((c) => (
        <React.Fragment key={c.f}>
          {c.label ? <DText x={kx(c.x + 40)} y={kx(281)} w={kx(c.w - 44)} size={kx(12)} align="left" color="#EAF4FF">{c.label}</DText> : null}
          {filter === c.f && c.f !== 'All' ? <Box x={kx(c.x)} y={kx(265)} w={kx(c.w)} h={kx(48)} style={{ borderRadius: u(14), borderWidth: 2, borderColor: CYN }} /> : null}
          <Hit x={kx(c.x)} y={kx(265)} w={kx(c.w)} h={kx(48)} onPress={() => setFilter(c.f)} label={`Filter ${c.f}`} />
        </React.Fragment>
      ))}
      <Box x={kx(262)} y={kx(332)} w={kx(420)} h={kx(34)}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search channels, specialties or topics..."
          placeholderTextColor="#7F9BB8"
          accessibilityLabel="Search channels"
          style={{ flex: 1, color: '#fff', fontSize: u(kx(13)) }}
        />
      </Box>
      <DesignList x={kx(220)} y={kx(386)} w={kx(524)} h={kx(1054)}>
        {rows.map((c) => {
          const ini = c.name.split(/[\s()]+/).filter(Boolean).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
          const desc = c.description.length > 78 ? `${c.description.slice(0, 77)}…` : c.description;
          const counts = `${c.lessons.length} lesson${c.lessons.length === 1 ? '' : 's'}${c.quizSets.length ? ` · ${c.quizSets.length} quiz${c.quizSets.length === 1 ? '' : 'zes'}` : ''}${c.deckCount ? ` · ${c.deckCount} deck${c.deckCount === 1 ? '' : 's'}` : ''}`;
          const kind = c.kind === 'Specialty' ? 'Specialty' : 'Core Level';
          return (
            <DesignRow key={c.id} w={kx(524)} h={kx(104)} gap={kx(7)}>
              <Box x={kx(13)} y={kx(19)} w={kx(66)} h={kx(66)} style={{ borderRadius: 999, borderWidth: 2, borderColor: CYN, backgroundColor: '#0B3556', alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: '#fff', fontSize: u(kx(18)), fontWeight: '700' }}>{ini}</Text>
              </Box>
              <DText x={kx(96)} y={kx(10)} w={kx(300)} size={kx(14)} weight="700">{c.name.length > 34 ? `${c.name.slice(0, 33)}…` : c.name}</DText>
              <Box x={kx(96)} y={kx(31)} w={kx(88)} h={kx(18)} style={{ borderRadius: 9, backgroundColor: 'rgba(30,110,200,0.45)', borderWidth: 1, borderColor: 'rgba(80,170,255,0.7)', alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: '#EAF4FF', fontSize: u(kx(10)) }}>{kind}</Text>
              </Box>
              <DText x={kx(96)} y={kx(53)} w={kx(300)} size={kx(11)} lh={kx(14)} color="#D7E8F7">{desc}</DText>
              <DText x={kx(96)} y={kx(83)} w={kx(300)} size={kx(10.5)} color="#9FB4CC">{counts}</DText>
              <Box x={kx(410)} y={kx(19)} w={kx(84)} h={kx(30)}>
                <TouchableOpacity onPress={() => open(c)} accessibilityLabel={`Open ${c.name}`} style={{ flex: 1, borderRadius: 99, borderWidth: 2, borderColor: CYN, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(25,230,244,0.12)' }}>
                  <Text style={{ color: '#fff', fontSize: u(kx(13)), fontWeight: '600' }}>Open ›</Text>
                </TouchableOpacity>
              </Box>
              <Box x={kx(414)} y={kx(58)} w={kx(80)} h={kx(24)} style={{ borderRadius: 12, backgroundColor: 'rgba(30,110,200,0.3)', borderWidth: 1, borderColor: 'rgba(80,170,255,0.6)', alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: '#EAF4FF', fontSize: u(kx(9.5)) }}>{c.kind === 'Specialty' ? 'Track' : 'Level'}</Text>
              </Box>
              <Box x={kx(498)} y={kx(38)} w={kx(20)} h={kx(26)}><Text style={{ color: '#EAF4FF', fontSize: u(kx(20)) }}>›</Text></Box>
              <Hit x={0} y={0} w={kx(400)} h={kx(104)} onPress={() => open(c)} label={`Channel ${c.name}`} />
            </DesignRow>
          );
        })}
        <View style={{ height: u(kx(26)) }}><DText x={kx(10)} y={kx(4)} w={kx(500)} size={kx(10)} color="#7F9BB8">In-app lessons and specialty tracks, not live doctors.</DText></View>
      </DesignList>
      {rows.length === 0 ? <DText x={kx(330)} y={kx(560)} w={kx(300)} size={kx(15)} color="#BBD3EA">No channels match your search.</DText> : null}
    </>
  );
}


export default function DoctorChannelsScreen({ navigation }: DoctorChannelsScreenProps) {
  return (
    <DetailFrame title="Doctor Channels" navigation={navigation} current="DoctorChannels">
      <DoctorChannelsDetail navigation={navigation} />
    </DetailFrame>
  );
}
