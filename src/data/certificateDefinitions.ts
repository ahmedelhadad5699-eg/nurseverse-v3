import type { CertificateDefinition } from '../engine/certificate';

/**
 * The requirement a NurseVerse certificate is judged against. It is deliberately
 * short and explicit: three competencies that must each reach "requirement met"
 * on recorded evidence, and an overall floor. Changing it means a new version,
 * because issued certificates keep the version they were judged against.
 *
 * Every id here must be a real CompetencyId from the competency engine. v1.0 named
 * 'patient-assessment', which no activity ever records (the engine's id is
 * 'assessment'), so the Foundations certificate could never be issued: the screen
 * read "patient-assessment is not part of this passport" no matter what a learner
 * did. v1.1 fixes the id; certificateDefinitions.test.ts now checks every
 * requirement against the engine's id list so this cannot recur.
 */
export const FOUNDATIONS_CERTIFICATE: CertificateDefinition = {
  id: 'cert-foundations',
  title: 'NurseVerse Foundations',
  version: '1.1',
  requirements: [
    { competencyId: 'assessment' as CertificateDefinition['requirements'][number]['competencyId'], minimum: 'competent' },
    { competencyId: 'patient-safety' as CertificateDefinition['requirements'][number]['competencyId'], minimum: 'competent' },
    { competencyId: 'medication-safety' as CertificateDefinition['requirements'][number]['competencyId'], minimum: 'competent' },
  ],
  minimumOverall: 70,
};

export const CERTIFICATE_DEFINITIONS: CertificateDefinition[] = [FOUNDATIONS_CERTIFICATE];
