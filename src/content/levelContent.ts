// Level content, fetched on demand.
//
// Every lesson and quiz set used to be compiled into the app bundle, so a
// student on mobile data downloaded the whole curriculum before seeing anything.
// The content now lives in one JSON file per level (built by
// scripts/build-content-json.mjs) and arrives when the student opens that level.
//
// Cache order: memory, then device storage, then network. A level already
// downloaded therefore keeps working offline, and a student moving between
// screens of the same level never downloads it twice.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import type { Lesson, QuizSet } from '../data/types';
import { CURRICULUM_LEVELS } from '../data/curriculum/levels';

export interface LevelContent {
  level: number;
  lessons: Lesson[];
  quizzes: QuizSet[];
}

/** Where the published app serves its content files from. */
const REMOTE_BASE = 'https://ahmedelhadad5699-eg.github.io/nurseverse-v3/content/';

export function contentBase(): string {
  // On web the app is served next to its content; on a device there is no
  // document to resolve against, so use the published address.
  return Platform.OS === 'web' ? './content/' : REMOTE_BASE;
}

export const LEVEL_NUMBERS: number[] = CURRICULUM_LEVELS.map((level) => level.number);

const storageKey = (level: number) => `nv.content.v1.level-${String(level).padStart(2, '0')}`;
const memory = new Map<number, LevelContent>();
const inflight = new Map<number, Promise<LevelContent>>();

function parseLevel(raw: string, level: number): LevelContent | null {
  try {
    const parsed = JSON.parse(raw) as LevelContent;
    if (parsed && parsed.level === level && Array.isArray(parsed.lessons) && Array.isArray(parsed.quizzes)) return parsed;
    return null;
  } catch {
    return null;
  }
}

async function fetchLevel(level: number): Promise<LevelContent> {
  const url = `${contentBase()}level-${String(level).padStart(2, '0')}.json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`content ${level}: HTTP ${res.status}`);
  const json = (await res.json()) as LevelContent;
  return json;
}

/** One level, cached. Safe to call repeatedly; concurrent calls share a request. */
export async function loadLevel(level: number): Promise<LevelContent> {
  const inMemory = memory.get(level);
  if (inMemory) return inMemory;

  const pending = inflight.get(level);
  if (pending) return pending;

  const task = (async () => {
    const stored = await AsyncStorage.getItem(storageKey(level)).catch(() => null);
    const cached = stored ? parseLevel(stored, level) : null;
    if (cached) {
      memory.set(level, cached);
      // Refresh in the background so a cached level does not stay stale, but a
      // student who is offline still gets the copy already on the device.
      void fetchLevel(level)
        .then((fresh) => {
          memory.set(level, fresh);
          return AsyncStorage.setItem(storageKey(level), JSON.stringify(fresh));
        })
        .catch(() => undefined);
      return cached;
    }
    const fresh = await fetchLevel(level);
    memory.set(level, fresh);
    await AsyncStorage.setItem(storageKey(level), JSON.stringify(fresh)).catch(() => undefined);
    return fresh;
  })();

  inflight.set(level, task);
  try {
    return await task;
  } finally {
    inflight.delete(level);
  }
}

/** Every level, a few at a time. Used by the screens that need the whole catalog. */
export async function loadAllLevels(concurrency = 4): Promise<LevelContent[]> {
  const out: LevelContent[] = [];
  let next = 0;
  async function worker() {
    while (next < LEVEL_NUMBERS.length) {
      const level = LEVEL_NUMBERS[next];
      next += 1;
      out.push(await loadLevel(level));
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, LEVEL_NUMBERS.length) }, worker));
  return out.sort((a, b) => a.level - b.level);
}

/** Drop everything held in memory (tests, and a hard refresh of the catalog). */
export function resetContentCache(): void {
  memory.clear();
  inflight.clear();
}
