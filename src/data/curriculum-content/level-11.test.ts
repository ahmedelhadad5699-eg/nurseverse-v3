// NurseVerse V3 — Level 11 content tests (Stage C).
import { LEVEL_11_CONTENT } from './level-11';
import { LEVEL_11_QUIZZES } from './quizzes-level-11';
import { LEVEL_11_LESSONS } from '../curriculum/level-11';
import { checkLevelContent } from './content-checks';

checkLevelContent({
  level: 11,
  lessons: LEVEL_11_CONTENT,
  quizzes: LEVEL_11_QUIZZES,
  index: LEVEL_11_LESSONS,
  // Phase 2: Arabic answer options authored for every question.
  requireArabicOptions: true,
});
