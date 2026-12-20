// Authoritative reference registry + citation audit.
//
// Four kinds of authority exist in NurseVerse, and they must never be
// blurred into one another:
//
//   1. verified-document — a named guideline/document in ./sources.ts,
//      opened and read on its `verifiedOn` date, with a stable URL.
//      Only these may be presented as a citation, and only these count
//      in verified coverage.
//   2. openstax-textbook — a peer-reviewed open textbook (TEXTBOOKS in
//      ./sources.ts), book page opened and scope-checked on `checkedOn`.
//      Background reading mapped by topic; it is NOT a guideline, NOT a
//      verified-document citation, and never inflates verified counts.
//   3. org-alignment-only — a lesson's free-text line says "Aligned to
//      <org> guidance". That names an organisation, not a document,
//      version or link. It is an alignment note, NOT a citation, and
//      this registry deliberately records no URL or date for it:
//      inventing one would be a fabricated reference.
//   4. live-api — drug names/labels fetched live from RxNorm (U.S.
//      National Library of Medicine) and openFDA (U.S. FDA). The URLs
//      below are the API bases already used by ./drugReference.ts;
//      nothing is cached and no verification date is claimed.
//
// A citation here still does not claim clinician approval: content
// stays DRAFT / REVIEW REQUIRED until human clinical review happens.
import {
  SOURCES,
  TEXTBOOKS,
  citation,
  sourceById,
  sourceForLesson,
  textbookCitation,
  textbookForLesson,
  type SourceDoc,
  type TextbookDoc,
} from './sources';

export type AuthorityKind =
  'verified-document' | 'openstax-textbook' | 'org-alignment-only' | 'live-api';

export interface ReferenceAuthority {
  id: string;
  org: string;
  kind: AuthorityKind;
  /** Document title — only for verified documents / live APIs. */
  title?: string;
  /** Only where a real, already-used URL exists. Never guessed. */
  url?: string;
  /** Only where the page was actually opened and read (see sources.ts). */
  verifiedOn?: string;
  /** Textbook layer only: day the book page was opened and scope-checked. */
  checkedOn?: string;
  covers: string;
  noteEn: string;
  noteAr: string;
}

const ALIGNMENT_NOTE_EN =
  'Organisation-level alignment note in lesson text only — no document, version or link recorded, so this is not a citation.';
const ALIGNMENT_NOTE_AR =
  'ملحوظة توافق على مستوى الجهة في نص الدرس فقط — لا يوجد مستند أو إصدار أو رابط مسجل، لذا ليست مرجعاً موثقاً.';

/** Every verified document, straight from the checked source list. */
export const VERIFIED_AUTHORITIES: ReferenceAuthority[] = SOURCES.map((doc) => ({
  id: doc.id,
  org: doc.org,
  kind: 'verified-document',
  title: doc.title,
  url: doc.url,
  verifiedOn: doc.verifiedOn,
  covers: doc.covers,
  noteEn: 'Named document with a stable link; scope checked, clinician review still pending.',
  noteAr: 'مستند محدد برابط ثابت؛ تم التحقق من نطاقه، ومراجعة المختصين ما زالت قيد الانتظار.',
}));

/**
 * OpenStax textbooks — background reading, separately labelled. These carry
 * a real URL and a scope-check date, but kind stays 'openstax-textbook' so
 * no count, label or UI surface can present them as verified guidelines.
 */
export const TEXTBOOK_AUTHORITIES: ReferenceAuthority[] = TEXTBOOKS.map((doc) => ({
  id: doc.id,
  org: doc.org,
  kind: 'openstax-textbook',
  title: doc.title,
  url: doc.url,
  checkedOn: doc.checkedOn,
  covers: doc.covers,
  noteEn:
    'Open textbook for background reading — not a clinical guideline and not a verified-document citation; follow current guidelines and local protocol for clinical decisions.',
  noteAr:
    'كتاب مفتوح للقراءة الخلفية — ليس دليلاً إرشادياً سريرياً ولا مرجعاً موثقاً على مستوى المستند؛ اتبع الإرشادات الحالية وبروتوكول مكان عملك في القرارات السريرية.',
}));

/**
 * Organisations named by lesson alignment lines that have no verified
 * document in ./sources.ts for that claim. No URL, no date, on purpose:
 * the next step for each is to open a specific document, record it in
 * sources.ts, and only then cite it.
 */
