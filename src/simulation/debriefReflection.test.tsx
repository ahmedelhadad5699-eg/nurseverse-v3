/**
 * Pedagogy wiring: the debrief reflection saves into learner progress
 * (and AsyncStorage), and the Study Plan pedagogy card shows the real
 * mastery-gate gaps with working adaptive-focus actions.
 */
import React from 'react';
import { Text, TextInput } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
// @ts-expect-error — react-test-renderer has no bundled type declarations.
import TestRenderer from 'react-test-renderer';
import DebriefReflection from './DebriefReflection';
import StudyPlanPedagogyCard from '../screens/StudyPlanPedagogyCard';
import { ProgressProvider, useProgress } from '../state/ProgressContext';
import type { ProgressContextValue } from '../state/ProgressContext';
import { levelMasteryGates, currentMasteryGate } from '../engine/pedagogy';

type Node = {
  props: Record<string, unknown> & { children?: unknown };
  findAll: (predicate: (node: Node) => boolean) => Node[];
  findAllByType: (type: unknown) => Node[];
};

function allText(root: Node): string {
  const out: string[] = [];
  const walk = (value: unknown): void => {
    if (typeof value === 'string' || typeof value === 'number') out.push(String(value));
    else if (Array.isArray(value)) value.forEach(walk);
  };
  root.findAllByType(Text).forEach((node) => walk(node.props.children));
  return out.join(' ');
}

let captured: ProgressContextValue | null = null;
function Probe() {
  captured = useProgress();
  return null;
}

async function render(element: React.ReactElement) {
  let renderer: { root: Node; unmount: () => void } | null = null;
  await TestRenderer.act(async () => {
    renderer = TestRenderer.create(element);
  });
  await TestRenderer.act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  return renderer!;
}

describe('DebriefReflection', () => {
  beforeEach(async () => {
    captured = null;
    await AsyncStorage.clear();
  });

  it('saves a typed reflection into progress and AsyncStorage', async () => {
    const { root, unmount } = await render(
      <ProgressProvider>
        <Probe />
        <DebriefReflection scenarioId="sepsis" score={80} maxScore={100} outcome="stabilising" />
      </ProgressProvider>,
    );
    expect(allText(root)).toContain('Reflect before you retry');

    const inputs = root.findAllByType(TextInput);
    expect(inputs).toHaveLength(3);
    await TestRenderer.act(async () => {
      (inputs[2].props.onChangeText as (t: string) => void)('Take cultures before antibiotics');
    });
    const save = root.findAll((node) => node.props.accessibilityLabel === 'Save reflection')[0];
    expect(save.props.disabled).toBe(false);
    await TestRenderer.act(async () => {
      (save.props.onPress as () => void)();
    });
    await TestRenderer.act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(captured?.simulationReflections.sepsis?.[0].answers['next-time']).toBe(
      'Take cultures before antibiotics',
    );
    expect(allText(root)).toContain('Reflection saved');
    const raw = await AsyncStorage.getItem('@nurseverse/progress/v1');
    expect(raw).toContain('Take cultures before antibiotics');
    unmount();
  });

  it('shows weak-decision study plan with working lesson/quiz buttons and strengths', async () => {
    const navigate = jest.fn();
    const { root, unmount } = await render(
      <ProgressProvider>
        <DebriefReflection
          scenarioId="sepsis"
          score={19}
          maxScore={45}
          outcome="deteriorating"
          decisions={[
            {
              id: 'recognise',
              label: { en: 'Recognised sepsis', ar: 'تعرّف على الإنتان' },
              points: 15,
              maxPoints: 15,
            },
            {
              id: 'antibiotics',
              label: { en: 'Antibiotics on time', ar: 'المضادات في وقتها' },
              points: 0,
              maxPoints: 20,
            },
            {
              id: 'oxygen',
              label: { en: 'Oxygen', ar: 'الأكسجين' },
              points: 4,
              maxPoints: 10,
            },
          ]}
          navigation={{ navigate }}
        />
      </ProgressProvider>,
    );
    const text = allText(root);
    expect(text).toContain('Your study plan from this run');
    expect(text).toContain('خطة مذاكرتك من هذه المحاولة');
    expect(text).toContain('Strengths: Recognised sepsis (100%)');
    expect(text).toContain('Missed');
    expect(text).toContain('0/20 points');
    expect(text).toContain('Weak');
    expect(text).toContain('4/10 points');
    // Real catalog lesson for the weak sepsis decisions, EN + AR underneath.
    expect(text).toContain('Septic Shock: Early Recognition and the Sepsis Bundle');
    expect(text).toContain('الساعة الأولى تحدد');
    expect(text).toContain('and take its quiz, then re-run this scenario.');
    expect(text).toContain('Educational simulation only');

    const lessonButtons = root.findAll(
      (node) =>
        typeof node.props.accessibilityLabel === 'string' &&
        (node.props.accessibilityLabel as string).startsWith('Open lesson:'),
    );
    const quizButtons = root.findAll(
      (node) =>
        typeof node.props.accessibilityLabel === 'string' &&
        (node.props.accessibilityLabel as string).startsWith('Take quiz:'),
    );
    expect(lessonButtons.length).toBeGreaterThan(0);
    expect(quizButtons.length).toBeGreaterThan(0);
    await TestRenderer.act(async () => {
      (lessonButtons[0].props.onPress as () => void)();
    });
    expect(navigate).toHaveBeenCalledWith('LessonDetail', { lessonId: 'NV-L14-015' });
    await TestRenderer.act(async () => {
      (quizButtons[0].props.onPress as () => void)();
    });
    expect(navigate).toHaveBeenCalledWith('QuizRunner', { setId: 'quiz-NV-L14-015' });
    unmount();
  });

  it('shows the plan without dead buttons when navigation is absent, and no plan without decisions', async () => {
    const noNav = await render(
      <ProgressProvider>
        <DebriefReflection
          scenarioId="sepsis"
          score={0}
          maxScore={20}
          outcome="deteriorating"
          decisions={[
            {
              id: 'antibiotics',
              label: { en: 'Antibiotics on time', ar: 'المضادات في وقتها' },
              points: 0,
              maxPoints: 20,
            },
          ]}
        />
      </ProgressProvider>,
    );
    expect(allText(noNav.root)).toContain('Your study plan from this run');
    expect(
      noNav.root.findAll(
        (node) =>
          typeof node.props.accessibilityLabel === 'string' &&
          ((node.props.accessibilityLabel as string).startsWith('Open lesson:') ||
            (node.props.accessibilityLabel as string).startsWith('Take quiz:')),
      ),
    ).toHaveLength(0);
    noNav.unmount();

    const noDecisions = await render(
      <ProgressProvider>
        <DebriefReflection scenarioId="sepsis" score={80} maxScore={100} outcome="stabilising" />
      </ProgressProvider>,
    );
    expect(allText(noDecisions.root)).not.toContain('Your study plan from this run');
    expect(allText(noDecisions.root)).toContain('Reflect before you retry');
    noDecisions.unmount();
  });

  it('save stays disabled with no answers (no empty fake reflection)', async () => {
    const { root, unmount } = await render(
      <ProgressProvider>
        <DebriefReflection scenarioId="code-blue" score={40} maxScore={100} outcome="no-rosc" />
      </ProgressProvider>,
    );
    const save = root.findAll((node) => node.props.accessibilityLabel === 'Save reflection')[0];
    expect(save.props.disabled).toBe(true);
    unmount();
  });
});

