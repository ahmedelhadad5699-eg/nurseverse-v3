/**
 * NurseVerse V3 — Body-map explorer (Phase 2 GUI, goal 1).
 *
 * Tap an organ on the stylised body, or any of the 12 catalog body
 * systems, to reach the real lessons, quiz sets and diseases matched
 * from the catalog (see buildBodySystems). Every count is derived from
 * the matched lists; a lesson can belong to more than one system, so
 * system totals overlap and are never summed into a fake grand total.
 */

import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import Svg, { Circle, Path } from 'react-native-svg';
import PageShell from '../ui/PageShell';
import Button from '../components/Button';
import { EcgPulse } from '../components/phase2/LivePulse';
import { LESSON_INDEX, QUIZ_INDEX } from '../data/lessonIndex';
import {
  loadLessonIndexWithSummaries,
  loadedLessonIndexWithSummaries,
  type LessonMetaWithSummary,
} from '../content/lessonSummaries';
import { DISEASES } from '../data/diseases';
import { buildBodySystems } from '../gui/phase2Logic';
import type { BodySystemResult } from '../gui/phase2Logic';
import { useProgressOptional } from '../state/ProgressContext';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles } from '../theme';

type IconName = keyof typeof Ionicons.glyphMap;
type Filter = 'all' | 'lessons' | 'questions' | 'diseases';

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'lessons', label: 'Lessons' },
  { id: 'questions', label: 'Questions' },
  { id: 'diseases', label: 'Diseases' },
];

const MAP_HEIGHT = 430;

