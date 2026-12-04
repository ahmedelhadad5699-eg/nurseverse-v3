// NurseVerse V3 — Level 17 content tests (Stage C).
import { LEVEL_17_CONTENT, LEVEL_17_QUIZZES } from './level-17';
import { LEVEL_17_LESSONS } from '../curriculum/level-17';
import { checkLevelContent } from './content-checks';

checkLevelContent({
  level: 17,
  lessons: LEVEL_17_CONTENT,
  quizzes: LEVEL_17_QUIZZES,
  index: LEVEL_17_LESSONS,
});
