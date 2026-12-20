/**
 * NurseVerse V3 — Exam Courses (owner-ordered 2026-12-11).
 * Seven real structured courses (NCLEX-RN/PN, SCFHS, DHA, DOH, MOHAP,
 * Gulf Prometric): week-by-week modules resolving to real lessons and
 * quiz sets, on-device enrolment + module progress, honest disclaimer.
 * English first, Arabic underneath. Identity tokens only.
 */
import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import PageShell from '../ui/PageShell';
import Button from '../components/Button';
import { COLORS, FONT_SIZE, RADIUS, SPACING, TOUCH, cyanAlpha } from '../theme';
import {
  COURSE_BLUEPRINTS,
  COURSE_PATHWAYS,
  EXAM_COURSES,
  EXAM_COURSES_DISCLAIMER,
  courseLessonCount,
  coursePracticeTarget,
  courseProgressPct,
  courseReadinessPct,
  courseStudyHours,
  loadExamCourseProgress,
  moduleLessonProgress,
  moduleLessons,
  nextModule,
  saveExamCourseProgress,
  studyPlanWeeks,
} from '../examCourses/courses';
import { useProgress } from '../state/ProgressContext';
import type { ExamCourse, ExamCourseProgress } from '../examCourses/courses';

type Props = {
  navigation?: NativeStackScreenProps<RootStackParamList, 'ExamCourses'>['navigation'];
  route?: NativeStackScreenProps<RootStackParamList, 'ExamCourses'>['route'];
};

const Ar = ({ children }: { children: string }) => <Text style={styles.ar}>{children}</Text>;