export default function BodyMapScreen({
  navigation,
}: {
  navigation?: { navigate: (name: string, params?: object) => void; goBack?: () => void };
}) {
  const { completedLessonIds } = useProgressOptional();
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>('all');
  const [showAll, setShowAll] = useState(false);

  // Body-system matching reads lesson summaries, which are split out of
  // the entry bundle: render from the light index immediately, then
  // re-match with summaries once the async chunk lands (same counts as
  // before the split). If the chunk fails, the light match stands.
  const [matchIndex, setMatchIndex] = useState<LessonMetaWithSummary[]>(
    () => loadedLessonIndexWithSummaries() ?? LESSON_INDEX,
  );
  useEffect(() => {
    if (loadedLessonIndexWithSummaries()) return;
    let live = true;
    void loadLessonIndexWithSummaries().then((merged) => {
      if (live) setMatchIndex(merged);
    });
    return () => {
      live = false;
    };
  }, []);
  const systems = useMemo(
    () =>
      buildBodySystems({
        lessons: matchIndex,
        quizzes: QUIZ_INDEX,
        diseases: DISEASES,
        completedLessonIds,
      }),
    [matchIndex, completedLessonIds],
  );
  const selected: BodySystemResult =
    systems.find((system) => system.definition.id === pickedId) ?? systems[0];

  const go = (name: string, params?: object) => navigation?.navigate(name, params);
  const selectSystem = (id: string) => {
    setPickedId(id);
    setShowAll(false);
  };

  const visibleLessons = showAll ? selected.lessons : selected.lessons.slice(0, 8);
  const visibleQuizzes = showAll ? selected.quizSets : selected.quizSets.slice(0, 6);
  const visibleDiseases = showAll ? selected.diseases : selected.diseases.slice(0, 8);
  const hasMore =
    selected.lessons.length > 8 || selected.quizSets.length > 6 || selected.diseases.length > 8;

  return (
    <PageShell
      title="Body Map Explorer"
      subtitle="Tap an organ or system to reach its real lessons, questions and diseases."
      navigation={navigation}
      current="BodyMap"
      back
    >
      <View style={[sharedStyles.card, { borderColor: COLORS.border }]}>
        <Text style={{ color: COLORS.cyan, fontSize: FONT_SIZE.xs, fontWeight: '800' }}>
          {`${systems.length} BODY SYSTEMS · ${DISEASES.length} DISEASES IN THE CATALOG`}
        </Text>
        <Text style={[sharedStyles.arabicText, { fontSize: FONT_SIZE.xs }]}>
          مستكشف خريطة الجسم — اضغط عضواً أو جهازاً لتصل إلى دروسه وأسئلته الحقيقية.
        </Text>
        <EcgPulse height={38} />
        <Text style={{ color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 19 }}>
          Lessons and quiz sets are matched from catalog titles, subtitles, units, tags and
          lesson-linked quiz sets. A lesson can match more than one system, so counts overlap.
        </Text>
      </View>

      {/* Stylised body with tappable organs */}
      <View
        style={{
          height: MAP_HEIGHT,
          marginTop: SPACING.md,
          borderRadius: RADIUS.xl,
          borderWidth: 1,
          borderColor: COLORS.borderSoft,
          backgroundColor: COLORS.surface,
          overflow: 'hidden',
        }}
      >
        <Svg
          width="100%"
          height={MAP_HEIGHT}
          viewBox={`0 0 340 ${MAP_HEIGHT}`}
          preserveAspectRatio="xMidYMid meet"
          style={{ position: 'absolute', top: 0, left: 0 }}
        >
          <Circle
            cx="170"
            cy="42"
            r="31"
            fill={COLORS.surface2}
            stroke={COLORS.border}
            strokeWidth="2"
          />
          <Path
            d="M132 112 L78 224"
            stroke={COLORS.surface3}
            strokeWidth="30"
            strokeLinecap="round"
          />
          <Path
            d="M208 112 L262 224"
            stroke={COLORS.surface3}
            strokeWidth="30"
            strokeLinecap="round"
          />
          <Path
            d="M150 252 L124 398"
            stroke={COLORS.surface3}
            strokeWidth="34"
            strokeLinecap="round"
          />
          <Path
            d="M190 252 L216 398"
            stroke={COLORS.surface3}
            strokeWidth="34"
            strokeLinecap="round"
          />
          <Path
            d="M128 84 Q170 66 212 84 L202 258 Q170 274 138 258 Z"
            fill={COLORS.surface2}
            stroke={COLORS.border}
            strokeWidth="2"
          />
          <Path
            d="M170 104 C148 88 132 108 142 126 C150 140 164 148 170 156 C176 148 190 140 198 126 C208 108 192 88 170 104 Z"
            fill={COLORS.cyanDim}
            stroke={COLORS.cyan}
            strokeWidth="2"
          />
        </Svg>
        {systems
          .filter((system) => system.definition.organ)
          .map((system) => {
            const organ = system.definition.organ!;
            const isSelected = system.definition.id === selected.definition.id;
            return (
              <Pressable
                key={system.definition.id}
                onPress={() => selectSystem(system.definition.id)}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                accessibilityLabel={`${organ.label} — ${system.definition.title}. ${system.lessons.length} lessons, ${system.questionCount} questions, ${system.diseases.length} diseases.`}
                style={{
                  position: 'absolute',
                  left: `${organ.x}%`,
                  top: `${organ.y}%`,
                  width: 88,
                  marginLeft: -44,
                  marginTop: -34,
                  alignItems: 'center',
                  minHeight: 68,
                }}
              >
                <View
                  style={{
                    width: isSelected ? 54 : 46,
                    height: isSelected ? 54 : 46,
                    borderRadius: 27,
                    borderWidth: isSelected ? 3 : 2,
                    borderColor: isSelected ? COLORS.cyanSoft : COLORS.cyan,
                    backgroundColor: isSelected ? COLORS.cyanDim : COLORS.surface,
                    alignItems: 'center',
                    justifyContent: 'center',
                    shadowColor: COLORS.cyan,
                    shadowOpacity: isSelected ? 0.6 : 0.25,
                    shadowRadius: 10,
                    shadowOffset: { width: 0, height: 0 },
                    elevation: isSelected ? 6 : 2,
                  }}
                >
                  <Ionicons
                    name={system.definition.icon as IconName}
                    size={22}
                    color={COLORS.cyan}
                  />
                </View>
                <Text
                  numberOfLines={1}
                  style={{
                    color: isSelected ? COLORS.cyan : COLORS.text,
                    fontSize: FONT_SIZE.xs,
                    fontWeight: '800',
                    marginTop: SPACING.xs,
                    textAlign: 'center',
                  }}
                >
                  {organ.label}
                </Text>
              </Pressable>
            );
          })}
      </View>

      {/* All 12 systems */}
      <Text
        style={[sharedStyles.sectionTitle, { marginTop: SPACING.xl }]}
        accessibilityRole="header"
      >
        All body systems
      </Text>
      <Text style={[sharedStyles.arabicText, { fontSize: FONT_SIZE.sm, marginBottom: SPACING.sm }]}>
        كل أجهزة الجسم — الأعداد مشتقة من الكتالوج الحقيقي.
      </Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm }}>
        {systems.map((system) => {
          const isSelected = system.definition.id === selected.definition.id;
          return (
            <Pressable
              key={system.definition.id}
              onPress={() => selectSystem(system.definition.id)}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
              accessibilityLabel={`${system.definition.title}. ${system.lessons.length} lessons, ${system.quizSets.length} quiz sets, ${system.questionCount} questions, ${system.diseases.length} diseases.`}
              style={({ pressed }) => [
                sharedStyles.card,
                {
                  width: '48%',
                  flexGrow: 1,
                  padding: SPACING.md,
                  borderColor: isSelected ? COLORS.cyan : COLORS.borderSoft,
                  backgroundColor: isSelected ? COLORS.cyanDim : undefined,
                  opacity: pressed ? 0.8 : 1,
                  minHeight: 44,
                },
              ]}
            >
              <Ionicons name={system.definition.icon as IconName} size={22} color={COLORS.cyan} />
              <Text
                numberOfLines={2}
                style={{
                  color: COLORS.text,
                  fontSize: FONT_SIZE.sm,
                  fontWeight: '800',
                  lineHeight: 18,
                  marginTop: SPACING.sm,
                  minHeight: 36,
                }}
              >
                {system.definition.title}
              </Text>
              <Text style={[sharedStyles.arabicText, { fontSize: FONT_SIZE.xs }]}>
                {system.definition.titleAr}
              </Text>
              <Text
                style={{
                  color: COLORS.muted,
                  fontSize: FONT_SIZE.xs,
                  lineHeight: 16,
                  marginTop: SPACING.sm,
                }}
              >
                {`${system.lessons.length} lessons · ${system.questionCount} questions`}
              </Text>
              <Text style={{ color: COLORS.muted, fontSize: FONT_SIZE.xs, lineHeight: 16 }}>
                {`${system.diseases.length} diseases · ${system.lessonsDone} done`}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Selected system detail */}
      <View style={[sharedStyles.card, { marginTop: SPACING.xl, borderColor: COLORS.cyan }]}>
        <Text style={{ color: COLORS.cyan, fontSize: FONT_SIZE.xs, fontWeight: '800' }}>
          SELECTED SYSTEM
        </Text>
        <Text
          style={{
            color: COLORS.text,
            fontSize: FONT_SIZE.xl,
            fontWeight: '800',
            marginTop: SPACING.xs,
          }}
        >
          {selected.definition.title}
        </Text>
        <Text style={[sharedStyles.arabicText, { fontSize: FONT_SIZE.sm }]}>
          {selected.definition.titleAr}
        </Text>
        <Text
          style={{
            color: COLORS.muted,
            fontSize: FONT_SIZE.sm,
            lineHeight: 19,
            marginTop: SPACING.sm,
          }}
        >
          {`${selected.lessons.length} matched lessons (${selected.lessonsDone} completed) · ${selected.quizSets.length} quiz sets · ${selected.questionCount} questions · ${selected.diseases.length} diseases`}
        </Text>

        <View
          style={{ flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.md, flexWrap: 'wrap' }}
        >
          {FILTERS.map((item) => {
            const active = filter === item.id;
            return (
              <Pressable
                key={item.id}
                onPress={() => setFilter(item.id)}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                accessibilityLabel={`Show ${item.label.toLowerCase()} for ${selected.definition.title}`}
                style={[
                  sharedStyles.chip,
                  active ? sharedStyles.chipActive : null,
                  { minHeight: 44, justifyContent: 'center' },
                ]}
              >
                <Text style={active ? sharedStyles.chipTextActive : sharedStyles.chipText}>
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {(filter === 'all' || filter === 'lessons') && (
        <>
          <Text
            style={[sharedStyles.sectionTitle, { marginTop: SPACING.xl }]}
            accessibilityRole="header"
          >
            {`Lessons · ${selected.lessons.length}`}
          </Text>
          <View style={{ gap: SPACING.sm }}>
            {visibleLessons.length === 0 ? (
              <Text style={{ color: COLORS.muted, fontSize: FONT_SIZE.sm }}>
                No catalog lessons match this system yet.
              </Text>
            ) : (
              visibleLessons.map((lesson) => {
                const done = completedLessonIds.has(lesson.id);
                return (
                  <Pressable
                    key={lesson.id}
                    onPress={() => go('LessonDetail', { lessonId: lesson.id })}
                    accessibilityRole="button"
                    accessibilityLabel={`Lesson: ${lesson.title}, Level ${lesson.level}${done ? ', completed' : ''}`}
                    style={({ pressed }) => [
                      sharedStyles.card,
                      {
                        flexDirection: 'row',
                        gap: SPACING.md,
                        alignItems: 'flex-start',
                        padding: SPACING.md,
                        borderColor: COLORS.borderSoft,
                        opacity: pressed ? 0.8 : 1,
                        minHeight: 44,
                      },
                    ]}
                  >
                    <Ionicons
                      name={done ? 'checkmark-circle' : 'book-outline'}
                      size={22}
                      color={done ? COLORS.success : COLORS.cyan}
                    />
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text
                        style={{
                          color: COLORS.text,
                          fontSize: FONT_SIZE.md,
                          fontWeight: '700',
                          lineHeight: 20,
                        }}
                      >
                        {lesson.title}
                      </Text>
                      <Text style={{ color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 18 }}>
                        {lesson.subtitle}
                      </Text>
                      {lesson.subtitleAr ? (
                        <Text style={[sharedStyles.arabicText, { fontSize: FONT_SIZE.xs }]}>
                          {lesson.subtitleAr}
                        </Text>
                      ) : null}
                      <Text
                        style={{
                          color: COLORS.mutedDark,
                          fontSize: FONT_SIZE.xs,
                          marginTop: SPACING.xs,
                        }}
                      >
                        {`Level ${lesson.level} · ${lesson.levelName} · ${lesson.durationMin} min${done ? ' · Completed' : ''}`}
                      </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={18} color={COLORS.muted} />
                  </Pressable>
                );
              })
            )}
          </View>
        </>
      )}

      {(filter === 'all' || filter === 'questions') && (
        <>
          <Text
            style={[sharedStyles.sectionTitle, { marginTop: SPACING.xl }]}
            accessibilityRole="header"
          >
            {`Questions · ${selected.questionCount} in ${selected.quizSets.length} sets`}
          </Text>
          <View style={{ gap: SPACING.sm }}>
            {visibleQuizzes.length === 0 ? (
              <Text style={{ color: COLORS.muted, fontSize: FONT_SIZE.sm }}>
                No catalog quiz sets match this system yet.
              </Text>
            ) : (
              visibleQuizzes.map((quiz) => (
                <Pressable
                  key={quiz.id}
                  onPress={() => go('QuizRunner', { setId: quiz.id })}
                  accessibilityRole="button"
                  accessibilityLabel={`Quiz: ${quiz.title}, ${quiz.questionCount} questions`}
                  style={({ pressed }) => [
                    sharedStyles.card,
                    {
                      flexDirection: 'row',
                      gap: SPACING.md,
                      alignItems: 'flex-start',
                      padding: SPACING.md,
                      borderColor: COLORS.borderSoft,
                      opacity: pressed ? 0.8 : 1,
                      minHeight: 44,
                    },
                  ]}
                >
                  <Ionicons name="help-circle-outline" size={22} color={COLORS.cyan} />
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text
                      style={{
                        color: COLORS.text,
                        fontSize: FONT_SIZE.md,
                        fontWeight: '700',
                        lineHeight: 20,
                      }}
                    >
                      {quiz.title}
                    </Text>
                    {quiz.titleAr ? (
                      <Text style={[sharedStyles.arabicText, { fontSize: FONT_SIZE.xs }]}>
                        {quiz.titleAr}
                      </Text>
                    ) : null}
                    <Text style={{ color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 18 }}>
                      {quiz.description}
                    </Text>
                    <Text
                      style={{
                        color: COLORS.mutedDark,
                        fontSize: FONT_SIZE.xs,
                        marginTop: SPACING.xs,
                      }}
                    >
                      {`${quiz.questionCount} questions · ${quiz.category}${quiz.level !== undefined && quiz.level > 0 ? ` · Level ${quiz.level}` : ''}`}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={COLORS.muted} />
                </Pressable>
              ))
            )}
          </View>
        </>
      )}

      {(filter === 'all' || filter === 'diseases') && (
        <>
          <Text
            style={[sharedStyles.sectionTitle, { marginTop: SPACING.xl }]}
            accessibilityRole="header"
          >
            {`Diseases · ${selected.diseases.length}`}
          </Text>
          <View style={{ gap: SPACING.sm }}>
            {visibleDiseases.length === 0 ? (
              <Text style={{ color: COLORS.muted, fontSize: FONT_SIZE.sm }}>
                No catalog diseases are listed under this system.
              </Text>
            ) : (
              visibleDiseases.map((disease) => (
                <Pressable
                  key={disease.id}
                  onPress={() => go('DiseaseDetail', { diseaseId: disease.id })}
                  accessibilityRole="button"
                  accessibilityLabel={`Disease: ${disease.name}`}
                  style={({ pressed }) => [
                    sharedStyles.card,
                    {
                      flexDirection: 'row',
                      gap: SPACING.md,
                      alignItems: 'flex-start',
                      padding: SPACING.md,
                      borderColor: COLORS.borderSoft,
                      opacity: pressed ? 0.8 : 1,
                      minHeight: 44,
                    },
                  ]}
                >
                  <Ionicons name="medkit-outline" size={22} color={COLORS.cyan} />
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text
                      style={{
                        color: COLORS.text,
                        fontSize: FONT_SIZE.md,
                        fontWeight: '700',
                        lineHeight: 20,
                      }}
                    >
                      {disease.name}
                    </Text>
                    <Text style={[sharedStyles.arabicText, { fontSize: FONT_SIZE.xs }]}>
                      {disease.nameAr}
                    </Text>
                    <Text style={{ color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 18 }}>
                      {disease.presentations[0]}
                    </Text>
                    <Text style={[sharedStyles.arabicText, { fontSize: FONT_SIZE.xs }]}>
                      {disease.ar}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={COLORS.muted} />
                </Pressable>
              ))
            )}
          </View>
        </>
      )}

      {hasMore ? (
        <Button
          variant="secondary"
          fullWidth
          label={showAll ? 'Show fewer results' : 'Show all results'}
          onPress={() => setShowAll((value) => !value)}
          accessibilityLabel={
            showAll
              ? `Show fewer ${selected.definition.title} results`
              : `Show all ${selected.definition.title} results`
          }
          accessibilityState={{ expanded: showAll }}
          style={{ marginTop: SPACING.lg }}
        />
      ) : null}
    </PageShell>
  );
}
