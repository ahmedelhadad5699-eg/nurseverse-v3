// NurseVerse V3 — Level 13 content tests (Stage C).
import { LEVEL_13_CONTENT, LEVEL_13_QUIZZES } from './level-13';
import { LEVEL_13_LESSONS } from '../curriculum/level-13';
import { checkLevelContent } from './content-checks';

checkLevelContent({
  level: 13,
  lessons: LEVEL_13_CONTENT,
  quizzes: LEVEL_13_QUIZZES,
  index: LEVEL_13_LESSONS,
});
