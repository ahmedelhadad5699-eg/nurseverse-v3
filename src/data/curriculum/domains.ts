// NurseVerse V3 — reusable content domains C01–C36.
// Names are verbatim from Master Command §4. A lesson's first domainId is
// its primary domain; further entries are secondary domains/tags.
import type { ContentDomain } from '../types';

export const CONTENT_DOMAINS: ContentDomain[] = [
  { id: 'C01', name: 'Professional Nursing Identity & Scope', description: 'What nursing is, professional roles, scope of practice and identity.' },
  { id: 'C02', name: 'Nursing Theory, Models & Clinical Judgment', description: 'Nursing theories, conceptual models and clinical judgment frameworks.' },
  { id: 'C03', name: 'Healthcare Systems, Law & Documentation', description: 'How healthcare is organised, legal duties, ethics and documentation.' },
  { id: 'C04', name: 'Anatomy & Physiology I', description: 'Cells, tissues and the integumentary, musculoskeletal and nervous systems.' },
  { id: 'C05', name: 'Anatomy & Physiology II', description: 'Cardiovascular, respiratory, renal, digestive, endocrine and reproductive systems.' },
  { id: 'C06', name: 'Microbiology & Pathogens', description: 'Bacteria, viruses, fungi, parasites and how pathogens cause disease.' },
  { id: 'C07', name: 'Infection Prevention & Control', description: 'Chain of infection, standard and transmission-based precautions, asepsis.' },
  { id: 'C08', name: 'Immunity, Vaccination & Host Defense', description: 'Innate and adaptive immunity, vaccines and host defence mechanisms.' },
  { id: 'C09', name: 'Health Assessment', description: 'Interview, inspection, palpation, percussion, auscultation and vital signs.' },
  { id: 'C10', name: 'Clinical Reasoning & Nursing Process', description: 'Assessment, diagnosis, planning, implementation, evaluation and reasoning.' },
  { id: 'C11', name: 'Fundamental Nursing Skills I', description: 'Core bedside skills: hygiene, mobility, comfort and basic procedures.' },
  { id: 'C12', name: 'Fundamental Nursing Skills II', description: 'Medication preparation, wound care, tubes, drains and specimen collection.' },
  { id: 'C13', name: 'Pharmacology Principles', description: 'Pharmacokinetics, pharmacodynamics, drug classes and adverse effects.' },
  { id: 'C14', name: 'Medication Administration & Safety', description: 'The rights of medication administration, calculations and error prevention.' },
  { id: 'C15', name: 'Nutrition, Hydration & Elimination', description: 'Nutrition across the lifespan, fluid balance, urinary and bowel elimination.' },
  { id: 'C16', name: 'Adult Health I: Cardiopulmonary', description: 'Cardiac and respiratory disorders in adults and their nursing care.' },
  { id: 'C17', name: 'Adult Health II: Neuro, Renal & Endocrine', description: 'Neurological, renal and endocrine disorders in adults.' },
  { id: 'C18', name: 'Adult Health III: GI, Hepatic & Musculoskeletal', description: 'Gastrointestinal, hepatic and musculoskeletal disorders in adults.' },
  { id: 'C19', name: 'Maternal & Reproductive Nursing', description: 'Pregnancy, labour, birth and postpartum nursing care.' },
  { id: 'C20', name: 'Newborn Nursing', description: 'Newborn assessment, adaptation to extrauterine life and neonatal care.' },
  { id: 'C21', name: 'Pediatric Nursing', description: 'Care of infants, children and adolescents and their families.' },
  { id: 'C22', name: 'Mental Health Nursing', description: 'Mental health disorders, therapeutic communication and psychiatric care.' },
  { id: 'C23', name: 'Community & Public Health Nursing', description: 'Population health, epidemiology, prevention and community care.' },
  { id: 'C24', name: 'Emergency & Critical Care Nursing', description: 'Triage, resuscitation, shock, trauma and intensive care nursing.' },
  { id: 'C25', name: 'Perioperative Nursing', description: 'Preoperative, intraoperative and postoperative nursing care.' },
  { id: 'C26', name: 'Oncology, Palliative & End-of-Life Care', description: 'Cancer care, symptom control, palliative and end-of-life nursing.' },
  { id: 'C27', name: 'Rehabilitation & Chronic Care', description: 'Rehabilitation, chronic disease management and long-term care.' },
  { id: 'C28', name: 'Leadership, Management & Delegation', description: 'Leading teams, managing care, delegation and supervision.' },
  { id: 'C29', name: 'Quality, Patient Safety & Improvement', description: 'Patient safety culture, incident reporting and quality improvement.' },
  { id: 'C30', name: 'Evidence-Based Practice & Research', description: 'Finding, appraising and applying research evidence in nursing.' },
  { id: 'C31', name: 'Nursing Informatics & Digital Health', description: 'Health information systems, documentation technology and telehealth.' },
  { id: 'C32', name: 'Nursing Education & Preceptorship', description: 'Teaching patients, students and colleagues; preceptorship and mentoring.' },
  { id: 'C33', name: 'Advanced & Global Nursing Practice', description: 'Advanced practice roles, global health and nursing across cultures.' },
  { id: 'C34', name: 'Clinical Skills Mastery Lab', description: 'Integrated hands-on skill practice and competency check-offs.' },
  { id: 'C35', name: 'Clinical Cases & Integrated Reasoning', description: 'Case-based integrated reasoning across systems and settings.' },
  { id: 'C36', name: 'Comprehensive Exam & OSCE Preparation', description: 'Comprehensive review, exam strategy and OSCE station preparation.' },
];

export const DOMAIN_IDS = new Set(CONTENT_DOMAINS.map((d) => d.id));

export function getDomainById(id: string): ContentDomain | undefined {
  return CONTENT_DOMAINS.find((d) => d.id === id);
}
