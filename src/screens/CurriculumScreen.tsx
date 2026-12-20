/**
 * Adaptive curriculum — Phase 7E player.
 *
 * Reads the evidence store and answers three questions the learner actually has:
 * where am I, why does it say that, and what do I do next. Every number here is
 * computed from recorded evidence, and every recommendation names the evidence
 * that produced it. A competency only reads "competent" when the configured
 * requirement is met — one easy quiz stays "developing" and says what is missing.
 */
import React, { useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LESSON_INDEX } from '../data/lessonIndex';
import {
  loadLessonIndexWithSummaries,
  loadedLessonIndexWithSummaries,
  type LessonMetaWithSummary,
} from '../content/lessonSummaries';
import { domainFacets, lessonTotals, levelFacets, searchLessons } from '../content/lessonSearch';
import type { CurriculumDifficulty } from '../data/types';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import ScreenShell from '../components/ScreenShell';
import Button from '../components/Button';
import { Glass } from '../ui/kit2';
import { CONTENT_WIDTH, COLORS, FONT_SIZE, RADIUS, SPACING, TOUCH } from '../theme';
import { loadEvidence } from '../state/evidence';
import type { EvidenceRecord } from '../engine/evidence';
import {
  compareReassessment,
  competencyViews,
  explainCompetency,
  recommendNext,
  type CompetencyView,
} from '../engine/curriculum';
import { remediationPath } from '../data/graph';
import { competencyTitle } from '../engine/competency';

type ScreenProps = NativeStackScreenProps<RootStackParamList, 'Curriculum'>;
type Props = { navigation?: ScreenProps['navigation'] };

const STATE_LABEL: Record<CompetencyView['state'], string> = {
  'not-started': 'No evidence yet',
  developing: 'Developing',
  competent: 'Competent',
  strong: 'Strong',
};

const STATE_COLOR: Record<CompetencyView['state'], string> = {
  'not-started': COLORS.mutedDark,
  developing: COLORS.warning,
  competent: COLORS.cyan,
  strong: COLORS.successBright,
};

const DAY_MS = 24 * 60 * 60 * 1000;

const PAGE_SIZE = 40;
const DIFFICULTIES: CurriculumDifficulty[] = ['beginner', 'intermediate', 'advanced'];

function FilterChip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: active }}
      style={({ pressed }) => [styles.chip, active && styles.chipActive, pressed && styles.pressed]}
    >
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </Pressable>
  );
}

