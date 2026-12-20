// Parity guard for the bundle-split light lesson index: every field the
// eager graph renders from lessonIndex.ts must match catalog-index.ts
// exactly (same order, same values), and the split-out summaries/statuses
// must match too. If content is regenerated, this fails until
// scripts/gen-content-index.gen.ts re-emits all three files. Also pins
// the extraction itself: no runtime module may import catalog-index
// (that would hoist the summary prose back into the entry bundle), and
// the curriculum metadata duplicate must stay out of the eager screens.
import { readFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';

import {
  DECK_INDEX as FULL_DECKS,
  LESSON_INDEX as FULL_LESSONS,
  LESSON_LEVEL as FULL_LESSON_LEVEL,
  QUIZ_INDEX as FULL_QUIZZES,
  QUIZ_LEVEL as FULL_QUIZ_LEVEL,
  TOTAL_LESSONS as FULL_TOTAL_LESSONS,
  TOTAL_QUESTIONS as FULL_TOTAL_QUESTIONS,
  TOTAL_QUIZ_SETS as FULL_TOTAL_QUIZ_SETS,
  TOTAL_SECTIONS as FULL_TOTAL_SECTIONS,
  lessonMeta as fullLessonMeta,
  levelOfLesson as fullLevelOfLesson,
  levelOfQuiz as fullLevelOfQuiz,
  quizMeta as fullQuizMeta,
} from './catalog-index';
import { CURRICULUM_LESSONS } from './curriculum';
import {
  DECK_INDEX,
  LESSON_INDEX,
  LESSON_LEVEL,
  QUIZ_INDEX,
  QUIZ_LEVEL,
  TOTAL_LESSONS,
  TOTAL_QUESTIONS,
  TOTAL_QUIZ_SETS,
  TOTAL_SECTIONS,
  lessonMeta,
  levelOfLesson,
  levelOfQuiz,
  quizMeta,
} from './lessonIndex';
import { LESSON_STATUSES, LESSON_SUMMARIES } from './lessonSummaries';

describe('lessonIndex parity with catalog-index', () => {
  it('covers all 751 lessons, in order, field for field (minus summary/status)', () => {
    expect(LESSON_INDEX).toHaveLength(751);
    expect(LESSON_INDEX).toHaveLength(FULL_LESSONS.length);
    FULL_LESSONS.forEach((full, i) => {
      const { summary, status, ...rest } = full;
      expect(LESSON_INDEX[i]).toEqual(rest);
      expect(LESSON_SUMMARIES[full.id] ?? '').toBe(summary ?? '');
      expect(LESSON_STATUSES[full.id] ?? '').toBe(status ?? '');
    });
    expect(Object.keys(LESSON_SUMMARIES)).toHaveLength(
      FULL_LESSONS.filter((l) => l.summary).length,
    );
    expect(Object.keys(LESSON_STATUSES)).toHaveLength(
      FULL_LESSONS.filter((l) => l.status).length,
    );
  });

  it('quiz index, deck index, chunk maps and totals are identical', () => {
    expect(QUIZ_INDEX).toEqual(FULL_QUIZZES);
    expect(DECK_INDEX).toEqual(FULL_DECKS);
    expect(LESSON_LEVEL).toEqual(FULL_LESSON_LEVEL);
    expect(QUIZ_LEVEL).toEqual(FULL_QUIZ_LEVEL);
    expect(TOTAL_LESSONS).toBe(FULL_TOTAL_LESSONS);
    expect(TOTAL_QUIZ_SETS).toBe(FULL_TOTAL_QUIZ_SETS);
    expect(TOTAL_QUESTIONS).toBe(FULL_TOTAL_QUESTIONS);
    expect(TOTAL_SECTIONS).toBe(FULL_TOTAL_SECTIONS);
  });

  it('lookups agree with the full index', () => {
    for (const lesson of FULL_LESSONS) {
      expect(lessonMeta(lesson.id)?.title).toBe(fullLessonMeta(lesson.id)?.title);
      expect(levelOfLesson(lesson.id)).toBe(fullLevelOfLesson(lesson.id));
    }
    for (const quiz of FULL_QUIZZES) {
      expect(quizMeta(quiz.id)?.title).toBe(fullQuizMeta(quiz.id)?.title);
      expect(levelOfQuiz(quiz.id)).toBe(fullLevelOfQuiz(quiz.id));
    }
    expect(lessonMeta('no-such-lesson')).toBeUndefined();
    expect(levelOfLesson('no-such-lesson')).toBeUndefined();
  });

  it('every curriculum lesson is openable through the light index (no draft-only rows)', () => {
    // LearningPathScreen no longer imports the 718-row curriculum
    // duplicate (~570 KB) to find draft lessons outside the index;
    // that is only safe while this holds.
    const ids = new Set(LESSON_INDEX.map((l) => l.id));
    expect(CURRICULUM_LESSONS.filter((l) => !ids.has(l.id))).toEqual([]);
  });
});

describe('bundle-split invariants', () => {
  const srcRoot = join(__dirname, '..');
  function runtimeFiles(dir: string, out: string[] = []): string[] {
    for (const entry of readdirSync(dir)) {
      const path = join(dir, entry);
      if (statSync(path).isDirectory()) runtimeFiles(path, out);
      else if (/\.tsx?$/.test(entry) && !/\.test\.tsx?$/.test(entry)) out.push(path);
    }
    return out;
  }

  it('no runtime module imports catalog-index (summary prose stays out of entry)', () => {
    const offenders = runtimeFiles(srcRoot)
      .filter((path) => !path.endsWith(join('data', 'catalog-index.ts')))
      .filter((path) =>
        /from\s+['"][^'"]*catalog-index['"]/.test(readFileSync(path, 'utf8')),
      )
      .map((path) => path.slice(srcRoot.length + 1));
    expect(offenders).toEqual([]);
  });

  it('lessonSummaries data is dynamically imported from exactly one loader', () => {
    const importers = runtimeFiles(srcRoot)
      .filter((path) => !path.endsWith(join('data', 'lessonSummaries.ts')))
      .filter((path) =>
        /(?:from|import\()\s*['"][^'"]*data\/lessonSummaries['"]/.test(
          readFileSync(path, 'utf8'),
        ),
      )
      .map((path) => path.slice(srcRoot.length + 1));
    expect(importers).toEqual([join('content', 'lessonSummaries.ts')]);
    const loader = readFileSync(join(srcRoot, 'content', 'lessonSummaries.ts'), 'utf8');
    expect(loader).toMatch(/import\(['"]\.\.\/data\/lessonSummaries['"]\)/);
  });

  it('eager Learn/LessonDetail screens do not statically import the curriculum duplicate', () => {
    for (const screen of ['LearningPathScreen.tsx', 'LessonDetailScreen.tsx', 'CurriculumScreen.tsx']) {
      const text = readFileSync(join(srcRoot, 'screens', screen), 'utf8');
      expect(text).not.toMatch(/from\s+['"]\.\.\/data\/curriculum['"]/);
    }
  });
});
