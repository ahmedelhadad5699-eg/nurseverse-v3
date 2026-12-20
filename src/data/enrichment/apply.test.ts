/**
 * Phase 20: enrichment must reach learners on every path — catalog,
 * native chunk loaders and (via the same loaders) generated web
 * chunks. Before this fix only catalog.ts merged the overlay, so
 * deepening sections never appeared in the lesson screen.
 */
import { applyEnrichment, applyEnrichmentToLesson } from './apply';
import { PHASE19_DEEPENING } from './phase19-deepening';
import { LOADERS } from '../../content/loaders';
import { ALL_LESSONS } from '../catalog';

describe('enrichment application (Phase 20)', () => {
  it('is idempotent: applying twice never duplicates a section', () => {
    const lesson = ALL_LESSONS.find((l) => l.id === 'NV-L10-003');
    expect(lesson).toBeDefined();
    const once = applyEnrichmentToLesson(lesson as NonNullable<typeof lesson>);
    const twice = applyEnrichmentToLesson(once);
    expect(twice.sections.map((s) => s.title)).toEqual(
      once.sections.map((s) => s.title),
    );
  });

  it('native loader bundle carries the Phase 19 deepening section', async () => {
    const bundle = await LOADERS[10]();
    const lesson = bundle.lessons.find((l) => l.id === 'NV-L10-003');
    expect(lesson).toBeDefined();
    const expectedTitle = PHASE19_DEEPENING['NV-L10-003'].extraSections?.[0].title;
    expect(lesson?.sections.map((s) => s.title)).toContain(expectedTitle);
    // Same merged shape as the catalog path.
    const catalogLesson = ALL_LESSONS.find((l) => l.id === 'NV-L10-003');
    expect(lesson?.sections.length).toBe(catalogLesson?.sections.length);
  });

  it('legacy loader bundle is enriched too', async () => {
    const bundle = await LOADERS[0]();
    expect(bundle.lessons.length).toBeGreaterThan(0);
    const enriched = applyEnrichment(bundle.lessons);
    // Already enriched by the loader: second application is a no-op
    // on section counts for every legacy lesson.
    enriched.forEach((lesson, i) => {
      expect(lesson.sections.length).toBe(bundle.lessons[i].sections.length);
    });
  });
});
