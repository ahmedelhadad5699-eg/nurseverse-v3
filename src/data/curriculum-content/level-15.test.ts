// NurseVerse V3 — Level 15 content tests (Stage C).
import { LEVEL_15_CONTENT, LEVEL_15_QUIZZES } from './level-15';
import { LEVEL_15_LESSONS } from '../curriculum/level-15';
import { checkLevelContent } from './content-checks';

checkLevelContent({
  level: 15,
  lessons: LEVEL_15_CONTENT,
  quizzes: LEVEL_15_QUIZZES,
  index: LEVEL_15_LESSONS,
});
