// The lesson screen loads a lesson from the chunk its level names, so the level
// it looks up has to be the one the content is stored under.
//
// It used to read the level from the curriculum index, which numbers levels in
// teaching order, not by id. For a reordered level that number pointed at the
// wrong chunk, the lesson was not found there, and the screen showed the empty
// "indexed in the curriculum" page.
//
// This checks every lesson in the shipped content against the level the app
// would fetch for it.

import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { levelOfLesson } from './catalog-index';
import { CURRICULUM_LESSONS } from './curriculum';

const contentDir = join(__dirname, '..', '..', 'public', 'content');

function lessonsByChunk(): { level: number; ids: string[] }[] {
  return readdirSync(contentDir)
    .filter((file) => /^chunk-\d+\.json$/.test(file))
    .map((file) => {
      const level = Number(file.replace(/^chunk-/, '').replace(/\.json$/, ''));
      const parsed = JSON.parse(readFileSync(join(contentDir, file), 'utf8'));
      const lessons = Array.isArray(parsed) ? parsed : parsed.lessons;
      return { level, ids: lessons.map((lesson: { id: string }) => lesson.id) };
    });
}

describe('lesson content levels', () => {
  const chunks = lessonsByChunk();

  it('finds every content chunk', () => {
    expect(chunks.length).toBe(19);
  });

  it('has a content level for every curriculum lesson', () => {
    const missing = CURRICULUM_LESSONS.filter((lesson) => levelOfLesson(lesson.id) === undefined).map(
      (lesson) => lesson.id,
    );
    expect(missing).toEqual([]);
  });

  it('loads the lesson screen by the level the chunks use', () => {
    const screen = readFileSync(join(__dirname, '..', 'screens', 'LessonDetailScreen.tsx'), 'utf8');
    expect(screen).toContain('levelOfLesson(lessonId)');
    // Level 0 holds the legacy lessons, so the guard must not treat it as missing.
    expect(screen).toContain('level === undefined');
  });

  it('loads each lesson from the chunk that holds it', () => {
    const wrong: string[] = [];
    for (const chunk of chunks) {
      for (const id of chunk.ids) {
        const fetched = levelOfLesson(id);
        if (fetched !== chunk.level) wrong.push(`${id} lives in chunk ${chunk.level}, app fetches ${fetched}`);
      }
    }
    expect(wrong.slice(0, 10)).toEqual([]);
  });
});
