// Lesson organisation upgrade: objectives header, lesson map with checklist
// and % read, study-sheet summary, and the Curriculum lesson finder.
import React from 'react';
// @ts-ignore — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import LessonDetailScreen from './LessonDetailScreen';
import CurriculumScreen from './CurriculumScreen';
import { ProgressProvider } from '../state/ProgressContext';
import { registerLevel } from '../content/repository';
import type { Lesson } from '../data/types';

type Node = { props: Record<string, any> };
type Renderer = {
  root: { findAll: (fn: (node: Node) => boolean) => Node[] };
  toJSON: () => unknown;
  unmount: () => void;
};

const fixture: Lesson = {
  id: 'test-lesson-org',
  level: 9,
  levelName: 'Test Level',
  unit: 'Test Unit',
  title: 'Postoperative Wound Care',
  subtitle: 'Watching the wound',
  subtitleAr: 'مراقبة الجرح',
  durationMin: 15,
  difficulty: 'intermediate',
  summary: 'Wound assessment after surgery, in short.',
  learningObjectives: ['Assess a surgical wound', 'Spot infection early', 'Escalate bleeding'],
  references: ['Aligned to WHO guidance on wound care — aligned to, not certified by WHO'],
  quizSetId: 'quiz-test-lesson-org',
  sections: [
    {
      title: 'What to assess',
      titleAr: 'ما يجب تقييمه',
      bodyEn:
        'Assess the wound at every observation round and compare it with the last entry. A spreading redness with new pain can mean infection, so escalate immediately when the patient also feels unwell.',
      bodyAr:
        'قيّم الجرح في كل جولة ملاحظة وقارنه بآخر تسجيل. الاحمرار المنتشر مع ألم جديد قد يعني عدوى، لذا صعّد فوراً عندما يشعر المريض أيضاً بالتوعك.',
      keyPoints: [
        'Always assess before you redress',
        'Report drain output above 100 mL in an hour',
      ],
      keyPointsAr: ['قيّم دائماً قبل تغيير الضمادة', 'أبلغ عن إخراج مصرف فوق 100 مل في الساعة'],
    },
    {
      title: 'Hand hygiene first',
      titleAr: 'نظافة اليدين أولاً',
      bodyEn:
        'Clean hands before and after every dressing change protect the wound from new organisms.',
      bodyAr: 'نظافة اليدين قبل وبعد كل تغيير ضمادة تحمي الجرح من ميكروبات جديدة.',
      keyPoints: ['Clean hands before touching the dressing'],
      keyPointsAr: ['نظّف يديك قبل لمس الضمادة'],
    },
  ],
  caseStudy: {
    patient: 'Mr Adel, 64, day 1 after bowel surgery.',
    patientAr: 'السيد عادل، 64 سنة، اليوم الأول بعد جراحة الأمعاء.',
    vitals: [{ label: 'Temperature', labelAr: 'درجة الحرارة', value: '37.8 °C' }],
    reasoningEn: 'Watch for infection and bleeding.',
    reasoningAr: 'راقب العدوى والنزيف.',
    steps: [{ en: 'Assess the wound.', ar: 'قيّم الجرح.' }],
    mistakes: [{ en: 'Skipping hand hygiene.', ar: 'تخطي نظافة اليدين.' }],
    escalate: [{ en: 'Fresh bleeding soaking the dressing.', ar: 'نزيف جديد يبلل الضمادة.' }],
    selfCheck: [{ q: 'First action?', qAr: 'أول إجراء؟', a: 'Assess.', aAr: 'قيّم.' }],
  },
};

function pressByLabel(renderer: Renderer, label: string) {
  const node = renderer.root
    .findAll((n) => n.props.accessibilityLabel === label && typeof n.props.onPress === 'function')
    .at(0);
  expect(node).toBeTruthy();
  TestRenderer.act(() => node?.props.onPress());
}

function textOf(renderer: Renderer): string {
  return JSON.stringify(renderer.toJSON());
}

describe('LessonDetailScreen organisation', () => {
  it('shows objectives, lesson map with % read, and a study-sheet summary', () => {
    registerLevel(99, { lessons: [fixture], quizzes: [] });
    let renderer: Renderer | undefined;
    TestRenderer.act(() => {
      renderer = TestRenderer.create(
        <ProgressProvider>
          <LessonDetailScreen
            navigation={{ navigate: jest.fn(), goBack: jest.fn() } as never}
            route={{ params: { lessonId: fixture.id } } as never}
          />
        </ProgressProvider>,
      ) as Renderer;
    });
    const r = renderer as Renderer;
    let text = textOf(r);
    expect(text).toContain('LEARNING OBJECTIVES');
    expect(text).toContain('Assess a surgical wound');
    expect(text).toContain('LESSON MAP');
    expect(text).toContain('% read');
    expect(text).toContain('KEY POINTS');
    // Arabic key point paired inside the section, not dumped at the end.
    expect(text).toContain('قيّم دائماً قبل تغيير الضمادة');

    pressByLabel(r, 'Go to Summary & study sheet');
    text = textOf(r);
    expect(text).toContain('Summary & study sheet');
    expect(text).toContain('OBJECTIVES RECAP');
    expect(text).toContain('LESSON AT A GLANCE');
    expect(text).toContain('CLINICAL PEARLS');
    expect(text).toContain('RED FLAGS — ESCALATE');
    expect(text).toContain('Fresh bleeding soaking the dressing.');
    expect(text).toContain('NUMBERS IN THIS LESSON');
    expect(text).toContain('100 mL');
    // References keep the honest label.
    expect(text).toContain('not certified by WHO');
    expect(text).toContain('Not clinically approved');
    expect(text).toContain('clinician review is still pending');
    r.unmount();
  });
});

describe('CurriculumScreen lesson finder', () => {
  it('searches and filters the 751 openable lessons and opens a result', async () => {
    const navigate = jest.fn();
    let renderer: Renderer | undefined;
    await TestRenderer.act(async () => {
      renderer = TestRenderer.create(
        <CurriculumScreen navigation={{ navigate, goBack: jest.fn() } as never} />,
      ) as Renderer;
    });
    const r = renderer as Renderer;
    let text = textOf(r);
    expect(text).toContain('Find a lesson');
    expect(text).toContain(
      '751 openable lessons: 718 curriculum across 18 levels + 33 legacy/specialty',
    );
    expect(text).toContain('All systems');
    expect(text).toContain('751 lessons found');

    const input = r.root
      .findAll((n) => n.props.accessibilityLabel === 'Search lessons by topic or keyword')
      .at(0);
    expect(input).toBeTruthy();
    TestRenderer.act(() => input?.props.onChangeText('hygiene'));
    text = textOf(r);
    expect(text).toContain('Hygiene Care and Bed Bathing');
    expect(text).not.toContain('751 lessons found');

    const row = r.root
      .findAll(
        (n) =>
          typeof n.props.accessibilityLabel === 'string' &&
          n.props.accessibilityLabel.startsWith('Open lesson Hygiene Care and Bed Bathing'),
      )
      .at(0);
    expect(row).toBeTruthy();
    TestRenderer.act(() => row?.props.onPress());
    expect(navigate).toHaveBeenCalledWith('LessonDetail', { lessonId: 'NV-L05-001' });
    r.unmount();
  });
});
