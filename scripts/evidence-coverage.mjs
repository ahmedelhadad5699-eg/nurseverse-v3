import { ALL_LESSONS, ALL_QUIZ_SETS } from '../src/data/catalog.ts';
import {
  coverage,
  coverageByLevel,
  lessonEvidence,
  questionEvidence,
} from '../src/content/evidenceMeta.ts';
import { SOURCES } from '../src/content/sources.ts';

const lessons = ALL_LESSONS;
const byId = new Map(lessons.map((l) => [l.id, l]));
const questions = ALL_QUIZ_SETS.flatMap((set) => {
  const lesson = byId.get(set.id.replace(/^quiz-/, ''));
  return (set.questions ?? []).map((q) => questionEvidence(q, lesson));
});
const lc = coverage(lessons.map(lessonEvidence));
const qc = coverage(questions);
console.log(`sources: ${SOURCES.length}`);
console.log(`lessons: ${lc.withSource}/${lc.total} (${lc.sourcePct}%)`);
console.log(`questions: ${qc.withSource}/${qc.total} (${qc.sourcePct}%)`);
console.log('level,total,withSource,pct');
for (const row of coverageByLevel(lessons))
  console.log(
    `L${String(row.level).padStart(2, '0')},${row.lessons},${row.lessonsWithSource},${row.pct}`,
  );
