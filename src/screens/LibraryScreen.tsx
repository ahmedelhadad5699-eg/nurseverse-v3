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
export function LibraryBrowse({
  navigation,
  initialQuery = '',
  initialKind = 'All',
}: LibraryScreenProps) {
  const [query, setQuery] = useState(initialQuery);
  const [kind, setKind] = useState<LibraryKind | 'All'>(initialKind);

  const items = useMemo(() => buildLibraryIndex(), []);
  const counts = useMemo(() => libraryCounts(items), [items]);
  const featured = useMemo(
    () =>
      FEATURED_LIBRARY_IDS.map((id) => items.find((i) => i.id === id)).filter(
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
          accessibilityRole="button"
        >
          <Text style={sharedStyles.primaryButtonText}>Browse Resources</Text>
        </TouchableOpacity>
      </Card>

      <View style={styles.statsRow}>
        <StatCard label="Lessons" value={String(counts.Lesson)} />
        <StatCard label="Diseases" value={String(counts.Disease)} />
        <StatCard label="Starter Decks" value={String(counts.Flashcards)} />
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
          <Card key={k} style={styles.gridCard} onPress={() => setKind(kind === k ? 'All' : k)}>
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
              Showing {RESULTS_LIMIT} of {filtered.length} — type in the search box to narrow the
              list.
            </Text>
          ) : null}
        </>
      )}

      <Card style={styles.helpCard}>
        <Text style={styles.helpTitle}>Need something specific?</Text>
        <Text style={styles.helpText}>
          Search for any topic above — the library covers {items.length} real items from inside the
          app. There is no separate request system, so nothing here is a dead link.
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
    marginTop: SPACING.xs,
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
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  itemTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    marginTop: SPACING.xs,
  },
  itemTitleAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    marginTop: SPACING.xxs,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  itemSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 19,
    marginTop: SPACING.xs,
  },
  itemSubAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xxs,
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
    marginTop: SPACING.xs,
  },
});

export default function LibraryScreen({ navigation }: LibraryScreenProps) {
  return (
    <DetailFrame title="Library" navigation={navigation} current="Library">
      <LibraryBrowse navigation={navigation} />
    </DetailFrame>
  );
}
