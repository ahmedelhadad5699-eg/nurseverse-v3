import {
  atAGlance,
  clinicalPearls,
  keyPointGroups,
  mnemonicsInLesson,
  numbersQuickRef,
  readProgress,
  redFlags,
} from './lessonStudy';
import type { Lesson, LessonCase } from '../data/types';

const cs: LessonCase = {
  patient: 'Mr Adel, 64, day 1 after bowel surgery.',
  patientAr: 'السيد عادل، 64 سنة، اليوم الأول بعد جراحة الأمعاء.',
  vitals: [{ label: 'Temperature', labelAr: 'درجة الحرارة', value: '37.8 °C' }],
  reasoningEn: 'Watch for infection and bleeding.',
  reasoningAr: 'راقب العدوى والنزيف.',
  steps: [{ en: 'Assess the wound.', ar: 'قيّم الجرح.' }],
  mistakes: [{ en: 'Skipping hand hygiene.', ar: 'تخطي نظافة اليدين.' }],
  escalate: [
    { en: 'Temperature above 38.5 °C with rigors.', ar: 'حرارة أعلى من 38.5 مع رعشة.' },
    { en: 'Fresh bleeding soaking the dressing.', ar: 'نزيف جديد يبلل الضمادة.' },
  ],
  selfCheck: [{ q: 'First action?', qAr: 'أول إجراء؟', a: 'Assess.', aAr: 'قيّم.' }],
};

const lesson = (over: Partial<Lesson> = {}): Lesson => ({
  id: 'NV-L99-001',
  level: 9,
  levelName: 'Test Level',
  unit: 'Test Unit',
  title: 'Postoperative Wound Care',
  subtitle: 'Watching the wound',
  durationMin: 15,
  sections: [
    {
      title: 'What to assess',
      titleAr: 'ما يجب تقييمه',
      bodyEn:
        'Assess the wound at every observation round and compare it with the last entry. A spreading redness with new pain can mean infection, so escalate immediately when the patient also feels unwell. The cycle never really ends because each evaluation starts a new assessment.',
      bodyAr:
        'قيّم الجرح في كل جولة ملاحظة وقارنه بآخر تسجيل. الاحمرار المنتشر مع ألم جديد قد يعني عدوى، لذا صعّد فوراً عندما يشعر المريض أيضاً بالتوعك. الدورة لا تنتهي فعلاً لأن كل تقييم يبدأ تقييماً جديداً.',
      keyPoints: ['Always assess before you redress', 'Redness plus pain suggests infection'],
      keyPointsAr: ['قيّم دائماً قبل تغيير الضمادة', 'الاحمرار مع الألم يشير إلى عدوى'],
    },
    {
      title: 'Numbers that matter',
      titleAr: 'أرقام مهمة',
      bodyEn:
        'Drain output above 100 mL in one hour after surgery needs a prompt review by the surgical team. Record the volume and the colour every time you empty the drain.',
      bodyAr:
        'إخراج المصرف فوق 100 مل في ساعة واحدة بعد الجراحة يحتاج مراجعة سريعة من فريق الجراحة. سجّل الحجم واللون كلما فرّغت المصرف.',
      keyPoints: ['Report drain output above 100 mL in an hour'],
      keyPointsAr: ['أبلغ عن إخراج مصرف فوق 100 مل في الساعة'],
    },
  ],
  caseStudy: cs,
  ...over,
});

test('key points stay grouped by section with Arabic paired by index', () => {
  const groups = keyPointGroups(lesson());
  expect(groups).toHaveLength(2);
  expect(groups[0].title).toBe('What to assess');
  expect(groups[0].points[0]).toMatchObject({
    en: 'Always assess before you redress',
    ar: 'قيّم دائماً قبل تغيير الضمادة',
  });
});

test('pearls prefer action-flavoured key points and keep their Arabic', () => {
  const pearls = clinicalPearls(lesson());
  expect(pearls[0].en).toBe('Always assess before you redress');
  expect(pearls[0].ar).toBeTruthy();
  expect(pearls.length).toBeLessThanOrEqual(4);
});

test('written pearls and safety alerts win over derivation', () => {
  const l = lesson({ clinicalPearls: ['Written pearl'], safetyAlerts: ['Written alert'] });
  expect(clinicalPearls(l)).toEqual([{ en: 'Written pearl', origin: 'written' }]);
  expect(redFlags(l)).toEqual([{ en: 'Written alert', origin: 'written' }]);
});

test('red flags lead with the case escalate list, then urgency sentences', () => {
  const flags = redFlags(lesson());
  expect(flags[0]).toMatchObject({ en: 'Temperature above 38.5 °C with rigors.', origin: 'case' });
  expect(flags.some((flag) => flag.en.includes('escalate immediately'))).toBe(true);
  // Loose prose is not a red flag: "never really ends" must not appear.
  expect(flags.some((flag) => flag.en.includes('never really ends'))).toBe(false);
});

test('a lesson stating no urgency gets no red flags rather than filler', () => {
  const calm = lesson({
    caseStudy: undefined,
    sections: [
      {
        title: 'History',
        bodyEn: 'Nursing has a long history in many countries and cultures around the world today.',
        bodyAr: 'للتمريض تاريخ طويل في بلدان وثقافات كثيرة حول العالم اليوم.',
        keyPoints: ['Nursing is an old profession'],
      },
    ],
  });
  expect(redFlags(calm)).toEqual([]);
});

test('numbers quick-reference quotes the lesson verbatim, units included', () => {
  const numbers = numbersQuickRef(lesson());
  expect(numbers.length).toBeGreaterThan(0);
  const source = JSON.stringify(lesson());
  for (const line of numbers) {
    expect(source.includes(line.en)).toBe(true);
    expect(line.en).toMatch(/\d/);
  }
});

test('no derived line introduces a number the lesson does not already state', () => {
  const l = lesson();
  const source = JSON.stringify(l);
  const derived = [...clinicalPearls(l), ...redFlags(l), ...numbersQuickRef(l)];
  for (const line of derived) {
    for (const n of line.en.match(/\d+(?:\.\d+)?/g) ?? []) {
      expect(source.includes(n)).toBe(true);
    }
  }
});

test('at-a-glance is one row per section with its first key point', () => {
  const rows = atAGlance(lesson());
  expect(rows.map((row) => row.section)).toEqual(['What to assess', 'Numbers that matter']);
  expect(rows[1].point.en).toContain('100 mL');
});

test('mnemonics surface only when the lesson mentions them', () => {
  expect(mnemonicsInLesson(lesson())).toEqual([]);
  const sbar = lesson({ title: 'Handover with SBAR' });
  expect(mnemonicsInLesson(sbar).map((m) => m.abbr)).toEqual(['SBAR']);
});

test('FAST needs a stroke context, not just the word fast', () => {
  const walking = lesson({ title: 'Walking FAST after surgery' });
  expect(mnemonicsInLesson(walking).map((m) => m.abbr)).not.toContain('FAST');
  const stroke = lesson({ title: 'Stroke recognition with FAST' });
  expect(mnemonicsInLesson(stroke).map((m) => m.abbr)).toContain('FAST');
});

test('read progress is a bounded percentage', () => {
  expect(readProgress(0, 10)).toBe(0);
  expect(readProgress(5, 10)).toBe(50);
  expect(readProgress(12, 10)).toBe(100);
  expect(readProgress(3, 0)).toBe(0);
});
