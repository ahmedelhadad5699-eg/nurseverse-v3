// NurseVerse V3 — Level 14 content tests (Stage C).
import { LEVEL_14_CONTENT, LEVEL_14_QUIZZES } from './level-14';
import { LEVEL_14_LESSONS } from '../curriculum/level-14';
import { checkLevelContent } from './content-checks';

checkLevelContent({
  level: 14,
  lessons: LEVEL_14_CONTENT,
  quizzes: LEVEL_14_QUIZZES,
  index: LEVEL_14_LESSONS,
});
