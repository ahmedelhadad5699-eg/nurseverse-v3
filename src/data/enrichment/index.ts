// Phase 13 enrichment index — merged into lessons in catalog.ts.
import type { EnrichmentMap } from './types';
import { LEVEL_01_ENRICHMENT } from './level-01';
import { LEVEL_03_ENRICHMENT } from './level-03';
import { LEVEL_04_ENRICHMENT } from './level-04';
import { LEVEL_05_ENRICHMENT } from './level-05';
import { LEVEL_13_ENRICHMENT } from './level-13';
import { LEVEL_14_ENRICHMENT } from './level-14';
import { LEVEL_15_ENRICHMENT } from './level-15';
import { LEVEL_16_ENRICHMENT } from './level-16';
import { LEVEL_17_ENRICHMENT } from './level-17';
import { LEVEL_18_ENRICHMENT } from './level-18';
import { LEGACY_ENRICHMENT } from './legacy';
import { EXTRA_SECTIONS } from './extra-sections';
import { PHASE14_DEEPENING } from './phase14-deepening';
import { PHASE15_DEEPENING } from './phase15-deepening';
import { PHASE19_DEEPENING } from './phase19-deepening';
import { PHASE20_DEEPENING } from './phase20-deepening';

const BASE_ENRICHMENT: EnrichmentMap = {
  ...LEVEL_01_ENRICHMENT,
  ...LEVEL_03_ENRICHMENT,
  ...LEVEL_04_ENRICHMENT,
  ...LEVEL_05_ENRICHMENT,
  ...LEVEL_13_ENRICHMENT,
  ...LEVEL_14_ENRICHMENT,
  ...LEVEL_15_ENRICHMENT,
  ...LEVEL_16_ENRICHMENT,
  ...LEVEL_17_ENRICHMENT,
  ...LEVEL_18_ENRICHMENT,
  ...LEGACY_ENRICHMENT,
};

// EXTRA_SECTIONS is spread last, merged per lesson id: every one of its ids
// already has an enrichment entry (case study, objectives, extraSection), so
// a plain spread would overwrite those and leave the lessons at 3 sections.
// Merging appends the new section while preserving the existing entry.
const WITH_EXTRA: EnrichmentMap = {
  ...BASE_ENRICHMENT,
  ...Object.fromEntries(
    Object.entries(EXTRA_SECTIONS).map(([id, extra]) => [
      id,
      {
        ...BASE_ENRICHMENT[id],
        extraSections: [
          ...(BASE_ENRICHMENT[id]?.extraSections ?? []),
          ...(extra.extraSections ?? []),
        ],
      },
    ]),
  ),
};

// Phase 14: deepen the 13 shortest specialty lessons, appending sections.
const WITH_PHASE14: EnrichmentMap = {
  ...WITH_EXTRA,
  ...Object.fromEntries(
    Object.entries(PHASE14_DEEPENING).map(([id, extra]) => [
      id,
      {
        ...WITH_EXTRA[id],
        extraSections: [
          ...(WITH_EXTRA[id]?.extraSections ?? []),
          ...(extra.extraSections ?? []),
        ],
      },
    ]),
  ),
};

// Phase 15: deepen the 12 shortest lessons catalog-wide, appending sections.
const WITH_PHASE15: EnrichmentMap = {
  ...WITH_PHASE14,
  ...Object.fromEntries(
    Object.entries(PHASE15_DEEPENING).map(([id, extra]) => [
      id,
      {
        ...WITH_PHASE14[id],
        extraSections: [
          ...(WITH_PHASE14[id]?.extraSections ?? []),
          ...(extra.extraSections ?? []),
        ],
      },
    ]),
  ),
};

// Phase 19: deepen the next 12 shortest lessons plus the 6 safety-critical
// thin lessons from the 2026-12-08 content audit, appending sections.
const WITH_PHASE19: EnrichmentMap = {
  ...WITH_PHASE15,
  ...Object.fromEntries(
    Object.entries(PHASE19_DEEPENING).map(([id, extra]) => [
      id,
      {
        ...WITH_PHASE15[id],
        extraSections: [
          ...(WITH_PHASE15[id]?.extraSections ?? []),
          ...(extra.extraSections ?? []),
        ],
      },
    ]),
  ),
};

// Phase 20: deepen the next 12 shortest lessons (374-379 EN words),
// appending sections. Delivered to learners via enrichment/apply.ts.
export const LESSON_ENRICHMENT: EnrichmentMap = {
  ...WITH_PHASE19,
  ...Object.fromEntries(
    Object.entries(PHASE20_DEEPENING).map(([id, extra]) => [
      id,
      {
        ...WITH_PHASE19[id],
        extraSections: [
          ...(WITH_PHASE19[id]?.extraSections ?? []),
          ...(extra.extraSections ?? []),
        ],
      },
    ]),
  ),
};