export default function ExamCoursesScreen({ navigation }: Props) {
  const { completedLessonIds } = useProgress();
  const [progress, setProgress] = useState<ExamCourseProgress>({
    enrolledCourseId: null,
    completedModuleIds: [],
  });
  const [openId, setOpenId] = useState<string | null>(null);
  const [openModule, setOpenModule] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    loadExamCourseProgress().then((p) => {
      if (!alive) return;
      setProgress(p);
      setOpenId(p.enrolledCourseId ?? EXAM_COURSES[0].id);
    });
    return () => {
      alive = false;
    };
  }, []);

  const update = (next: ExamCourseProgress) => {
    setProgress(next);
    void saveExamCourseProgress(next);
  };

  const toggleModule = (moduleId: string) => {
    const done = progress.completedModuleIds.includes(moduleId);
    update({
      ...progress,
      completedModuleIds: done
        ? progress.completedModuleIds.filter((id) => id !== moduleId)
        : [...progress.completedModuleIds, moduleId],
    });
  };

  const enrolled = useMemo(
    () => EXAM_COURSES.find((c) => c.id === progress.enrolledCourseId) ?? null,
    [progress.enrolledCourseId],
  );

  const renderCourse = (course: ExamCourse) => {
    const open = openId === course.id;
    const pct = courseProgressPct(course, progress);
    const isEnrolled = progress.enrolledCourseId === course.id;
    return (
      <View key={course.id} style={[styles.card, isEnrolled && styles.cardEnrolled]}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ expanded: open }}
          accessibilityLabel={`${course.name}, ${course.weeksTotal} weeks`}
          onPress={() => setOpenId(open ? null : course.id)}
          style={styles.cardHead}
        >
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={styles.courseName}>{course.name}</Text>
            <Ar>{course.nameAr}</Ar>
            <Text style={styles.meta}>
              {course.region} · {course.weeksTotal} weeks · {course.modules.length} modules ·{' '}
              {courseLessonCount(course)} real lessons · {coursePracticeTarget(course)}{' '}
              practice-question target · ~{courseStudyHours(course)} study hours
            </Text>
            <Ar>{`${course.regionAr} · ${course.weeksTotal} أسبوعاً · ${course.modules.length} وحدات`}</Ar>
            {pct > 0 ? (
              <Text style={styles.pct}>
                {pct}% complete · اكتمل {pct}%
              </Text>
            ) : null}
            <View style={styles.barTrack}>
              <View style={[styles.barFill, { width: `${pct}%` }]} />
            </View>
            <Text style={styles.meta}>
              Readiness (real progress, not a pass prediction):{' '}
              {courseReadinessPct(course, progress, completedLessonIds)}% · الجاهزية من تقدمك
              الحقيقي
            </Text>
          </View>
          <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={22} color={COLORS.cyan} />
        </Pressable>

        {open ? (
          <View>
            <Text style={styles.body}>{course.about}</Text>
            <Ar>{course.aboutAr}</Ar>
            <Text style={styles.body}>{course.format}</Text>
            <Ar>{course.formatAr}</Ar>
            <Text style={styles.checkpoint}>Exam blueprint focus · تركيز مخطط الامتحان</Text>
            {(COURSE_BLUEPRINTS[course.id] ?? []).map((b) => (
              <View key={b.area}>
                <Text style={styles.objective}>
                  • {b.area} — {b.weight}
                </Text>
                <Ar>{b.areaAr}</Ar>
              </View>
            ))}
            <Text style={styles.checkpoint}>
              Application pathway — verify officially · مسار التقديم — تحقق رسمياً
            </Text>
            {(COURSE_PATHWAYS[course.id]?.steps ?? []).map((step, i) => (
              <View key={step}>
                <Text style={styles.objective}>
                  {i + 1}. {step}
                </Text>
                <Ar>{COURSE_PATHWAYS[course.id].stepsAr[i]}</Ar>
              </View>
            ))}
            {isEnrolled && progress.enrolledAt ? (
              <View>
                <Text style={styles.checkpoint}>Your dated study plan · خطتك بالتواريخ</Text>
                {studyPlanWeeks(course, progress.enrolledAt).map((w) => (
                  <Text key={w.week} style={styles.meta}>
                    Week {w.week} · from {w.startsOn}
                    {w.moduleTitles.length ? ` — ${w.moduleTitles.join(' + ')}` : ''}
                  </Text>
                ))}
              </View>
            ) : null}
            {nextModule(course, progress) ? (
              <Button
                label={`Continue: ${nextModule(course, progress)?.title}`}
                labelAr="كمّل من حيث وقفت"
                variant="primary"
                size="md"
                onPress={() => setOpenModule(nextModule(course, progress)?.id ?? null)}
              />
            ) : (
              <Text style={styles.checkpoint}>
                Course complete ✓ — keep mixed timed practice going. · الكورس اكتمل، كمّل تدريباً
                مختلطاً موقوتاً
              </Text>
            )}
            <View style={styles.row}>
              <Button
                label={isEnrolled ? 'Enrolled ✓' : 'Enrol in this course'}
                labelAr={isEnrolled ? 'مسجل ✓' : 'سجّل في الكورس ده'}
                variant={isEnrolled ? 'secondary' : 'primary'}
                size="md"
                onPress={() =>
                  update({
                    ...progress,
                    enrolledCourseId: course.id,
                    enrolledAt:
                      progress.enrolledCourseId === course.id
                        ? progress.enrolledAt
                        : new Date().toISOString(),
                  })
                }
              />
              {course.id.startsWith('nclex') ? (
                <Button
                  label="NCLEX diagnostic"
                  labelAr="الاختبار التشخيصي"
                  variant="ghost"
                  size="md"
                  onPress={() => navigation?.navigate('NclexDiagnostic')}
                />
              ) : null}
              <Button
                label="Exam centre"
                labelAr="مركز الامتحانات"
                variant="ghost"
                size="md"
                onPress={() => navigation?.navigate('Exam')}
              />
            </View>

            {course.modules.map((module, index) => {
              const lessons = moduleLessons(module);
              const done = progress.completedModuleIds.includes(module.id);
              const expanded = openModule === module.id;
              return (
                <View key={module.id} style={styles.module}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ expanded }}
                    accessibilityLabel={`${module.title}, ${module.weeks}`}
                    onPress={() => setOpenModule(expanded ? null : module.id)}
                    style={styles.moduleHead}
                  >
                    <Ionicons
                      name={done ? 'checkmark-circle' : 'ellipse-outline'}
                      size={22}
                      color={done ? COLORS.cyan : COLORS.muted}
                    />
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text style={styles.moduleTitle}>
                        {index + 1}. {module.title}
                      </Text>
                      <Ar>{module.titleAr}</Ar>
                      <Text style={styles.meta}>
                        {module.weeks} · {lessons.length} lessons (
                        {moduleLessonProgress(module, completedLessonIds).done} done) ·{' '}
                        {module.practiceTarget} practice-question target
                      </Text>
                    </View>
                    <Ionicons
                      name={expanded ? 'chevron-up' : 'chevron-down'}
                      size={20}
                      color={COLORS.cyan}
                    />
                  </Pressable>
                  {expanded ? (
                    <View style={styles.moduleBody}>
                      <Text style={styles.body}>{module.focus}</Text>
                      <Ar>{module.focusAr}</Ar>
                      {module.objectives.map((objective, i) => (
                        <View key={objective}>
                          <Text style={styles.objective}>• {objective}</Text>
                          <Ar>{module.objectivesAr[i]}</Ar>
                        </View>
                      ))}
                      <Text style={styles.checkpoint}>Checkpoint: {module.checkpoint}</Text>
                      <Ar>{`نقطة الفحص: ${module.checkpointAr}`}</Ar>
                      {lessons.map((lesson) => (
                        <View key={lesson.id} style={styles.lessonRow}>
                          <Pressable
                            accessibilityRole="button"
                            accessibilityLabel={`Open lesson ${lesson.title}`}
                            style={styles.lessonMain}
                            onPress={() =>
                              navigation?.navigate('LessonDetail', { lessonId: lesson.id })
                            }
                          >
                            <Ionicons
                              name={
                                completedLessonIds.has(lesson.id)
                                  ? 'checkmark-circle'
                                  : 'book-outline'
                              }
                              size={18}
                              color={COLORS.cyan}
                            />
                            <View style={{ flex: 1, minWidth: 0 }}>
                              <Text style={styles.lessonTitle} numberOfLines={2}>
                                {lesson.title}
                              </Text>
                              <Text style={styles.meta}>
                                {lesson.durationMin} min · {lesson.unit}
                              </Text>
                            </View>
                          </Pressable>
                          {lesson.quizSetId ? (
                            <Button
                              label="Quiz"
                              labelAr="اختبار"
                              variant="secondary"
                              size="sm"
                              onPress={() =>
                                navigation?.navigate('QuizRunner', {
                                  setId: lesson.quizSetId as string,
                                })
                              }
                            />
                          ) : null}
                        </View>
                      ))}
                      <View style={styles.row}>
                        <Button
                          label="Flashcards"
                          labelAr="بطاقات"
                          variant="ghost"
                          size="sm"
                          onPress={() =>
                            (
                              navigation as { navigate: (route: string) => void } | undefined
                            )?.navigate('Flashcards')
                          }
                        />
                        <Button
                          label="Drug reference"
                          labelAr="مرجع الأدوية"
                          variant="ghost"
                          size="sm"
                          onPress={() => navigation?.navigate('DrugReference')}
                        />
                        <Button
                          label="Diseases"
                          labelAr="الأمراض"
                          variant="ghost"
                          size="sm"
                          onPress={() => navigation?.navigate('Diseases')}
                        />
                        <Button
                          label="Simulations"
                          labelAr="محاكاة"
                          variant="ghost"
                          size="sm"
                          onPress={() => navigation?.navigate('SimulationLab')}
                        />
                        <Button
                          label="Clinical coach"
                          labelAr="المدرب السريري"
                          variant="ghost"
                          size="sm"
                          onPress={() => navigation?.navigate('ClinicalCoach')}
                        />
                      </View>
                      <Button
                        label={done ? 'Module complete ✓ — tap to undo' : 'Mark module complete'}
                        labelAr={done ? 'الوحدة مكتملة ✓ — دوس للتراجع' : 'علّم الوحدة كمكتملة'}
                        variant={done ? 'secondary' : 'primary'}
                        size="md"
                        onPress={() => toggleModule(module.id)}
                      />
                    </View>
                  ) : null}
                </View>
              );
            })}
          </View>
        ) : null}
      </View>
    );
  };

  return (
    <PageShell
      title="Exam Courses"
      subtitle="NCLEX-RN/PN · SCFHS · DHA · DOH · MOHAP · Gulf Prometric — real week-by-week courses"
      navigation={navigation}
      current="ExamCourses"
      back
      wide
    >
      {enrolled ? (
        <View style={styles.banner}>
          <Text style={styles.bannerText}>
            Your course: {enrolled.name} — {courseProgressPct(enrolled, progress)}% complete
          </Text>
          <Ar>{`كورسك: ${enrolled.nameAr} — اكتمل ${courseProgressPct(enrolled, progress)}%`}</Ar>
        </View>
      ) : null}
      {EXAM_COURSES.map(renderCourse)}
      <View style={styles.disclaimer}>
        <Text style={styles.body}>{EXAM_COURSES_DISCLAIMER.en}</Text>
        <Ar>{EXAM_COURSES_DISCLAIMER.ar}</Ar>
      </View>
    </PageShell>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: cyanAlpha(0.35),
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  cardEnrolled: { borderColor: COLORS.cyan },
  cardHead: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, minHeight: TOUCH.min },
  courseName: { color: COLORS.text, fontSize: FONT_SIZE.lg, fontWeight: '800' },
  ar: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: 2,
  },
  meta: { color: COLORS.muted, fontSize: FONT_SIZE.sm, marginTop: 4 },
  pct: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '700', marginTop: 4 },
  body: { color: COLORS.text, fontSize: FONT_SIZE.md, lineHeight: 22, marginTop: SPACING.sm },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginVertical: SPACING.md },
  module: {
    borderWidth: 1,
    borderColor: cyanAlpha(0.2),
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  moduleHead: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, minHeight: TOUCH.min },
  moduleTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700' },
  moduleBody: { marginTop: SPACING.xs },
  objective: { color: COLORS.text, fontSize: FONT_SIZE.md, marginTop: 6 },
  checkpoint: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    marginTop: SPACING.sm,
  },
  lessonRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, marginTop: SPACING.sm },
  lessonMain: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    minHeight: TOUCH.min,
  },
  lessonTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '600' },
  banner: {
    borderWidth: 1,
    borderColor: COLORS.cyan,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    backgroundColor: cyanAlpha(0.08),
  },
  bannerText: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '800' },
  disclaimer: { padding: SPACING.md, marginBottom: SPACING.lg },
  barTrack: {
    height: 8,
    borderRadius: RADIUS.sm,
    backgroundColor: cyanAlpha(0.15),
    marginTop: SPACING.sm,
    overflow: 'hidden',
  },
  barFill: { height: 8, borderRadius: RADIUS.sm, backgroundColor: COLORS.cyan },
});
