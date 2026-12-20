// Static chunk loaders for the native/bundled build. Each loader `require`s the
// heavy curriculum modules so Metro can resolve them; the web build does NOT use
// this file (see `repository.web.ts`, which fetches the same chunks as JSON).
import type { LevelBundle } from './repository-core';
import { applyEnrichment } from '../data/enrichment/apply';

/**
 * One loader per chunk. 0 is the legacy hand-written content, 1..18 are the
 * curriculum levels. Each returns that chunk's lessons and quiz sets.
 */
export const LOADERS: Record<number, () => Promise<LevelBundle>> = {
  0: async () => {
    const mod = require('../data/legacy-bundle');
    const bundle = mod.legacyBundle();
    return { lessons: applyEnrichment(bundle.lessons), quizzes: bundle.quizzes };
  },
  1: async () => {
    const [content, quizzes, ext] = await Promise.all([
      require('../data/curriculum-content/level-01'),
      require('../data/curriculum-content/quizzes-level-01'),
      require('../data/curriculum-content/level-01-ext'),
    ]);
    return {
      lessons: applyEnrichment([...content.LEVEL_01_CONTENT_WAVE1, ...ext.LEVEL_01_EXT_CONTENT]),
      quizzes: [...quizzes.LEVEL_01_QUIZZES_WAVE1, ...ext.LEVEL_01_EXT_QUIZZES],
    };
  },
  2: async () => {
    const mod = require('../data/curriculum-content/level-02');
    return { lessons: applyEnrichment(mod.LEVEL_02_CONTENT), quizzes: mod.LEVEL_02_QUIZZES };
  },
  3: async () => {
    const mod = require('../data/curriculum-content/level-03');
    return { lessons: applyEnrichment(mod.LEVEL_03_CONTENT), quizzes: mod.LEVEL_03_QUIZZES };
  },
  4: async () => {
    const [content, quizzes] = await Promise.all([
      require('../data/curriculum-content/level-04'),
      require('../data/curriculum-content/quizzes-level-04'),
    ]);
    return {
      lessons: applyEnrichment(content.LEVEL_04_CONTENT),
      quizzes: quizzes.LEVEL_04_QUIZZES,
    };
  },
  5: async () => {
    const [content, quizzes] = await Promise.all([
      require('../data/curriculum-content/level-05'),
      require('../data/curriculum-content/quizzes-level-05'),
    ]);
    return {
      lessons: applyEnrichment(content.LEVEL_05_CONTENT),
      quizzes: quizzes.LEVEL_05_QUIZZES,
    };
  },
  6: async () => {
    const [content, quizzes] = await Promise.all([
      require('../data/curriculum-content/level-06'),
      require('../data/curriculum-content/quizzes-level-06'),
    ]);
    return {
      lessons: applyEnrichment(content.LEVEL_06_CONTENT),
      quizzes: quizzes.LEVEL_06_QUIZZES,
    };
  },
  7: async () => {
    const [content, quizzes] = await Promise.all([
      require('../data/curriculum-content/level-07'),
      require('../data/curriculum-content/quizzes-level-07'),
    ]);
    return {
      lessons: applyEnrichment(content.LEVEL_07_CONTENT),
      quizzes: quizzes.LEVEL_07_QUIZZES,
    };
  },
  8: async () => {
    const [content, quizzes] = await Promise.all([
      require('../data/curriculum-content/level-08'),
      require('../data/curriculum-content/quizzes-level-08'),
    ]);
    return {
      lessons: applyEnrichment(content.LEVEL_08_CONTENT),
      quizzes: quizzes.LEVEL_08_QUIZZES,
    };
  },
  9: async () => {
    const [content, quizzes] = await Promise.all([
      require('../data/curriculum-content/level-09'),
      require('../data/curriculum-content/quizzes-level-09'),
    ]);
    return {
      lessons: applyEnrichment(content.LEVEL_09_CONTENT),
      quizzes: quizzes.LEVEL_09_QUIZZES,
    };
  },
  10: async () => {
    const [content, quizzes] = await Promise.all([
      require('../data/curriculum-content/level-10'),
      require('../data/curriculum-content/quizzes-level-10'),
    ]);
    return {
      lessons: applyEnrichment(content.LEVEL_10_CONTENT),
      quizzes: quizzes.LEVEL_10_QUIZZES,
    };
  },
  11: async () => {
    const [content, quizzes] = await Promise.all([
      require('../data/curriculum-content/level-11'),
      require('../data/curriculum-content/quizzes-level-11'),
    ]);
    return {
      lessons: applyEnrichment(content.LEVEL_11_CONTENT),
      quizzes: quizzes.LEVEL_11_QUIZZES,
    };
  },
  12: async () => {
    const [content, quizzes] = await Promise.all([
      require('../data/curriculum-content/level-12'),
      require('../data/curriculum-content/quizzes-level-12'),
    ]);
    return {
      lessons: applyEnrichment(content.LEVEL_12_CONTENT),
      quizzes: quizzes.LEVEL_12_QUIZZES,
    };
  },
  13: async () => {
    const mod = require('../data/curriculum-content/level-13');
    return { lessons: applyEnrichment(mod.LEVEL_13_CONTENT), quizzes: mod.LEVEL_13_QUIZZES };
  },
  14: async () => {
    const mod = require('../data/curriculum-content/level-14');
    return { lessons: applyEnrichment(mod.LEVEL_14_CONTENT), quizzes: mod.LEVEL_14_QUIZZES };
  },
  15: async () => {
    const mod = require('../data/curriculum-content/level-15');
    return { lessons: applyEnrichment(mod.LEVEL_15_CONTENT), quizzes: mod.LEVEL_15_QUIZZES };
  },
  16: async () => {
    const mod = require('../data/curriculum-content/level-16');
    return { lessons: applyEnrichment(mod.LEVEL_16_CONTENT), quizzes: mod.LEVEL_16_QUIZZES };
  },
  17: async () => {
    const mod = require('../data/curriculum-content/level-17');
    return { lessons: applyEnrichment(mod.LEVEL_17_CONTENT), quizzes: mod.LEVEL_17_QUIZZES };
  },
  18: async () => {
    const mod = require('../data/curriculum-content/level-18');
    return { lessons: applyEnrichment(mod.LEVEL_18_CONTENT), quizzes: mod.LEVEL_18_QUIZZES };
  },
};

/** Every curriculum level that has a loader (1..18). */
export const LEVEL_NUMBERS = Object.keys(LOADERS)
  .map(Number)
  .filter((level) => level > 0)
  .sort((a, b) => a - b);
