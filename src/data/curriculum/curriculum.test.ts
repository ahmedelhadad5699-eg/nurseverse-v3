import { LEVEL_TEACHING_ORDER, newLevel } from './levels';
/**
 * NurseVerse V3 — curriculum index integrity tests (Master Command Stage A).
 *
 * Verifies the §3 / §4 / §21 acceptance rules for the index:
 *  - exactly 18 levels with the exact §3 titles and lesson counts
 *    (§3 table counts + the owner-approved +38 of 2026-12-03 = 718 total)
 *  - exactly 36 domains C01–C36
 *  - exactly 718 lesson records, stable NV-Lxx-yyy ids, sequential per level
 *  - no duplicate ids, no orphaned domain ids, every domain has a primary lesson
 *  - every lesson: valid level, 2-sentence summary, 2–4 objectives, valid
 *    difficulty/tags, status 'draft', real (non-filler) title
 *
 * ✅ 718 vs 680 RESOLVED 2026-12-03 by owner decision (أحمد): the Master
 * Command text says "718 lessons" but the §3 per-level numbers summed to
 * 680. أحمد decided to ADD 38 lessons: +2 per level (36) + 2 extra for
 * L14 (48). This suite asserts the resolved counts (718 total).
 */
import {
  CONTENT_DOMAINS,
  CURRICULUM_LESSONS,
  CURRICULUM_LEVELS,
  TOTAL_CURRICULUM_LESSONS,
  curriculumLessonsByDomain,
  curriculumLessonsByLevel,
  curriculumPrimaryLessonsByDomain,
  getCurriculumLessonById,
} from './index';
import { DOMAIN_IDS } from './domains';
import { getLessonById, getQuizSetById } from '../catalog';