export default function CurriculumScreen({ navigation }: Props) {
  const [records, setRecords] = useState<EvidenceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState<string | null>(null);
  // Lesson finder: search + level / system / difficulty filters over the
  // metadata index (751 openable = 718 curriculum + 33 legacy/specialty).
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState<number | undefined>(undefined);
  const [domainId, setDomainId] = useState<string | undefined>(undefined);
  const [difficulty, setDifficulty] = useState<CurriculumDifficulty | undefined>(undefined);
  const [shown, setShown] = useState(PAGE_SIZE);

  const totals = useMemo(() => lessonTotals(LESSON_INDEX), []);
  const levels = useMemo(() => levelFacets(LESSON_INDEX), []);
  const domains = useMemo(() => domainFacets(LESSON_INDEX), []);
  // Deferred: the input paints each keystroke immediately while the
  // (fuzzy-fallback) search over 751 lessons catches up behind it,
  // instead of blocking typing on the slowest query.
  const deferredQuery = useDeferredValue(query);
  // Summary prose is split out of the entry bundle (lessonIndex.ts);
  // search matches the light fields instantly and upgrades to the full
  // haystack (incl. summaries) once the async chunk lands. Only a real
  // query triggers the fetch — browsing/filtering never pays for it.
  const [searchIndex, setSearchIndex] = useState<LessonMetaWithSummary[]>(
    () => loadedLessonIndexWithSummaries() ?? LESSON_INDEX,
  );
  useEffect(() => {
    if (!deferredQuery.trim() || loadedLessonIndexWithSummaries()) return;
    let live = true;
    void loadLessonIndexWithSummaries().then((merged) => {
      if (live) setSearchIndex(merged);
    });
    return () => {
      live = false;
    };
  }, [deferredQuery]);
  const results = useMemo(
    () => searchLessons(searchIndex, { query: deferredQuery, level, domainId, difficulty }),
    [searchIndex, deferredQuery, level, domainId, difficulty],
  );
  const filtersActive =
    query.trim().length > 0 ||
    level !== undefined ||
    domainId !== undefined ||
    difficulty !== undefined;
  const clearFilters = () => {
    setQuery('');
    setLevel(undefined);
    setDomainId(undefined);
    setDifficulty(undefined);
    setShown(PAGE_SIZE);
  };

  const refresh = useCallback(async () => {
    setLoading(true);
    setRecords(await loadEvidence());
    setLoading(false);
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const now = useMemo(() => new Date().toISOString(), [records]);
  const views = useMemo(() => competencyViews(records, now), [records, now]);
  const recommendations = useMemo(
    () => recommendNext(records, now, (id) => remediationPath(id)),
    [records, now],
  );

  const recentChanges = useMemo(() => {
    const cutoff = Date.parse(now) - 7 * DAY_MS;
    return views
      .map((view) => {
        const mine = records.filter((record) => record.competencyId === view.competencyId);
        const older = mine.filter((record) => Date.parse(record.atISO) < cutoff);
        const recent = mine.filter((record) => Date.parse(record.atISO) >= cutoff);
        if (older.length === 0 || recent.length === 0) return null;
        return compareReassessment(older, mine, view.competencyId, now);
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [views, records, now]);

  const openStep = (kind: string, id: string) => {
    if (kind === 'lesson') navigation?.navigate('LessonDetail', { lessonId: id });
    else if (kind === 'question-set') navigation?.navigate('QuizRunner', { setId: id });
    else if (kind === 'skill') navigation?.navigate('SkillsLab', { skillId: id });
    else if (kind === 'scenario') navigation?.navigate('VirtualPatient', { scenarioId: id });
  };

  const counts = views.reduce(
    (acc, view) => ({ ...acc, [view.state]: (acc[view.state] ?? 0) + 1 }),
    {} as Record<string, number>,
  );

  return (
    <ScreenShell title="Adaptive curriculum" showBack onBack={() => navigation?.goBack()}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.column}>
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>{'Where you are'}</Text>
            <Text style={styles.cardSub}>
              {loading
                ? 'Reading your evidence…'
                : `${counts.strong ?? 0} strong · ${counts.competent ?? 0} competent · ${counts.developing ?? 0} developing · ${counts['not-started'] ?? 0} with no evidence. ${records.length} recorded result${records.length === 1 ? '' : 's'} in total.`}
            </Text>
            <Text style={styles.cardSubAr}>
              {'تقدمك مبني على نتائج حقيقية مسجلة — لا على مجرد فتح الدروس.'}
            </Text>
            <Text style={styles.note}>
              {
                'Competent is not a feeling: it needs enough separate results, from more than one kind of activity, at the required score, recent enough to still count. Nothing here is based on opening a lesson.'
              }
            </Text>
            <Button
              variant="secondary"
              size="sm"
              label={loading ? 'Refreshing…' : 'Refresh'}
              onPress={() => void refresh()}
              disabled={loading}
              loading={loading}
              accessibilityLabel="Refresh evidence"
              style={{ alignSelf: 'flex-start' }}
            />
          </Glass>

          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>{'Find a lesson'}</Text>
            <Text style={styles.cardSubAr}>{'ابحث عن درس بالموضوع أو النظام أو المستوى'}</Text>
            <Text style={styles.note}>
              {`${totals.total} openable lessons: ${totals.curriculum} curriculum across 18 levels + ${totals.legacy} legacy/specialty. Search English or Arabic.`}
            </Text>
            <View style={styles.searchRow}>
              <Ionicons name="search" size={18} color={COLORS.cyan} />
              <TextInput
                value={query}
                onChangeText={(text) => {
                  setQuery(text);
                  setShown(PAGE_SIZE);
                }}
                placeholder="Search topic, system, keyword…"
                placeholderTextColor={COLORS.mutedDark}
                style={styles.searchInput}
                accessibilityLabel="Search lessons by topic or keyword"
                returnKeyType="search"
                autoCorrect={false}
              />
              {query.length > 0 ? (
                <Pressable
                  onPress={() => setQuery('')}
                  accessibilityRole="button"
                  accessibilityLabel="Clear search"
                  style={({ pressed }) => [styles.clearSearch, pressed && styles.pressed]}
                >
                  <Ionicons name="close-circle" size={20} color={COLORS.muted} />
                </Pressable>
              ) : null}
            </View>

            <Text style={styles.filterLabel}>{'Level'}</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipRow}
            >
              <FilterChip
                label="All levels"
                active={level === undefined}
                onPress={() => {
                  setLevel(undefined);
                  setShown(PAGE_SIZE);
                }}
              />
              {levels.map((facet) => (
                <FilterChip
                  key={facet.level}
                  label={`L${facet.level} · ${facet.count}`}
                  active={level === facet.level}
                  onPress={() => {
                    setLevel(level === facet.level ? undefined : facet.level);
                    setShown(PAGE_SIZE);
                  }}
                />
              ))}
            </ScrollView>
            {level !== undefined ? (
              <Text style={styles.note}>
                {levels.find((facet) => facet.level === level)?.levelName}
              </Text>
            ) : null}

            <Text style={styles.filterLabel}>{'System / domain'}</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipRow}
            >
              <FilterChip
                label="All systems"
                active={domainId === undefined}
                onPress={() => {
                  setDomainId(undefined);
                  setShown(PAGE_SIZE);
                }}
              />
              {domains.map((facet) => (
                <FilterChip
                  key={facet.id}
                  label={`${facet.name} · ${facet.count}`}
                  active={domainId === facet.id}
                  onPress={() => {
                    setDomainId(domainId === facet.id ? undefined : facet.id);
                    setShown(PAGE_SIZE);
                  }}
                />
              ))}
            </ScrollView>

            <Text style={styles.filterLabel}>{'Difficulty'}</Text>
            <View style={styles.chipRowWrap}>
              <FilterChip
                label="Any difficulty"
                active={difficulty === undefined}
                onPress={() => {
                  setDifficulty(undefined);
                  setShown(PAGE_SIZE);
                }}
              />
              {DIFFICULTIES.map((value) => (
                <FilterChip
                  key={value}
                  label={value}
                  active={difficulty === value}
                  onPress={() => {
                    setDifficulty(difficulty === value ? undefined : value);
                    setShown(PAGE_SIZE);
                  }}
                />
              ))}
            </View>

            <View style={styles.resultsHeader}>
              <Text style={styles.note} accessibilityLiveRegion="polite">
                {results.length === 0
                  ? 'No lessons match. Try a shorter word or clear a filter.'
                  : `${results.length} lesson${results.length === 1 ? '' : 's'} found${results.length > shown ? ` — showing first ${shown}` : ''}`}
              </Text>
              {filtersActive ? (
                <Button
                  variant="ghost"
                  size="sm"
                  label="Clear filters"
                  onPress={clearFilters}
                  accessibilityLabel="Clear all lesson filters"
                />
              ) : null}
            </View>

            {results.slice(0, shown).map((lesson) => (
              <Pressable
                key={lesson.id}
                onPress={() => navigation?.navigate('LessonDetail', { lessonId: lesson.id })}
                accessibilityRole="button"
                accessibilityLabel={`Open lesson ${lesson.title}, level ${lesson.level}, ${lesson.durationMin} minutes`}
                style={({ pressed }) => [styles.lessonRow, pressed && styles.pressed]}
              >
                <View style={styles.lessonText}>
                  <Text style={styles.rowTitle}>{lesson.title}</Text>
                  <Text style={styles.note}>
                    {`Level ${lesson.level} · ${lesson.unit} · ${lesson.durationMin} min · ${lesson.sectionCount} sections${lesson.difficulty ? ` · ${lesson.difficulty}` : ' · legacy/specialty'}`}
                  </Text>
                  {lesson.subtitleAr ? (
                    <Text style={styles.lessonAr}>{lesson.subtitleAr}</Text>
                  ) : null}
                </View>
                <Ionicons name="chevron-forward" size={18} color={COLORS.cyan} />
              </Pressable>
            ))}
            {results.length > shown ? (
              <Button
                variant="secondary"
                size="sm"
                label={`Show more (${results.length - shown} remaining)`}
                onPress={() => setShown((value) => value + PAGE_SIZE)}
                accessibilityLabel={`Show more lessons, ${results.length - shown} remaining`}
                style={{ alignSelf: 'flex-start' }}
              />
            ) : null}
          </Glass>

          {recommendations.length > 0 ? (
            <Glass style={styles.card}>
              <Text style={styles.cardTitle}>{'What to do next'}</Text>
              {recommendations.map((recommendation) => (
                <View key={recommendation.competencyId} style={styles.block}>
                  <Text
                    style={styles.rowTitle}
                  >{`${recommendation.title} — ${STATE_LABEL[recommendation.state]}`}</Text>
                  <Text style={styles.note}>{recommendation.reason}</Text>
                  {recommendation.steps.map((step) => (
                    <Pressable
                      key={`${recommendation.competencyId}-${step.kind}-${step.id}`}
                      onPress={() => openStep(step.kind, step.id)}
                      style={({ pressed }) => [styles.step, pressed && styles.stepPressed]}
                      accessibilityRole="button"
                      accessibilityLabel={`${step.action}: ${step.label}`}
                    >
                      <Text style={styles.stepKind}>{step.action}</Text>
                      <Text style={styles.stepLabel}>{step.label}</Text>
                    </Pressable>
                  ))}
                </View>
              ))}
            </Glass>
          ) : (
            <Glass style={styles.card}>
              <Text style={styles.cardTitle}>{'What to do next'}</Text>
              <Text style={styles.note}>
                {records.length === 0
                  ? 'Nothing recorded yet. Do one activity and the plan will start from your own evidence.'
                  : 'Every competency with evidence is holding up. Keep them current by practising something you have not done recently.'}
              </Text>
            </Glass>
          )}

          {recentChanges.length > 0 ? (
            <Glass style={styles.card}>
              <Text style={styles.cardTitle}>{'Since your last practice'}</Text>
              {recentChanges.map((change) => (
                <Text key={change.competencyId} style={styles.note}>
                  {`${competencyTitle(change.competencyId)}: ${change.before}% → ${change.after}% (${change.delta >= 0 ? '+' : ''}${change.delta}) · ${change.verdict}`}
                </Text>
              ))}
              <Text style={styles.note}>
                {
                  'Before means evidence older than 7 days; after means everything including this week.'
                }
              </Text>
            </Glass>
          ) : null}

          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>{'Every competency'}</Text>
            {views.length === 0 ? (
              <Text style={styles.note}>{'No competencies have evidence yet.'}</Text>
            ) : (
              views.map((view) => {
                const explained =
                  open === view.competencyId
                    ? explainCompetency(records, view.competencyId, now)
                    : null;
                return (
                  <Pressable
                    key={view.competencyId}
                    onPress={() => setOpen(open === view.competencyId ? null : view.competencyId)}
                    style={({ pressed }) => [styles.row, pressed && styles.pressed]}
                    accessibilityRole="button"
                    accessibilityLabel={`${view.title}, ${STATE_LABEL[view.state]}, score ${view.score}%`}
                    accessibilityState={{ expanded: open === view.competencyId }}
                  >
                    <Text style={styles.rowTitle}>{view.title}</Text>
                    <Text
                      style={{
                        color: STATE_COLOR[view.state],
                        fontSize: FONT_SIZE.xs,
                        fontWeight: '700',
                      }}
                    >
                      {`${STATE_LABEL[view.state]} · ${view.score}% · confidence ${view.confidence}% · ${view.evidenceCount} result${view.evidenceCount === 1 ? '' : 's'} · ${view.trend}`}
                    </Text>
                    {view.missing.length > 0 ? (
                      <Text style={styles.warn}>{`Still missing: ${view.missing.join('; ')}`}</Text>
                    ) : null}
                    {explained ? (
                      <>
                        <Text style={styles.note}>{explained.summary}</Text>
                        {explained.rows.map((row) => (
                          <Text key={row.evidenceId} style={styles.note}>
                            {`${row.score}% · ${row.source} · ${row.sourceId} · ${row.ageDays} days old · weight ${row.weight}`}
                          </Text>
                        ))}
                      </>
                    ) : null}
                  </Pressable>
                );
              })
            )}
          </Glass>
        </View>
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: SPACING.lg, paddingBottom: SPACING.xxxl },
  // Centered reading column: full-bleed on phone, capped on tablet/desktop.
  column: { width: '100%', maxWidth: CONTENT_WIDTH.standard, alignSelf: 'center', gap: SPACING.md },
  card: { padding: SPACING.lg, gap: SPACING.sm },
  cardTitle: { color: COLORS.text, fontSize: FONT_SIZE.lg, fontWeight: '800', letterSpacing: 0.2 },
  cardSub: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20 },
  cardSubAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  note: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 19 },
  warn: { color: COLORS.warning, fontSize: FONT_SIZE.sm, fontWeight: '700', lineHeight: 19 },
  row: {
    gap: SPACING.xs,
    minHeight: 44,
    justifyContent: 'center',
    paddingVertical: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
  },
  pressed: { opacity: 0.82 },
  stepPressed: { opacity: 0.85, borderColor: COLORS.cyan },
  rowTitle: { color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  block: { gap: SPACING.xs, paddingVertical: SPACING.sm },
  step: {
    minHeight: 44,
    justifyContent: 'center',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderSoft,
    backgroundColor: COLORS.glass1,
  },
  stepKind: { color: COLORS.cyan, fontSize: FONT_SIZE.xs, fontWeight: '700' },
  stepLabel: { color: COLORS.text, fontSize: FONT_SIZE.sm },
  searchRow: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.glass1,
  },
  searchInput: {
    flex: 1,
    minHeight: TOUCH.min,
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    paddingVertical: SPACING.sm,
  },
  clearSearch: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  filterLabel: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginTop: SPACING.xs,
  },
  chipRow: { gap: SPACING.sm, paddingVertical: SPACING.xxs },
  chipRowWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  chip: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.borderSoft,
    backgroundColor: COLORS.glass2,
  },
  chipActive: { backgroundColor: COLORS.cyan, borderColor: COLORS.cyan },
  chipText: { color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '600' },
  chipTextActive: { color: COLORS.onCyan, fontWeight: '800' },
  resultsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  lessonRow: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingVertical: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
  },
  lessonText: { flex: 1, gap: SPACING.xxs },
  lessonAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
});
