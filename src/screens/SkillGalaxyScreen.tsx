/**
 * NurseVerse V3 — Skill Galaxy (Phase 2 GUI, goal 1).
 *
 * Interactive competency map of the 18 display levels. Nodes light up
 * from real lesson completion and real quiz evidence (see
 * buildGalaxyNodes); a node can be *recommended* later, but existing
 * access is never removed — every lesson stays open. Tapping a node
 * opens its real lessons and quiz sets below the map.
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Pressable, ScrollView, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import Svg, { Path } from 'react-native-svg';
import PageShell from '../ui/PageShell';
import Button from '../components/Button';
import { EcgPulse, useReducedMotion } from '../components/phase2/LivePulse';
import { LESSON_INDEX, QUIZ_INDEX, TOTAL_LESSONS } from '../data/lessonIndex';
import { CURRICULUM_LEVELS, TOTAL_CURRICULUM_LESSONS } from '../data/curriculum/levels';
import { competencyProfile } from '../engine/competency';
import { buildGalaxyNodes, galaxyStatusLabel } from '../gui/phase2Logic';
import type { GalaxyNode } from '../gui/phase2Logic';
import { useProgressOptional } from '../state/ProgressContext';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles } from '../theme';

type IconName = keyof typeof Ionicons.glyphMap;

const LEVEL_ICONS: IconName[] = [
  'medkit-outline',
  'body-outline',
  'bug-outline',
  'pulse-outline',
  'bandage-outline',
  'medical-outline',
  'nutrition-outline',
  'heart-outline',
  'fitness-outline',
  'woman-outline',
  'happy-outline',
  'bulb-outline',
  'people-outline',
  'flash-outline',
  'clipboard-outline',
  'ribbon-outline',
  'flask-outline',
  'globe-outline',
];

const MAP_HEIGHT = 648;
const ROW_HEIGHT = MAP_HEIGHT / 6;
const COLUMN_X = [18, 50, 82];

function nodePosition(index: number): { x: number; y: number } {
  const row = Math.floor(index / 3);
  const within = index % 3;
  const column = row % 2 === 0 ? within : 2 - within;
  return { x: COLUMN_X[column], y: row * ROW_HEIGHT + ROW_HEIGHT / 2 };
}

function nodeColors(node: GalaxyNode): { border: string; background: string; icon: string } {
  switch (node.status) {
    case 'mastered':
      return { border: COLORS.success, background: COLORS.successDim, icon: COLORS.success };
    case 'current':
      return { border: COLORS.cyan, background: COLORS.cyanDim, icon: COLORS.cyan };
    case 'lit':
      return { border: COLORS.cyanSoft, background: COLORS.cyanDim, icon: COLORS.cyanSoft };
    case 'recommended-later':
      return { border: COLORS.borderSoft, background: COLORS.surface, icon: COLORS.muted };
    default:
      return { border: COLORS.border, background: COLORS.surface2, icon: COLORS.muted };
  }
}

export default function SkillGalaxyScreen({
  navigation,
}: {
  navigation?: { navigate: (name: string, params?: object) => void; goBack?: () => void };
}) {
  const { completedLessonIds, quizAttempts } = useProgressOptional();
  const reducedMotion = useReducedMotion();
  const [picked, setPicked] = useState<number | null>(null);
  const [showAllLessons, setShowAllLessons] = useState(false);
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (reducedMotion) {
      pulse.setValue(0);
      return undefined;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 900, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0, duration: 900, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [pulse, reducedMotion]);
  const pulseScale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.07] });

  const nodes = useMemo(
    () =>
      buildGalaxyNodes({
        levels: CURRICULUM_LEVELS,
        lessons: LESSON_INDEX,
        quizzes: QUIZ_INDEX,
        completedLessonIds,
        quizAttempts,
      }),
    [completedLessonIds, quizAttempts],
  );
  const competencies = useMemo(
    () => competencyProfile({ completedLessonIds, quizAttempts }),
    [completedLessonIds, quizAttempts],
  );
  const current = nodes.find((node) => node.status === 'current') ?? nodes[nodes.length - 1];
  const selected = nodes.find((node) => node.level === (picked ?? current?.level)) ?? nodes[0];
  const selectedLessons = useMemo(
    () => LESSON_INDEX.filter((lesson) => lesson.level === selected.level),
    [selected.level],
  );
  const visibleLessons = showAllLessons ? selectedLessons : selectedLessons.slice(0, 8);
  const litCount = nodes.filter(
    (node) => node.lessonsDone > 0 || node.questionsAnswered > 0,
  ).length;
  const previousNode =
    selected.recommendedAfterLevel !== undefined
      ? nodes.find((node) => node.level === selected.recommendedAfterLevel)
      : undefined;

  const go = (name: string, params?: object) => navigation?.navigate(name, params);
  const selectNode = (level: number) => {
    setPicked(level);
    setShowAllLessons(false);
  };

  return (
    <PageShell
      title="Skill Galaxy"
      subtitle="Your 18 levels as a living map — nodes light up with real lessons and quiz evidence."
      navigation={navigation}
      current="SkillGalaxy"
      back
    >
      <View style={{ width: '100%', maxWidth: 1040, alignSelf: 'center' }}>
        <View style={[sharedStyles.card, { borderColor: COLORS.border }]}>
          <Text style={{ color: COLORS.cyan, fontSize: FONT_SIZE.xs, fontWeight: '800' }}>
            COMPETENCY MAP · 18 LEVELS
          </Text>
          <Text style={[sharedStyles.arabicText, { fontSize: FONT_SIZE.xs }]}>
            خريطة الكفاءة — كل مستوى يضيء بتقدمك الحقيقي في الدروس والاختبارات.
          </Text>
          <EcgPulse height={40} />
          <Text style={{ color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '800' }}>
            {`${litCount} of ${nodes.length} levels lit · ${completedLessonIds.size}/${TOTAL_LESSONS} openable lessons complete`}
          </Text>
          <Text
            style={{
              color: COLORS.muted,
              fontSize: FONT_SIZE.sm,
              marginTop: SPACING.xs,
              lineHeight: 19,
            }}
          >
            {`Openable lessons include the ${TOTAL_CURRICULUM_LESSONS}-lesson curriculum plus legacy/specialty lessons. Mastery is 40% lesson coverage + 60% answered-question accuracy; without quiz evidence it is labelled unproven.`}
          </Text>
        </View>

        {/* Constellation map */}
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
            preserveAspectRatio="none"
            style={{ position: 'absolute', top: 0, left: 0 }}
          >
            {nodes.slice(1).map((node, index) => {
              const from = nodePosition(index);
              const to = nodePosition(index + 1);
              const lit =
                node.lessonsDone > 0 || node.questionsAnswered > 0 || node.status === 'current';
              return (
                <Path
                  key={`link-${node.level}`}
                  d={`M ${(from.x / 100) * 340} ${from.y} L ${(to.x / 100) * 340} ${to.y}`}
                  stroke={lit ? COLORS.cyan : COLORS.borderSoft}
                  strokeWidth={lit ? 2 : 1}
                  opacity={lit ? 0.65 : 0.7}
                  fill="none"
                />
              );
            })}
          </Svg>
          {nodes.map((node, index) => {
            const position = nodePosition(index);
            const colors = nodeColors(node);
            const size = 52 + Math.round(node.masteryPct * 0.18);
            const isSelected = node.level === selected.level;
            return (
              <Pressable
                key={node.level}
                onPress={() => selectNode(node.level)}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                accessibilityLabel={`Level ${node.level}, ${node.title}. ${galaxyStatusLabel(node)}. ${node.lessonsDone} of ${node.lessonsTotal} lessons complete, mastery ${node.masteryPct}%${node.unproven ? ', unproven without quiz evidence' : ''}. Tap to open its lessons.`}
                style={({ pressed }) => ({
                  position: 'absolute',
                  left: `${position.x}%`,
                  top: position.y - 46,
                  width: 104,
                  marginLeft: -52,
                  alignItems: 'center',
                  minHeight: 92,
                  opacity: pressed ? 0.82 : 1,
                })}
              >
                <Animated.View
                  style={{
                    width: size,
                    height: size,
                    borderRadius: size / 2,
                    borderWidth: isSelected ? 3 : 2,
                    borderColor: isSelected ? COLORS.cyanSoft : colors.border,
                    backgroundColor: colors.background,
                    alignItems: 'center',
                    justifyContent: 'center',
                    shadowColor: COLORS.cyan,
                    shadowOpacity: node.status === 'current' || node.masteryPct >= 50 ? 0.55 : 0.12,
                    shadowRadius: 12,
                    shadowOffset: { width: 0, height: 0 },
                    elevation: node.status === 'current' ? 6 : 2,
                    transform: [
                      { scale: node.status === 'current' && !reducedMotion ? pulseScale : 1 },
                    ],
                  }}
                >
                  <Ionicons name={LEVEL_ICONS[index]} size={22} color={colors.icon} />
                  <Text style={{ color: COLORS.text, fontSize: FONT_SIZE.xs, fontWeight: '800' }}>
                    {`L${node.level}`}
                  </Text>
                  {node.status === 'recommended-later' ? (
                    <View
                      style={{
                        position: 'absolute',
                        top: -4,
                        right: -4,
                        width: 20,
                        height: 20,
                        borderRadius: 10,
                        backgroundColor: COLORS.surface3,
                        borderWidth: 1,
                        borderColor: COLORS.borderSoft,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Ionicons name="lock-closed-outline" size={11} color={COLORS.muted} />
                    </View>
                  ) : null}
                  {node.status === 'mastered' ? (
                    <View
                      style={{
                        position: 'absolute',
                        top: -4,
                        right: -4,
                        width: 20,
                        height: 20,
                        borderRadius: 10,
                        backgroundColor: COLORS.successDim,
                        borderWidth: 1,
                        borderColor: COLORS.success,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Ionicons name="checkmark" size={12} color={COLORS.success} />
                    </View>
                  ) : null}
                </Animated.View>
                <Text
                  numberOfLines={1}
                  style={{
                    color: isSelected ? COLORS.cyan : COLORS.muted,
                    fontSize: FONT_SIZE.xs,
                    fontWeight: '800',
                    marginTop: SPACING.xs,
                  }}
                >
                  {`${node.completionPct}% · ${node.masteryPct}% mastery`}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <Text
          style={{
            color: COLORS.muted,
            fontSize: FONT_SIZE.xs,
            marginTop: SPACING.sm,
            lineHeight: 17,
          }}
        >
          A lock badge means “recommended later” only — it never removes access. Every level and
          lesson below stays open.
        </Text>

        {/* Selected level detail */}
        <View style={[sharedStyles.card, { marginTop: SPACING.lg, borderColor: COLORS.cyan }]}>
          <Text style={{ color: COLORS.cyan, fontSize: FONT_SIZE.xs, fontWeight: '800' }}>
            {`LEVEL ${selected.level} · ${galaxyStatusLabel(selected).toUpperCase()}`}
          </Text>
          <Text
            style={{
              color: COLORS.text,
              fontSize: FONT_SIZE.xl,
              fontWeight: '800',
              marginTop: SPACING.xs,
            }}
          >
            {selected.title}
          </Text>
          <Text style={[sharedStyles.arabicText, { fontSize: FONT_SIZE.sm }]}>
            دروس هذا المستوى واختباراته الحقيقية، مرتبة بترتيب التدريس.
          </Text>

          {selected.status === 'recommended-later' && previousNode ? (
            <View
              style={{
                flexDirection: 'row',
                gap: SPACING.sm,
                marginTop: SPACING.md,
                padding: SPACING.md,
                borderRadius: RADIUS.md,
                backgroundColor: COLORS.warningDim,
                alignItems: 'flex-start',
              }}
            >
              <Ionicons name="lock-closed-outline" size={18} color={COLORS.warning} />
              <Text style={{ color: COLORS.text, fontSize: FONT_SIZE.sm, lineHeight: 20, flex: 1 }}>
                {`Recommended after Level ${previousNode.level} (${previousNode.completionPct}% complete). This is guidance only — open any lesson below now if you choose.`}
              </Text>
            </View>
          ) : null}

          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: SPACING.sm,
              marginTop: SPACING.md,
            }}
          >
            {[
              [`${selected.lessonsDone}/${selected.lessonsTotal}`, 'lessons done'],
              [`${selected.completionPct}%`, 'complete'],
              [`${selected.masteryPct}%`, selected.unproven ? 'mastery · unproven' : 'mastery'],
              [`${selected.quizSetsAttempted}/${selected.quizSetsTotal}`, 'quiz sets tried'],
              [
                selected.questionsAnswered > 0
                  ? `${selected.questionsCorrect}/${selected.questionsAnswered}`
                  : '0',
                'questions correct',
              ],
            ].map(([value, label]) => (
              <View
                key={label}
                style={{
                  minWidth: 96,
                  flexGrow: 1,
                  padding: SPACING.sm,
                  borderRadius: RADIUS.md,
                  backgroundColor: COLORS.surface2,
                  borderWidth: 1,
                  borderColor: COLORS.borderSoft,
                }}
              >
                <Text style={{ color: COLORS.text, fontSize: FONT_SIZE.lg, fontWeight: '800' }}>
                  {value}
                </Text>
                <Text style={{ color: COLORS.muted, fontSize: FONT_SIZE.xs }}>{label}</Text>
              </View>
            ))}
          </View>

          <View
            style={{
              height: 8,
              borderRadius: RADIUS.pill,
              backgroundColor: COLORS.surface3,
              overflow: 'hidden',
              marginTop: SPACING.md,
            }}
            accessibilityLabel={`Mastery ${selected.masteryPct} percent${selected.unproven ? ', unproven without quiz evidence' : ''}`}
          >
            <View
              style={{
                width: `${selected.masteryPct}%`,
                height: '100%',
                backgroundColor: selected.status === 'mastered' ? COLORS.success : COLORS.cyan,
              }}
            />
          </View>
          {selected.unproven ? (
            <Text style={{ color: COLORS.muted, fontSize: FONT_SIZE.xs, marginTop: SPACING.xs }}>
              Unproven: answer this level’s quiz questions to prove mastery, not just completion.
            </Text>
          ) : null}

          <View
            style={{
              flexDirection: 'row',
              gap: SPACING.sm,
              marginTop: SPACING.md,
              flexWrap: 'wrap',
            }}
          >
            {selected.nextLessonId ? (
              <Button
                size="lg"
                label={selected.lessonsDone > 0 ? 'Continue level' : 'Start level'}
                onPress={() => go('LessonDetail', { lessonId: selected.nextLessonId })}
                accessibilityLabel={`Continue Level ${selected.level}: ${selected.nextLessonTitle ?? 'next lesson'}`}
              />
            ) : selectedLessons[0] ? (
              <Button
                size="lg"
                label="Review level"
                onPress={() => go('LessonDetail', { lessonId: selectedLessons[0].id })}
                accessibilityLabel={`Review Level ${selected.level} from the first lesson`}
              />
            ) : null}
            {selected.nextQuizSetId ? (
              <Button
                variant="secondary"
                label="Practice quiz"
                onPress={() => go('QuizRunner', { setId: selected.nextQuizSetId })}
                accessibilityLabel={`Practice quiz: ${selected.nextQuizTitle ?? 'level quiz'}`}
              />
            ) : null}
            <Button
              variant="secondary"
              label="Learning Path"
              onPress={() => go('Main', { screen: 'Learn' })}
              accessibilityLabel="Open the Learning Path"
            />
          </View>
        </View>

        {/* Lessons of the selected level */}
        <Text
          style={[sharedStyles.sectionTitle, { marginTop: SPACING.xl }]}
          accessibilityRole="header"
        >
          {`Level ${selected.level} lessons`}
        </Text>
        <Text
          style={[sharedStyles.arabicText, { fontSize: FONT_SIZE.sm, marginBottom: SPACING.sm }]}
        >
          اضغط أي درس لفتحه مباشرة.
        </Text>
        <View style={{ gap: SPACING.sm }}>
          {visibleLessons.map((lesson, index) => {
            const done = completedLessonIds.has(lesson.id);
            const isNext = lesson.id === selected.nextLessonId;
            return (
              <Pressable
                key={lesson.id}
                onPress={() => go('LessonDetail', { lessonId: lesson.id })}
                accessibilityRole="button"
                accessibilityLabel={`Lesson ${index + 1}: ${lesson.title}${done ? ', completed' : isNext ? ', up next' : ''}`}
                style={({ pressed }) => [
                  sharedStyles.card,
                  {
                    flexDirection: 'row',
                    gap: SPACING.md,
                    alignItems: 'flex-start',
                    padding: SPACING.md,
                    borderColor: isNext ? COLORS.cyan : COLORS.borderSoft,
                    opacity: pressed ? 0.8 : 1,
                    minHeight: 44,
                  },
                ]}
              >
                <View
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 19,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: done
                      ? COLORS.successDim
                      : isNext
                        ? COLORS.cyanDim
                        : COLORS.surface2,
                    borderWidth: 1,
                    borderColor: done ? COLORS.success : isNext ? COLORS.cyan : COLORS.borderSoft,
                  }}
                >
                  {done ? (
                    <Ionicons name="checkmark" size={18} color={COLORS.success} />
                  ) : isNext ? (
                    <Ionicons name="play" size={16} color={COLORS.cyan} />
                  ) : (
                    <Text
                      style={{ color: COLORS.muted, fontSize: FONT_SIZE.xs, fontWeight: '800' }}
                    >
                      {String(index + 1)}
                    </Text>
                  )}
                </View>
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
                    {`${done ? 'Completed' : isNext ? 'Up next' : 'Open'} · ${lesson.durationMin} min`}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={COLORS.muted} />
              </Pressable>
            );
          })}
        </View>
        {selectedLessons.length > 8 ? (
          <Button
            variant="secondary"
            fullWidth
            label={
              showAllLessons ? 'Show fewer lessons' : `Show all ${selectedLessons.length} lessons`
            }
            onPress={() => setShowAllLessons((value) => !value)}
            accessibilityLabel={
              showAllLessons
                ? `Show fewer Level ${selected.level} lessons`
                : `Show all ${selectedLessons.length} Level ${selected.level} lessons`
            }
            accessibilityState={{ expanded: showAllLessons }}
            style={{ marginTop: SPACING.md }}
          />
        ) : null}

        {/* Core competencies */}
        <Text
          style={[sharedStyles.sectionTitle, { marginTop: SPACING.xl }]}
          accessibilityRole="header"
        >
          Core competencies
        </Text>
        <Text
          style={[sharedStyles.arabicText, { fontSize: FONT_SIZE.sm, marginBottom: SPACING.sm }]}
        >
          الكفاءات الأساسية الثماني — الإتقان من أدلة الدروس والأسئلة الحقيقية.
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: SPACING.sm, paddingRight: SPACING.sm }}
        >
          {competencies.map((competency) => (
            <Pressable
              key={competency.id}
              onPress={() => go('Competency')}
              accessibilityRole="button"
              accessibilityLabel={`${competency.title}, mastery ${competency.mastery}%${competency.unproven ? ', unproven' : ''}. Open competency profile.`}
              style={({ pressed }) => [
                sharedStyles.card,
                {
                  width: 168,
                  padding: SPACING.md,
                  borderColor: pressed ? COLORS.cyan : COLORS.borderSoft,
                  opacity: pressed ? 0.88 : 1,
                },
              ]}
            >
              <Ionicons name={competency.icon as IconName} size={22} color={COLORS.cyan} />
              <Text
                numberOfLines={2}
                style={{
                  color: COLORS.text,
                  fontSize: FONT_SIZE.sm,
                  fontWeight: '800',
                  marginTop: SPACING.sm,
                  minHeight: 36,
                }}
              >
                {competency.title}
              </Text>
              <Text style={[sharedStyles.arabicText, { fontSize: FONT_SIZE.xs }]}>
                {competency.titleAr}
              </Text>
              <Text
                style={{
                  color: COLORS.cyan,
                  fontSize: FONT_SIZE.lg,
                  fontWeight: '800',
                  marginTop: SPACING.sm,
                }}
              >
                {`${competency.mastery}%`}
              </Text>
              <Text style={{ color: COLORS.muted, fontSize: FONT_SIZE.xs, lineHeight: 16 }}>
                {`${competency.lessonsDone}/${competency.lessonsTotal} lessons${competency.unproven ? ' · unproven' : ''}`}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>
    </PageShell>
  );
}
