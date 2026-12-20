import React, { useEffect, useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Screen, Glass, Hero, CTA, Pill, ProgressBar, UI } from '../ui/kit2';
import {
  parseTeachBackDone,
  serializeTeachBackDone,
  teachBackProgress,
  teachBackPrompts,
  teachBackStorageKey,
  toggleTeachBackDone,
} from '../engine/teachBack';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { ensureLevel, findLesson } from '../content/repository';
import { lessonFlashcardDeck } from '../data/lessonFlashcards';
import type { CurriculumLesson, Lesson } from '../data/types';
import { levelOfLesson } from '../data/lessonIndex';
import { CASE_BRIDGE, lessonObjectives } from '../content/lessonFlow';
import {
  atAGlance,
  clinicalPearls,
  keyPointGroups,
  mnemonicsInLesson,
  numbersQuickRef,
  redFlags,
} from '../content/lessonStudy';
import { lessonEvidence } from '../content/evidenceMeta';
import { lessonReferenceSummary } from '../content/referenceRegistry';
import LessonOutline, { type OutlineItem } from '../components/lesson/LessonOutline';
import LessonMindMap from '../components/lesson/LessonMindMap';
import NarrationPlayer from '../components/lesson/NarrationPlayer';
import {
  AtAGlanceTable,
  ClinicalPearlsBox,
  KeyPointsBox,
  MnemonicsBox,
  NumbersQuickRefBox,
  RedFlagsBox,
  ReferencesBox,
  SectionKeyPoints,
} from '../components/lesson/StudyPanels';
import { lessonImage } from '../content/lessonImages';
import { getDomainById } from '../data/curriculum/domains';
import { useProgress } from '../state/ProgressContext';
import {
  CONTENT_WIDTH,
  COLORS,
  FONT_SIZE,
  SPACING,
  TYPE,
  sharedStyles,
  whiteAlpha,
  RADIUS,
  useResponsive,
} from '../theme';
import Card from '../components/Card';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import ScreenShell from '../components/ScreenShell';

type LessonDetailScreenProps = {
  navigation?: NativeStackScreenProps<RootStackParamList, 'LessonDetail'>['navigation'];
  route?: NativeStackScreenProps<RootStackParamList, 'LessonDetail'>['route'];
};

