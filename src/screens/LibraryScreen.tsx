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
  FEATURED_LIBRARY_IDS,
  LIBRARY_KINDS,
  buildLibraryIndex,
  filterLibrary,
  libraryCounts,
  type LibraryItem,
  type LibraryKind,
} from '../utils/library';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface LibraryScreenProps {
  navigation?: AppNavigation;
  /** Start the list on this search text / kind (used by the design screen's tiles). */
  initialQuery?: string;
  initialKind?: LibraryKind | 'All';
}

/** Results shown at once; the rest are reached by searching (222 diseases). */
const RESULTS_LIMIT = 50;

/** The searchable list view (every lesson, disease, care plan, deck, calculator, specialty). */
export function LibraryBrowse({ navigation, initialQuery = '', initialKind = 'All' }: LibraryScreenProps) {
  const [query, setQuery] = useState(initialQuery);
  const [kind, setKind] = useState<LibraryKind | 'All'>(initialKind);

  const items = useMemo(() => buildLibraryIndex(), []);
  const counts = useMemo(() => libraryCounts(items), [items]);
  const featured = useMemo(
    () => FEATURED_LIBRARY_IDS.map((id) => items.find((i) => i.id === id)).filter(
      (i): i is LibraryItem => i !== undefined,
    ),
    [items],
  );
  const filtered = useMemo(() => filterLibrary(items, query, kind), [items, query, kind]);
  const shown = filtered.slice(0, RESULTS_LIMIT);

  const openItem = (item: LibraryItem) => {
    switch (item.target.route) {
      case 'LessonDetail':
        navigation?.navigate('LessonDetail', { lessonId: item.target.lessonId });
        break;
      case 'DiseaseDetail':
        navigation?.navigate('DiseaseDetail', { diseaseId: item.target.diseaseId });
        break;
      case 'DKACarePlan':
        navigation?.navigate('DKACarePlan');
        break;
      case 'FlashcardDeck':
        navigation?.navigate('FlashcardDeck', { deckId: item.target.deckId });
        break;
      case 'Calculator':
        navigation?.navigate('Calculator', { calcId: item.target.calcId });
        break;
      case 'SpecialtyDetail':
        navigation?.navigate('SpecialtyDetail', { trackId: item.target.trackId });
        break;
    }
  };

  const renderItem = (item: LibraryItem) => (
    <Card key={item.id} style={styles.itemCard} onPress={() => openItem(item)}>
      <View style={styles.itemRow}>
        <View style={styles.itemText}>
          <Text style={styles.kindLine}>{item.kind}</Text>
          <Text style={styles.itemTitle}>{item.title}</Text>
          {item.titleAr ? <Text style={styles.itemTitleAr}>{item.titleAr}</Text> : null}
          <Text style={styles.itemSub}>{item.subtitle}</Text>
          {item.subtitleAr ? <Text style={styles.itemSubAr}>{item.subtitleAr}</Text> : null}
        </View>
        <Text style={styles.itemAction}>Open ›</Text>
      </View>
    </Card>
  );

  return (
    <ScreenShell
      title="Library & Resources"
      subtitle="Every lesson, disease, care plan, deck, calculator and specialty track in NurseVerse — one searchable library."
      showBack
      onBack={() => navigation?.goBack()}
    >
      <Card style={styles.heroCard}>
        <Text style={styles.heroTitle}>
          Knowledge Builds <Text style={styles.heroAccent}>Better Nurses</Text>
        </Text>
        <Text style={styles.heroSub}>
          {items.length} real resources — no external links, everything opens inside the app.
        </Text>
        <TouchableOpacity
          style={[sharedStyles.primaryButton, styles.heroButton]}
          onPress={() => {
            setKind('All');
            setQuery('');
          }}
        >
          <Text style={sharedStyles.primaryButtonText}>Browse Resources</Text>
        </TouchableOpacity>
      </Card>

      <View style={styles.statsRow}>
        <StatCard label="Lessons" value={String(counts.Lesson)} />
        <StatCard label="Diseases" value={String(counts.Disease)} />
        <StatCard label="Decks" value={String(counts.Flashcards)} />
      </View>

      <SearchBar
        value={query}
        onChangeText={setQuery}
        placeholder="Search in library & resources..."
      />
      <View style={styles.chips}>
        <Chip label="All Resources" selected={kind === 'All'} onPress={() => setKind('All')} />
        {LIBRARY_KINDS.map((k) => (
          <Chip
            key={k}
            label={`${k} · ${counts[k]}`}
            selected={kind === k}
            onPress={() => setKind(k)}
          />
        ))}
      </View>

      <SectionHeader title="Featured Resources" />
      {featured.map((item) => (
        <Card key={item.id} style={styles.featuredCard} onPress={() => openItem(item)}>
          <Text style={styles.kindLine}>{item.kind} · Featured</Text>
          <Text style={styles.itemTitle}>{item.title}</Text>
          {item.titleAr ? <Text style={styles.itemTitleAr}>{item.titleAr}</Text> : null}
          <Text style={styles.itemSub}>{item.subtitle}</Text>
          <Text style={styles.itemAction}>Open ›</Text>
        </Card>
      ))}

      <SectionHeader title="Popular Categories" />
      <View style={styles.grid2}>
        {LIBRARY_KINDS.map((k) => (
          <Card
            key={k}
            style={styles.gridCard}
            onPress={() => setKind(kind === k ? 'All' : k)}
          >
            <Text style={styles.gridTitle}>{k}</Text>
            <Text style={styles.gridSub}>
              {counts[k]} item{counts[k] === 1 ? '' : 's'}
            </Text>
            <Text style={styles.gridAction}>{kind === k ? 'Showing ✓' : 'Browse ›'}</Text>
          </Card>
        ))}
      </View>

      <SectionHeader
        title={
          query.trim() || kind !== 'All'
            ? `Results (${filtered.length})`
            : `Browse all resources (${filtered.length})`
        }
      />
      {filtered.length === 0 ? (
        <EmptyState
          title="Nothing found"
          message="Try a different search term or category — the library covers lessons, diseases, care plans, decks, calculators and specialties."
        />
      ) : (
        <>
          {shown.map(renderItem)}
          {filtered.length > RESULTS_LIMIT ? (
            <Text style={styles.limitNote}>
              Showing {RESULTS_LIMIT} of {filtered.length} — type in the search box to narrow
              the list.
            </Text>
          ) : null}
        </>
      )}

      <Card style={styles.helpCard}>
        <Text style={styles.helpTitle}>Need something specific?</Text>
        <Text style={styles.helpText}>
          Search for any topic above — the library covers {items.length} real items from inside
          the app. There is no separate request system, so nothing here is a dead link.
        </Text>
      </Card>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    backgroundColor: COLORS.surface2,
    borderColor: COLORS.cyan,
  },
  heroTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xl,
    fontWeight: '800',
    lineHeight: 28,
  },
  heroAccent: {
    color: COLORS.cyan,
  },
  heroSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    marginTop: SPACING.sm,
    lineHeight: 22,
  },
  heroButton: {
    marginTop: SPACING.md,
    alignSelf: 'flex-start',
  },
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.md,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  featuredCard: {
    marginBottom: SPACING.sm,
    borderColor: COLORS.cyan,
    backgroundColor: COLORS.surface2,
  },
  grid2: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  gridCard: {
    flex: 1,
    minWidth: '47%',
  },
  gridTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  gridSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: 4,
  },
  gridAction: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.sm,
  },
  itemCard: {
    marginBottom: SPACING.sm,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  itemText: {
    flex: 1,
    marginRight: SPACING.md,
  },
  kindLine: {
    color: COLORS.cyan,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  itemTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    marginTop: 4,
  },
  itemTitleAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: 2,
    textAlign: 'right',
  },
  itemSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 19,
    marginTop: 4,
  },
  itemSubAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 19,
    textAlign: 'right',
    marginTop: 2,
  },
  itemAction: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  limitNote: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    textAlign: 'center',
    marginVertical: SPACING.md,
    lineHeight: 20,
  },
  helpCard: {
    marginTop: SPACING.md,
  },
  helpTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  helpText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: 4,
  },
});

