// NurseVerse V3 — Level 04 content tests (Stage C).
import { LEVEL_04_CONTENT } from './level-04';
import { LEVEL_04_QUIZZES } from './quizzes-level-04';
import { LEVEL_04_LESSONS } from '../curriculum/level-04';
import { checkLevelContent } from './content-checks';

checkLevelContent({
  level: 4,
  lessons: LEVEL_04_CONTENT,
  quizzes: LEVEL_04_QUIZZES,
  index: LEVEL_04_LESSONS,
  // Phase 2: Arabic answer options authored for every question.
  requireArabicOptions: true,
});
