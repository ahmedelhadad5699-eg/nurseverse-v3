// NurseVerse V3 — Level 03 content tests (Stage C).
import { LEVEL_03_CONTENT, LEVEL_03_QUIZZES } from './level-03';
import { LEVEL_03_LESSONS } from '../curriculum/level-03';
import { checkLevelContent } from './content-checks';

checkLevelContent({
  level: 3,
  lessons: LEVEL_03_CONTENT,
  quizzes: LEVEL_03_QUIZZES,
  index: LEVEL_03_LESSONS,
});
