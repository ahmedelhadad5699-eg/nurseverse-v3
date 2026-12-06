// NurseVerse V3 — Level 12 content tests (Stage C).
import { LEVEL_12_CONTENT } from './level-12';
import { LEVEL_12_QUIZZES } from './quizzes-level-12';
import { LEVEL_12_LESSONS } from '../curriculum/level-12';
import { checkLevelContent } from './content-checks';

checkLevelContent({
  level: 12,
  lessons: LEVEL_12_CONTENT,
  quizzes: LEVEL_12_QUIZZES,
  index: LEVEL_12_LESSONS,
  // Phase 2: Arabic answer options authored for every question.
  requireArabicOptions: true,
});
