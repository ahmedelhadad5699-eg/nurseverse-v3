// NurseVerse V3 — Level 16 content tests (Stage C).
import { LEVEL_16_CONTENT, LEVEL_16_QUIZZES } from './level-16';
import { LEVEL_16_LESSONS } from '../curriculum/level-16';
import { checkLevelContent } from './content-checks';

checkLevelContent({
  level: 16,
  lessons: LEVEL_16_CONTENT,
  quizzes: LEVEL_16_QUIZZES,
  index: LEVEL_16_LESSONS,
});
