import type { CertificateDefinition } from '../engine/certificate';

/**
 * The requirement a NurseVerse certificate is judged against. It is deliberately
 * short and explicit: three competencies that must each reach "requirement met"
 * on recorded evidence, and an overall floor. Changing it means a new version,
 * because issued certificates keep the version they were judged against.
 */
export const FOUNDATIONS_CERTIFICATE: CertificateDefinition = {
  id: 'cert-foundations',
  title: 'NurseVerse Foundations',
  version: '1.0',
  requirements: [
    { competencyId: 'patient-assessment' as CertificateDefinition['requirements'][number]['competencyId'], minimum: 'competent' },
    { competencyId: 'patient-safety' as CertificateDefinition['requirements'][number]['competencyId'], minimum: 'competent' },
    { competencyId: 'medication-safety' as CertificateDefinition['requirements'][number]['competencyId'], minimum: 'competent' },
  ],
  minimumOverall: 70,
};

export const CERTIFICATE_DEFINITIONS: CertificateDefinition[] = [FOUNDATIONS_CERTIFICATE];