const SECTION_3_TABLE: { id: string; number: number; title: string; lessonCount: number }[] = [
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

const SECTION_4_NAMES: Record<string, string> = {
  C01: 'Professional Nursing Identity & Scope',
  C02: 'Nursing Theory, Models & Clinical Judgment',
  C03: 'Healthcare Systems, Law & Documentation',
  C04: 'Anatomy & Physiology I',
  C05: 'Anatomy & Physiology II',
  C06: 'Microbiology & Pathogens',
  C07: 'Infection Prevention & Control',
  C08: 'Immunity, Vaccination & Host Defense',
  C09: 'Health Assessment',
  C10: 'Clinical Reasoning & Nursing Process',
  C11: 'Fundamental Nursing Skills I',
  C12: 'Fundamental Nursing Skills II',
  C13: 'Pharmacology Principles',
  C14: 'Medication Administration & Safety',
  C15: 'Nutrition, Hydration & Elimination',
  C16: 'Adult Health I: Cardiopulmonary',
  C17: 'Adult Health II: Neuro, Renal & Endocrine',
  C18: 'Adult Health III: GI, Hepatic & Musculoskeletal',
  C19: 'Maternal & Reproductive Nursing',
  C20: 'Newborn Nursing',
  C21: 'Pediatric Nursing',
  C22: 'Mental Health Nursing',
  C23: 'Community & Public Health Nursing',
  C24: 'Emergency & Critical Care Nursing',
  C25: 'Perioperative Nursing',
  C26: 'Oncology, Palliative & End-of-Life Care',
  C27: 'Rehabilitation & Chronic Care',
  C28: 'Leadership, Management & Delegation',
  C29: 'Quality, Patient Safety & Improvement',
  C30: 'Evidence-Based Practice & Research',
  C31: 'Nursing Informatics & Digital Health',
  C32: 'Nursing Education & Preceptorship',
  C33: 'Advanced & Global Nursing Practice',
  C34: 'Clinical Skills Mastery Lab',
  C35: 'Clinical Cases & Integrated Reasoning',
  C36: 'Comprehensive Exam & OSCE Preparation',
};

const ALLOWED_COMPETENCY_TAGS = new Set([
  'patient-safety',
  'clinical-judgment',
  'assessment',
  'communication',
  'medication-safety',
  'infection-control',
  'pathophysiology',
  'pharmacology',
  'procedural-skill',
  'critical-thinking',
  'documentation',
  'ethics',
  'teamwork',
  'evidence-based-practice',
  'health-promotion',
  'cultural-competence',
  'leadership',
  'quality-improvement',
  'patient-education',
  'emergency-response',
]);

const FILLER_WORDS = ['TODO', 'Lorem', 'Sample', 'Placeholder', 'TBD', 'XXX', 'Lesson 1', 'Untitled'];

/** Counts sentences by splitting on sentence-ending punctuation followed by a space or end-of-string. */
function sentenceCount(text: string): number {
  return text
    .split(/(?<=[.!?])\s+|(?<=[.!?])$/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0).length;
}

describe('CURRICULUM LEVELS — exactly 18, §3 titles and counts', () => {
  it('has exactly 18 levels matching the §3 table verbatim', () => {
    expect(CURRICULUM_LEVELS).toHaveLength(18);
    for (let i = 0; i < SECTION_3_TABLE.length; i += 1) {
      // Owner reordered the levels into teaching order (2026-12-04): same rows, new numbers.
      const row = SECTION_3_TABLE[LEVEL_TEACHING_ORDER[i] - 1];
      expect(CURRICULUM_LEVELS[i].id).toBe(row.id);
      expect(CURRICULUM_LEVELS[i].number).toBe(i + 1);
      expect(CURRICULUM_LEVELS[i].title).toBe(row.title);
      expect(CURRICULUM_LEVELS[i].lessonCount).toBe(row.lessonCount);
    }
  });

  it('totals exactly 718 lessons — §3 table + owner-approved +38 (2026-12-03)', () => {
    expect(TOTAL_CURRICULUM_LESSONS).toBe(718);
    expect(SECTION_3_TABLE.reduce((n, l) => n + l.lessonCount, 0)).toBe(718);
  });
});

describe('CONTENT DOMAINS — exactly 36, C01–C36, §4 names', () => {
  it('has exactly 36 domains with the §4 names verbatim', () => {
    expect(CONTENT_DOMAINS).toHaveLength(36);
    for (const domain of CONTENT_DOMAINS) {
      expect(SECTION_4_NAMES[domain.id]).toBe(domain.name);
      expect(domain.description.trim()).not.toBe('');
    }
    const ids = CONTENT_DOMAINS.map((d) => d.id);
    expect(ids).toEqual(Object.keys(SECTION_4_NAMES));
  });

  it('every domain is the primary domain of at least one lesson (no orphaned domain)', () => {
    for (const domain of CONTENT_DOMAINS) {
      expect(curriculumPrimaryLessonsByDomain(domain.id).length).toBeGreaterThan(0);
    }
  });
});

describe('CURRICULUM LESSONS — exactly 718, stable ids, per-level counts', () => {
  it('has exactly 718 lesson records', () => {
    expect(CURRICULUM_LESSONS).toHaveLength(718);
  });

  it('per-level counts match the §3 table exactly', () => {
    for (const row of SECTION_3_TABLE) {
      expect(curriculumLessonsByLevel(newLevel(row.number))).toHaveLength(row.lessonCount);
    }
  });

  it('ids are unique and match NV-Lxx-yyy, sequential within each level', () => {
    const ids = CURRICULUM_LESSONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const lesson of CURRICULUM_LESSONS) {
      expect(lesson.id).toMatch(/^NV-L\d{2}-\d{3}$/);
    }
    for (const row of SECTION_3_TABLE) {
      const levelIds = curriculumLessonsByLevel(newLevel(row.number))
        .map((l) => l.id)
        .sort();
      const expected = Array.from({ length: row.lessonCount }, (_, i) => {
        const seq = String(i + 1).padStart(3, '0');
        return `NV-${row.id}-${seq}`;
      });
      expect(levelIds).toEqual(expected);
    }
  });

  it('every lesson has a valid levelId, level number and levelName', () => {
    for (const lesson of CURRICULUM_LESSONS) {
      const level = CURRICULUM_LEVELS.find((l) => l.id === lesson.levelId);
      expect(level).toBeDefined();
      expect(lesson.level).toBe(level!.number);
      expect(lesson.levelName).toBe(level!.title);
    }
  });

  it('every lesson has a primary domain and only valid domain ids', () => {
    for (const lesson of CURRICULUM_LESSONS) {
      expect(lesson.domainIds.length).toBeGreaterThanOrEqual(1);
      for (const domainId of lesson.domainIds) {
        expect(DOMAIN_IDS.has(domainId)).toBe(true);
      }
    }
  });

  it('every lesson has a real, unique, non-filler title', () => {
    const titles = CURRICULUM_LESSONS.map((l) => l.title);
    expect(new Set(titles).size).toBe(titles.length);
    for (const lesson of CURRICULUM_LESSONS) {
      expect(lesson.title.trim().length).toBeGreaterThanOrEqual(5);
      for (const filler of FILLER_WORDS) {
        expect(lesson.title).not.toContain(filler);
      }
    }
  });

  it('every lesson has an exactly-2-sentence summary', () => {
    for (const lesson of CURRICULUM_LESSONS) {
      expect(lesson.summary.trim()).not.toBe('');
      expect(sentenceCount(lesson.summary)).toBe(2);
      expect(lesson.summary).not.toMatch(/\be\.g\.|\bi\.e\.|\betc\./i);
    }
  });

  it('every lesson has a valid duration, difficulty, 2–4 objectives and 2–4 known tags', () => {
    for (const lesson of CURRICULUM_LESSONS) {
      expect(Number.isInteger(lesson.estimatedMinutes)).toBe(true);
      expect(lesson.estimatedMinutes).toBeGreaterThanOrEqual(10);
      expect(lesson.estimatedMinutes).toBeLessThanOrEqual(25);
      expect(['beginner', 'intermediate', 'advanced']).toContain(lesson.difficulty);
      expect(lesson.learningObjectives.length).toBeGreaterThanOrEqual(2);
      expect(lesson.learningObjectives.length).toBeLessThanOrEqual(4);
      for (const objective of lesson.learningObjectives) {
        expect(objective.trim()).not.toBe('');
      }
      expect(lesson.competencyTags.length).toBeGreaterThanOrEqual(2);
      expect(lesson.competencyTags.length).toBeLessThanOrEqual(4);
      for (const tag of lesson.competencyTags) {
        expect(ALLOWED_COMPETENCY_TAGS.has(tag)).toBe(true);
      }
    }
  });

  it('lessons are draft until Stage C publishes full content for their id', () => {
    for (const lesson of CURRICULUM_LESSONS) {
      expect(['draft', 'published']).toContain(lesson.status);
      if (lesson.status === 'published') {
        // Published means real Stage C content exists under the same id.
        const full = getLessonById(lesson.id);
        expect(full).toBeDefined();
        expect(full!.sections.length).toBeGreaterThanOrEqual(3);
        expect(full!.quizSetId && getQuizSetById(full!.quizSetId)).toBeDefined();
      }
    }
  });

  it('index helpers resolve lessons by id, level and domain', () => {
    expect(getCurriculumLessonById('NV-L01-001')?.levelId).toBe('L01');
    expect(getCurriculumLessonById('NV-L18-036')?.levelId).toBe('L18');
    expect(getCurriculumLessonById('NV-L14-048')?.levelId).toBe('L14');
    expect(getCurriculumLessonById('NV-L99-999')).toBeUndefined();
    expect(curriculumLessonsByLevel(newLevel(14))).toHaveLength(48);
    expect(curriculumLessonsByDomain('C24').length).toBeGreaterThan(0);
  });
});
