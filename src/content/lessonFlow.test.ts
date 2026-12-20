import {
  CASE_BRIDGE,
  MAX_OBJECTIVES,
  MIN_OBJECTIVES,
  hasTeaching,
  lessonObjectives,
} from './lessonFlow';
import type { Lesson, LessonCase } from '../data/types';

const cs: LessonCase = {
  patient: 'Mrs Hana Saleh, 78, day 3 after a left hip replacement.',
  patientAr: 'السيدة هناء صالح، 78 سنة، اليوم الثالث بعد استبدال مفصل الورك الأيسر.',
  vitals: [{ label: 'Temperature', labelAr: 'درجة الحرارة', value: '37.4 °C' }],
  reasoningEn: 'She needs a bed bath with hip precautions.',
  reasoningAr: 'تحتاج حماماً على السرير مع احتياطات الورك.',
  steps: [{ en: 'Explain the procedure.', ar: 'اشرح الإجراء.' }],
  mistakes: [{ en: 'Bending the hip past 90 degrees.', ar: 'ثني الورك أكثر من 90 درجة.' }],
  escalate: [{ en: 'Temperature above 38 °C.', ar: 'حرارة أعلى من 38.' }],
  selfCheck: [
    {
      q: 'Why a bed bath?',
      qAr: 'لماذا حمام على السرير؟',
      a: 'Hip precautions.',
      aAr: 'احتياطات الورك.',
    },
  ],
} as LessonCase;

const lesson = (over: Partial<Lesson> = {}): Lesson => ({
  id: 'NV-L05-001',
  level: 1,
  levelName: 'Fundamentals of Nursing Practice',
  unit: 'Hygiene',
  title: 'Hygiene Care and Bed Bathing',
  subtitle: 'Personal hygiene as assessment',
  durationMin: 20,
  sections: [
    {
      title: 'What hygiene care is',
      titleAr: 'ما هي رعاية النظافة',
      bodyEn: 'Body.',
      bodyAr: 'جسم.',
      keyPoints: ['Hygiene is part of the assessment'],
      keyPointsAr: [],
    },
    {
      title: 'Why it matters',
      titleAr: 'لماذا يهم',
      bodyEn: 'Body.',
      bodyAr: 'جسم.',
      keyPoints: ['Infection prevention'],
      keyPointsAr: [],
    },
    {
      title: 'How to do it, in order',
      titleAr: 'كيف تفعلها بالترتيب',
      bodyEn: 'Body.',
      bodyAr: 'جسم.',
      keyPoints: ['Prepare first'],
      keyPointsAr: [],
    },
  ],
  caseStudy: cs,
  ...over,
});

test('written objectives are used when the lesson has them', () => {
  const l = lesson({
    learningObjectives: ['Explain hygiene care', 'Carry out a bed bath', 'Spot the risks'],
  });
  expect(lessonObjectives(l).map((o) => o.en)).toEqual([
    'Explain hygiene care',
    'Carry out a bed bath',
    'Spot the risks',
  ]);
});

test('objectives are derived from the lesson own sections when none are written', () => {
  const objectives = lessonObjectives(lesson());
  expect(objectives.length).toBeGreaterThanOrEqual(MIN_OBJECTIVES);
  expect(objectives.length).toBeLessThanOrEqual(MAX_OBJECTIVES);
  expect(objectives[0].en).toBe('Explain and apply: What hygiene care is');
  expect(objectives[0].ar).toBe('أن تشرح وتطبّق: ما هي رعاية النظافة');
  expect(objectives.some((o) => /patient like the one in this lesson/.test(o.en))).toBe(true);
});

test('a derived objective never introduces a number the lesson does not already state', () => {
  const objectives = lessonObjectives(lesson());
  for (const objective of objectives) {
    const numbers = objective.en.match(/\d+/g) ?? [];
    for (const n of numbers) {
      const source = JSON.stringify(lesson());
      expect(source.includes(n)).toBe(true);
    }
  }
});

test('a lesson with no sections still gets objectives, from its case', () => {
  const objectives = lessonObjectives(lesson({ sections: [] }));
  expect(objectives.length).toBeGreaterThanOrEqual(2);
  expect(hasTeaching(lesson({ sections: [] }))).toBe(false);
});

test('the bridge sentence exists in both languages and names the handover', () => {
  expect(CASE_BRIDGE.en).toMatch(/apply/i);
  expect(CASE_BRIDGE.ar.length).toBeGreaterThan(10);
});