export const ORG_ALIGNMENT_AUTHORITIES: ReferenceAuthority[] = [
  ['ncsbn', 'NCSBN (NCLEX-RN Test Plan)', 'exam blueprint / client-needs categories'],
  ['qsen', 'QSEN', 'pre-licensure nursing competencies'],
  ['ismp', 'ISMP', 'medication safety'],
  ['aha', 'American Heart Association (AHA)', 'CPR and emergency cardiovascular care'],
  ['cdc', 'CDC', 'clinical and infection-control guidance'],
  ['aap', 'American Academy of Pediatrics (AAP)', 'paediatric guidance'],
  ['esc', 'European Society of Cardiology (ESC)', 'cardiology guidelines'],
  ['apa', 'American Psychiatric Association (APA)', 'DSM-5-TR diagnostic framework'],
  ['acog', 'ACOG', 'obstetric practice guidance'],
  ['kdigo', 'KDIGO', 'kidney disease guidelines'],
  ['espen', 'ESPEN', 'nutrition guidance'],
  ['aspen', 'ASPEN', 'nutrition-support guidance'],
  ['ada', 'American Diabetes Association (ADA)', 'Standards of Care in diabetes'],
  ['gina', 'GINA', 'asthma strategy'],
  ['gold', 'GOLD', 'COPD strategy'],
  ['erc', 'European Resuscitation Council (ERC)', 'resuscitation guidelines'],
  ['bapen', 'BAPEN', 'MUST malnutrition screening'],
  ['ana', 'American Nurses Association (ANA)', 'scope and standards of practice'],
  ['ssc', 'Surviving Sepsis Campaign', 'sepsis recognition and early management'],
].map(([id, org, covers]) => ({
  id: `org-${id}`,
  org,
  kind: 'org-alignment-only' as const,
  covers,
  noteEn: ALIGNMENT_NOTE_EN,
  noteAr: ALIGNMENT_NOTE_AR,
}));

/** Live drug-data authorities (API bases already used by drugReference.ts). */
export const LIVE_DRUG_AUTHORITIES: ReferenceAuthority[] = [
  {
    id: 'rxnorm-nlm',
    org: 'U.S. National Library of Medicine (RxNorm)',
    kind: 'live-api',
    title: 'RxNorm drug names API',
    url: 'https://rxnav.nlm.nih.gov/REST/drugs.json',
    covers: 'drug names and concepts, fetched live per search',
    noteEn: 'Fetched live when you search — nothing is stored in the app.',
    noteAr: 'يُجلب مباشرة عند البحث — لا يُخزَّن شيء داخل التطبيق.',
  },
  {
    id: 'openfda-fda',
    org: 'U.S. FDA (openFDA)',
    kind: 'live-api',
    title: 'openFDA drug label API',
    url: 'https://api.fda.gov/drug/label.json',
    covers: 'FDA label indications, warnings and adverse reactions, fetched live',
    noteEn: 'Fetched live when you search — always verify against the official label.',
    noteAr: 'يُجلب مباشرة عند البحث — تحقق دائماً من النشرة الرسمية.',
  },
];

export const REFERENCE_REGISTRY: ReferenceAuthority[] = [
  ...VERIFIED_AUTHORITIES,
  ...TEXTBOOK_AUTHORITIES,
  ...ORG_ALIGNMENT_AUTHORITIES,
  ...LIVE_DRUG_AUTHORITIES,
];

/** Superseded codes found in the audit and the successor each page names. */
export const SUPERSEDED_SOURCES: { oldCode: string; newId: string; newCode: string }[] = [
  { oldCode: 'CG37', newId: 'nice-ng194', newCode: 'NG194' },
  { oldCode: 'CG62', newId: 'nice-ng201', newCode: 'NG201' },
  { oldCode: 'CG190', newId: 'nice-ng235', newCode: 'NG235' },
  { oldCode: 'NG138', newId: 'nice-ng250', newCode: 'NG250' },
];

// ---------------------------------------------------------------------------
// Free-text reference-line classification
// ---------------------------------------------------------------------------

export type ReferenceLineKind =
  'placeholder' | 'vague' | 'org-alignment' | 'textbook' | 'named-document-no-link' | 'unknown';

const PLACEHOLDER_RE =
  /\b(TBD|TODO|placeholder|lorem ipsum|example\.com|xxx+|reference needed|source needed)\b/i;
const VAGUE_RE =
  /^(standard\b.*\btextbooks?|aligned to recognised standards|aligned to .* guidance on (skills mastery|integrated reasoning)\b)/i;
const TEXTBOOK_RE =
  /(fundamentals of nursing|medical-surgical nursing|textbook|anatomy & physiology|physical examination and health assessment|notes on nursing)/i;

