import React, { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Screen, Glass, Hero, CTA, Pill, UI } from '../ui/kit2';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { ensureLevel, findLesson } from '../content/repository';
import type { Lesson } from '../data/types';
import { getCurriculumLessonById } from '../data/curriculum';
import { levelOfLesson } from '../data/catalog-index';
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
import LessonOutline, { type OutlineItem } from '../components/lesson/LessonOutline';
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
import { COLORS, FONT_SIZE, SPACING, sharedStyles, whiteAlpha } from '../theme';
import Card from '../components/Card';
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
  const draft = !lesson && lessonId ? getCurriculumLessonById(lessonId) : undefined;

  useEffect(() => {
    if (!lessonId || lesson) return;
    // The chunk a lesson is stored in is keyed by the level in its id, which
    // catalog-index records. The curriculum index reports teaching order, which
    // is a different number, so using it here fetched the wrong chunk and the
    // lesson opened empty.
    const level = levelOfLesson(lessonId) ?? getCurriculumLessonById(lessonId)?.level;
    // Level 0 is the legacy content chunk, so test for "no level", not falsiness.
    if (level === undefined) return;
    let cancelled = false;
    setLoading(true);
    ensureLevel(level)
      .then((loaded) => {
        if (cancelled) return;
        const found = findLesson(lessonId);
        if (found) {
          setLesson(found);
          setLoadFailed(false);
        } else {
          // Chunk failed (offline/not downloaded) or lesson missing:
          // say so honestly instead of calling a real lesson a draft.
          setLoadFailed(!loaded);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [lessonId, lesson, retryNonce]);

  if (loading) {
    return (
      <ScreenShell title="Lesson" showBack onBack={() => navigation?.goBack()}>
        <View style={styles.column}>
          <Text style={styles.en} accessibilityLiveRegion="polite">Loading lesson…</Text>
          <Text style={styles.ar}>جارٍ تحميل الدرس…</Text>
        </View>
      </ScreenShell>
    );
  }

  if (!lesson && loadFailed) {
    return (
      <ScreenShell title="Lesson" showBack onBack={() => navigation?.goBack()}>
        <View style={styles.column}>
        <Card>
          <Text style={styles.heading} accessibilityRole="header">Lesson not downloaded yet</Text>
          <Text style={styles.en}>
            This lesson could not be loaded. If you are offline, reconnect once — or download
            all lessons for offline use in Settings — then try again.
          </Text>
          <Text style={styles.ar}>
            تعذر تحميل هذا الدرس. اتصل بالإنترنت مرة واحدة أو نزّل الدروس للاستخدام دون اتصال
            من الإعدادات ثم حاول مجدداً.
          </Text>
          <TouchableOpacity activeOpacity={0.85}
            style={[sharedStyles.primaryButton, styles.retryButton]}
            onPress={() => setRetryNonce((n) => n + 1)}
            accessibilityLabel="Retry loading this lesson" accessibilityRole="button">
            <Text style={sharedStyles.primaryButtonText}>Try again</Text>
          </TouchableOpacity>
        </Card>
        </View>
      </ScreenShell>
    );
  }

  if (draft) {
    const primaryDomain = getDomainById(draft.domainIds[0]);
    const secondaryDomains = draft.domainIds
      .slice(1)
      .map((id) => getDomainById(id)?.name ?? id);
    return (
      <ScreenShell
        title={draft.title}
        subtitle={`Level ${levelOfLesson(draft.id) ?? draft.level} · ${draft.levelName} · ${draft.estimatedMinutes} min · ${draft.difficulty} · Draft`}
        showBack
        onBack={() => navigation?.goBack()}
      >
        <Card>
          <Text style={styles.heading} accessibilityRole="header">About this lesson</Text>
          <Text style={styles.en}>{draft.summary}</Text>
        </Card>
        <Text style={sharedStyles.sectionTitle} accessibilityRole="header">Learning Objectives</Text>
        <Card>
          {draft.learningObjectives.map((objective) => (
            <Text key={objective} style={styles.keyPoint}>
              • {objective}
            </Text>
          ))}
        </Card>
        <Text style={sharedStyles.sectionTitle} accessibilityRole="header">Domains & Competencies</Text>
        <Card>
          <Text style={styles.en}>
            Primary domain: {primaryDomain ? `${primaryDomain.id} — ${primaryDomain.name}` : draft.domainIds[0]}
          </Text>
          {secondaryDomains.length > 0 ? (
            <Text style={styles.en}>Secondary: {secondaryDomains.join(', ')}</Text>
          ) : null}
          <Text style={styles.en}>Competencies: {draft.competencyTags.join(', ')}</Text>
        </Card>
        <Card style={styles.draftNoteCard}>
          <Text style={styles.en}>
            This lesson is indexed in the curriculum (Stage A, id {draft.id}). Full content —
            sections, clinical pearls, safety alerts and practice questions — is written in
            Stage C. Nothing here is presented as complete teaching, and nothing is clinically
            approved — clinician review is still pending.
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
      <ScreenShell title="Lesson" showBack onBack={() => navigation?.goBack()}>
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

  return <LessonBody lesson={lesson} completed={completed} navigation={navigation} onToggle={() => (completed ? markLessonIncomplete(lesson.id) : markLessonComplete(lesson.id))} />;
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
  if (lesson.caseStudy) blocks.push({ kind: 'bridge' }, { kind: 'scenario' }, { kind: 'actions' }, { kind: 'safety' }, { kind: 'check' });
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

function LessonBody({ lesson, completed, navigation, onToggle }: { lesson: FullLesson; completed: boolean; navigation?: LessonDetailScreenProps['navigation']; onToggle: () => void }) {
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
  const nav = navigation as { navigate: (n: string, p?: object) => void; goBack: () => void } | undefined;
  const heading = current.kind === 'section' ? `SECTION ${current.index + 1} OF ${n}` : BLOCK_LABEL[current.kind];
  const outlineItems: OutlineItem[] = blocks.map((block, i) =>
    block.kind === 'section'
      ? {
          key: `section-${block.index}`,
          label: `${block.index + 1}. ${lesson.sections[block.index]?.title ?? `Section ${block.index + 1}`}`,
          shortLabel: `S${block.index + 1}`,
          sublabel: lesson.sections[block.index]?.titleAr,
        }
      : { key: `${block.kind}-${i}`, label: OUTLINE_LABEL[block.kind].label, shortLabel: OUTLINE_LABEL[block.kind].short },
  );
  const goTo = (index: number) => {
    const target = Math.max(0, Math.min(index, total - 1));
    setStep(target);
    setVisited((prev) => (prev.has(target) ? prev : new Set(prev).add(target)));
  };
  const nextLabel = !last ? outlineItems[step + 1]?.shortLabel : undefined;
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 32, width: '100%', maxWidth: 760, alignSelf: 'center' }} showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Pressable onPress={() => nav?.goBack()} accessibilityRole="button" accessibilityLabel="Back" style={({ pressed }) => [hb, pressed && { opacity: 0.8, borderColor: COLORS.cyan }]}><Ionicons name="arrow-back" size={22} color={UI.text} /></Pressable>
          <Text style={{ color: UI.text, fontSize: 20, fontWeight: '800', flex: 1 }}>Lesson</Text>
        </View>
        <Hero style={{ marginTop: 14 }}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
            <Pill on label={`${lesson.durationMin} MIN · LEVEL ${lesson.level}`} />
            <Pill label={`${n} SECTIONS`} />
            {lesson.difficulty ? <Pill label={lesson.difficulty.toUpperCase()} /> : null}
            {cs ? <Pill label="CLINICAL CASE" /> : null}
          </View>
          <Text style={{ color: COLORS.white, fontSize: 24, fontWeight: '800', lineHeight: 30, marginTop: 10 }} accessibilityRole="header">{lesson.title}</Text>
          <Text style={{ color: UI.muted, fontSize: 13, marginTop: 6 }}>{lesson.unit && lesson.unit !== lesson.levelName ? `${lesson.levelName} · ${lesson.unit}` : lesson.levelName}</Text>
          {lesson.subtitleAr ? <Text style={{ color: UI.muted, fontSize: 13, marginTop: 8, textAlign: 'right' }}>{lesson.subtitleAr}</Text> : null}
          {objectives.length > 0 ? (
            <View style={{ marginTop: 14, borderTopWidth: 1, borderTopColor: COLORS.glassStrong, paddingTop: 10 }}>
              <Text style={{ color: UI.cyan, fontSize: 11, fontWeight: '800', letterSpacing: 0.4 }}>LEARNING OBJECTIVES — BY THE END YOU WILL BE ABLE TO</Text>
              <Text style={{ color: UI.muted, fontSize: 11.5, marginTop: 2, textAlign: 'right' }}>أهداف التعلم — بنهاية الدرس ستكون قادراً على</Text>
              {objectives.map((objective, i) => (
                <View key={i} style={{ flexDirection: 'row', gap: 8, marginTop: 6 }}>
                  <Text style={{ color: UI.cyan, fontSize: 13, lineHeight: 20, fontWeight: '800', minWidth: 18 }}>{`${i + 1}.`}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: COLORS.white, fontSize: 13.5, lineHeight: 20 }}>{objective.en}</Text>
                    {objective.ar ? <Text style={{ color: UI.muted, fontSize: 12.5, lineHeight: 19, textAlign: 'right' }}>{objective.ar}</Text> : null}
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
          <View style={{ marginTop: 12 }}>
            {/* Full 16:9 frame, capped on wide screens so the whole scene stays visible. */}
            <View style={{ width: '100%', maxWidth: 900, alignSelf: 'center', aspectRatio: 16 / 9, borderRadius: 18, overflow: 'hidden' }}>
              <Image source={photo.src} style={{ width: '100%', height: '100%' }} resizeMode="cover" accessibilityLabel={photo.alt} accessibilityRole="image" />
            </View>
            <Text style={{ color: UI.muted, fontSize: 11, marginTop: 4 }}>{photo.credit}</Text>
          </View>
        ) : null}
        <LessonOutline items={outlineItems} current={step} visited={visited} onJump={goTo} />
        <Text style={{ color: UI.cyan, fontSize: 12, fontWeight: '800', marginTop: 16 }}>{heading}</Text>

        {current.kind === 'bridge' ? (
          <Glass style={{ marginTop: 8, gap: 6 }}>
            <Text style={{ color: UI.text, fontSize: 15.5, lineHeight: 24 }}>{CASE_BRIDGE.en}</Text>
            <Text style={{ color: UI.muted, fontSize: 14, lineHeight: 22, textAlign: 'right' }}>{CASE_BRIDGE.ar}</Text>
          </Glass>
        ) : null}

        {current.kind === 'scenario' && cs ? (
          <View style={{ marginTop: 6 }}>
            <Text style={{ color: UI.text, fontSize: 19, fontWeight: '800' }}>{cs.patient}</Text>
            <Text style={{ color: UI.muted, fontSize: 14, lineHeight: 22, textAlign: 'right', marginTop: 4 }}>{cs.patientAr}</Text>
            <Glass style={{ marginTop: 12, gap: 6 }}>
              <Text style={{ color: UI.cyan, fontSize: 12, fontWeight: '800' }}>OBSERVATIONS</Text>
              {cs.vitals.map((vital) => (
                <View key={vital.label} style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 10 }}>
                  <Text style={{ color: UI.text, fontSize: 14.5 }}>{vital.label}</Text>
                  <Text style={{ color: UI.text, fontSize: 14.5, fontWeight: '800' }}>{vital.value}</Text>
                </View>
              ))}
              {cs.vitals.map((vital) => (
                <Text key={`ar-${vital.label}`} style={{ color: UI.muted, fontSize: 13, textAlign: 'right' }}>{`${vital.labelAr}: ${vital.value}`}</Text>
              ))}
            </Glass>
            <Text style={{ color: UI.text, fontSize: 16, lineHeight: 25, marginTop: 12 }}>{cs.reasoningEn}</Text>
            <Text style={{ color: UI.muted, fontSize: 14, lineHeight: 23, textAlign: 'right', marginTop: 8 }}>{cs.reasoningAr}</Text>
          </View>
        ) : null}

        {current.kind === 'actions' && cs ? (
          <View style={{ marginTop: 6 }}>
            {cs.steps.map((item, i) => (
              <View key={i} style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
                <Text style={{ color: UI.cyan, fontSize: 16, fontWeight: '800', width: 20 }}>{i + 1}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: UI.text, fontSize: 15.5, lineHeight: 24 }}>{item.en}</Text>
                  <Text style={{ color: UI.muted, fontSize: 14, lineHeight: 22, textAlign: 'right', marginTop: 3 }}>{item.ar}</Text>
                </View>
              </View>
            ))}
          </View>
        ) : null}

        {current.kind === 'safety' && cs ? (
          <View style={{ marginTop: 6 }}>
            <Glass style={{ gap: 6 }}>
              <Text style={{ color: COLORS.warning, fontSize: 12, fontWeight: '800' }}>COMMON MISTAKES</Text>
              {cs.mistakes.map((item, i) => (
                <View key={i} style={{ marginTop: 4 }}>
                  <Text style={{ color: UI.text, fontSize: 15, lineHeight: 23 }}>{`• ${item.en}`}</Text>
                  <Text style={{ color: UI.muted, fontSize: 13.5, lineHeight: 21, textAlign: 'right' }}>{item.ar}</Text>
                </View>
              ))}
            </Glass>
            <Glass style={{ marginTop: 12, gap: 6 }}>
              <Text style={{ color: COLORS.dangerText, fontSize: 12, fontWeight: '800' }}>ESCALATE WHEN</Text>
              {cs.escalate.map((item, i) => (
                <View key={i} style={{ marginTop: 4 }}>
                  <Text style={{ color: UI.text, fontSize: 15, lineHeight: 23 }}>{`• ${item.en}`}</Text>
                  <Text style={{ color: UI.muted, fontSize: 13.5, lineHeight: 21, textAlign: 'right' }}>{item.ar}</Text>
                </View>
              ))}
            </Glass>
          </View>
        ) : null}

        {current.kind === 'check' && cs ? (
          <View style={{ marginTop: 6 }}>
            {cs.selfCheck.map((item, i) => (
              <Pressable key={i} onPress={() => setRevealed((prev) => ({ ...prev, [i]: !prev[i] }))} accessibilityRole="button" accessibilityLabel={`Self-check question ${i + 1}: ${item.q}`} accessibilityState={{ expanded: !!revealed[i] }} style={({ pressed }) => ({ opacity: pressed ? 0.88 : 1 })}>
                <Glass style={{ marginTop: 10, gap: 4 }}>
                  <Text style={{ color: UI.text, fontSize: 15.5, lineHeight: 23, fontWeight: '700' }}>{`${i + 1}. ${item.q}`}</Text>
                  <Text style={{ color: UI.muted, fontSize: 14, lineHeight: 22, textAlign: 'right' }}>{item.qAr}</Text>
                  {revealed[i] ? (
                    <View style={{ marginTop: 8, borderTopWidth: 1, borderTopColor: UI.line, paddingTop: 8 }}>
                      <Text style={{ color: UI.cyan, fontSize: 12, fontWeight: '800' }}>ANSWER</Text>
                      <Text style={{ color: UI.text, fontSize: 15, lineHeight: 23, marginTop: 3 }}>{item.a}</Text>
                      <Text style={{ color: UI.muted, fontSize: 13.5, lineHeight: 21, textAlign: 'right', marginTop: 3 }}>{item.aAr}</Text>
                    </View>
                  ) : (
                    <Text style={{ color: UI.cyan, fontSize: 12.5, marginTop: 6 }}>Tap to show the answer</Text>
                  )}
                </Glass>
              </Pressable>
            ))}
          </View>
        ) : null}

        {current.kind === 'section' && sec ? (
          <View style={{ marginTop: 6 }}>
            {sec.draft ? (
              <View style={{ flexDirection: 'row', marginTop: 6 }}>
                <View style={{ backgroundColor: COLORS.warningDim, borderColor: COLORS.warningBorder, borderWidth: 1, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 }}>
                  <Text style={{ color: COLORS.warning, fontSize: 11, fontWeight: '800' }}>DRAFT — needs clinician review</Text>
                </View>
              </View>
            ) : null}
            <Text style={{ color: UI.text, fontSize: 21, fontWeight: '800', marginTop: 4 }}>{sec.title}</Text>
            {sec.titleAr ? <Text style={{ color: UI.muted, fontSize: 14, textAlign: 'right', marginTop: 2 }}>{sec.titleAr}</Text> : null}
            <Text style={{ color: UI.text, fontSize: 16, lineHeight: 25, marginTop: 10 }}>{sec.bodyEn}</Text>
            <Text style={{ color: UI.muted, fontSize: 14, lineHeight: 23, textAlign: 'right', marginTop: 10 }}>{sec.bodyAr}</Text>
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
          <View style={{ marginTop: 6 }}>
            <Text style={{ color: UI.text, fontSize: 21, fontWeight: '800' }}>Summary & study sheet</Text>
            <Text style={{ color: UI.muted, fontSize: 13.5, textAlign: 'right', marginTop: 2 }}>الملخص وورقة المذاكرة</Text>
            {lesson.summary ? (
              <Glass style={{ marginTop: 10, gap: 6 }}>
                <Text style={{ color: UI.cyan, fontSize: 12, fontWeight: '800' }}>IN SHORT</Text>
                <Text style={{ color: UI.text, fontSize: 15, lineHeight: 23 }}>{lesson.summary}</Text>
                {lesson.subtitleAr ? <Text style={{ color: UI.muted, fontSize: 13.5, lineHeight: 21, textAlign: 'right' }}>{lesson.subtitleAr}</Text> : null}
              </Glass>
            ) : null}
            {objectives.length > 0 ? (
              <Glass style={{ marginTop: 12, gap: 6 }}>
                <Text style={{ color: UI.cyan, fontSize: 12, fontWeight: '800' }}>OBJECTIVES RECAP — CAN YOU DO THESE NOW?</Text>
                <Text style={{ color: UI.muted, fontSize: 12, textAlign: 'right' }}>مراجعة الأهداف — هل تستطيع فعل هذا الآن؟</Text>
                {objectives.map((objective, i) => (
                  <View key={i} style={{ flexDirection: 'row', gap: 8, marginTop: 2 }}>
                    <Ionicons name={completed ? 'checkmark-circle' : 'ellipse-outline'} size={18} color={completed ? COLORS.successBright : UI.muted} />
                    <View style={{ flex: 1 }}>
                      <Text style={{ color: UI.text, fontSize: 14.5, lineHeight: 21 }}>{objective.en}</Text>
                      {objective.ar ? <Text style={{ color: UI.muted, fontSize: 13, lineHeight: 20, textAlign: 'right' }}>{objective.ar}</Text> : null}
                    </View>
                  </View>
                ))}
              </Glass>
            ) : null}
            <AtAGlanceTable rows={atAGlance(lesson)} />
            <KeyPointsBox groups={keyPointGroups(lesson)} />
            <ClinicalPearlsBox lines={clinicalPearls(lesson)} />
            <RedFlagsBox lines={redFlags(lesson)} />
            <NumbersQuickRefBox lines={numbersQuickRef(lesson)} />
            <MnemonicsBox mnemonics={mnemonicsInLesson(lesson)} />
            <ReferencesBox references={lesson.references} evidenceLabel={lessonEvidence(lesson).label} />
            {lesson.quizSetId ? (
              <View style={{ marginTop: 14 }}><CTA label="Practice this lesson" icon="flash" onPress={() => nav?.navigate('QuizRunner', { setId: lesson.quizSetId })} /></View>
            ) : null}
          </View>
        ) : null}

        <View style={{ flexDirection: 'row', gap: 10, marginTop: 18 }}>
          {step > 0 ? <View style={{ flex: 1 }}><CTA label="Back" ghost icon="arrow-back" onPress={() => goTo(step - 1)} /></View> : null}
          {!last ? <View style={{ flex: 1 }}><CTA label={nextLabel ? `Next: ${nextLabel}` : 'Next'} trailing="arrow-forward" onPress={() => goTo(step + 1)} /></View> : null}
        </View>
        <Pressable
          testID="lesson-complete-toggle"
          accessibilityRole="button"
          accessibilityLabel={completed ? 'Mark lesson incomplete' : 'Mark lesson complete'}
          accessibilityState={{ checked: completed }}
          onPress={onToggle}
          style={({ pressed }) => ({ marginTop: 14, minHeight: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.85 : 1, backgroundColor: completed ? COLORS.success : whiteAlpha(0.08), borderWidth: 1, borderColor: completed ? COLORS.success : pressed ? COLORS.cyan : UI.line })}
        >
          <Text style={{ color: UI.text, fontSize: 15, fontWeight: '800' }}>{completed ? 'Completed — tap to undo' : 'Mark complete'}</Text>
        </Pressable>
        {completed ? <Text style={styles.completedNote}>Nice work — this lesson is marked complete.</Text> : null}
      </ScrollView>
    </Screen>
  );
}

const hb = { width: 44, height: 44, borderRadius: 14, backgroundColor: COLORS.glass2, borderWidth: 1, borderColor: UI.line, alignItems: 'center', justifyContent: 'center' } as const;

const styles = StyleSheet.create({
  column: { width: '100%', maxWidth: 760, alignSelf: 'center' },
  sectionCard: {
    marginBottom: SPACING.md,
  },
  subtitleAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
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
  retryButton: {
    marginTop: SPACING.md,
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
