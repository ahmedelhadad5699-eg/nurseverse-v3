// NurseVerse V3 — the 18 curriculum levels.
// Titles are verbatim from Master Command §3.
//
// ✅ 718 TOTAL — RESOLVED 2026-12-03 BY OWNER DECISION (أحمد): the Master
// Command's text says "718 lessons" and its TOTAL row says 718, but its
// own per-level numbers summed to 680 (28+30+34+40+42+40+40+42+42+40+38+
// 38+38+44+38+38+34+34 = 680). Phase A followed the table (680) pending a
// product decision; أحمد decided to ADD 38 lessons to reach 718: +2 per
// level (36) + 2 extra for L14 Emergency, Trauma & Critical Care (48).
// The per-level counts below are the §3 table counts + the owner-approved
// additions. See docs/GAP-ANALYSIS-MASTER-COMMAND.md §1.1.
import type { CurriculumLevel } from '../types';

const RAW_LEVELS: CurriculumLevel[] = [
  { id: 'L01', number: 1, title: 'Nursing Foundations & Professional Identity', lessonCount: 30 },
  { id: 'L02', number: 2, title: 'Human Anatomy, Physiology & Homeostasis', lessonCount: 32 },
  { id: 'L03', number: 3, title: 'Microbiology, Infection Prevention & Immunology', lessonCount: 36 },
  { id: 'L04', number: 4, title: 'Health Assessment & Clinical Reasoning', lessonCount: 42 },
  { id: 'L05', number: 5, title: 'Fundamentals of Nursing Practice', lessonCount: 44 },
  { id: 'L06', number: 6, title: 'Pharmacology & Medication Safety', lessonCount: 42 },
  { id: 'L07', number: 7, title: 'Nutrition, Hydration & Elimination', lessonCount: 42 },
  { id: 'L08', number: 8, title: 'Adult Health Nursing I', lessonCount: 44 },
  { id: 'L09', number: 9, title: 'Adult Health Nursing II', lessonCount: 44 },
  { id: 'L10', number: 10, title: 'Maternal, Newborn & Reproductive Health', lessonCount: 42 },
  { id: 'L11', number: 11, title: 'Pediatric & Adolescent Nursing', lessonCount: 40 },
  { id: 'L12', number: 12, title: 'Mental Health & Psychiatric Nursing', lessonCount: 40 },
  { id: 'L13', number: 13, title: 'Community, Public Health & Population Nursing', lessonCount: 40 },
  { id: 'L14', number: 14, title: 'Emergency, Trauma & Critical Care', lessonCount: 48 },
  { id: 'L15', number: 15, title: 'Perioperative, Oncology, Palliative & Rehabilitation Nursing', lessonCount: 40 },
  { id: 'L16', number: 16, title: 'Leadership, Management, Quality & Patient Safety', lessonCount: 40 },
  { id: 'L17', number: 17, title: 'Evidence-Based Practice, Research, Informatics & Education', lessonCount: 36 },
  { id: 'L18', number: 18, title: 'Advanced, Global & Professional Nursing Practice', lessonCount: 36 },
];

/**
 * Teaching order (owner decision, أحمد 2026-12-07, superseding 2026-12-04).
 * Lists the ORIGINAL level numbers in the order they are taught. Level ids
 * (L01..L18), lesson ids, quiz links and progress (keyed by lesson id) do
 * not change; only the number shown and the sort order.
 *
 * Logical audit 2026-12-07: أحمد asked to swap displayed Levels 1 and 2 and
 * verify all 18 are logically ordered. Display Level 1 is now Nursing
 * Foundations & Professional Identity (orientation/ethics/role first),
 * Level 2 Fundamentals of Nursing Practice (core bedside skills early),
 * then body science (anatomy), microbiology/infection control, health
 * assessment, pharmacology, nutrition/elimination, Adult Health I-II,
 * maternal, pediatric, mental health, community, emergency/critical,
 * perioperative/oncology/palliative/rehabilitation (moved back after
 * emergency — it was displayed 10th, before maternal, which broke the
 * specialty progression), leadership, evidence-based practice/research,
 * and advanced/global practice last.
 */
export const LEVEL_TEACHING_ORDER = [1, 5, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
/** original level number -> new level number */
export const NEW_LEVEL_OF: Record<number, number> = Object.fromEntries(
  LEVEL_TEACHING_ORDER.map((old, i) => [old, i + 1]),
);
export const newLevel = (old: number): number => NEW_LEVEL_OF[old] ?? old;
/** original level number -> official level title */
export const OLD_LEVEL_TITLE = (old: number): string | undefined => RAW_LEVELS.find((l) => l.number === old)?.title;

export const CURRICULUM_LEVELS: CurriculumLevel[] = LEVEL_TEACHING_ORDER.map((old, i) => ({
  ...RAW_LEVELS[old - 1],
  number: i + 1,
}));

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