// ---------------------------------------------------------------------------
// Design screen (design_23, 800 x 1600). Coordinates are in the 758 x 1516
// viewer space of the design (coordScale 1.0554), like the Store screen.
// Real data: featured and latest resources are real app content (care plan,
// lessons, deck), the bell badge is the real unread count and the avatar is
// the signed-in profile's initials. Differences vs the design: no download,
// view or star counts (the app has none), no Videos / Templates / Research
// Papers (the app has none, tapping them says so), the share icon is an
// open chevron, and "Request Resource" is "Search Library" (there is no
// request system).
// ---------------------------------------------------------------------------
import { Ionicons } from '@expo/vector-icons';
import DesignCanvas, { Box, DInput, DText, Hit, useDesign } from '../components/DesignCanvas';
import AppShell, { type ShellLayout } from '../components/AppShell';
import { ALL_LESSONS } from '../data/catalog';
import { initials, useProfileOptional } from '../state/ProfileContext';
import { useShellCounts } from '../state/useShellCounts';

const CS = 1.0554;
const CYAN = '#19E6F4';

export const LIBRARY_LAYOUT: ShellLayout = {
  items: [
    ['Home', 159], ['Learning Path', 200], ['Levels & Courses', 243], ['Exams & Quizzes', 282],
    ['Clinical Cases', 323], ['Simulation Lab', 364], ['Store', 406], ['Forum', 449],
    ['Doctor Channels', 492], ['Community', 534], ['Library & Resources', 584],
    ['Messages', 635], ['Notifications', 677], ['Settings', 721],
  ].map(([label, y]) => ({ label: label as string, y: y as number })),
  itemW: 168,
  badges: [{ y: 635 }, { y: 677 }],
  badgeX: 136,
  badgeSize: 24,
  badgeFont: 12,
  initials: { x: 26, y: 899, w: 28, h: 20, size: 12 },
  name: { x: 69, y: 893, w: 88, size: 10.5 },
  role: { y: 910, size: 8.5 },
  card: { x: 14, y: 883, w: 148, h: 54 },
  logout: { x: 14, y: 950, w: 110, h: 40 },
  tabs: [['Home', 228], ['Learn', 331], ['Store', 430], ['Forum', 517], ['Community', 611]].map(([label, x]) => ({ label: label as string, x: x as number })),
  tabY: 1436,
};

