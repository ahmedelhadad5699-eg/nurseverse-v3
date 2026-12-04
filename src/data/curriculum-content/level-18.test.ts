// NurseVerse V3 — Level 18 content tests (Stage C).
import { LEVEL_18_CONTENT, LEVEL_18_QUIZZES } from './level-18';
import { LEVEL_18_LESSONS } from '../curriculum/level-18';
import { checkLevelContent } from './content-checks';

checkLevelContent({
  level: 18,
  lessons: LEVEL_18_CONTENT,
  quizzes: LEVEL_18_QUIZZES,
  index: LEVEL_18_LESSONS,
});
