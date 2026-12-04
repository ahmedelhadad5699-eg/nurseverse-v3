// NurseVerse V3 — Level 02 content tests (Stage C).
import { LEVEL_02_CONTENT, LEVEL_02_QUIZZES } from './level-02';
import { LEVEL_02_LESSONS } from '../curriculum/level-02';
import { checkLevelContent } from './content-checks';

checkLevelContent({
  level: 2,
  lessons: LEVEL_02_CONTENT,
  quizzes: LEVEL_02_QUIZZES,
  index: LEVEL_02_LESSONS,
});
