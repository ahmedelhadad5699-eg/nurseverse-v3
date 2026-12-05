import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { LESSON_INDEX, lessonMeta } from '../data/catalog-index';
import {
  CURRICULUM_LESSONS,
  CURRICULUM_LEVELS,
  curriculumLessonsByLevel,
} from '../data/curriculum';
import type { CurriculumLesson } from '../data/types';
import type { LessonMeta } from '../data/catalog-index';
import { useProgress } from '../state/ProgressContext';
import { COLORS, FONT_SIZE, SPACING } from '../theme';
import Card from '../components/Card';
import Chip from '../components/Chip';
import LessonRow from '../components/LessonRow';
import ProgressRing from '../components/ProgressRing';
import ScreenShell from '../components/ScreenShell';
import SearchBar from '../components/SearchBar';
import EmptyState from '../components/EmptyState';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface LessonsScreenProps {
  navigation?: AppNavigation;
}

type LessonStatus = 'Completed' | 'Not Started';
type ViewTab = 'Learning Path' | 'My Progress';

export default function LessonsScreen({ navigation }: LessonsScreenProps) {
  const { isLessonComplete, completedLessonIds } = useProgress();
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState<number | 'All'>('All');
  const [viewTab, setViewTab] = useState<ViewTab>('Learning Path');
  const [expandedLevels, setExpandedLevels] = useState<Set<number>>(new Set());

  // The 18 curriculum levels (Master Command §3) are the backbone of the
  // Learning Path. Per-level totals come from the 718-lesson index; the
  // full-content lessons (25 today) are the ones a learner can open now.
  // Draft index lessons are never rendered all at once — each level group
  // expands on demand (max 44 rows), per the Master Command §20 rule.
  const levelStats = useMemo(() => {
    return CURRICULUM_LEVELS.map((curriculumLevel) => {
      const full = LESSON_INDEX.filter((l) => l.level === curriculumLevel.number);
      const done = full.filter((l) => completedLessonIds.has(l.id)).length;
      const total = curriculumLevel.lessonCount;
      return {
        level: curriculumLevel.number,
        levelId: curriculumLevel.id,
        levelName: curriculumLevel.title,
        total,
        full: full.length,
        done,
        pct: total === 0 ? 0 : Math.round((done / total) * 100),
      };
    });
  }, [completedLessonIds]);

  const totalIndexed = CURRICULUM_LESSONS.length; // 718 (owner decision: see levels.ts header)
  const overallDone = completedLessonIds.size;
  const overallPct =
    totalIndexed === 0 ? 0 : Math.round((overallDone / totalIndexed) * 100);

  // Current level = the lowest level that still has an incomplete lesson.
  const currentLevel = useMemo(
    () => levelStats.find((l) => l.done < l.total),
    [levelStats],
  );

  const toggleExpanded = (levelNum: number) => {
    setExpandedLevels((prev) => {
      const next = new Set(prev);
      if (next.has(levelNum)) next.delete(levelNum);
      else next.add(levelNum);
      return next;
    });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const fullByLevel = new Map<number, LessonMeta[]>();
    const draftByLevel = new Map<number, CurriculumLesson[]>();
    for (const stat of levelStats) {
      if (level !== 'All' && stat.level !== level) continue;
      const full = LESSON_INDEX.filter(
        (lesson) =>
          lesson.level === stat.level &&
          (q.length === 0 ||
            lesson.title.toLowerCase().includes(q) ||
            lesson.subtitle.toLowerCase().includes(q) ||
            lesson.unit.toLowerCase().includes(q)),
      );
      const drafts = curriculumLessonsByLevel(stat.level).filter(
        (lesson) =>
          q.length === 0 ||
          lesson.title.toLowerCase().includes(q) ||
          (lesson.summary ?? '').toLowerCase().includes(q),
      );
      // Hide groups with nothing to show for this filter/query.
      if (full.length > 0 || (q.length > 0 && drafts.length > 0)) {
        fullByLevel.set(stat.level, full);
        draftByLevel.set(stat.level, drafts);
      } else if (q.length === 0) {
        fullByLevel.set(stat.level, full);
        draftByLevel.set(stat.level, drafts);
      }
    }
    return { fullByLevel, draftByLevel };
  }, [query, level, levelStats]);

  const visibleStats = levelStats.filter((stat) => {
    if (level !== 'All' && stat.level !== level) return false;
    if (query.trim().length === 0) return true;
    return (
      (filtered.fullByLevel.get(stat.level)?.length ?? 0) > 0 ||
      (filtered.draftByLevel.get(stat.level)?.length ?? 0) > 0
    );
  });

  const statusFor = (lesson: LessonMeta): LessonStatus =>
    isLessonComplete(lesson.id) ? 'Completed' : 'Not Started';

  const progressForLevel = (levelNum: number) =>
    levelStats.find((l) => l.level === levelNum) ?? {
      level: levelNum,
      levelId: '',
      levelName: '',
      total: 0,
      full: 0,
      done: 0,
      pct: 0,
    };

  return (
    <ScreenShell
      title="Learning Path"
      subtitle={`18 levels · ${totalIndexed} lessons — search or filter to find your next step.`}
      showBack
      onBack={() => navigation?.goBack()}
    >
      <Card style={styles.currentCard}>
        <View style={styles.currentRow}>
          <ProgressRing
            progress={currentLevel ? currentLevel.pct / 100 : 1}
            size={96}
            thickness={9}
            subLabel={currentLevel ? `Level ${currentLevel.level}` : 'Done'}
          />
          <View style={styles.currentText}>
            <Text style={styles.currentEyebrow}>Your Journey · 18 Levels</Text>
            <Text style={styles.currentTitle}>
              {currentLevel
                ? `Level ${currentLevel.level} · ${currentLevel.levelName}`
                : 'All levels complete'}
            </Text>
            <Text style={styles.currentSub}>
              {currentLevel
                ? `${currentLevel.done} of ${currentLevel.total} lessons complete · ${currentLevel.pct}% — ${currentLevel.total - currentLevel.done} more to finish this level.`
                : `All ${totalIndexed} lessons complete — keep your streak alive with reviews and quizzes.`}
            </Text>
            <Text style={styles.currentSubAr}>
              {currentLevel
                ? `أكملت ${currentLevel.done} من ${currentLevel.total} دروس في هذا المستوى`
                : 'أكملت كل الدروس'}
            </Text>
            <Text style={styles.currentSub}>
              {`${overallDone} of ${totalIndexed} lessons complete overall · ${overallPct}%`}
            </Text>
          </View>
        </View>
      </Card>

      <View style={styles.chips}>
        <Chip
          label="Learning Path"
          selected={viewTab === 'Learning Path'}
          onPress={() => setViewTab('Learning Path')}
        />
        <Chip
          label="My Progress"
          selected={viewTab === 'My Progress'}
          onPress={() => setViewTab('My Progress')}
        />
      </View>
      <Text style={styles.tabNote}>
        Certificates and Level Rewards are not shown: the app has no certificate or reward data,
        and none is invented.
      </Text>

      {viewTab === 'My Progress' ? (
        <View>
          <Text style={styles.progressTitle}>
            Overall: {overallDone} of {totalIndexed} lessons · {overallPct}%
          </Text>
          {levelStats.map((lp) => (
            <Card key={lp.level} style={styles.progressCard}>
              <View style={styles.progressRow}>
                <View style={styles.progressText}>
                  <Text style={styles.progressLevel}>
                    Level {lp.level} · {lp.levelName}
                  </Text>
                  <Text style={styles.progressSub}>
                    {lp.done}/{lp.total} lessons · {lp.pct}% complete ·{' '}
                    {lp.done === lp.total ? 'Completed' : lp.done === 0 ? 'Not started' : 'In Progress'}
                    {' · '}
                    {lp.full} with full content
                  </Text>
                </View>
                <Text style={styles.progressPct}>{lp.pct}%</Text>
              </View>
              <View style={styles.barTrack}>
                <View style={[styles.barFill, { width: `${lp.pct}%` }]} />
              </View>
            </Card>
          ))}
        </View>
      ) : (
        <>
          <SearchBar value={query} onChangeText={setQuery} placeholder="Search lessons..." />
          <View style={styles.chips}>
            <Chip label="All" selected={level === 'All'} onPress={() => setLevel('All')} />
            {CURRICULUM_LEVELS.map((l) => (
              <Chip
                key={l.number}
                label={`Level ${l.number}`}
                selected={level === l.number}
                onPress={() => setLevel(l.number)}
              />
            ))}
          </View>

          {visibleStats.length === 0 ? (
            <EmptyState
              title="No lessons found"
              message="Try a different search term or level filter."
            />
          ) : (
            visibleStats.map((stat) => {
              const lp = progressForLevel(stat.level);
              const fullLessons = filtered.fullByLevel.get(stat.level) ?? [];
              const draftLessons = filtered.draftByLevel.get(stat.level) ?? [];
              const expanded = expandedLevels.has(stat.level) || query.trim().length > 0;
              const draftCount = draftLessons.length;
              // Single-string labels so text-based tests (and screen readers)
              // see the whole label, not split children.
              const groupStatus =
                lp.done === lp.total
                  ? 'Completed'
                  : lp.done === 0
                    ? 'Not started'
                    : 'In Progress';
              return (
                <View key={stat.level}>
                  <Text style={styles.groupTitle}>
                    {`Level ${stat.level} · ${stat.levelName}`}
                  </Text>
                  <Text style={styles.groupSub}>
                    {`${lp.done}/${lp.total} lessons · ${lp.pct}% complete · ${groupStatus} · ${lp.full} with full content`}
                  </Text>
                  <View style={styles.barTrack}>
                    <View style={[styles.barFill, { width: `${lp.pct}%` }]} />
                  </View>
                  {fullLessons.map((lesson) => {
                    const status = statusFor(lesson);
                    return (
                      <LessonRow
                        key={lesson.id}
                        title={`${lessonMeta(lesson.id)?.number ?? 0}. ${lesson.title}`}
                        subtitle={lesson.subtitle}
                        progress={status === 'Completed' ? 1 : 0}
                        status={status}
                        onPress={() => navigation?.navigate('LessonDetail', { lessonId: lesson.id })}
                      />
                    );
                  })}
                  {draftCount > 0 ? (
                    <>
                      <TouchableOpacity
                        style={styles.toggleButton}
                        onPress={() => toggleExpanded(stat.level)}
                      >
                        <Text style={styles.toggleText}>
                          {expanded
                            ? `Hide ${draftCount} indexed lessons`
                            : `Show all ${draftCount} indexed lessons`}
                        </Text>
                      </TouchableOpacity>
                      {expanded
                        ? draftLessons.map((draft) => (
                            <LessonRow
                              key={draft.id}
                              title={draft.title}
                              subtitle={`${draft.estimatedMinutes} min · ${draft.difficulty} · Draft — full content in preparation`}
                              progress={0}
                              status="Not Started"
                              onPress={() =>
                                navigation?.navigate('LessonDetail', { lessonId: draft.id })
                              }
                            />
                          ))
                        : null}
                    </>
                  ) : null}
                </View>
              );
            })
          )}
        </>
      )}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  currentCard: {
    borderColor: COLORS.cyan,
    backgroundColor: COLORS.surface2,
    marginBottom: SPACING.md,
  },
  currentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currentText: {
    flex: 1,
    marginLeft: SPACING.lg,
  },
  currentEyebrow: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  currentTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
    marginTop: 4,
  },
  currentSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: 4,
  },
  currentSubAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    marginTop: 2,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  tabNote: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginBottom: SPACING.md,
  },
  progressTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
    marginBottom: SPACING.md,
  },
  progressCard: {
    marginBottom: SPACING.sm,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressText: {
    flex: 1,
    marginRight: SPACING.md,
  },
  progressLevel: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  progressSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: 2,
  },
  progressPct: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  barTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.surface3,
    marginTop: SPACING.sm,
    marginBottom: SPACING.sm,
    overflow: 'hidden',
  },
  barFill: {
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.cyan,
  },
  groupTitle: {
    color: COLORS.cyan,
    fontSize: 15,
    fontWeight: '800',
    marginTop: SPACING.md,
    marginBottom: 2,
  },
  groupSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginBottom: SPACING.sm,
  },
  toggleButton: {
    alignSelf: 'flex-start',
    marginBottom: SPACING.sm,
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.cyan,
    borderRadius: 999,
  },
  toggleText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
});