describe('StudyPlanPedagogyCard', () => {
  it('shows gate gaps from real progress and fires adaptive actions', async () => {
    const gates = levelMasteryGates({
      lessons: Array.from({ length: 10 }, (_, i) => ({
        id: `L1-${i}`,
        level: 1,
        levelName: 'Foundations',
      })),
      quizSets: [
        { id: 'q1', level: 1 },
        { id: 'q2', level: 1 },
      ],
      completedLessonIds: ['L1-0', 'L1-1'],
      quizAttempts: [{ setId: 'q1', pct: 50 }],
      reviewItems: [{ setId: 'q1', dueDay: '2026-12-07' }],
      today: '2026-12-07',
    });
    const onReview = jest.fn();
    const onWeakestQuiz = jest.fn();
    const { root, unmount } = await render(
      <StudyPlanPedagogyCard
        data={{
          gate: currentMasteryGate(gates),
          readyLevels: 0,
          totalLevels: 1,
          dueReviewCount: 3,
          dueCardCount: 0,
          weakestQuiz: { setId: 'q1', title: 'Foundations quiz', pct: 50 },
        }}
        onReview={onReview}
        onFlashcards={jest.fn()}
        onWeakestQuiz={onWeakestQuiz}
      />,
    );
    const text = allText(root);
    expect(text).toContain('Mastery gate');
    expect(text).toContain('Level 1');
    expect(text).toContain('Building');
    expect(text).toContain('Advisory only');

    const reviewButton = root.findAll(
      (node) =>
        typeof node.props.accessibilityLabel === 'string' &&
        (node.props.accessibilityLabel as string).startsWith('Review 3 due questions'),
    )[0];
    await TestRenderer.act(async () => {
      (reviewButton.props.onPress as () => void)();
    });
    expect(onReview).toHaveBeenCalledTimes(1);
    unmount();
  });
});
