// Lesson study structure — derived, never invented.
//
// Ahmed asked for lessons that are more organised and carry more usable
// information: a key-points box, clinical pearls, a red-flags callout, a
// summary study sheet and quick-reference material. The lesson records have
// fields for some of this (clinicalPearls, safetyAlerts, keyConcepts) but no
// lesson populates them yet, and writing 751 lessons' worth of new clinical
// text here would mean inventing doses, thresholds and statistics.
//
// So everything in this module is *selected verbatim* from what the lesson
// already says — its key points, its case escalate list, its own sentences.
// Selection is by transparent cue words, every line keeps its Arabic pair
// when the lesson has one, and the UI labels each box as taken from the
// lesson itself. If a lesson has nothing that qualifies, the box is absent
// rather than padded. Written clinicalPearls / safetyAlerts, when authors
// add them later, win over derivation automatically.
import type { Lesson } from '../data/types';

export interface BilingualLine {
  en: string;
  ar?: string;
  /** Section the line was taken from, when known. */
  fromSection?: string;
  /** Where the line came from, for honest labelling in the UI. */
  origin: 'written' | 'key-point' | 'case' | 'lesson-text';
}

export interface KeyPointGroup {
  title: string;
  titleAr?: string;
  points: BilingualLine[];
}

const MAX_PEARLS = 4;
const MAX_RED_FLAGS = 5;
const MAX_NUMBERS = 6;

/** Action/safety flavour: a key point that tells the nurse what to do. */
const PEARL_CUE =
  /\b(always|never|first|before|check|assess|monitor|report|escalat\w+|ensure|confirm|watch|remember|critical|priority|avoid)\b/i;

/**
 * Strong urgency cues only. Loose words like "never" or "stop" matched
 * ordinary prose ("the cycle never really ends") in the real corpus, so a
 * sentence only becomes a red flag when it carries unmistakable urgency.
 */
const RED_FLAG_CUE =
  /\b(escalat\w+|immediately|emergency|urgent\w*|life-threatening|red flags?|call for help|seek (?:urgent )?help|do not delay|never delay)\b/i;

/** A number with a clinical unit — the shape of a quick-reference fact. */
const NUMBER_WITH_UNIT =
  /\d+(?:\.\d+)?\s?(?:mg|mcg|ml|mL|mmHg|%|°C|bpm|\/min|seconds?|minutes?|hours?|cm|kg|units?|mmol|mEq|g\/dL|mg\/dL)\b/;

function sentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length > 0);
}

function usableSentence(sentence: string): boolean {
  // Long enough to carry meaning, short enough to scan on a phone.
  return sentence.length >= 25 && sentence.length <= 240;
}