export default function LessonDetailScreen({ navigation, route }: LessonDetailScreenProps) {
  const { isLessonComplete, markLessonComplete, markLessonIncomplete } = useProgress();
  const lessonId: string | undefined = route?.params?.lessonId;
  // Content may live in a lazily loaded level chunk: start from the repository
  // (cache first, static catalog fallback) and load the level when needed.
  const [lesson, setLesson] = useState(() => (lessonId ? findLesson(lessonId) : undefined));
  const [loading, setLoading] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [retryNonce, setRetryNonce] = useState(0);
  const completed = lesson ? isLessonComplete(lesson.id) : false;
  // Stage A curriculum index: a draft lesson has metadata but no full
  // content yet. Show the honest index view instead of "not found".
  // Bundle split: the 718-row curriculum duplicate (~570 KB) used to be
  // statically imported by this eager screen for that fallback alone;
  // it now loads as an async chunk only when the full lesson cannot be
  // found (every curriculum lesson is in the light index — pinned by
  // lessonIndex.test.ts — so the normal path never fetches it).
  const [draft, setDraft] = useState<CurriculumLesson | undefined>(undefined);
  const [resolved, setResolved] = useState(false);

  useEffect(() => {
    if (!lessonId || lesson) return;
    let cancelled = false;
    const loadDraft = () => {
      // Dynamic import is the single async root for the curriculum
      // duplicate; a failed chunk falls through to "not found".
      import('../data/curriculum')
        .then(({ getCurriculumLessonById }) => {
          if (!cancelled) setDraft(getCurriculumLessonById(lessonId));
        })
        .catch(() => undefined)
        .finally(() => {
          if (!cancelled) {
            setLoading(false);
            setResolved(true);
          }
        });
    };
    // The chunk a lesson is stored in is keyed by the level in its id, which
    // the light index records. The curriculum index reports teaching order,
    // which is a different number, so using it here fetched the wrong chunk
    // and the lesson opened empty.
    const level = levelOfLesson(lessonId);
    // Level 0 is the legacy content chunk, so test for "no level", not falsiness.
    if (level === undefined) {
      setLoading(true);
      loadDraft();
      return () => {
        cancelled = true;
      };
    }
    setLoading(true);
    ensureLevel(level)
      .then((loaded) => {
        if (cancelled) return;
        const found = findLesson(lessonId);
        if (found) {
          setLesson(found);
          setLoadFailed(false);
          setLoading(false);
          setResolved(true);
        } else if (!loaded) {
          // Chunk failed (offline/not downloaded): say so honestly
          // instead of calling a real lesson a draft.
          setLoadFailed(true);
          setLoading(false);
          setResolved(true);
        } else {
          // Chunk loaded but the lesson is missing: draft index view.
          loadDraft();
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadFailed(true);
          setLoading(false);
          setResolved(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [lessonId, lesson, retryNonce]);

  // While the level/draft chunk resolves, show the loading state rather
  // than flashing the draft index view for a lesson that is about to open.
  const resolving = Boolean(lessonId) && !lesson && !resolved;

  if (loading || resolving) {
    return (
      <ScreenShell
        title="Lesson"
        showBack
        onBack={() => navigation?.goBack()}
        maxContentWidth={CONTENT_WIDTH.reading}
      >
        <View style={styles.column}>
          <EmptyState
            variant="loading"
            showSkeleton
            title="Loading lesson…"
            messageAr="جارٍ تحميل الدرس…"
          />
        </View>
      </ScreenShell>
    );
  }

  if (!lesson && loadFailed) {
    return (
      <ScreenShell
        title="Lesson"
        showBack
        onBack={() => navigation?.goBack()}
        maxContentWidth={CONTENT_WIDTH.reading}
      >
        <View style={styles.column}>
          <EmptyState
            variant="error"
            title="Lesson not downloaded yet"
            message="This lesson could not be loaded. If you are offline, reconnect once — or download all lessons for offline use in Settings — then try again."
            messageAr="تعذر تحميل هذا الدرس. اتصل بالإنترنت مرة واحدة أو نزّل الدروس للاستخدام دون اتصال من الإعدادات ثم حاول مجدداً."
            actionLabel="Try again"
            onAction={() => setRetryNonce((n) => n + 1)}
            secondaryActionLabel="Back to Lessons"
            onSecondaryAction={() => navigation?.goBack()}
          />
        </View>
      </ScreenShell>
    );
  }

  if (!lesson && draft) {
    const primaryDomain = getDomainById(draft.domainIds[0]);
    const secondaryDomains = draft.domainIds.slice(1).map((id) => getDomainById(id)?.name ?? id);
    return (
      <ScreenShell
        title={draft.title}
        subtitle={`Level ${levelOfLesson(draft.id) ?? draft.level} · ${draft.levelName} · ${draft.estimatedMinutes} min · ${draft.difficulty} · Draft`}
        showBack
        onBack={() => navigation?.goBack()}
        maxContentWidth={CONTENT_WIDTH.reading}
      >
        <Card>
          <Text style={styles.heading} accessibilityRole="header">
            About this lesson
          </Text>
          <Text style={styles.en}>{draft.summary}</Text>
        </Card>
        <Text style={sharedStyles.sectionTitle} accessibilityRole="header">
          Learning Objectives
        </Text>
        <Card>
          {draft.learningObjectives.map((objective) => (
            <Text key={objective} style={styles.keyPoint}>
              • {objective}
            </Text>
          ))}
        </Card>
        <Text style={sharedStyles.sectionTitle} accessibilityRole="header">
          Domains & Competencies
        </Text>
        <Card>
          <Text style={styles.en}>
            Primary domain:{' '}
            {primaryDomain ? `${primaryDomain.id} — ${primaryDomain.name}` : draft.domainIds[0]}
          </Text>
          {secondaryDomains.length > 0 ? (
            <Text style={styles.en}>Secondary: {secondaryDomains.join(', ')}</Text>
          ) : null}
          <Text style={styles.en}>Competencies: {draft.competencyTags.join(', ')}</Text>
        </Card>
        <Card style={styles.draftNoteCard}>
          <Text style={styles.en}>
            This lesson is indexed in the curriculum (Stage A, id {draft.id}). Full content —
            sections, clinical pearls, safety alerts and practice questions — is written in Stage C.
            Nothing here is presented as complete teaching, and nothing is clinically approved —
            clinician review is still pending.
          </Text>
          <Text style={styles.ar}>
            هذا الدرس مفهرس في المنهج فقط. المحتوى الكامل يُكتب لاحقاً، ولا شيء هنا معتمد سريرياً —
            مراجعة المختصين ما زالت قيد الانتظار.
          </Text>
        </Card>
      </ScreenShell>
    );
  }

  if (!lesson) {
    return (
      <ScreenShell
        title="Lesson"
        showBack
        onBack={() => navigation?.goBack()}
        maxContentWidth={CONTENT_WIDTH.reading}
      >
        <View style={styles.column}>
          <EmptyState
            title="Lesson not found"
            message="This lesson is not available. Go back and pick another lesson."
            actionLabel="Back to Lessons"
            onAction={() => navigation?.goBack()}
          />
        </View>
      </ScreenShell>
    );
  }

  return (
    <LessonBody
      lesson={lesson}
      completed={completed}
      navigation={navigation}
      onToggle={() => (completed ? markLessonIncomplete(lesson.id) : markLessonComplete(lesson.id))}
    />
  );
}

type FullLesson = Lesson;

type Block =
  | { kind: 'bridge' }
  | { kind: 'scenario' }
  | { kind: 'actions' }
  | { kind: 'safety' }
  | { kind: 'check' }
  | { kind: 'section'; index: number }
  | { kind: 'summary' };

/**
 * Teaching first, then the case as application. A learner who meets a patient
 * before the topic has nothing to apply, so every section is read before the
 * case opens, and a bridge sentence hands over from one to the other. The
 * self-check stays last, where it tests what was just taught and applied.
 */
function blocksOf(lesson: FullLesson): Block[] {
  const blocks: Block[] = [];
  lesson.sections.forEach((_, index) => blocks.push({ kind: 'section', index }));
  if (lesson.caseStudy)
    blocks.push(
      { kind: 'bridge' },
      { kind: 'scenario' },
      { kind: 'actions' },
      { kind: 'safety' },
      { kind: 'check' },
    );
  blocks.push({ kind: 'summary' });
  return blocks;
}

const BLOCK_LABEL: Record<Block['kind'], string> = {
  bridge: 'NOW APPLY IT',
  scenario: 'THE CASE',
  actions: 'WHAT YOU DO, IN ORDER',
  safety: 'WHERE IT GOES WRONG',
  check: 'CHECK YOURSELF',
  section: 'SECTION',
  summary: 'SUMMARY',
};

const OUTLINE_LABEL: Record<Exclude<Block['kind'], 'section'>, { label: string; short: string }> = {
  bridge: { label: 'Now apply it to a patient', short: 'Apply' },
  scenario: { label: 'The case', short: 'Case' },
  actions: { label: 'What you do, in order', short: 'Actions' },
  safety: { label: 'Where it goes wrong', short: 'Safety' },
  check: { label: 'Check yourself', short: 'Check' },
  summary: { label: 'Summary & study sheet', short: 'Summary' },
};

function LessonBody({
  lesson,
  completed,
  navigation,
  onToggle,
}: {
  lesson: FullLesson;
  completed: boolean;
  navigation?: LessonDetailScreenProps['navigation'];
  onToggle: () => void;
}) {
  const { width: winW, height: winH, gutter: themeGutter } = useResponsive(CONTENT_WIDTH.reading);
  const isSmall = winW < 380;
  const isShort = winH < 500;
  const gutter = isSmall ? SPACING.md : themeGutter;
  const [step, setStep] = useState(0);
  const [visited, setVisited] = useState<ReadonlySet<number>>(() => new Set([0]));
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const blocks = blocksOf(lesson);
  const total = blocks.length;
  const current = blocks[Math.min(step, total - 1)];
  const last = current.kind === 'summary';
  const n = lesson.sections.length;
  const sec = lesson.sections[current.kind === 'section' ? current.index : 0];
  const cs = lesson.caseStudy;
  const objectives = lessonObjectives(lesson);
  const photo = lessonImage(lesson.id);
  const nav = navigation as
    { navigate: (n: string, p?: object) => void; goBack: () => void } | undefined;
  const heading =
    current.kind === 'section' ? `SECTION ${current.index + 1} OF ${n}` : BLOCK_LABEL[current.kind];
  const outlineItems: OutlineItem[] = blocks.map((block, i) =>
    block.kind === 'section'
      ? {
          key: `section-${block.index}`,
          label: `${block.index + 1}. ${lesson.sections[block.index]?.title ?? `Section ${block.index + 1}`}`,
          shortLabel: `S${block.index + 1}`,
          sublabel: lesson.sections[block.index]?.titleAr,
        }
      : {
          key: `${block.kind}-${i}`,
          label: OUTLINE_LABEL[block.kind].label,
          shortLabel: OUTLINE_LABEL[block.kind].short,
        },
  );
  const goTo = (index: number) => {
    const target = Math.max(0, Math.min(index, total - 1));
    setStep(target);
    setVisited((prev) => (prev.has(target) ? prev : new Set(prev).add(target)));
  };
  const nextLabel = !last ? outlineItems[step + 1]?.shortLabel : undefined;
  return (
    <Screen>
      <ScrollView
        contentContainerStyle={{
          padding: gutter,
          paddingBottom: isShort ? SPACING.xxl : SPACING.xxxl,
          width: '100%',
          maxWidth: CONTENT_WIDTH.reading,
          alignSelf: 'center',
        }}
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING.md }}>
          <Pressable
            onPress={() => nav?.goBack()}
            accessibilityRole="button"
            accessibilityLabel="Back"
            style={({ pressed }) => [hb, pressed && { opacity: 0.8, borderColor: COLORS.cyan }]}
          >
            <Ionicons name="arrow-back" size={22} color={UI.text} />
          </Pressable>
          <Text
            numberOfLines={1}
            style={{
              color: UI.text,
              fontSize: isSmall ? FONT_SIZE.lg : FONT_SIZE.xl,
              fontWeight: '800',
              flex: 1,
              minWidth: 0,
            }}
          >
            Lesson
          </Text>
        </View>
        <Hero style={{ marginTop: isShort ? SPACING.md : SPACING.lg }}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm }}>
            <Pill tone="hero" on label={`${lesson.durationMin} MIN · LEVEL ${lesson.level}`} />
            <Pill tone="hero" label={`${n} SECTIONS`} />
            {lesson.difficulty ? (
              <Pill tone="hero" label={lesson.difficulty.toUpperCase()} />
            ) : null}
            {cs ? <Pill tone="hero" label="CLINICAL CASE" /> : null}
          </View>
          <Text
            style={{
              ...(isSmall ? TYPE.h3 : TYPE.heroTitle),
              color: COLORS.white,
              marginTop: SPACING.md,
            }}
            accessibilityRole="header"
          >
            {lesson.title}
          </Text>
          <Text style={{ ...TYPE.heroSmall, marginTop: SPACING.sm }}>
            {lesson.unit && lesson.unit !== lesson.levelName
              ? `${lesson.levelName} · ${lesson.unit}`
              : lesson.levelName}
          </Text>
          {lesson.subtitleAr ? (
            <Text style={{ ...TYPE.heroArabic, marginTop: SPACING.sm }}>{lesson.subtitleAr}</Text>
          ) : null}
          {objectives.length > 0 ? (
            <View
              style={{
                marginTop: SPACING.lg,
                borderTopWidth: 1,
                borderTopColor: COLORS.glassStrong,
                paddingTop: SPACING.md,
              }}
            >
              <Text style={TYPE.heroEyebrow}>
                LEARNING OBJECTIVES — BY THE END YOU WILL BE ABLE TO
              </Text>
              <Text
                style={{
                  ...TYPE.heroArabic,
                  fontSize: FONT_SIZE.xs,
                  lineHeight: 18,
                  marginTop: SPACING.xxs,
                }}
              >
                أهداف التعلم — بنهاية الدرس ستكون قادراً على
              </Text>
              {objectives.map((objective, i) => (
                <View
                  key={i}
                  style={{ flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.sm }}
                >
                  <Text
                    style={{
                      color: UI.cyan,
                      fontSize: FONT_SIZE.sm,
                      lineHeight: 20,
                      fontWeight: '800',
                      minWidth: 18,
                    }}
                  >{`${i + 1}.`}</Text>
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text style={{ ...TYPE.heroSmall, color: COLORS.white }}>{objective.en}</Text>
                    {objective.ar ? <Text style={TYPE.heroArabic}>{objective.ar}</Text> : null}
                  </View>
                </View>
              ))}
            </View>
          ) : null}
        </Hero>
        {/* Narration sits right under the hero so the learner can listen
            while reading any section; buttons appear only for tracks that
            exist in audio/index.json, otherwise an honest coming-soon note. */}
        <NarrationPlayer lessonId={lesson.id} />
        {photo ? (
          <View style={{ marginTop: SPACING.md }}>
            {/* Full 16:9 frame, capped on wide screens so the whole scene stays visible. */}
            <View
              style={{
                width: '100%',
                maxWidth: isShort ? CONTENT_WIDTH.narrow : undefined,
                alignSelf: 'center',
                aspectRatio: 16 / 9,
                borderRadius: 18,
                overflow: 'hidden',
              }}
            >
              <Image
                source={photo.src}
                style={{ width: '100%', height: '100%' }}
                resizeMode="cover"
                accessibilityLabel={photo.alt}
                accessibilityRole="image"
              />
            </View>
            <Text style={{ color: UI.muted, fontSize: FONT_SIZE.xs, marginTop: SPACING.xs }}>
              {photo.credit}
            </Text>
          </View>
        ) : null}
        <LessonOutline items={outlineItems} current={step} visited={visited} onJump={goTo} />
        <Text
          style={{
            color: UI.cyan,
            fontSize: FONT_SIZE.sm,
            fontWeight: '800',
            marginTop: SPACING.lg,
          }}
        >
          {heading}
        </Text>

        {current.kind === 'bridge' ? (
          <Glass style={{ marginTop: SPACING.sm, gap: SPACING.sm }}>
            <Text style={{ color: UI.text, fontSize: FONT_SIZE.md, lineHeight: 24 }}>
              {CASE_BRIDGE.en}
            </Text>
            <Text
              style={{
                color: UI.muted,
                fontSize: FONT_SIZE.md,
                lineHeight: 22,
                textAlign: 'right',
                writingDirection: 'rtl',
              }}
            >
              {CASE_BRIDGE.ar}
            </Text>
          </Glass>
        ) : null}

        {current.kind === 'scenario' && cs ? (
          <View style={{ marginTop: SPACING.sm }}>
            <Text style={{ color: UI.text, fontSize: FONT_SIZE.lg, fontWeight: '800' }}>
              {cs.patient}
            </Text>
            <Text
              style={{
                color: UI.muted,
                fontSize: FONT_SIZE.md,
                lineHeight: 22,
                textAlign: 'right',
                writingDirection: 'rtl',
                marginTop: SPACING.xs,
              }}
            >
              {cs.patientAr}
            </Text>
            <Glass style={{ marginTop: SPACING.md, gap: SPACING.sm }}>
              <Text style={{ color: UI.cyan, fontSize: FONT_SIZE.sm, fontWeight: '800' }}>
                OBSERVATIONS
              </Text>
              {cs.vitals.map((vital) => (
                <View
                  key={vital.label}
                  style={{ flexDirection: 'row', justifyContent: 'space-between', gap: SPACING.md }}
                >
                  <Text style={{ color: UI.text, fontSize: FONT_SIZE.md, flex: 1, minWidth: 0 }}>
                    {vital.label}
                  </Text>
                  <Text
                    style={{
                      color: UI.text,
                      fontSize: FONT_SIZE.md,
                      fontWeight: '800',
                      flexShrink: 0,
                      textAlign: 'right',
                      writingDirection: 'rtl',
                    }}
                  >
                    {vital.value}
                  </Text>
                </View>
              ))}
              {cs.vitals.map((vital) => (
                <Text
                  key={`ar-${vital.label}`}
                  style={{
                    color: UI.muted,
                    fontSize: FONT_SIZE.sm,
                    textAlign: 'right',
                    writingDirection: 'rtl',
                  }}
                >{`${vital.labelAr}: ${vital.value}`}</Text>
              ))}
            </Glass>
            <Text
              style={{
                color: UI.text,
                fontSize: FONT_SIZE.md,
                lineHeight: 25,
                marginTop: SPACING.md,
              }}
            >
              {cs.reasoningEn}
            </Text>
            <Text
              style={{
                color: UI.muted,
                fontSize: FONT_SIZE.md,
                lineHeight: 23,
                textAlign: 'right',
                writingDirection: 'rtl',
                marginTop: SPACING.sm,
              }}
            >
              {cs.reasoningAr}
            </Text>
          </View>
        ) : null}

        {current.kind === 'actions' && cs ? (
          <View style={{ marginTop: SPACING.sm }}>
            {cs.steps.map((item, i) => (
              <View
                key={i}
                style={{
                  flexDirection: 'row',
                  gap: isSmall ? SPACING.sm : SPACING.md,
                  marginTop: SPACING.md,
                }}
              >
                <Text
                  style={{
                    color: UI.cyan,
                    fontSize: FONT_SIZE.md,
                    fontWeight: '800',
                    width: 20,
                    flexShrink: 0,
                  }}
                >
                  {i + 1}
                </Text>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={{ color: UI.text, fontSize: FONT_SIZE.md, lineHeight: 24 }}>
                    {item.en}
                  </Text>
                  <Text
                    style={{
                      color: UI.muted,
                      fontSize: FONT_SIZE.md,
                      lineHeight: 22,
                      textAlign: 'right',
                      writingDirection: 'rtl',
                      marginTop: SPACING.xs,
                    }}
                  >
                    {item.ar}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        ) : null}

        {current.kind === 'safety' && cs ? (
          <View style={{ marginTop: SPACING.sm }}>
            <Glass style={{ gap: SPACING.sm }}>
              <Text style={{ color: COLORS.warning, fontSize: FONT_SIZE.sm, fontWeight: '800' }}>
                COMMON MISTAKES
              </Text>
              {cs.mistakes.map((item, i) => (
                <View key={i} style={{ marginTop: SPACING.xs }}>
                  <Text
                    style={{ color: UI.text, fontSize: FONT_SIZE.md, lineHeight: 23 }}
                  >{`• ${item.en}`}</Text>
                  <Text
                    style={{
                      color: UI.muted,
                      fontSize: FONT_SIZE.sm,
                      lineHeight: 21,
                      textAlign: 'right',
                      writingDirection: 'rtl',
                    }}
                  >
                    {item.ar}
                  </Text>
                </View>
              ))}
            </Glass>
            <Glass style={{ marginTop: SPACING.md, gap: SPACING.sm }}>
              <Text style={{ color: COLORS.dangerText, fontSize: FONT_SIZE.sm, fontWeight: '800' }}>
                ESCALATE WHEN
              </Text>
              {cs.escalate.map((item, i) => (
                <View key={i} style={{ marginTop: SPACING.xs }}>
                  <Text
                    style={{ color: UI.text, fontSize: FONT_SIZE.md, lineHeight: 23 }}
                  >{`• ${item.en}`}</Text>
                  <Text
                    style={{
                      color: UI.muted,
                      fontSize: FONT_SIZE.sm,
                      lineHeight: 21,
                      textAlign: 'right',
                      writingDirection: 'rtl',
                    }}
                  >
                    {item.ar}
                  </Text>
                </View>
              ))}
            </Glass>
          </View>
        ) : null}

        {current.kind === 'check' && cs ? (
          <View style={{ marginTop: SPACING.sm }}>
            {cs.selfCheck.map((item, i) => (
              <Pressable
                key={i}
                onPress={() => setRevealed((prev) => ({ ...prev, [i]: !prev[i] }))}
                accessibilityRole="button"
                accessibilityLabel={`Self-check question ${i + 1}: ${item.q}`}
                accessibilityState={{ expanded: !!revealed[i] }}
                style={({ pressed }) => ({ opacity: pressed ? 0.88 : 1 })}
              >
                <Glass style={{ marginTop: SPACING.md, gap: SPACING.xs }}>
                  <Text
                    style={{
                      color: UI.text,
                      fontSize: FONT_SIZE.md,
                      lineHeight: 23,
                      fontWeight: '700',
                    }}
                  >{`${i + 1}. ${item.q}`}</Text>
                  <Text
                    style={{
                      color: UI.muted,
                      fontSize: FONT_SIZE.md,
                      lineHeight: 22,
                      textAlign: 'right',
                      writingDirection: 'rtl',
                    }}
                  >
                    {item.qAr}
                  </Text>
                  {revealed[i] ? (
                    <View
                      style={{
                        marginTop: SPACING.sm,
                        borderTopWidth: 1,
                        borderTopColor: UI.line,
                        paddingTop: SPACING.sm,
                      }}
                    >
                      <Text style={{ color: UI.cyan, fontSize: FONT_SIZE.sm, fontWeight: '800' }}>
                        ANSWER
                      </Text>
                      <Text
                        style={{
                          color: UI.text,
                          fontSize: FONT_SIZE.md,
                          lineHeight: 23,
                          marginTop: SPACING.xs,
                        }}
                      >
                        {item.a}
                      </Text>
                      <Text
                        style={{
                          color: UI.muted,
                          fontSize: FONT_SIZE.sm,
                          lineHeight: 21,
                          textAlign: 'right',
                          writingDirection: 'rtl',
                          marginTop: SPACING.xs,
                        }}
                      >
                        {item.aAr}
                      </Text>
                    </View>
                  ) : (
                    <Text style={{ color: UI.cyan, fontSize: FONT_SIZE.sm, marginTop: SPACING.sm }}>
                      Tap to show the answer
                    </Text>
                  )}
                </Glass>
              </Pressable>
            ))}
          </View>
        ) : null}

        {current.kind === 'section' && sec ? (
          <View style={{ marginTop: SPACING.sm }}>
            {sec.draft ? (
              <View style={{ flexDirection: 'row', marginTop: SPACING.sm }}>
                <View
                  style={{
                    backgroundColor: COLORS.warningDim,
                    borderColor: COLORS.warningBorder,
                    borderWidth: 1,
                    borderRadius: RADIUS.sm,
                    paddingHorizontal: SPACING.sm,
                    paddingVertical: SPACING.xs,
                  }}
                >
                  <Text
                    style={{ color: COLORS.warning, fontSize: FONT_SIZE.xs, fontWeight: '800' }}
                  >
                    DRAFT — needs clinician review
                  </Text>
                </View>
              </View>
            ) : null}
            <Text
              style={{
                color: UI.text,
                fontSize: FONT_SIZE.xl,
                fontWeight: '800',
                marginTop: SPACING.xs,
              }}
            >
              {sec.title}
            </Text>
            {sec.titleAr ? (
              <Text
                style={{
                  color: UI.muted,
                  fontSize: FONT_SIZE.md,
                  textAlign: 'right',
                  writingDirection: 'rtl',
                  marginTop: SPACING.xxs,
                }}
              >
                {sec.titleAr}
              </Text>
            ) : null}
            <Text
              style={{
                color: UI.text,
                fontSize: FONT_SIZE.md,
                lineHeight: 25,
                marginTop: SPACING.md,
              }}
            >
              {sec.bodyEn}
            </Text>
            <Text
              style={{
                color: UI.muted,
                fontSize: FONT_SIZE.md,
                lineHeight: 23,
                textAlign: 'right',
                writingDirection: 'rtl',
                marginTop: SPACING.md,
              }}
            >
              {sec.bodyAr}
            </Text>
            <SectionKeyPoints
              points={sec.keyPoints.map((point, i) => ({
                en: point,
                ar: sec.keyPointsAr?.[i]?.trim() || undefined,
                fromSection: sec.title,
                origin: 'key-point' as const,
              }))}
            />
          </View>
        ) : null}

        {last ? (
          <View style={{ marginTop: SPACING.sm }}>
            <Text style={{ color: UI.text, fontSize: FONT_SIZE.xl, fontWeight: '800' }}>
              Summary & study sheet
            </Text>
            <Text
              style={{
                color: UI.muted,
                fontSize: FONT_SIZE.sm,
                textAlign: 'right',
                writingDirection: 'rtl',
                marginTop: SPACING.xxs,
              }}
            >
              الملخص وورقة المذاكرة
            </Text>
            {lesson.summary ? (
              <Glass style={{ marginTop: SPACING.md, gap: SPACING.sm }}>
                <Text style={{ color: UI.cyan, fontSize: FONT_SIZE.sm, fontWeight: '800' }}>
                  IN SHORT
                </Text>
                <Text style={{ color: UI.text, fontSize: FONT_SIZE.md, lineHeight: 23 }}>
                  {lesson.summary}
                </Text>
                {lesson.subtitleAr ? (
                  <Text
                    style={{
                      color: UI.muted,
                      fontSize: FONT_SIZE.sm,
                      lineHeight: 21,
                      textAlign: 'right',
                      writingDirection: 'rtl',
                    }}
                  >
                    {lesson.subtitleAr}
                  </Text>
                ) : null}
              </Glass>
            ) : null}
            {objectives.length > 0 ? (
              <Glass style={{ marginTop: SPACING.md, gap: SPACING.sm }}>
                <Text style={{ color: UI.cyan, fontSize: FONT_SIZE.sm, fontWeight: '800' }}>
                  OBJECTIVES RECAP — CAN YOU DO THESE NOW?
                </Text>
                <Text
                  style={{
                    color: UI.muted,
                    fontSize: FONT_SIZE.sm,
                    textAlign: 'right',
                    writingDirection: 'rtl',
                  }}
                >
                  مراجعة الأهداف — هل تستطيع فعل هذا الآن؟
                </Text>
                {objectives.map((objective, i) => (
                  <View
                    key={i}
                    style={{ flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.xxs }}
                  >
                    <Ionicons
                      name={completed ? 'checkmark-circle' : 'ellipse-outline'}
                      size={18}
                      color={completed ? COLORS.successBright : UI.muted}
                    />
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text style={{ color: UI.text, fontSize: FONT_SIZE.md, lineHeight: 21 }}>
                        {objective.en}
                      </Text>
                      {objective.ar ? (
                        <Text
                          style={{
                            color: UI.muted,
                            fontSize: FONT_SIZE.sm,
                            lineHeight: 20,
                            textAlign: 'right',
                            writingDirection: 'rtl',
                          }}
                        >
                          {objective.ar}
                        </Text>
                      ) : null}
                    </View>
                  </View>
                ))}
              </Glass>
            ) : null}
            <LessonMindMap lesson={lesson} />
            <TeachBackCard key={lesson.id} lesson={lesson} />
            <AtAGlanceTable rows={atAGlance(lesson)} />
            <KeyPointsBox groups={keyPointGroups(lesson)} />
            <ClinicalPearlsBox lines={clinicalPearls(lesson)} />
            <RedFlagsBox lines={redFlags(lesson)} />
            <NumbersQuickRefBox lines={numbersQuickRef(lesson)} />
            <MnemonicsBox mnemonics={mnemonicsInLesson(lesson)} />
            {(() => {
              const refSummary = lessonReferenceSummary(lesson);
              return (
                <ReferencesBox
                  references={lesson.references}
                  evidenceLabel={lessonEvidence(lesson).label}
                  verifiedCitation={refSummary.verifiedCitation}
                  verifiedLabelEn={refSummary.labelEn}
                  verifiedLabelAr={refSummary.labelAr}
                  textbookCitation={refSummary.textbookCitation}
                  textbookLabelEn={refSummary.textbookLabelEn}
                  textbookLabelAr={refSummary.textbookLabelAr}
                />
              );
            })()}
            {lesson.quizSetId ? (
              <View style={{ marginTop: SPACING.lg }}>
                <CTA
                  label="Practice this lesson"
                  icon="flash"
                  onPress={() => nav?.navigate('QuizRunner', { setId: lesson.quizSetId })}
                />
              </View>
            ) : null}
            {lessonFlashcardDeck(lesson).deck.cards.length > 0 ? (
              <View style={{ marginTop: SPACING.md }}>
                <CTA
                  label="Flashcards from this lesson"
                  icon="layers"
                  ghost
                  onPress={() => nav?.navigate('FlashcardDeck', { deckId: `lesson:${lesson.id}` })}
                />
              </View>
            ) : null}
          </View>
        ) : null}

        <View
          style={{
            flexDirection: 'row',
            gap: isSmall ? SPACING.sm : SPACING.md,
            marginTop: isShort ? SPACING.lg : SPACING.xl,
          }}
        >
          {step > 0 ? (
            <View style={{ flex: 1 }}>
              <CTA label="Back" ghost icon="arrow-back" onPress={() => goTo(step - 1)} />
            </View>
          ) : null}
          {!last ? (
            <View style={{ flex: 1 }}>
              <CTA
                label={nextLabel ? `Next: ${nextLabel}` : 'Next'}
                trailing="arrow-forward"
                onPress={() => goTo(step + 1)}
              />
            </View>
          ) : null}
        </View>
        <Pressable
          testID="lesson-complete-toggle"
          accessibilityRole="button"
          accessibilityLabel={completed ? 'Mark lesson incomplete' : 'Mark lesson complete'}
          accessibilityState={{ checked: completed }}
          onPress={onToggle}
          style={({ pressed }) => ({
            marginTop: SPACING.lg,
            minHeight: 52,
            borderRadius: RADIUS.lg,
            alignItems: 'center',
            justifyContent: 'center',
            opacity: pressed ? 0.85 : 1,
            backgroundColor: completed ? COLORS.success : whiteAlpha(0.08),
            borderWidth: 1,
            borderColor: completed ? COLORS.success : pressed ? COLORS.cyan : UI.line,
          })}
        >
          {/* Completed fill is COLORS.success: light text on it is ~2.0:1, so the label switches to onCyan (AA, >7:1). */}
          <Text
            style={{
              color: completed ? COLORS.onCyan : UI.text,
              fontSize: FONT_SIZE.md,
              fontWeight: '800',
            }}
          >
            {completed ? 'Completed — tap to undo' : 'Mark complete'}
          </Text>
        </Pressable>
        {completed ? (
          <Text style={styles.completedNote}>Nice work — this lesson is marked complete.</Text>
        ) : null}
      </ScrollView>
    </Screen>
  );
}

/**
 * Teach-back / self-explanation (engine/teachBack.ts): the learner
 * explains a real objective/section in their own words from memory,
 * then compares with the lesson's own key points. No grading, no
 * invented clinical content, no voice. Writing stays on this screen;
 * only the done ticks persist, on this device only (AsyncStorage,
 * same load-then-save pattern as commerce/CpdCard).
 */
function TeachBackCard({ lesson }: { lesson: FullLesson }) {
  const prompts = useMemo(() => teachBackPrompts(lesson), [lesson]);
  const [index, setIndex] = useState(0);
  const [doneIds, setDoneIds] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(teachBackStorageKey(lesson.id));
        // Union, not replace: a tick made before this load resolves
        // must not be overwritten by the older stored state.
        if (!cancelled) {
          const stored = parseTeachBackDone(
            raw,
            prompts.map((p) => p.id),
          );
          setDoneIds((prev) => [...stored, ...prev.filter((id) => !stored.includes(id))]);
        }
      } catch {
        // Storage unavailable — completion lasts for this session only.
        if (!cancelled) setSaveFailed(true);
      } finally {
        if (!cancelled) setLoaded(true);
      }
    })();
    return () => {
      cancelled = true;
    };
    // prompts derive from lesson; keyed remount per lesson id above.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.id]);

  useEffect(() => {
    if (!loaded) return;
    (async () => {
      try {
        await AsyncStorage.setItem(teachBackStorageKey(lesson.id), serializeTeachBackDone(doneIds));
        setSaveFailed(false);
      } catch {
        setSaveFailed(true);
      }
    })();
  }, [loaded, doneIds, lesson.id]);

  if (prompts.length === 0) return null;
  const current = prompts[Math.min(index, prompts.length - 1)];
  const progress = teachBackProgress(prompts, doneIds);
  const isDone = doneIds.includes(current.id);
  const showCheck = !!revealed[current.id] && current.checkEn.length > 0;

  return (
    <Glass style={{ marginTop: SPACING.md, gap: SPACING.sm, borderColor: COLORS.border }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING.sm }}>
        <Ionicons name="school-outline" size={20} color={UI.cyan} />
        <Text
          style={{
            color: UI.cyan,
            fontSize: FONT_SIZE.sm,
            fontWeight: '800',
            flex: 1,
            minWidth: 0,
          }}
          accessibilityRole="header"
        >
          TEACH IT BACK — EXPLAIN IN YOUR OWN WORDS
        </Text>
      </View>
      <Text
        style={{
          color: UI.muted,
          fontSize: FONT_SIZE.sm,
          textAlign: 'right',
          writingDirection: 'rtl',
        }}
      >
        اشرح بكلماتك — علّمها كأنك تشرح لزميل
      </Text>
      <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, lineHeight: 20 }}>
        Explain from memory first, then compare with the lesson. Nothing is graded or sent anywhere.
      </Text>
      <Text
        style={{
          color: UI.muted,
          fontSize: FONT_SIZE.sm,
          lineHeight: 20,
          textAlign: 'right',
          writingDirection: 'rtl',
        }}
      >
        اشرح من ذاكرتك أولاً، ثم قارن شرحك بالدرس. لا توجد درجات ولا يُرسل شيء لأي مكان.
      </Text>
      <ProgressBar
        pct={(progress.done / progress.total) * 100}
        label={`Teach-back progress: ${progress.done} of ${progress.total} explained`}
      />
      <Text style={{ color: UI.muted, fontSize: FONT_SIZE.xs, fontWeight: '700' }}>
        {`Prompt ${index + 1} of ${prompts.length} · ${progress.done} of ${progress.total} explained`}
      </Text>

      <Text style={{ color: UI.text, fontSize: FONT_SIZE.md, lineHeight: 23, fontWeight: '700' }}>
        {current.promptEn}
      </Text>
      <Text
        style={{
          color: UI.muted,
          fontSize: FONT_SIZE.md,
          lineHeight: 22,
          textAlign: 'right',
          writingDirection: 'rtl',
        }}
      >
        {current.promptAr}
      </Text>

      <TextInput
        testID="teach-back-input"
        value={drafts[current.id] ?? ''}
        onChangeText={(text) => setDrafts((prev) => ({ ...prev, [current.id]: text }))}
        placeholder="Write your explanation here (optional)…"
        placeholderTextColor={UI.muted}
        multiline
        accessibilityLabel={`Your explanation for: ${current.sourceEn}`}
        style={{
          minHeight: 72,
          borderRadius: RADIUS.md,
          borderWidth: 1,
          borderColor: UI.line,
          backgroundColor: COLORS.glass1,
          color: UI.text,
          fontSize: FONT_SIZE.md,
          lineHeight: 22,
          padding: SPACING.md,
          textAlignVertical: 'top',
        }}
      />
      <Text style={{ color: UI.muted, fontSize: FONT_SIZE.xs, lineHeight: 17 }}>
        {saveFailed
          ? 'Your writing stays on this screen. Saving is unavailable on this device, so ticks last for this session only.'
          : 'Your writing stays on this screen; only the explained ticks are saved, on this device only.'}
      </Text>
      <Text
        style={{
          color: UI.muted,
          fontSize: FONT_SIZE.xs,
          lineHeight: 17,
          textAlign: 'right',
          writingDirection: 'rtl',
        }}
      >
        {saveFailed
          ? 'كتابتك تبقى في هذه الشاشة، والحفظ غير متاح على هذا الجهاز فتبقى العلامات لهذه الجلسة فقط.'
          : 'كتابتك تبقى في هذه الشاشة؛ تُحفظ علامات الإنجاز فقط، وعلى هذا الجهاز فقط.'}
      </Text>

      {showCheck ? (
        <View
          style={{
            borderTopWidth: 1,
            borderTopColor: UI.line,
            paddingTop: SPACING.sm,
            gap: SPACING.xs,
          }}
        >
          <Text style={{ color: UI.cyan, fontSize: FONT_SIZE.xs, fontWeight: '800' }}>
            COMPARE WITH THE LESSON — DID YOUR EXPLANATION COVER THESE?
          </Text>
          <Text
            style={{
              color: UI.muted,
              fontSize: FONT_SIZE.xs,
              textAlign: 'right',
              writingDirection: 'rtl',
            }}
          >
            قارن بالدرس — هل غطّى شرحك هذه النقاط؟
          </Text>
          {current.checkEn.map((point, i) => (
            <View key={i}>
              <Text
                style={{ color: UI.text, fontSize: FONT_SIZE.sm, lineHeight: 20 }}
              >{`• ${point}`}</Text>
              {current.checkAr[i] ? (
                <Text
                  style={{
                    color: UI.muted,
                    fontSize: FONT_SIZE.sm,
                    lineHeight: 19,
                    textAlign: 'right',
                    writingDirection: 'rtl',
                  }}
                >
                  {current.checkAr[i]}
                </Text>
              ) : null}
            </View>
          ))}
        </View>
      ) : null}

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm }}>
        {current.checkEn.length > 0 ? (
          <TeachBackButton
            testID="teach-back-compare"
            label={showCheck ? 'Hide key points' : 'Compare with the lesson'}
            icon={showCheck ? 'eye-off-outline' : 'eye-outline'}
            expanded={showCheck}
            onPress={() => setRevealed((prev) => ({ ...prev, [current.id]: !prev[current.id] }))}
          />
        ) : null}
        <TeachBackButton
          testID="teach-back-done-toggle"
          label={isDone ? 'Explained — tap to undo' : 'I explained this'}
          icon={isDone ? 'checkmark-circle' : 'ellipse-outline'}
          active={isDone}
          checked={isDone}
          onPress={() => setDoneIds((prev) => toggleTeachBackDone(prev, current.id))}
        />
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm }}>
        <TeachBackButton
          testID="teach-back-prev"
          label="Previous prompt"
          icon="arrow-back"
          disabled={index === 0}
          onPress={() => setIndex((i) => Math.max(0, i - 1))}
        />
        <TeachBackButton
          testID="teach-back-next"
          label="Next prompt"
          icon="arrow-forward"
          disabled={index >= prompts.length - 1}
          onPress={() => setIndex((i) => Math.min(prompts.length - 1, i + 1))}
        />
      </View>
      {progress.complete ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING.sm }}>
          <Ionicons name="checkmark-circle" size={20} color={COLORS.successBright} />
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text
              style={{ color: COLORS.successBright, fontSize: FONT_SIZE.sm, fontWeight: '800' }}
            >
              Teach-back complete — you explained every prompt.
            </Text>
            <Text
              style={{
                color: UI.muted,
                fontSize: FONT_SIZE.sm,
                textAlign: 'right',
                writingDirection: 'rtl',
              }}
            >
              أكملت الشرح بكلماتك — شرحت كل النقاط.
            </Text>
          </View>
        </View>
      ) : null}
    </Glass>
  );
}