interface Described {
  desc: string;
  meta: string[];
}
/** Real description + facts for a library item (no ratings, downloads or views exist). */
export function describeItem(item: LibraryItem): Described {
  if (item.target.route === 'LessonDetail') {
    const lessonId = item.target.lessonId;
    const lesson = ALL_LESSONS.find((l) => l.id === lessonId);
    if (lesson) {
      return {
        desc: lesson.subtitle,
        meta: [`${lesson.durationMin} min`, `${lesson.sections.length} sections`, `Level ${lesson.level}`],
      };
    }
  }
  return { desc: item.subtitle, meta: [] };
}

const KIND_ICON: Record<LibraryKind, keyof typeof Ionicons.glyphMap> = {
  Lesson: 'book-outline',
  Disease: 'medkit-outline',
  'Care plan': 'clipboard-outline',
  Flashcards: 'albums-outline',
  Calculator: 'calculator-outline',
  Specialty: 'layers-outline',
};

const NONE_NOTICE: Record<string, string> = {
  Videos: 'There are no videos in the library. The app has none yet.',
  Templates: 'There are no templates in the library. The app has none yet.',
  'Research Papers': 'There are no research papers in the library. The app has none yet.',
};

function pillW(label: string) {
  return 12 + label.length * 6.6;
}