function dedupe(lines: BilingualLine[]): BilingualLine[] {
  const seen = new Set<string>();
  return lines.filter((line) => {
    const key = line.en.trim().toLowerCase();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** Key points grouped under their section, English paired with its Arabic. */
export function keyPointGroups(lesson: Lesson): KeyPointGroup[] {
  return lesson.sections
    .map((section) => ({
      title: section.title,
      titleAr: section.titleAr,
      points: section.keyPoints
        .map((point, index) => ({
          en: point.trim(),
          ar: section.keyPointsAr?.[index]?.trim() || undefined,
          fromSection: section.title,
          origin: 'key-point' as const,
        }))
        .filter((point) => point.en.length > 0),
    }))
    .filter((group) => group.points.length > 0);
}

function allKeyPointLines(lesson: Lesson): BilingualLine[] {
  return keyPointGroups(lesson).flatMap((group) => group.points);
}

/**
 * Clinical pearls: the lines to carry onto the ward. Written pearls win;
 * otherwise the action-flavoured key points, topped up with each section's
 * first key point so every lesson has a carry-away set.
 */
export function clinicalPearls(lesson: Lesson): BilingualLine[] {
  const written = (lesson.clinicalPearls ?? [])
    .map((pearl) => pearl.trim())
    .filter((pearl) => pearl.length > 0)
    .map((en) => ({ en, origin: 'written' as const }));
  if (written.length > 0) return dedupe(written).slice(0, MAX_PEARLS);

  const keyPoints = allKeyPointLines(lesson);
  const cued = keyPoints.filter((point) => PEARL_CUE.test(point.en));
  const firstOfSection = keyPointGroups(lesson)
    .map((group) => group.points[0])
    .filter((point): point is BilingualLine => point !== undefined);
  return dedupe([...cued, ...firstOfSection]).slice(0, MAX_PEARLS);
}

/**
 * Red flags: written safety alerts, then the case's own escalate list, then
 * urgency-cued key points and sentences from the lesson text. Empty when the
 * lesson states none — the UI then shows no box instead of filler.
 */
export function redFlags(lesson: Lesson): BilingualLine[] {
  const written = (lesson.safetyAlerts ?? [])
    .map((alert) => alert.trim())
    .filter((alert) => alert.length > 0)
    .map((en) => ({ en, origin: 'written' as const }));
  if (written.length > 0) return dedupe(written).slice(0, MAX_RED_FLAGS);

  const fromCase: BilingualLine[] = (lesson.caseStudy?.escalate ?? []).map((item) => ({
    en: item.en.trim(),
    ar: item.ar?.trim() || undefined,
    origin: 'case' as const,
  }));
  const fromKeyPoints = allKeyPointLines(lesson).filter((point) => RED_FLAG_CUE.test(point.en));
  const fromText: BilingualLine[] = [];
  for (const section of lesson.sections) {
    const enSentences = sentences(section.bodyEn);
    const arSentences = sentences(section.bodyAr);
    // Pair an Arabic sentence only when both bodies split the same way;
    // guessing a pairing would put the wrong explanation under a warning.
    const paired = enSentences.length === arSentences.length;
    enSentences.forEach((sentence, index) => {
      if (usableSentence(sentence) && RED_FLAG_CUE.test(sentence)) {
        fromText.push({
          en: sentence,
          ar: paired ? arSentences[index] : undefined,
          fromSection: section.title,
          origin: 'lesson-text',
        });
      }
    });
  }
  return dedupe([...fromCase, ...fromKeyPoints, ...fromText]).slice(0, MAX_RED_FLAGS);
}

/**
 * Numbers quick-reference: key points and sentences that already state a
 * value with its unit, quoted verbatim. No dose or threshold is added,
 * converted or rounded here — if the lesson does not state it, it is absent.
 */
export function numbersQuickRef(lesson: Lesson): BilingualLine[] {
  const fromKeyPoints = allKeyPointLines(lesson).filter((point) => NUMBER_WITH_UNIT.test(point.en));
  const fromText: BilingualLine[] = [];
  for (const section of lesson.sections) {
    const enSentences = sentences(section.bodyEn);
    const arSentences = sentences(section.bodyAr);
    const paired = enSentences.length === arSentences.length;
    enSentences.forEach((sentence, index) => {
      if (usableSentence(sentence) && NUMBER_WITH_UNIT.test(sentence)) {
        fromText.push({
          en: sentence,
          ar: paired ? arSentences[index] : undefined,
          fromSection: section.title,
          origin: 'lesson-text',
        });
      }
    });
  }
  return dedupe([...fromKeyPoints, ...fromText]).slice(0, MAX_NUMBERS);
}

export interface AtAGlanceRow {
  section: string;
  sectionAr?: string;
  point: BilingualLine;
}

/** One row per section: its title and its first key point — the whole lesson on one card. */
export function atAGlance(lesson: Lesson): AtAGlanceRow[] {
  const rows: AtAGlanceRow[] = [];
  for (const group of keyPointGroups(lesson)) {
    const point = group.points[0];
    if (point) rows.push({ section: group.title, sectionAr: group.titleAr, point });
  }
  return rows;
}

export interface Mnemonic {
  abbr: string;
  expansion: string;
  expansionAr: string;
}

/**
 * Standard mnemonics surfaced only when the lesson itself mentions them.
 * The set is deliberately tiny and limited to expansions that are fixed,
 * universally taught letter-for-word mappings; anything carrying a scoring
 * threshold (CURB-65, GCS points) is named only, never scored here.
 */
const MNEMONICS: (Mnemonic & { needsContext?: RegExp })[] = [
  {
    abbr: 'SBAR',
    expansion: 'Situation · Background · Assessment · Recommendation',
    expansionAr: 'الموقف · الخلفية · التقييم · التوصية',
  },
  {
    abbr: 'ABCDE',
    expansion: 'Airway · Breathing · Circulation · Disability · Exposure',
    expansionAr: 'مجرى الهواء · التنفس · الدورة الدموية · الإعاقة العصبية · الكشف',
  },
  {
    abbr: 'AVPU',
    expansion: 'Alert · Voice · Pain · Unresponsive',
    expansionAr: 'يقظ · يستجيب للصوت · يستجيب للألم · لا يستجيب',
  },
  {
    abbr: 'FAST',
    expansion: 'Face · Arms · Speech · Time (stroke recognition)',
    expansionAr: 'الوجه · الذراعان · الكلام · الوقت (التعرّف على السكتة)',
    // FAST is an ordinary English word in other contexts; only surface the
    // stroke mnemonic when the lesson is actually about stroke.
    needsContext: /stroke/i,
  },
  {
    abbr: 'PQRST',
    expansion: 'Provokes/Palliates · Quality · Region/Radiation · Severity · Timing',
    expansionAr: 'ما يثير الألم/يخففه · طبيعته · مكانه وانتشاره · شدته · توقيته',
  },
  {
    abbr: 'APGAR',
    expansion: 'Appearance · Pulse · Grimace · Activity · Respiration',
    expansionAr: 'المظهر · النبض · التجهم · النشاط · التنفس',
  },
  {
    abbr: 'GCS',
    expansion: 'Glasgow Coma Scale',
    expansionAr: 'مقياس غلاسكو للغيبوبة',
  },
  {
    abbr: 'NEWS2',
    expansion: 'National Early Warning Score 2',
    expansionAr: 'درجة الإنذار المبكر الوطنية 2',
  },
];

export function mnemonicsInLesson(lesson: Lesson): Mnemonic[] {
  const text = [
    lesson.title,
    lesson.subtitle,
    ...lesson.sections.flatMap((section) => [section.title, section.bodyEn, ...section.keyPoints]),
  ].join(' ');
  return MNEMONICS.filter((mnemonic) => {
    if (!new RegExp(`\\b${mnemonic.abbr}\\b`).test(text)) return false;
    return !mnemonic.needsContext || mnemonic.needsContext.test(text);
  }).map(({ abbr, expansion, expansionAr }) => ({ abbr, expansion, expansionAr }));
}

/** Percentage of lesson blocks the learner has opened, 0–100. */
export function readProgress(visitedCount: number, totalBlocks: number): number {
  if (totalBlocks <= 0) return 0;
  return Math.min(100, Math.round((visitedCount / totalBlocks) * 100));
}
