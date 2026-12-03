// NurseVerse V3 — the 18 curriculum levels.
// Titles and lesson counts are verbatim from Master Command §3.
//
// ⚠️ DISCREPANCY IN THE MASTER COMMAND (found 2026-12-03, verified by
// parsing the §3 table): the document's text says "718 lessons" and its
// TOTAL row says 718, but its own per-level numbers add up to 680
// (28+30+34+40+42+40+40+42+42+40+38+38+38+44+38+38+34+34 = 680).
// The index below follows the per-level table exactly (680) because the
// per-level counts are the verifiable figures, and §3 itself says "Do not
// change the total without an explicit product decision". The missing 38
// lessons need a product decision from أحمد: either correct the total to
// 680, or say where 38 more lessons belong to reach 718. Do NOT silently
// add lessons or silently rewrite the total.
import type { CurriculumLevel } from '../types';

export const CURRICULUM_LEVELS: CurriculumLevel[] = [
  { id: 'L01', number: 1, title: 'Nursing Foundations & Professional Identity', lessonCount: 28 },
  { id: 'L02', number: 2, title: 'Human Anatomy, Physiology & Homeostasis', lessonCount: 30 },
  { id: 'L03', number: 3, title: 'Microbiology, Infection Prevention & Immunology', lessonCount: 34 },
  { id: 'L04', number: 4, title: 'Health Assessment & Clinical Reasoning', lessonCount: 40 },
  { id: 'L05', number: 5, title: 'Fundamentals of Nursing Practice', lessonCount: 42 },
  { id: 'L06', number: 6, title: 'Pharmacology & Medication Safety', lessonCount: 40 },
  { id: 'L07', number: 7, title: 'Nutrition, Hydration & Elimination', lessonCount: 40 },
  { id: 'L08', number: 8, title: 'Adult Health Nursing I', lessonCount: 42 },
  { id: 'L09', number: 9, title: 'Adult Health Nursing II', lessonCount: 42 },
  { id: 'L10', number: 10, title: 'Maternal, Newborn & Reproductive Health', lessonCount: 40 },
  { id: 'L11', number: 11, title: 'Pediatric & Adolescent Nursing', lessonCount: 38 },
  { id: 'L12', number: 12, title: 'Mental Health & Psychiatric Nursing', lessonCount: 38 },
  { id: 'L13', number: 13, title: 'Community, Public Health & Population Nursing', lessonCount: 38 },
  { id: 'L14', number: 14, title: 'Emergency, Trauma & Critical Care', lessonCount: 44 },
  { id: 'L15', number: 15, title: 'Perioperative, Oncology, Palliative & Rehabilitation Nursing', lessonCount: 38 },
  { id: 'L16', number: 16, title: 'Leadership, Management, Quality & Patient Safety', lessonCount: 38 },
  { id: 'L17', number: 17, title: 'Evidence-Based Practice, Research, Informatics & Education', lessonCount: 34 },
  { id: 'L18', number: 18, title: 'Advanced, Global & Professional Nursing Practice', lessonCount: 34 },
];

export const TOTAL_CURRICULUM_LESSONS = CURRICULUM_LEVELS.reduce(
  (n, level) => n + level.lessonCount,
  0,
); // 718

export function getLevelById(id: string): CurriculumLevel | undefined {
  return CURRICULUM_LEVELS.find((l) => l.id === id);
}

export function getLevelByNumber(number: number): CurriculumLevel | undefined {
  return CURRICULUM_LEVELS.find((l) => l.number === number);
}
