// NurseVerse V3 — Level 06 content tests (Stage C).
import { LEVEL_06_CONTENT } from './level-06';
import { LEVEL_06_QUIZZES } from './quizzes-level-06';
import { LEVEL_06_LESSONS } from '../curriculum/level-06';
import { checkLevelContent } from './content-checks';

checkLevelContent({
  level: 6,
  lessons: LEVEL_06_CONTENT,
  quizzes: LEVEL_06_QUIZZES,
  index: LEVEL_06_LESSONS,
  // Phase 2: Arabic answer options authored for every question.
  requireArabicOptions: true,
});
