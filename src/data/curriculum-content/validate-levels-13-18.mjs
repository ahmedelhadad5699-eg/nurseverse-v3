#!/usr/bin/env node
// NurseVerse V3 — structural validation for the Stage C content of Levels 13–18.
//
// Compiles the level content files with the repo's TypeScript and runs the same
// integrity rules as the jest suites (curriculum-content/level-xx.test.ts):
// index coverage, four bilingual sections per lesson, standards phrasing,
// 12 four-option questions with exactly one answer, no duplicate ids or stems.
//
// Usage: node src/data/curriculum-content/validate-levels-13-18.mjs [--strict]
//   --strict  also require every level to be complete (count == index count)
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const LEVELS = [13, 14, 15, 16, 17, 18];
const strict = process.argv.includes('--strict');
const require = createRequire(import.meta.url);
const outDir = mkdtempSync(join(tmpdir(), 'nv3-content-'));

const sources = LEVELS.map((level) => `src/data/curriculum-content/level-${level}.ts`).filter(
  (path) => existsSync(path),
);
if (sources.length === 0) {
  console.error('No level content files found.');
  process.exit(1);
}

execFileSync(
  'npx',
  [
    'tsc',
    '--module', 'commonjs',
    '--target', 'es2020',
    '--moduleResolution', 'node',
    '--skipLibCheck',
    '--esModuleInterop',
    '--outDir', outDir,
    ...sources,
  ],
  { stdio: 'inherit' },
);

const problems = [];
const fail = (message) => problems.push(message);
const nonEmpty = (value) => typeof value === 'string' && value.trim().length > 0;

for (const level of LEVELS) {
  const file = join(outDir, 'curriculum-content', `level-${level}.js`);
  if (!existsSync(file)) continue;
  const module = require(file);
  const lessons = module[`LEVEL_${level}_CONTENT`];
  const quizzes = module[`LEVEL_${level}_QUIZZES`];
  const index = require(join(outDir, 'curriculum', `level-${level}.js`))[`LEVEL_${level}_LESSONS`];

  if (!Array.isArray(lessons) || !Array.isArray(quizzes)) {
    fail(`L${level}: content exports missing`);
    continue;
  }
  if (lessons.length !== quizzes.length) fail(`L${level}: ${lessons.length} lessons vs ${quizzes.length} quizzes`);

  const ids = new Set();
  const stems = new Set();
  const questionIds = new Set();
  const levelPositions = new Set();
  let questions = 0;

  for (const lesson of lessons) {
    const where = lesson.id;
    if (ids.has(lesson.id)) fail(`${where}: duplicate lesson id`);
    ids.add(lesson.id);
    const record = index.find((item) => item.id === lesson.id);
    if (!record) fail(`${where}: not in curriculum index`);
    else if (record.title !== lesson.title) fail(`${where}: title drifted from index`);
    if (lesson.status !== 'published') fail(`${where}: status ${lesson.status}`);
    if (!Array.isArray(lesson.sections) || lesson.sections.length !== 4) {
      fail(`${where}: ${lesson.sections?.length ?? 0} sections (want 4)`);
      continue;
    }
    if (!nonEmpty(lesson.subtitle) || lesson.subtitle.trim().length <= 10) fail(`${where}: EN subtitle too short`);
    if (!nonEmpty(lesson.subtitleAr) || lesson.subtitleAr.trim().length <= 10) fail(`${where}: AR subtitle too short`);
    for (const [position, section] of lesson.sections.entries()) {
      if (!nonEmpty(section.title) || section.title.trim().length <= 5) fail(`${where}: section ${position + 1} EN title too short`);
      if (!nonEmpty(section.titleAr) || section.titleAr.trim().length <= 5) fail(`${where}: section ${position + 1} AR title too short`);
      if (!nonEmpty(section.bodyEn) || section.bodyEn.length < 150) fail(`${where}: section ${position + 1} EN body too short`);
      if (!nonEmpty(section.bodyAr) || section.bodyAr.length < 100) fail(`${where}: section ${position + 1} AR body too short`);
      if (!Array.isArray(section.keyPoints) || section.keyPoints.length !== 3) fail(`${where}: section ${position + 1} key points`);
      if (!Array.isArray(section.keyPointsAr) || section.keyPointsAr.length !== 3) fail(`${where}: section ${position + 1} AR key points`);
    }
    if (!Array.isArray(lesson.references) || lesson.references.length === 0) fail(`${where}: no references`);
    else {
      for (const reference of lesson.references) {
        if (!/aligned to, not certified by/.test(reference)) fail(`${where}: reference phrasing`);
      }
    }
    const quiz = quizzes.find((item) => item.id === lesson.quizSetId);
    if (!quiz) {
      fail(`${where}: quiz set ${lesson.quizSetId} missing`);
      continue;
    }
    if (quiz.questions.length < 12) fail(`${where}: ${quiz.questions.length} questions`);
    const positions = new Set();
    for (const question of quiz.questions) {
      questions += 1;
      if (questionIds.has(question.id)) fail(`${where}: duplicate question id ${question.id}`);
      questionIds.add(question.id);
      const stem = question.question.trim().toLowerCase();
      if (stems.has(stem)) fail(`${where}: duplicate stem "${question.question.slice(0, 60)}"`);
      stems.add(stem);
      if (question.options.length !== 4) fail(`${question.id}: ${question.options.length} options`);
      if (question.optionsAr !== undefined) fail(`${question.id}: optionsAr must not be set (Level 1 parity)`);
      if (new Set(question.options.map((option) => option.trim())).size !== 4) fail(`${question.id}: duplicate options`);
      if (question.correctIndex < 0 || question.correctIndex > 3) fail(`${question.id}: correctIndex ${question.correctIndex}`);
      if (!nonEmpty(question.explanation) || question.explanation.length < 20) fail(`${question.id}: EN explanation`);
      if (!nonEmpty(question.explanationAr) || question.explanationAr.length < 15) fail(`${question.id}: AR explanation`);
      if (!nonEmpty(question.question) || question.question.trim().length <= 10) fail(`${question.id}: EN stem too short`);
      if (!nonEmpty(question.questionAr) || question.questionAr.trim().length <= 10) fail(`${question.id}: AR stem too short`);
      positions.add(question.correctIndex);
      levelPositions.add(question.correctIndex);
    }
  }
  if (lessons.length === index.length && levelPositions.size !== 4) fail(`L${level}: answer positions not varied`);
  levelPositions.clear();

  const complete = lessons.length === index.length;
  console.log(
    `L${level}: ${lessons.length}/${index.length} lessons, ${quizzes.length} quiz sets, ${questions} questions` +
      (complete ? ' — complete' : ' — INCOMPLETE'),
  );
  if (strict && !complete) fail(`L${level}: incomplete (${lessons.length}/${index.length})`);
}

rmSync(outDir, { recursive: true, force: true });

if (problems.length > 0) {
  console.error(`\n${problems.length} problem(s):`);
  for (const problem of problems.slice(0, 60)) console.error(` - ${problem}`);
  process.exit(1);
}
console.log('\nAll checked content passed.');
