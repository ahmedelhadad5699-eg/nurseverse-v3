import { QUIZ_INDEX } from '../data/lessonIndex';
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
  moduleLessonProgress,
  moduleLessons,
  nextModule,
  studyPlanWeeks,
  uniqueCourseLessons,
} from './courses';

describe('exam courses (NCLEX + Gulf)', () => {
  it('ships NCLEX-RN, NCLEX-PN and five Gulf licensure courses', () => {
    expect(EXAM_COURSES.map((c) => c.id)).toEqual([
      'nclex-rn',
      'nclex-pn',
      'scfhs',
      'dha',
      'doh',
      'mohap',
      'gulf-prometric',
    ]);
  });

  it('every module resolves to at least 3 real lessons with real quizzes', () => {
    const quizIds = new Set(QUIZ_INDEX.map((q) => q.id));
    for (const course of EXAM_COURSES) {
      expect(course.modules.length).toBeGreaterThanOrEqual(8);
      for (const module of course.modules) {
        const lessons = moduleLessons(module);
        expect(lessons.length).toBeGreaterThanOrEqual(3);
        for (const lesson of lessons) {
          expect(lesson.title.length).toBeGreaterThan(0);
          if (lesson.quizSetId) expect(quizIds.has(lesson.quizSetId)).toBe(true);
        }
        expect(module.objectives).toHaveLength(module.objectivesAr.length);
        expect(module.practiceTarget).toBeGreaterThanOrEqual(50);
      }
      expect(courseLessonCount(course)).toBeGreaterThanOrEqual(40);
      expect(coursePracticeTarget(course)).toBeGreaterThanOrEqual(500);
    }
  });

  it('ids are unique and bilingual fields are present', () => {
    const ids = EXAM_COURSES.flatMap((c) => [c.id, ...c.modules.map((m) => m.id)]);
    expect(new Set(ids).size).toBe(ids.length);
    for (const course of EXAM_COURSES) {
      expect(course.nameAr).toMatch(/[؀-ۿ]/);
      expect(course.aboutAr).toMatch(/[؀-ۿ]/);
      for (const module of course.modules) {
        expect(module.titleAr).toMatch(/[؀-ۿ]/);
        expect(module.focusAr).toMatch(/[؀-ۿ]/);
      }
    }
  });

  it('makes no pass/licence/job guarantee and progress math is real', () => {
    const text = JSON.stringify(EXAM_COURSES);
    expect(text).not.toMatch(/guarantee(d|s)? (a |your )?(pass|licen[cs]e|job)/i);
    expect(EXAM_COURSES_DISCLAIMER.en).toMatch(/does not guarantee/);
    const course = EXAM_COURSES[0];
    expect(courseProgressPct(course, { enrolledCourseId: course.id, completedModuleIds: [] })).toBe(
      0,
    );
    expect(
      courseProgressPct(course, {
        enrolledCourseId: course.id,
        completedModuleIds: course.modules.map((m) => m.id),
      }),
    ).toBe(100);
  });
  it('every course has a pathway, blueprint and honest readiness/plan math', () => {
    for (const course of EXAM_COURSES) {
      expect(COURSE_PATHWAYS[course.id].steps.length).toBeGreaterThanOrEqual(4);
      expect(COURSE_PATHWAYS[course.id].steps).toHaveLength(
        COURSE_PATHWAYS[course.id].stepsAr.length,
      );
      expect(COURSE_BLUEPRINTS[course.id].length).toBeGreaterThanOrEqual(4);
      expect(courseStudyHours(course)).toBeGreaterThan(20);
      const unique = uniqueCourseLessons(course);
      expect(courseLessonCount(course)).toBe(unique.length);
      expect(nextModule(course, { enrolledCourseId: course.id, completedModuleIds: [] })?.id).toBe(
        course.modules[0].id,
      );
      expect(
        courseReadinessPct(
          course,
          { enrolledCourseId: course.id, completedModuleIds: [] },
          new Set(),
        ),
      ).toBe(0);
      const allDone = new Set(unique.map((l) => l.id));
      expect(
        courseReadinessPct(
          course,
          {
            enrolledCourseId: course.id,
            completedModuleIds: course.modules.map((m) => m.id),
          },
          allDone,
        ),
      ).toBe(100);
      const plan = studyPlanWeeks(course, '2026-12-14T00:00:00.000Z');
      expect(plan).toHaveLength(course.weeksTotal);
      expect(plan[0].startsOn).toBe('2026-12-14');
      expect(moduleLessonProgress(course.modules[0], allDone).done).toBe(
        moduleLessonProgress(course.modules[0], allDone).total,
      );
    }
  });
});