function DesignLibrary({ navigation, onBrowse }: { navigation?: AppNavigation; onBrowse: (q?: string, k?: LibraryKind | 'All') => void }) {
  const { u } = useDesign();
  const { profile } = useProfileOptional();
  const { unread } = useShellCounts();
  const [search, setSearch] = useState('');
  const [notice, setNotice] = useState<string | null>(null);
  const items = useMemo(() => buildLibraryIndex(), []);
  const featured = useMemo(
    () => FEATURED_LIBRARY_IDS.map((id) => items.find((i) => i.id === id)).filter((i): i is LibraryItem => i !== undefined),
    [items],
  );
  // Newest additions to the lesson catalog (the library index keeps catalog order).
  const latest = useMemo(() => items.filter((i) => i.kind === 'Lesson').slice(-5).reverse(), [items]);
  const nav = navigation as { navigate: (n: string, p?: object) => void; goBack?: () => void } | undefined;
  const open = (item: LibraryItem) => {
    switch (item.target.route) {
      case 'LessonDetail': nav?.navigate('LessonDetail', { lessonId: item.target.lessonId }); break;
      case 'DiseaseDetail': nav?.navigate('DiseaseDetail', { diseaseId: item.target.diseaseId }); break;
      case 'DKACarePlan': nav?.navigate('DKACarePlan'); break;
      case 'FlashcardDeck': nav?.navigate('FlashcardDeck', { deckId: item.target.deckId }); break;
      case 'Calculator': nav?.navigate('Calculator', { calcId: item.target.calcId }); break;
      case 'SpecialtyDetail': nav?.navigate('SpecialtyDetail', { trackId: item.target.trackId }); break;
    }
  };
  const pill = (x: number, y: number, label: string) => {
    const w = pillW(label);
    return (
      <Box x={x - w} y={y} w={w} h={21} style={{ borderRadius: 999, backgroundColor: 'rgba(10,50,90,0.9)', borderWidth: 1, borderColor: 'rgba(120,200,255,0.45)', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: '#EAF4FF', fontSize: u(10.5), fontWeight: '600' }}>{label}</Text>
      </Box>
    );
  };
  const none = (title: string) => setNotice(NONE_NOTICE[title]);
  const CARDS = [187, 379, 570];
  const CARD_W = 175;
  const ICON_X = [232, 332, 417, 508, 602, 697];
  const ICON_T: { t: string; act: () => void }[] = [
    { t: 'Books & Notes', act: () => onBrowse('', 'Lesson') },
    { t: 'Guidelines', act: () => onBrowse('', 'Care plan') },
    { t: 'Videos', act: () => none('Videos') },
    { t: 'Templates', act: () => none('Templates') },
    { t: 'Research Papers', act: () => none('Research Papers') },
    { t: 'All Resources', act: () => onBrowse('', 'All') },
  ];
  const CAT_X = [186, 326, 467, 613];
  const CAT_W = [132, 133, 137, 130];
  const CATS: { t: string; act: () => void }[] = [
    { t: 'Medical Books & E-Books', act: () => onBrowse('', 'Disease') },
    { t: 'Study Notes & Summaries', act: () => onBrowse('', 'Lesson') },
    { t: 'Clinical Guidelines & Protocols', act: () => onBrowse('', 'Care plan') },
    { t: 'Research Papers & Articles', act: () => none('Research Papers') },
    { t: 'Anatomy & Physiology', act: () => onBrowse('anatomy', 'All') },
    { t: 'Pharmacology', act: () => onBrowse('pharmacology', 'All') },
    { t: 'NCLEX Preparation', act: () => onBrowse('nclex', 'All') },
    { t: 'Templates & Forms', act: () => none('Templates') },
  ];
  const name = profile?.name ?? 'Guest';
  return (
    <>
      <AppShell navigation={navigation as never} current="Library" hideTabBar layout={LIBRARY_LAYOUT} />
      <Hit x={190} y={28} w={36} h={42} onPress={() => nav?.goBack?.()} label="Back" />
      <Hit x={566} y={28} w={38} h={42} onPress={() => onBrowse('', 'All')} label="Search" />
      <Hit x={614} y={28} w={44} h={42} onPress={() => nav?.navigate('Notifications')} label="Notifications" />
      {unread > 0 ? (
        <Box x={635} y={28} w={20} h={20} style={{ borderRadius: 999, backgroundColor: '#E5343F', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: '#fff', fontSize: u(10.5), fontWeight: '700' }}>{unread > 9 ? '9+' : String(unread)}</Text>
        </Box>
      ) : null}
      <Box x={667} y={30} w={38} h={38} style={{ borderRadius: 999, backgroundColor: '#12436E', borderWidth: Math.max(1.5, u(2)), borderColor: '#9FD0F0', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: '#fff', fontSize: u(14), fontWeight: '700' }}>{initials(name)}</Text>
      </Box>
      <Hit x={660} y={28} w={80} h={42} onPress={() => nav?.navigate('Profile')} label="Profile" />

      <Hit x={200} y={170} w={170} h={60} onPress={() => onBrowse('', 'All')} label="Browse Resources" />

      {ICON_T.map((c, i) => (
        <Hit key={c.t} x={ICON_X[i] - 44} y={250} w={88} h={68} onPress={c.act} label={c.t} />
      ))}

      <DInput x={233} y={345} w={400} h={18} size={12.5} value={search} onChangeText={setSearch} placeholder="Search in library & resources..." onSubmitEditing={() => onBrowse(search, 'All')} />
      <Hit x={640} y={336} w={50} h={36} onPress={() => onBrowse(search, 'All')} label="Search library" />
      <Hit x={700} y={336} w={42} h={36} onPress={() => onBrowse('', 'All')} label="Filters" />

      {notice ? (
        <Box x={186} y={376} w={558}>
          <TouchableOpacity onPress={() => setNotice(null)} accessibilityLabel="Dismiss notice">
            <Text style={{ color: '#E3F0FC', fontSize: u(11), textAlign: 'center', backgroundColor: 'rgba(8,38,68,0.95)', paddingVertical: u(5), borderRadius: u(8), overflow: 'hidden' }}>{notice}</Text>
          </TouchableOpacity>
        </Box>
      ) : null}

      <Hit x={672} y={388} w={74} h={26} onPress={() => onBrowse('', 'All')} label="View All featured" />
      <Hit x={672} y={622} w={74} h={26} onPress={() => onBrowse('', 'All')} label="View All categories" />
      <Hit x={672} y={846} w={74} h={26} onPress={() => onBrowse('', 'Lesson')} label="View All latest" />

      {featured.map((item, i) => {
        const x0 = CARDS[i];
        const x1 = x0 + CARD_W;
        const d = describeItem(item);
        return (
          <React.Fragment key={item.id}>
            {pill(x1 - 10, 431, item.kind)}
            <Box x={x0 + 12} y={513} w={CARD_W - 24}>
              <Text numberOfLines={1} style={{ color: '#fff', fontSize: u(13), fontWeight: '700' }}>{item.title}</Text>
            </Box>
            <Box x={x0 + 12} y={531} w={CARD_W - 22}>
              <Text numberOfLines={2} style={{ color: '#D7E8F7', fontSize: u(10.3), lineHeight: u(15) }}>{d.desc}</Text>
            </Box>
            <Box x={x0 + 14} y={575} w={14} h={18}><Ionicons name={KIND_ICON[item.kind]} size={u(15)} color="#CFE6FA" /></Box>
            <DText x={x0 + 36} y={577} size={11} color="#EAF4FF">{item.kind}</DText>
            <DText x={x0 + 100} y={577} w={62} size={10.5} color={CYAN} align="right">Open ›</DText>
            <Hit x={x0} y={421} w={CARD_W} h={182} onPress={() => open(item)} label={`Open ${item.title}`} />
          </React.Fragment>
        );
      })}

      {CATS.map((c, i) => {
        const col = i % 4;
        const rowY = i < 4 ? 655 : 752;
        const h = i < 4 ? 90 : 81;
        return <Hit key={c.t} x={CAT_X[col]} y={rowY} w={CAT_W[col]} h={h} onPress={c.act} label={c.t} />;
      })}

      {latest.map((item, k) => {
        const T = 878 + 96 * k;
        const d = describeItem(item);
        const tags = [item.kind, ...(d.meta.slice(2)).map((t) => t.replace(' ', ''))].map((t) => `#${t.replace(/\s+/g, '')}`);
        const pw = pillW(item.kind);
        return (
          <React.Fragment key={item.id}>
            <Box x={302} y={T + 15} w={pw} h={19} style={{ borderRadius: 6, backgroundColor: 'rgba(20,70,150,0.85)', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#9FD0FF', fontSize: u(9.5), fontWeight: '700' }}>{item.kind}</Text>
            </Box>
            <Box x={302 + pw + 6} y={T + 13} w={300 - pw}>
              <Text numberOfLines={1} style={{ color: '#fff', fontSize: u(11.5), fontWeight: '700' }}>{item.title}</Text>
            </Box>
            <Box x={302} y={T + 37} w={290}>
              <Text numberOfLines={2} style={{ color: '#D7E8F7', fontSize: u(10.3), lineHeight: u(15) }}>{d.desc}</Text>
            </Box>
            {tags.slice(0, 3).map((t, j) => (
              <Box key={t} x={302 + j * 70} y={T + 65} w={pillW(t) - 2} h={20} style={{ borderRadius: 999, backgroundColor: 'rgba(15,60,120,0.75)', borderWidth: 1, borderColor: 'rgba(70,150,230,0.5)', alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: '#BEE0FF', fontSize: u(9) }}>{t}</Text>
              </Box>
            ))}
            {d.meta.slice(0, 3).map((m, j) => (
              <React.Fragment key={m}>
                <Box x={609} y={T + 21 + j * 18} w={14} h={14}><Ionicons name={j === 0 ? 'time-outline' : j === 1 ? 'list-outline' : 'layers-outline'} size={u(13)} color={CYAN} /></Box>
                <DText x={627} y={T + 21 + j * 18} w={80} size={10.5} color="#EAF4FF">{m}</DText>
              </React.Fragment>
            ))}
            <Box x={714} y={T + 33} w={22} h={22}><Ionicons name="chevron-forward" size={u(20)} color="#EAF4FF" /></Box>
            <Hit x={196} y={T} w={546} h={88} onPress={() => open(item)} label={`Open ${item.title}`} />
          </React.Fragment>
        );
      })}

      <DText x={266} y={1396} w={330} size={10} color="#BFD6EA">{`Search any topic across ${items.length} real lessons, diseases, care plans and decks.`}</DText>
      <Box x={601} y={1377} w={128} h={29} style={{ borderRadius: 999, backgroundColor: CYAN, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: '#04101F', fontSize: u(11), fontWeight: '700' }}>Search Library →</Text>
      </Box>
      <Hit x={596} y={1372} w={138} h={38} onPress={() => onBrowse('', 'All')} label="Search Library" />
    </>
  );
}

/** Library & Resources on the owner's design. The full searchable list opens from its tiles. */
function LibraryScreenDesign({ navigation }: LibraryScreenProps) {
  const [browse, setBrowse] = useState<{ q: string; k: LibraryKind | 'All' } | null>(null);
  if (browse) {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.background }}>
        <TouchableOpacity
          onPress={() => setBrowse(null)}
          accessibilityLabel="Back to Library"
          style={{ padding: SPACING.md, flexDirection: 'row', alignItems: 'center' }}
        >
          <Ionicons name="chevron-back" size={22} color={COLORS.cyan} />
          <Text style={{ color: COLORS.cyan, fontSize: FONT_SIZE.md, marginLeft: 4 }}>Library</Text>
        </TouchableOpacity>
        <LibraryBrowse navigation={navigation} initialQuery={browse.q} initialKind={browse.k} />
      </View>
    );
  }
  return (
    <DesignCanvas bg={require('../../assets/design/bg-library.jpg')} designW={800} designH={1600} coordScale={CS}>
      <DesignLibrary navigation={navigation} onBrowse={(q = '', k = 'All') => setBrowse({ q, k })} />
    </DesignCanvas>
  );
}


export default function LibraryScreen({ navigation }: LibraryScreenProps) {
  return (
    <DetailFrame title="Library" navigation={navigation} current="Library">
      <LibraryBrowse navigation={navigation} />
    </DetailFrame>
  );
}