/** Classify one free-text `references[]` line. Pure; never upgrades a claim. */
export function classifyReferenceLine(line: string): ReferenceLineKind {
  const text = line.trim();
  if (!text || PLACEHOLDER_RE.test(text)) return 'placeholder';
  if (VAGUE_RE.test(text)) return 'vague';
  if (/^aligned to\b/i.test(text)) return 'org-alignment';
  if (TEXTBOOK_RE.test(text)) return 'textbook';
  // A named body/document with no link or version is still not verifiable
  // in-app, but it is more specific than a bare alignment note.
  if (/\b(WHO|NICE|ICN|guideline|code of|definition of)\b/i.test(text))
    return 'named-document-no-link';
  return 'unknown';
}

export interface ReferenceAudit {
  lessons: number;
  /** Lessons whose title maps to a verified document in sources.ts. */
  withVerifiedDocument: number;
  verifiedPct: number;
  /** Lessons with free-text lines but no verified document. */
  alignmentOnly: number;
  /** Lessons mapped to an OpenStax textbook (background; may overlap verified). */
  withTextbook: number;
  textbookPct: number;
  /** No verified document, but a textbook background link. Never counted as verified. */
  textbookOnly: number;
  /** Neither a verified document nor a textbook — the honest remaining gap. */
  neitherLessonIds: string[];
  lessonsWithNoReferenceLines: number;
  referenceLines: number;
  linesWithUrl: number;
  byKind: Record<ReferenceLineKind, number>;
  placeholderLines: { lessonId: string; line: string }[];
  vagueLines: { lessonId: string; line: string }[];
  /** Ids with no verified document — the honest work queue, not hidden. */
  unmappedLessonIds: string[];
}

interface AuditableLesson {
  id: string;
  title: string;
  unit?: string;
  levelName?: string;
  references?: string[];
}

