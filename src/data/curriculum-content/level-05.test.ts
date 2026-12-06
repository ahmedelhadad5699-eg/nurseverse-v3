// NurseVerse V3 — Level 05 content tests (Stage C).
import { LEVEL_05_CONTENT } from './level-05';
import { LEVEL_05_QUIZZES } from './quizzes-level-05';
import { LEVEL_05_LESSONS } from '../curriculum/level-05';
import { checkLevelContent } from './content-checks';

checkLevelContent({
  level: 5,
  lessons: LEVEL_05_CONTENT,
  quizzes: LEVEL_05_QUIZZES,
  index: LEVEL_05_LESSONS,
  // Phase 2: Arabic answer options authored for every question.
  requireArabicOptions: true,
});
