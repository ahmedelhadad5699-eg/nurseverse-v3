import type { CertificateDefinition } from '../engine/certificate';
import { CURRICULUM_LEVELS } from './curriculum/levels';
import type { CompletionDefinition } from '../certificates/completion';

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

/* ------------------------------------------------------------------ */
/* Certificates of completion (Phase 22)                               */
/*                                                                     */
/* Additive to the competency certificate above. One definition per    */
/* curriculum level plus the full program, derived from the locked     */
/* 18-level map so ids/titles can never drift from the curriculum.     */
/* Earned = every NV-Lxx-yyy lesson in scope marked complete; see      */
/* src/certificates/completion.ts for the honest, non-accredited rules.*/
/* ------------------------------------------------------------------ */
/** Arabic level titles, keyed by stable level id (display order changes, ids do not). */
const LEVEL_TITLE_AR: Record<string, string> = {
  L01: 'أساسيات التمريض والهوية المهنية',
  L02: 'تشريح الإنسان ووظائف الأعضاء والاتزان الداخلي',
  L03: 'علم الأحياء الدقيقة والوقاية من العدوى والمناعة',
  L04: 'التقييم الصحي والتفكير السريري',
  L05: 'أساسيات الممارسة التمريضية',
  L06: 'علم الأدوية وسلامة إعطاء الدواء',
  L07: 'التغذية والترطيب والإخراج',
  L08: 'تمريض صحة البالغين ١',
  L09: 'تمريض صحة البالغين ٢',
  L10: 'صحة الأم والوليد والصحة الإنجابية',
  L11: 'تمريض الأطفال والمراهقين',
  L12: 'الصحة النفسية والتمريض النفسي',
  L13: 'تمريض المجتمع والصحة العامة والسكان',
  L14: 'تمريض الطوارئ والإصابات والرعاية الحرجة',
  L15: 'التمريض حول الجراحة والأورام والرعاية التلطيفية والتأهيل',
  L16: 'القيادة والإدارة والجودة وسلامة المريض',
  L17: 'الممارسة المبنية على الأدلة والبحث والمعلوماتية والتعليم',
  L18: 'الممارسة التمريضية المتقدمة والعالمية والمهنية',
};

export const LEVEL_COMPLETION_DEFINITIONS: CompletionDefinition[] = CURRICULUM_LEVELS.map(
  (level) => ({
    id: `completion-${level.id}`,
    kind: 'level',
    level: level.number,
    levelId: level.id,
    title: `Level ${level.number} — ${level.title}`,
    titleAr: `المستوى ${level.number} — ${LEVEL_TITLE_AR[level.id] ?? level.title}`,
    version: '1.0',
  }),
);

export const PROGRAM_COMPLETION_DEFINITION: CompletionDefinition = {
  id: 'completion-program',
  kind: 'program',
  title: 'NurseVerse Full Curriculum (18 levels)',
  titleAr: 'منهج NurseVerse الكامل (١٨ مستوى)',
  version: '1.0',
};

export const COMPLETION_DEFINITIONS: CompletionDefinition[] = [
  ...LEVEL_COMPLETION_DEFINITIONS,
  PROGRAM_COMPLETION_DEFINITION,
];
