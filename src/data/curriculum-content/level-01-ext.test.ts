// NurseVerse V3 — Level 01 extension content tests (lessons 006-030).
import { LEVEL_01_EXT_CONTENT, LEVEL_01_EXT_QUIZZES } from './level-01-ext';
import { LEVEL_01_LESSONS } from '../curriculum/level-01';
import { checkLevelContent } from './content-checks';

checkLevelContent({
  level: 1,
  lessons: LEVEL_01_EXT_CONTENT,
  quizzes: LEVEL_01_EXT_QUIZZES,
  index: LEVEL_01_LESSONS.slice(5),
});
