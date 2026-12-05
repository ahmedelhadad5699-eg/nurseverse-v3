// Content repository for the bundled/native build: chunks are `require`d from
// `loaders.ts`. The web build resolves `repository.web.ts` instead, which fetches
// the same chunks as JSON (see scripts/gen-content-json.gen.ts).
import { createRepository } from './repository-core';
import { LOADERS } from './loaders';

const repo = createRepository(LOADERS);

export type { LevelBundle } from './repository-core';

export const getLoadedLevel = repo.getLoadedLevel;
export const isLevelLoaded = repo.isLevelLoaded;
export const registerLevel = repo.registerLevel;
export const ensureLevel = repo.ensureLevel;
export const ensureLevels = repo.ensureLevels;
export const findLesson = repo.findLesson;
export const findQuizSet = repo.findQuizSet;
export const loadLesson = repo.loadLesson;
export const loadQuizSet = repo.loadQuizSet;
export const loadAllContent = repo.loadAllContent;
export const resetContentCache = repo.resetContentCache;
export const LEVEL_NUMBERS = repo.LEVEL_NUMBERS;

/** Chunk 0 holds the legacy hand-written content, outside the 18 levels. */
export const LEGACY_CHUNK = 0;
