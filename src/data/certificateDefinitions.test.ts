import { CERTIFICATE_DEFINITIONS } from './certificateDefinitions';
import { COMPETENCY_IDS } from '../engine/competency';

describe('certificate definitions', () => {
  it('only names competencies the engine can actually record evidence for', () => {
    const known = new Set<string>(COMPETENCY_IDS as readonly string[]);
    for (const definition of CERTIFICATE_DEFINITIONS) {
      for (const line of definition.requirements) {
        expect(known.has(line.competencyId as string)).toBe(true);
      }
    }
  });

  it('has a version, because issued certificates keep the version they were judged against', () => {
    for (const definition of CERTIFICATE_DEFINITIONS) {
      expect(definition.version).toMatch(/^\d+\.\d+$/);
    }
  });
});