function TeachBackButton({
  label,
  icon,
  onPress,
  testID,
  active,
  disabled,
  checked,
  expanded,
}: {
  label: string;
  icon:
    | 'eye-outline'
    | 'eye-off-outline'
    | 'checkmark-circle'
    | 'ellipse-outline'
    | 'arrow-back'
    | 'arrow-forward';
  onPress: () => void;
  testID: string;
  active?: boolean;
  disabled?: boolean;
  checked?: boolean;
  expanded?: boolean;
}) {
  return (
    <Button
      testID={testID}
      size="sm"
      variant="secondary"
      selected={!!active}
      label={label}
      icon={<Ionicons name={icon} size={18} color={active ? COLORS.cyan : COLORS.text} />}
      onPress={onPress}
      disabled={disabled}
      accessibilityState={{ checked, expanded }}
    />
  );
}

const hb = {
  width: 44,
  height: 44,
  borderRadius: 14,
  backgroundColor: COLORS.glass2,
  borderWidth: 1,
  borderColor: UI.line,
  alignItems: 'center',
  justifyContent: 'center',
} as const;

const styles = StyleSheet.create({
  column: { width: '100%', maxWidth: CONTENT_WIDTH.reading, alignSelf: 'center' },
  sectionCard: {
    marginBottom: SPACING.md,
  },
  subtitleAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginBottom: SPACING.md,
  },
  heading: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
    marginBottom: SPACING.sm,
  },
  titleAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginBottom: SPACING.sm,
  },
  en: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 23,
  },
  ar: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.sm,
  },
  pointsBlock: {
    marginTop: SPACING.md,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
  },
  keyPoint: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 24,
  },
  completeButton: {
    marginTop: SPACING.xl,
  },
  completedButton: {
    backgroundColor: COLORS.success,
  },
  draftNoteCard: {
    borderColor: COLORS.warning,
  },
  completedNote: {
    color: COLORS.success,
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: SPACING.sm,
  },
});