/** Audit lesson citations: coverage, placeholders, vague and broken claims. */
export function auditLessonReferences(lessons: AuditableLesson[]): ReferenceAudit {
  const byKind: Record<ReferenceLineKind, number> = {
    placeholder: 0,
    vague: 0,
    'org-alignment': 0,
    textbook: 0,
    'named-document-no-link': 0,
    unknown: 0,
  };
  const audit: ReferenceAudit = {
    lessons: lessons.length,
    withVerifiedDocument: 0,
    verifiedPct: 0,
    alignmentOnly: 0,
    withTextbook: 0,
    textbookPct: 0,
    textbookOnly: 0,
    neitherLessonIds: [],
    lessonsWithNoReferenceLines: 0,
    referenceLines: 0,
    linesWithUrl: 0,
    byKind,
    placeholderLines: [],
    vagueLines: [],
    unmappedLessonIds: [],
  };
  for (const lesson of lessons) {
    const lines = (lesson.references ?? []).filter((l) => l.trim().length > 0);
    if (lines.length === 0) audit.lessonsWithNoReferenceLines += 1;
    audit.referenceLines += lines.length;
    for (const line of lines) {
      const kind = classifyReferenceLine(line);
      byKind[kind] += 1;
      if (/https?:\/\//.test(line)) audit.linesWithUrl += 1;
      if (kind === 'placeholder') audit.placeholderLines.push({ lessonId: lesson.id, line });
      if (kind === 'vague') audit.vagueLines.push({ lessonId: lesson.id, line });
    }
    const verified = sourceForLesson(lesson);
    const textbook = textbookForLesson(lesson);
    if (verified) audit.withVerifiedDocument += 1;
    else {
      audit.unmappedLessonIds.push(lesson.id);
      if (lines.length > 0) audit.alignmentOnly += 1;
    }
    if (textbook) {
      audit.withTextbook += 1;
      if (!verified) audit.textbookOnly += 1;
    }
    if (!verified && !textbook) audit.neitherLessonIds.push(lesson.id);
  }
  audit.verifiedPct = lessons.length
    ? Math.round((audit.withVerifiedDocument / lessons.length) * 1000) / 10
    : 0;
  audit.textbookPct = lessons.length
    ? Math.round((audit.withTextbook / lessons.length) * 1000) / 10
    : 0;
  return audit;
}

export interface LessonReferenceSummary {
  verified?: SourceDoc;
  verifiedCitation?: string;
  labelEn: string;
  labelAr: string;
  /** OpenStax background textbook, when mapped. Never a verified citation. */
  textbook?: TextbookDoc;
  textbookCitation?: string;
  textbookLabelEn?: string;
  textbookLabelAr?: string;
}

const TEXTBOOK_LABEL_EN =
  'Background textbook (open textbook, not a clinical guideline and not a verified-document citation):';
const TEXTBOOK_LABEL_AR =
  'كتاب خلفي للقراءة (كتاب مفتوح، ليس دليلاً إرشادياً سريرياً ولا مرجعاً موثقاً على مستوى المستند):';

/** What the lesson UI may honestly show about this lesson's references. */
export function lessonReferenceSummary(lesson: AuditableLesson): LessonReferenceSummary {
  const doc = sourceForLesson(lesson) ?? undefined;
  const textbook = textbookForLesson(lesson) ?? undefined;
  const textbookFields = textbook
    ? {
        textbook,
        textbookCitation: textbookCitation(textbook),
        textbookLabelEn: TEXTBOOK_LABEL_EN,
        textbookLabelAr: TEXTBOOK_LABEL_AR,
      }
    : {};
  if (doc) {
    return {
      verified: doc,
      verifiedCitation: citation(doc),
      labelEn: 'Verified document-level source (scope checked; clinician review pending):',
      labelAr: 'مصدر موثق على مستوى المستند (تم التحقق من النطاق؛ مراجعة المختصين قيد الانتظار):',
      ...textbookFields,
    };
  }
  return {
    labelEn: textbook
      ? 'No verified document-level source is mapped to this lesson yet. The textbook below is background reading only, and the other lines are organisation-alignment notes, not citations.'
      : 'No verified document-level source is mapped to this lesson yet. The lines below are organisation-alignment notes, not citations.',
    labelAr: textbook
      ? 'لا يوجد مصدر موثق على مستوى المستند مرتبط بهذا الدرس بعد. الكتاب التالي للقراءة الخلفية فقط، والسطور الأخرى ملحوظات توافق مع جهات، وليست مراجع موثقة.'
      : 'لا يوجد مصدر موثق على مستوى المستند مرتبط بهذا الدرس بعد. السطور التالية ملحوظات توافق مع جهات، وليست مراجع موثقة.',
    ...textbookFields,
  };
}

// ---------------------------------------------------------------------------
// Simulation references
// ---------------------------------------------------------------------------

export interface SimulationReference {
  /** Verified source ids whose stated scope covers this simulation. */
  sourceIds: string[];
  noteEn: string;
  noteAr: string;
}

const SIM_NOTE_EN =
  'Aligned to the verified document below (scope checked) — not certified by that body, not clinically approved; follow your local protocol.';
const SIM_NOTE_AR =
  'متوافق مع المستند الموثق التالي (تم التحقق من النطاق) — ليس اعتماداً من تلك الجهة ولا معتمداً سريرياً؛ اتبع بروتوكول مكان عملك.';
const SIM_NONE_EN =
  'No verified document-level source is mapped to this simulation yet — treat it as study material and follow your local protocol.';
const SIM_NONE_AR =
  'لا يوجد مصدر موثق على مستوى المستند مرتبط بهذه المحاكاة بعد — تعامل معها كمادة مذاكرة واتبع بروتوكول مكان عملك.';

function simRef(sourceIds: string[]): SimulationReference {
  return sourceIds.length
    ? { sourceIds, noteEn: SIM_NOTE_EN, noteAr: SIM_NOTE_AR }
    : { sourceIds, noteEn: SIM_NONE_EN, noteAr: SIM_NONE_AR };
}

/**
 * Simulation → verified source mapping. Only mappings whose scope the
 * source itself states are listed; opioid and GCS stay unmapped rather
 * than borrowing a neighbouring guideline that does not cover them.
 */
export const SIMULATION_REFERENCES: Record<string, SimulationReference> = {
  sepsis: simRef(['nice-ng51']),
  anaphylaxis: simRef(['rcuk-2025']),
  'code-blue': simRef(['rcuk-2025']),
  asthma: simRef(['sign-asthma']),
  dka: simRef(['nice-ng17']),
  'gi-bleed': simRef(['nice-cg141']),
  hypoglycemia: simRef(['nice-ng17']),
  mi: simRef(['nice-ng185']),
  opioid: simRef([]),
  'status-epilepticus': simRef(['nice-ng217']),
  stroke: simRef(['nice-ng128']),
  // Simulation Lab (src/data/simulations.ts)
  'iv-drip': simRef(['nice-cg174']),
  'gcs-assessment': simRef([]),
  'dka-fluids': simRef(['nice-ng17']),
};

export function simulationReference(key: string): SimulationReference {
  return SIMULATION_REFERENCES[key] ?? simRef([]);
}

/** Citation lines for a simulation; empty when honestly unmapped. */
export function simulationCitationLines(key: string): string[] {
  return simulationReference(key)
    .sourceIds.map((id) => sourceById(id))
    .filter((doc): doc is SourceDoc => Boolean(doc))
    .map(citation);
}
