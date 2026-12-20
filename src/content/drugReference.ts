/**
 * NurseVerse V3 — Drug Reference data layer (Task B).
 *
 * Live, free, no-key public APIs only (AGENTS.md rule 9 — free only):
 *   - RxNorm (U.S. National Library of Medicine):
 *       https://rxnav.nlm.nih.gov/REST/drugs.json?name=<name>
 *   - openFDA drug label (U.S. FDA):
 *       https://api.fda.gov/drug/label.json?search=openfda.generic_name:"<name>"&limit=1
 *
 * Pure fetch + parse: no React, no storage, no cached/fake data. The
 * fetcher is injectable so tests run against fixture JSON with no
 * network. Every failure is an honest, typed DrugReferenceError —
 * offline, HTTP, not-found and malformed payloads are never silently
 * turned into empty or invented results.
 *
 * This is an educational reference, not medical advice; the screen
 * shows that disclaimer with the source attribution.
 */

import { fetchWithRetry } from '../reliability/fetchWithRetry';

/** Minimal response shape the layer needs — satisfied by global fetch. */
export interface DrugFetchResponse {
  ok: boolean;
  status: number;
  json(): Promise<unknown>;
}

/** Injectable fetcher (tests pass a fixture-backed stub). */
export type DrugFetcher = (url: string) => Promise<DrugFetchResponse>;

// Deadline + one transient retry (v92): raw fetch let a stalled
// RxNorm/openFDA connection spin the search forever. A 404 (drug not
// found) is deterministic and returns immediately, unretried.
const defaultFetcher: DrugFetcher = (url) =>
  fetchWithRetry(url, undefined, { timeoutMs: 12_000, retries: 1 });

export type DrugReferenceErrorKind = 'empty-query' | 'offline' | 'http' | 'invalid-response';

/** Honest, bilingual failure. `message` EN first, `messageAr` underneath. */
export class DrugReferenceError extends Error {
  readonly kind: DrugReferenceErrorKind;
  readonly messageAr: string;
  readonly status?: number;

  constructor(kind: DrugReferenceErrorKind, message: string, messageAr: string, status?: number) {
    super(message);
    this.name = 'DrugReferenceError';
    this.kind = kind;
    this.messageAr = messageAr;
    this.status = status;
  }
}

function emptyQueryError(): DrugReferenceError {
  return new DrugReferenceError(
    'empty-query',
    'Type a drug name first (for example: metformin).',
    'اكتب اسم الدواء أولاً (مثال: metformin).',
  );
}

function offlineError(): DrugReferenceError {
  return new DrugReferenceError(
    'offline',
    'Could not reach the drug database. Check your connection and try again — nothing is shown from cache.',
    'تعذّر الوصول إلى قاعدة بيانات الأدوية. تحقق من الاتصال وحاول مرة أخرى — لا يتم عرض أي بيانات مخزّنة.',
  );
}

function httpError(status: number, source: string): DrugReferenceError {
  return new DrugReferenceError(
    'http',
    `${source} returned an error (HTTP ${status}). Try again in a moment.`,
    `أرجع ${source} خطأ (HTTP ${status}). حاول مرة أخرى بعد لحظات.`,
    status,
  );
}

function invalidError(source: string): DrugReferenceError {
  return new DrugReferenceError(
    'invalid-response',
    `${source} returned data in an unexpected format, so nothing is shown rather than guessing.`,
    `أرجع ${source} بيانات بصيغة غير متوقعة، لذلك لا يتم عرض شيء بدلاً من التخمين.`,
  );
}

/** One RxNorm concept (ingredient, brand, clinical drug, …). */
export interface DrugConcept {
  rxcui: string;
  name: string;
  /** RxNorm term type, e.g. IN (ingredient), BN (brand name), SCD. */
  tty: string;
  synonym?: string;
}

/** Human labels for the RxNorm term types we surface, EN + AR. */
const TTY_LABELS: Record<string, { en: string; ar: string }> = {
  IN: { en: 'Ingredient', ar: 'المادة الفعّالة' },
  PIN: { en: 'Precise ingredient', ar: 'المادة الفعّالة بدقة' },
  MIN: { en: 'Multiple ingredients', ar: 'مواد فعّالة متعددة' },
  BN: { en: 'Brand name', ar: 'الاسم التجاري' },
  SCD: { en: 'Clinical drug', ar: 'دواء سريري (مادة + تركيز + شكل)' },
  SBD: { en: 'Branded drug', ar: 'دواء تجاري (اسم + تركيز + شكل)' },
  SCDF: { en: 'Clinical drug form', ar: 'شكل الدواء السريري' },
  SBDF: { en: 'Branded drug form', ar: 'شكل الدواء التجاري' },
  SCDC: { en: 'Clinical drug component', ar: 'مكوّن الدواء السريري' },
  SBDC: { en: 'Branded drug component', ar: 'مكوّن الدواء التجاري' },
  GPCK: { en: 'Generic pack', ar: 'عبوة جنيسة' },
  BPCK: { en: 'Branded pack', ar: 'عبوة تجارية' },
};

export function ttyLabel(tty: string): { en: string; ar: string } {
  return TTY_LABELS[tty] ?? { en: tty, ar: tty };
}

/** Ingredients/brands first — the most useful entry points for learners. */
const TTY_PRIORITY = [
  'IN',
  'PIN',
  'MIN',
  'BN',
  'SCD',
  'SBD',
  'SCDF',
  'SBDF',
  'SCDC',
  'SBDC',
  'GPCK',
  'BPCK',
];

function ttyRank(tty: string): number {
  const index = TTY_PRIORITY.indexOf(tty);
  return index === -1 ? TTY_PRIORITY.length : index;
}

export function buildRxNormUrl(name: string): string {
  return `https://rxnav.nlm.nih.gov/REST/drugs.json?name=${encodeURIComponent(name.trim())}`;
}

export function buildOpenFdaLabelUrl(genericName: string): string {
  const search = `openfda.generic_name:"${genericName.trim()}"`;
  return `https://api.fda.gov/drug/label.json?search=${encodeURIComponent(search)}&limit=1`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function asString(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : undefined;
}

function firstString(value: unknown): string | undefined {
  if (Array.isArray(value)) {
    for (const item of value) {
      const text = asString(item);
      if (text) return text;
    }
    return undefined;
  }
  return asString(value);
}

function stringList(value: unknown): string[] {
  if (!Array.isArray(value)) {
    const single = asString(value);
    return single ? [single] : [];
  }
  const out: string[] = [];
  for (const item of value) {
    const text = asString(item);
    if (text && !out.includes(text)) out.push(text);
  }
  return out;
}

/**
 * Parse an RxNorm `drugs.json` payload into deduplicated concepts,
 * ingredients/brands first. Suppressed concepts are dropped.
 * Throws DrugReferenceError('invalid-response') on a malformed payload;
 * a well-formed payload with no concepts returns [] (honest no-match).
 */
export function parseRxNormDrugs(payload: unknown, limit = 24): DrugConcept[] {
  if (!isRecord(payload) || !isRecord(payload.drugGroup)) {
    throw invalidError('RxNorm');
  }
  const groups = payload.drugGroup.conceptGroup;
  if (groups === undefined) return [];
  if (!Array.isArray(groups)) throw invalidError('RxNorm');

  const byRxcui = new Map<string, DrugConcept>();
  for (const group of groups) {
    if (!isRecord(group)) continue;
    const properties = group.conceptProperties;
    if (!Array.isArray(properties)) continue;
    for (const property of properties) {
      if (!isRecord(property)) continue;
      if (property.suppress === 'Y') continue;
      const rxcui = asString(property.rxcui);
      const name = asString(property.name);
      const tty = asString(property.tty) ?? asString(group.tty) ?? '';
      if (!rxcui || !name || byRxcui.has(rxcui)) continue;
      const synonym = asString(property.synonym);
      byRxcui.set(
        rxcui,
        synonym && synonym !== name ? { rxcui, name, tty, synonym } : { rxcui, name, tty },
      );
    }
  }

  return [...byRxcui.values()]
    .sort((a, b) => ttyRank(a.tty) - ttyRank(b.tty) || a.name.localeCompare(b.name))
    .slice(0, Math.max(0, limit));
}

/** The label sections the screen summarises — all verbatim from openFDA. */
export interface DrugLabelSummary {
  genericName?: string;
  brandNames: string[];
  manufacturer?: string;
  routes: string[];
  pharmClasses: string[];
  indications?: string;
  boxedWarning?: string;
  warnings?: string;
  contraindications?: string;
  dosage?: string;
  adverseReactions?: string;
  /** openFDA label effective date (YYYYMMDD as published), when present. */
  effectiveTime?: string;
}

/**
 * Parse an openFDA `drug/label.json` payload. Returns null when the
 * payload is well-formed but carries no label (honest no-match);
 * throws on a malformed payload.
 */
export function parseOpenFdaLabel(payload: unknown): DrugLabelSummary | null {
  if (!isRecord(payload)) throw invalidError('openFDA');
  const results = payload.results;
  if (results === undefined) return null;
  if (!Array.isArray(results)) throw invalidError('openFDA');
  const label = results.find(isRecord);
  if (!label) return null;

  const openfda = isRecord(label.openfda) ? label.openfda : {};
  return {
    genericName: firstString(openfda.generic_name),
    brandNames: stringList(openfda.brand_name),
    manufacturer: firstString(openfda.manufacturer_name),
    routes: stringList(openfda.route),
    pharmClasses: stringList(openfda.pharm_class_epc),
    indications: firstString(label.indications_and_usage),
    boxedWarning: firstString(label.boxed_warning),
    // Newer labels use warnings_and_cautions; older ones use warnings.
    warnings: firstString(label.warnings_and_cautions) ?? firstString(label.warnings),
    contraindications: firstString(label.contraindications),
    dosage: firstString(label.dosage_and_administration),
    adverseReactions: firstString(label.adverse_reactions),
    effectiveTime: asString(label.effective_time),
  };
}

/**
 * Shorten a long FDA section for the summary card, cutting at a
 * sentence or word boundary and marking the cut with an ellipsis.
 * The full text stays one tap away at the source; we never rewrite it.
 */
export function summarizeText(text: string, maxChars = 700): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxChars) return clean;
  const window = clean.slice(0, maxChars);
  const sentenceCut = Math.max(
    window.lastIndexOf('. '),
    window.lastIndexOf('! '),
    window.lastIndexOf('? '),
  );
  if (sentenceCut >= maxChars * 0.5) return `${window.slice(0, sentenceCut + 1)} …`;
  const wordCut = window.lastIndexOf(' ');
  return `${window.slice(0, wordCut > 0 ? wordCut : maxChars).trimEnd()} …`;
}

async function fetchJson(url: string, fetcher: DrugFetcher): Promise<DrugFetchResponse> {
  try {
    return await fetcher(url);
  } catch {
    throw offlineError();
  }
}

async function readJson(response: DrugFetchResponse, source: string): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    throw invalidError(source);
  }
}

/**
 * Search RxNorm by drug name (generic or brand). Returns [] when
 * RxNorm has no match; throws DrugReferenceError otherwise.
 */
export async function searchDrugs(
  name: string,
  fetcher: DrugFetcher = defaultFetcher,
): Promise<DrugConcept[]> {
  if (name.trim().length === 0) throw emptyQueryError();
  const response = await fetchJson(buildRxNormUrl(name), fetcher);
  if (!response.ok) throw httpError(response.status, 'RxNorm');
  return parseRxNormDrugs(await readJson(response, 'RxNorm'));
}

/**
 * Fetch the openFDA label for a generic name. openFDA answers 404
 * with a NOT_FOUND body when nothing matches — that is an honest
 * "no label found" (null), not an error. Network/HTTP/format
 * failures throw DrugReferenceError.
 */
export async function fetchDrugLabel(
  genericName: string,
  fetcher: DrugFetcher = defaultFetcher,
): Promise<DrugLabelSummary | null> {
  if (genericName.trim().length === 0) throw emptyQueryError();
  const response = await fetchJson(buildOpenFdaLabelUrl(genericName), fetcher);
  if (response.status === 404) return null;
  if (!response.ok) throw httpError(response.status, 'openFDA');
  return parseOpenFdaLabel(await readJson(response, 'openFDA'));
}

/**
 * Try label lookups for several candidate names in order (e.g. the
 * tapped RxNorm concept, then the learner's original search term —
 * a clinical-drug name like "metformin 500 MG Oral Tablet" rarely
 * matches openFDA's generic_name, the plain ingredient usually does).
 * Returns the first label found, or null when none of them match.
 */
export async function fetchDrugLabelForNames(
  names: string[],
  fetcher: DrugFetcher = defaultFetcher,
): Promise<DrugLabelSummary | null> {
  const seen = new Set<string>();
  for (const name of names) {
    const key = name.trim().toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    const label = await fetchDrugLabel(name, fetcher);
    if (label) return label;
  }
  return null;
}

/**
 * Nursing guide (Ahmed, 2026-12-11: «الأدوية عاوزك تضيف معلومات تفيد
 * التمريض عنها»). The Drug Reference is a live lookup, not a fixed drug
 * list, so the guide is built per result from fields the label already
 * carries — pharmacologic class, route, boxed warning, contraindications
 * — plus universal nursing checks. Class/route guidance is deliberately
 * GENERIC (labelled as such on screen): it never states a dose, rate or
 * numeric hold threshold, because those must come from the official
 * label, the prescriber's order and local protocol. EN first, Arabic
 * underneath, for every item.
 */
export interface BilingualText {
  en: string;
  ar: string;
}

export type NursingGuideSectionId =
  'assessment' | 'administration' | 'monitoring' | 'redFlags' | 'teaching';

export interface NursingGuideSection {
  id: NursingGuideSectionId;
  title: string;
  titleAr: string;
  items: BilingualText[];
}

export interface NursingGuide {
  /** True when at least one class rule matched the label/name. */
  isClassSpecific: boolean;
  matchedClasses: BilingualText[];
  matchedRoutes: string[];
  /** Honest scope note: generic guidance, not a drug-specific order. */
  scope: BilingualText;
  sections: NursingGuideSection[];
}

const bt = (en: string, ar: string): BilingualText => ({ en, ar });

const NURSING_SECTION_TITLES: Record<NursingGuideSectionId, { title: string; titleAr: string }> = {
  assessment: {
    title: 'Before giving — nursing assessment',
    titleAr: 'قبل الإعطاء — تقييم التمريض',
  },
  administration: { title: 'Administration tips', titleAr: 'نصائح طريقة الإعطاء' },
  monitoring: { title: 'Monitoring after giving', titleAr: 'المتابعة بعد الإعطاء' },
  redFlags: { title: 'Red flags — hold & notify', titleAr: 'علامات خطر — أوقف وأبلغ' },
  teaching: { title: 'Patient teaching', titleAr: 'تعليم المريض' },
};

const NURSING_SECTION_ORDER: NursingGuideSectionId[] = [
  'assessment',
  'administration',
  'monitoring',
  'redFlags',
  'teaching',
];

/** Universal checks that apply to every drug, whatever the class. */
const UNIVERSAL_NURSING: Record<NursingGuideSectionId, BilingualText[]> = {
  assessment: [
    bt(
      'Verify the order before giving: right patient, drug, dose, route, time and indication — and check allergy history and expiry date.',
      'تحقق من الأمر الطبي قبل الإعطاء: المريض والدواء والجرعة وطريقة الإعطاء والوقت وداعي الاستعمال الصحيح — وراجع حساسية المريض وتاريخ الصلاحية.',
    ),
    bt(
      'Screen the patient against the contraindications and warnings above, plus relevant vital signs, labs and current medicines; clarify any unclear order first.',
      'راجع حالة المريض مقابل موانع الاستعمال والتحذيرات أعلاه، مع العلامات الحيوية والتحاليل ذات الصلة والأدوية الحالية؛ واستوضح أي أمر غير واضح أولاً.',
    ),
  ],
  administration: [
    bt(
      'Prepare and give exactly as the label and order state (form, route, timing, food relation). Never crush, split or alter a form unless the label or pharmacy confirms it is safe.',
      'حضّر وأعطِ الدواء تماماً كما تنص النشرة والأمر الطبي (الشكل وطريقة الإعطاء والتوقيت والعلاقة بالأكل). لا تسحق أو تقسم أو تغيّر الشكل إلا إذا أكدت النشرة أو الصيدلية أن ذلك آمن.',
    ),
    bt(
      'Observe the patient taking/receiving it, then document drug, dose, route, time, site (if injected) and the patient’s response.',
      'لاحظ المريض أثناء تناول/تلقّي الدواء، ثم وثّق الدواء والجرعة وطريقة الإعطاء والوقت ومكان الحقن (إن وُجد) واستجابة المريض.',
    ),
  ],
  monitoring: [
    bt(
      'Reassess the effect against the indication (symptoms and relevant vital signs) after giving, at the interval your protocol sets.',
      'أعد تقييم التأثير مقابل داعي الاستعمال (الأعراض والعلامات الحيوية ذات الصلة) بعد الإعطاء، في الموعد الذي يحدده بروتوكول مكان عملك.',
    ),
    bt(
      'Watch for the adverse reactions listed above and document any new symptom, when it started, and what you did.',
      'راقب الآثار الجانبية المذكورة أعلاه ووثّق أي عرض جديد ومتى بدأ وما فعلته.',
    ),
  ],
  redFlags: [
    bt(
      'Hold the dose and notify the prescriber promptly if vital signs or labs fall outside the hold parameters in the order/protocol, or if a severe or unexpected reaction appears. This guide gives no numeric thresholds — use the ordered parameters.',
      'أوقف الجرعة وأبلغ الطبيب فوراً إذا خرجت العلامات الحيوية أو التحاليل عن حدود الإيقاف في الأمر الطبي/البروتوكول، أو ظهر تفاعل شديد أو غير متوقع. هذا الدليل لا يعطي حدوداً رقمية — استخدم الحدود المأمور بها.',
    ),
    bt(
      'Escalate urgently (emergency response per local protocol) for breathing difficulty, swelling of lips/tongue, chest pain, fainting, severe bleeding or reduced consciousness.',
      'صعّد فوراً (استجابة طارئة حسب بروتوكول مكان عملك) عند صعوبة التنفس أو تورم الشفاه/اللسان أو ألم الصدر أو الإغماء أو النزيف الشديد أو نقص الوعي.',
    ),
  ],
  teaching: [
    bt(
      'Explain in plain words what the drug is for, how and when to take it as prescribed, and what improvement to expect.',
      'اشرح بكلمات بسيطة الغرض من الدواء وكيف ومتى يتناوله كما وُصف، وما التحسن المتوقع.',
    ),
    bt(
      'Tell the patient to report rash, swelling, breathing trouble, unusual bleeding, severe dizziness or worsening symptoms — and to keep an up-to-date medicine list and never share medicines.',
      'أخبر المريض أن يبلغ عن الطفح أو التورم أو صعوبة التنفس أو النزيف غير المعتاد أو الدوخة الشديدة أو تدهور الأعراض — وأن يحتفظ بقائمة أدوية محدّثة ولا يشارك أدويته أبداً.',
    ),
  ],
};

interface NursingClassRule {
  id: string;
  label: BilingualText;
  /** Lowercase substrings matched against pharm class + generic/concept name. */
  patterns: string[];
  items: Partial<Record<NursingGuideSectionId, BilingualText>>;
}

/**
 * Generic class-based nursing guidance. One item per section per class;
 * qualitative only — no doses, rates or numeric thresholds anywhere.
 */
const NURSING_CLASS_RULES: NursingClassRule[] = [
  {
    id: 'insulin',
    label: bt('Insulin', 'الإنسولين'),
    patterns: ['insulin'],
    items: {
      assessment: bt(
        'Check current blood glucose, meal timing, last insulin and food intake, and any hypoglycemia signs before giving.',
        'افحص سكر الدم الحالي وتوقيت الوجبة وآخر جرعة إنسولين وتناول الطعام وأي علامات هبوط سكر قبل الإعطاء.',
      ),
      administration: bt(
        'Double-check insulin type, concentration and device per policy; rotate injection sites and never mix insulins unless the label/pharmacy allows it.',
        'تحقق مزدوجاً من نوع الإنسولين وتركيزه وأداة الحقن حسب السياسة؛ وبدّل أماكن الحقن ولا تخلط أنواع الإنسولين إلا إذا سمحت النشرة/الصيدلية.',
      ),
      monitoring: bt(
        'Recheck glucose as ordered and watch for sweating, tremor, hunger, palpitations or confusion (hypoglycemia).',
        'أعد فحص السكر كما هو مأمور وراقب التعرق والرعشة والجوع وخفقان القلب أو التشوش (هبوط السكر).',
      ),
      redFlags: bt(
        'If glucose is below the ordered parameter, the patient is symptomatic, or the expected meal is missed: hold/notify and follow the hypoglycemia protocol.',
        'إذا كان السكر أقل من الحد المأمور به أو ظهرت أعراض على المريض أو فاتت الوجبة المتوقعة: أوقف/أبلغ واتبع بروتوكول هبوط السكر.',
      ),
      teaching: bt(
        'Teach hypoglycemia signs, carrying fast-acting sugar as the care team advises, site rotation, and never sharing pen or needle.',
        'علّم المريض علامات هبوط السكر وحمل سكر سريع المفعول كما ينصح فريق الرعاية وتبديل أماكن الحقن وعدم مشاركة القلم أو الإبرة أبداً.',
      ),
    },
  },
  {
    id: 'antidiabetic',
    label: bt('Antidiabetic (non-insulin)', 'أدوية السكر (غير الإنسولين)'),
    patterns: [
      'biguanide',
      'sulfonylurea',
      'antidiabetic',
      'sodium-glucose cotransporter',
      'glucagon-like peptide',
      'dipeptidyl peptidase',
      'thiazolidinedione',
      'meglitinide',
      'alpha-glucosidase',
    ],
    items: {
      assessment: bt(
        'Check blood glucose, recent meals, hydration/acute illness, and the labs the label requires (for example renal function) before giving.',
        'افحص سكر الدم والوجبات الأخيرة والترطيب/المرض الحاد والتحاليل التي تتطلبها النشرة (مثل وظائف الكلى) قبل الإعطاء.',
      ),
      administration: bt(
        'Give in relation to meals exactly as the label/order states; report persistent nausea, vomiting or diarrhea instead of pushing through.',
        'أعطِ الدواء بالنسبة للوجبات تماماً كما تنص النشرة/الأمر؛ وأبلغ عن الغثيان أو القيء أو الإسهال المستمر بدل الاستمرار.',
      ),
      monitoring: bt(
        'Follow glucose trend, appetite/weight, gastrointestinal tolerance and signs of dehydration.',
        'تابع اتجاه سكر الدم والشهية/الوزن وتحمل الجهاز الهضمي وعلامات الجفاف.',
      ),
      redFlags: bt(
        'Notify urgently if the patient cannot eat, keeps vomiting, is acutely ill, or has rapid breathing, abdominal pain or severe fatigue.',
        'أبلغ فوراً إذا لم يستطع المريض الأكل أو استمر القيء أو كان مريضاً بشدة أو لديه تنفس سريع أو ألم بطن أو إجهاد شديد.',
      ),
      teaching: bt(
        'Agree a sick-day plan with the prescriber, keep a glucose log if asked, and ask which of the patient’s drugs can cause hypoglycemia.',
        'اتفق مع الطبيب على خطة لأيام المرض، واحتفظ بسجل سكر إذا طُلب، واسأل أي أدوية المريض قد تسبب هبوط السكر.',
      ),
    },
  },
  {
    id: 'anticoagulant',
    label: bt('Anticoagulant', 'مضاد التجلط'),
    patterns: ['anticoagulant', 'factor xa inhibitor', 'thrombin inhibitor', 'heparin', 'warfarin'],
    items: {
      assessment: bt(
        'Assess bleeding risk first: recent surgery/trauma, bruising, blood in urine or stool, ordered labs (for example platelets/INR) and interacting medicines.',
        'قيّم خطر النزيف أولاً: جراحة/إصابة حديثة، كدمات، دم في البول أو البراز، التحاليل المأمور بها (مثل الصفائح/INR) والأدوية المتفاعلة.',
      ),
      administration: bt(
        'Confirm indication and ordered lab monitoring; minimise trauma — avoid unnecessary punctures/intramuscular injections unless ordered, and apply pressure after any puncture.',
        'تأكد من داعي الاستعمال ومتابعة التحاليل المأمور بها؛ وقلّل الرضوض — تجنب الوخز/الحقن العضلي غير الضروري إلا بأمر، واضغط بعد أي وخز.',
      ),
      monitoring: bt(
        'Watch for bleeding or expanding bruises, pain/swelling of a limb, and follow ordered hemoglobin/platelet results.',
        'راقب النزيف أو اتساع الكدمات وألم/تورم الطرف، وتابع نتائج الهيموجلوبين/الصفائح المأمور بها.',
      ),
      redFlags: bt(
        'Hold and notify urgently for active bleeding, black stool, vomiting blood, severe headache, or after a fall/head injury.',
        'أوقف وأبلغ فوراً عند نزيف نشط أو براز أسود أو قيء دموي أو صداع شديد أو بعد سقوط/إصابة رأس.',
      ),
      teaching: bt(
        'Teach soft toothbrush/electric razor, reporting bleeding or unusual bruising, and informing dentists/surgeons; if on warfarin, keep vitamin K intake consistent as advised.',
        'علّم استخدام فرشاة أسنان ناعمة/ماكينة حلاقة كهربائية والإبلاغ عن النزيف أو الكدمات غير المعتادة وإخبار طبيب الأسنان/الجراح؛ وإذا كان على وارفارين فليثبّت تناول فيتامين K كما نُصح.',
      ),
    },
  },
  {
    id: 'antiplatelet',
    label: bt('Antiplatelet', 'مضاد الصفائح'),
    patterns: ['antiplatelet', 'platelet aggregation inhibitor', 'p2y12'],
    items: {
      assessment: bt(
        'Assess bleeding risk and planned procedures; ask about stents or recent cardiac intervention before any dose is delayed.',
        'قيّم خطر النزيف والإجراءات المخططة؛ واسأل عن الدعامات أو تدخل قلبي حديث قبل تأخير أي جرعة.',
      ),
      administration: bt(
        'Never stop or skip it before a procedure/stent milestone without the prescriber’s explicit instruction.',
        'لا توقفه أو تتخطَّه أبداً قبل إجراء/موعد دعامة دون تعليمات صريحة من الطبيب.',
      ),
      monitoring: bt(
        'Watch for bruising, nose/gum bleeding, blood in urine or stool, and unusual tiredness or pallor.',
        'راقب الكدمات ونزيف الأنف/اللثة والدم في البول أو البراز والتعب أو الشحوب غير المعتاد.',
      ),
      redFlags: bt(
        'Hold and notify urgently for active bleeding, black stool, vomiting blood or severe headache.',
        'أوقف وأبلغ فوراً عند نزيف نشط أو براز أسود أو قيء دموي أو صداع شديد.',
      ),
      teaching: bt(
        'Tell the patient to inform dentists/surgeons, report bleeding/bruising, and ask before using NSAIDs or alcohol.',
        'أخبر المريض أن يُعلم طبيب الأسنان/الجراح ويبلغ عن النزيف/الكدمات ويسأل قبل استخدام مضادات الالتهاب أو الكحول.',
      ),
    },
  },
  {
    id: 'ace-arb',
    label: bt('ACE inhibitor / ARB', 'مثبط ACE / حاصر مستقبلات الأنجيوتنسين'),
    patterns: [
      'angiotensin converting enzyme inhibitor',
      'angiotensin receptor blocker',
      'angiotensin ii receptor',
      'ace inhibitor',
    ],
    items: {
      assessment: bt(
        'Check blood pressure, ordered renal/potassium labs, history of cough or angioedema, and the label’s pregnancy contraindication.',
        'افحص ضغط الدم وتحاليل الكلى/البوتاسيوم المأمور بها وتاريخ السعال أو الوذمة الوعائية ومانع الحمل في النشرة.',
      ),
      administration: bt(
        'Give at the same time each day as ordered; help the patient rise slowly, especially after the first doses.',
        'أعطِه في نفس الوقت كل يوم كما هو مأمور؛ وساعد المريض على النهوض ببطء خاصة بعد الجرعات الأولى.',
      ),
      monitoring: bt(
        'Monitor blood pressure, dizziness, persistent cough, urine output and ordered renal/potassium results.',
        'راقب ضغط الدم والدوخة والسعال المستمر وكمية البول ونتائج الكلى/البوتاسيوم المأمور بها.',
      ),
      redFlags: bt(
        'Swelling of lips/tongue or breathing difficulty is an emergency; also notify for fainting or clearly reduced urine.',
        'تورم الشفاه/اللسان أو صعوبة التنفس حالة طارئة؛ وأبلغ أيضاً عن الإغماء أو نقص واضح في البول.',
      ),
      teaching: bt(
        'Teach rising slowly, reporting cough or any swelling, and avoiding salt substitutes/potassium supplements unless approved.',
        'علّم النهوض ببطء والإبلاغ عن السعال أو أي تورم وتجنب بدائل الملح/مكملات البوتاسيوم إلا بموافقة.',
      ),
    },
  },
  {
    id: 'beta-blocker',
    label: bt('Beta blocker', 'حاصر بيتا'),
    patterns: ['beta-adrenergic blocker', 'beta blocker'],
    items: {
      assessment: bt(
        'Check pulse and blood pressure before giving, ask about asthma/COPD, and remember it can mask hypoglycemia warning signs.',
        'افحص النبض وضغط الدم قبل الإعطاء، واسأل عن الربو/الانسداد الرئوي، وتذكّر أنه قد يُخفي علامات هبوط السكر.',
      ),
      administration: bt(
        'Give in relation to food as the label states, and never stop it abruptly — tapering is the prescriber’s decision.',
        'أعطِه بالنسبة للأكل كما تنص النشرة، ولا توقفه فجأة أبداً — الإيقاف التدريجي قرار الطبيب.',
      ),
      monitoring: bt(
        'Monitor pulse, blood pressure, dizziness, fatigue and any wheezing.',
        'راقب النبض وضغط الدم والدوخة والإجهاد وأي صفير تنفسي.',
      ),
      redFlags: bt(
        'Hold and notify for symptomatic slow pulse or low blood pressure (per ordered parameters), wheezing or fainting.',
        'أوقف وأبلغ عند بطء نبض أو انخفاض ضغط مصحوب بأعراض (حسب الحدود المأمور بها) أو صفير أو إغماء.',
      ),
      teaching: bt(
        'Teach rising slowly, never stopping suddenly, and reporting wheezing, swelling or symptoms of a very slow pulse.',
        'علّم النهوض ببطء وعدم الإيقاف المفاجئ أبداً والإبلاغ عن الصفير أو التورم أو أعراض بطء النبض الشديد.',
      ),
    },
  },
  {
    id: 'calcium-channel-blocker',
    label: bt('Calcium channel blocker', 'حاصر قنوات الكالسيوم'),
    patterns: ['calcium channel blocker'],
    items: {
      assessment: bt(
        'Check blood pressure and pulse, ankle swelling, and heart-failure symptoms (breathlessness, weight gain) before giving.',
        'افحص ضغط الدم والنبض وتورم الكاحل وأعراض فشل القلب (ضيق النفس، زيادة الوزن) قبل الإعطاء.',
      ),
      administration: bt(
        'Give at the same time daily and swallow the form whole as the label directs — extended-release forms must not be altered.',
        'أعطِه في نفس الوقت يومياً وابتلع الشكل كاملاً كما توجه النشرة — الأشكال ممتدة المفعول لا تُغيَّر.',
      ),
      monitoring: bt(
        'Monitor blood pressure, pulse, ankle swelling, headache/flushing and constipation.',
        'راقب ضغط الدم والنبض وتورم الكاحل والصداع/الاحمرار والإمساك.',
      ),
      redFlags: bt(
        'Notify urgently for fainting, chest pain, severe swelling with breathlessness, or symptomatic slow pulse.',
        'أبلغ فوراً عند الإغماء أو ألم الصدر أو تورم شديد مع ضيق نفس أو بطء نبض مصحوب بأعراض.',
      ),
      teaching: bt(
        'Teach rising slowly, reporting swelling, and asking the pharmacist/label about grapefruit and new medicines.',
        'علّم النهوض ببطء والإبلاغ عن التورم وسؤال الصيدلي/النشرة عن الجريب فروت والأدوية الجديدة.',
      ),
    },
  },
  {
    id: 'diuretic',
    label: bt('Diuretic', 'مدر للبول'),
    patterns: ['diuretic'],
    items: {
      assessment: bt(
        'Check blood pressure, weight, intake/output, edema and lung sounds, ordered electrolytes/renal labs, and ability to reach the toilet.',
        'افحص ضغط الدم والوزن والمدخول/المخرجات والوذمة وأصوات الرئة وتحاليل الأملاح/الكلى المأمور بها والقدرة على الوصول للحمّام.',
      ),
      administration: bt(
        'Give at the ordered time (morning dosing avoids night urination when so ordered); ensure toileting access and fall precautions.',
        'أعطِه في الوقت المأمور به (الجرعة الصباحية تتجنب التبول الليلي عندما تُطلب كذلك)؛ واضمن الوصول للحمّام واحتياطات السقوط.',
      ),
      monitoring: bt(
        'Follow urine output, daily weight, blood pressure, ordered electrolytes and signs of dehydration.',
        'تابع كمية البول والوزن اليومي وضغط الدم والأملاح المأمور بها وعلامات الجفاف.',
      ),
      redFlags: bt(
        'Notify for very low urine output, fainting, muscle weakness/cramps or new confusion.',
        'أبلغ عند نقص شديد في البول أو إغماء أو ضعف/شد عضلي أو تشوش جديد.',
      ),
      teaching: bt(
        'Teach rising slowly, daily weights if instructed, reporting dizziness/swelling/weight change per the care plan, and never adjusting the dose alone.',
        'علّم النهوض ببطء والوزن اليومي إذا طُلب والإبلاغ عن الدوخة/التورم/تغير الوزن حسب خطة الرعاية وعدم تعديل الجرعة منفرداً أبداً.',
      ),
    },
  },
  {
    id: 'opioid',
    label: bt('Opioid', 'أفيوني (مسكن قوي)'),
    patterns: ['opioid agonist', 'opioid analgesic'],
    items: {
      assessment: bt(
        'Assess pain, sedation level, respiratory rate/depth, bowel function, other sedatives/alcohol, and naloxone availability per protocol.',
        'قيّم الألم ومستوى التخدير ومعدل/عمق التنفس ووظيفة الأمعاء والمهدئات الأخرى/الكحول وتوفر النالوكسون حسب البروتوكول.',
      ),
      administration: bt(
        'Verify form and dose carefully, never crush extended-release forms, and store/count controlled drugs per policy.',
        'تحقق من الشكل والجرعة بعناية، ولا تسحق الأشكال ممتدة المفعول أبداً، وخزّن/عُدّ الأدوية الخاضعة للرقابة حسب السياسة.',
      ),
      monitoring: bt(
        'Reassess pain relief together with sedation and breathing; watch nausea, constipation and urinary retention.',
        'أعد تقييم تخفيف الألم مع التخدير والتنفس؛ وراقب الغثيان والإمساك واحتباس البول.',
      ),
      redFlags: bt(
        'Difficult to arouse or slow/shallow breathing is an emergency — escalate and give naloxone only per order/protocol.',
        'صعوبة الإيقاظ أو التنفس البطيء/السطحي حالة طارئة — صعّد وأعطِ النالوكسون فقط حسب الأمر/البروتوكول.',
      ),
      teaching: bt(
        'Teach constipation prevention as advised, no alcohol or driving while sedated, safe storage/disposal, and never sharing.',
        'علّم الوقاية من الإمساك كما نُصح، ولا كحول أو قيادة أثناء التخدير، والتخزين/التخلص الآمن، وعدم المشاركة أبداً.',
      ),
    },
  },
  {
    id: 'sedative',
    label: bt('Benzodiazepine / sedative-hypnotic', 'بنزوديازيبين / مهدئ منوّم'),
    patterns: ['benzodiazepine', 'sedative', 'hypnotic'],
    items: {
      assessment: bt(
        'Check sedation, breathing, fall risk, alcohol/other sedative use and history of dependence before giving.',
        'افحص التخدير والتنفس وخطر السقوط واستخدام الكحول/مهدئات أخرى وتاريخ الاعتماد قبل الإعطاء.',
      ),
      administration: bt(
        'Give at the ordered time (often bedtime) and supervise walking/toileting afterwards.',
        'أعطِه في الوقت المأمور به (غالباً قبل النوم) وأشرف على المشي/الحمّام بعده.',
      ),
      monitoring: bt(
        'Monitor sedation, balance, memory/confusion — especially in older patients — and breathing.',
        'راقب التخدير والتوازن والذاكرة/التشوش — خاصة عند كبار السن — والتنفس.',
      ),
      redFlags: bt(
        'Notify urgently if the patient is hard to arouse, breathing slowly, or has fallen.',
        'أبلغ فوراً إذا صعب إيقاظ المريض أو تنفس ببطء أو سقط.',
      ),
      teaching: bt(
        'Teach no alcohol, no driving while drowsy, and never stopping abruptly after regular use — ask about tapering.',
        'علّم لا كحول ولا قيادة أثناء النعاس وعدم الإيقاف المفاجئ أبداً بعد استخدام منتظم — واسأل عن الإيقاف التدريجي.',
      ),
    },
  },
  {
    id: 'anti-infective',
    label: bt(
      'Anti-infective (antibiotic/antifungal/antiviral)',
      'مضاد عدوى (مضاد حيوي/فطري/فيروسي)',
    ),
    patterns: [
      'antibacterial',
      'antibiotic',
      'penicillin',
      'cephalosporin',
      'fluoroquinolone',
      'macrolide',
      'aminoglycoside',
      'glycopeptide',
      'antifungal',
      'antiviral',
      'sulfonamide',
    ],
    items: {
      assessment: bt(
        'Take a detailed allergy history, assess infection signs, ensure ordered cultures/labs are taken before the first dose when required, and check renal function.',
        'خذ تاريخ حساسية مفصلاً، وقيّم علامات العدوى، وتأكد من أخذ المزارع/التحاليل المأمور بها قبل الجرعة الأولى عند الحاجة، وافحص وظائف الكلى.',
      ),
      administration: bt(
        'Keep exact timing/spacing and infusion rate/site care per label; give the full ordered course unless the prescriber stops it.',
        'حافظ على التوقيت/الفواصل الدقيقة ومعدل التسريب/رعاية المكان حسب النشرة؛ وأعطِ الكورس المأمور به كاملاً إلا إذا أوقفه الطبيب.',
      ),
      monitoring: bt(
        'Follow temperature and infection symptoms, rash, diarrhea and superinfection signs; monitor kidney/hearing tests when the label requires them.',
        'تابع الحرارة وأعراض العدوى والطفح والإسهال وعلامات العدوى الإضافية؛ وراقب اختبارات الكلى/السمع عندما تتطلبها النشرة.',
      ),
      redFlags: bt(
        'Escalate urgently for anaphylaxis signs, severe/blistering rash, severe watery or bloody diarrhea, or reduced urine.',
        'صعّد فوراً عند علامات الحساسية المفرطة أو طفح شديد/متقرح أو إسهال مائي أو دموي شديد أو نقص البول.',
      ),
      teaching: bt(
        'Teach finishing as prescribed unless told to stop, reporting rash/diarrhea, and asking about food/antacid spacing from the label.',
        'علّم إكمال العلاج كما وُصف إلا إذا قيل توقف، والإبلاغ عن الطفح/الإسهال، والسؤال عن فواصل الأكل/مضادات الحموضة من النشرة.',
      ),
    },
  },
  {
    id: 'nsaid',
    label: bt('NSAID', 'مضاد التهاب غير ستيرويدي'),
    patterns: ['nonsteroidal anti-inflammatory', 'cyclooxygenase inhibitor', 'nsaid'],
    items: {
      assessment: bt(
        'Ask about ulcer/GI bleeding, kidney problems, asthma, blood pressure, and anticoagulant/antiplatelet use before giving.',
        'اسأل عن القرحة/نزيف الجهاز الهضمي ومشاكل الكلى والربو وضغط الدم واستخدام مضادات التجلط/الصفائح قبل الإعطاء.',
      ),
      administration: bt(
        'Give with food or milk if the label allows, and use only the ordered dose and duration.',
        'أعطِه مع الأكل أو الحليب إذا سمحت النشرة، واستخدم فقط الجرعة والمدة المأمور بهما.',
      ),
      monitoring: bt(
        'Monitor pain relief, stomach pain, black stool, swelling, blood pressure and urine output.',
        'راقب تخفيف الألم وألم المعدة والبراز الأسود والتورم وضغط الدم وكمية البول.',
      ),
      redFlags: bt(
        'Hold and notify for vomiting blood, black stool, severe stomach pain, swelling/wheeze or reduced urine.',
        'أوقف وأبلغ عند قيء دموي أو براز أسود أو ألم معدة شديد أو تورم/صفير أو نقص البول.',
      ),
      teaching: bt(
        'Teach avoiding alcohol and other NSAIDs unless approved, and reporting bleeding, swelling or stomach pain.',
        'علّم تجنب الكحول ومضادات الالتهاب الأخرى إلا بموافقة، والإبلاغ عن النزيف أو التورم أو ألم المعدة.',
      ),
    },
  },
  {
    id: 'acetaminophen',
    label: bt('Acetaminophen (paracetamol)', 'أسيتامينوفين (باراسيتامول)'),
    patterns: ['acetaminophen', 'paracetamol'],
    items: {
      assessment: bt(
        'Check every other medicine for hidden acetaminophen, plus liver disease and alcohol use, before giving.',
        'افحص كل دواء آخر بحثاً عن أسيتامينوفين مخفي، مع مرض الكبد واستخدام الكحول، قبل الإعطاء.',
      ),
      administration: bt(
        'Check combination-product labels to avoid duplicating the ingredient, and never exceed the maximum in the order/label.',
        'افحص ملصقات الأدوية المركبة لتجنب تكرار المادة، ولا تتجاوز أبداً الحد الأقصى في الأمر/النشرة.',
      ),
      monitoring: bt(
        'Reassess pain/fever and watch for nausea, right-upper-abdominal pain or jaundice.',
        'أعد تقييم الألم/الحرارة وراقب الغثيان أو ألم أعلى البطن الأيمن أو اليرقان.',
      ),
      redFlags: bt(
        'Notify urgently for jaundice, dark urine, severe nausea/abdominal pain, or any suspected extra dose.',
        'أبلغ فوراً عند اليرقان أو البول الداكن أو غثيان/ألم بطن شديد أو أي جرعة إضافية مشتبه بها.',
      ),
      teaching: bt(
        'Teach reading labels of cold/pain products, never combining them blindly, and reporting liver symptoms.',
        'علّم قراءة ملصقات أدوية البرد/الألم وعدم جمعها دون فحص أبداً والإبلاغ عن أعراض الكبد.',
      ),
    },
  },
  {
    id: 'corticosteroid',
    label: bt('Corticosteroid', 'كورتيكوستيرويد'),
    patterns: ['corticosteroid', 'glucocorticoid'],
    items: {
      assessment: bt(
        'Assess infection signs, blood glucose, blood pressure, mood/sleep, ulcer symptoms and the planned taper before giving.',
        'قيّم علامات العدوى وسكر الدم وضغط الدم والمزاج/النوم وأعراض القرحة وخطة الإيقاف التدريجي قبل الإعطاء.',
      ),
      administration: bt(
        'Give in the morning with food when so ordered/labelled, and never stop abruptly after prolonged use.',
        'أعطِه صباحاً مع الأكل عندما يُطلب/تذكر النشرة ذلك، ولا توقفه فجأة أبداً بعد استخدام طويل.',
      ),
      monitoring: bt(
        'Monitor glucose, blood pressure, weight/swelling, mood, and infection signs — steroids can mask fever.',
        'راقب السكر وضغط الدم والوزن/التورم والمزاج وعلامات العدوى — الستيرويدات قد تُخفي الحرارة.',
      ),
      redFlags: bt(
        'Notify for fever or infection signs, severe mood change, black stool, or symptoms of very high glucose per the care plan.',
        'أبلغ عن الحرارة أو علامات العدوى أو تغير مزاج شديد أو براز أسود أو أعراض ارتفاع سكر شديد حسب خطة الرعاية.',
      ),
      teaching: bt(
        'Teach following the taper exactly, carrying steroid information if advised, reporting infection, and never stopping suddenly.',
        'علّم اتباع الإيقاف التدريجي بدقة وحمل معلومات الستيرويد إذا نُصح والإبلاغ عن العدوى وعدم الإيقاف المفاجئ أبداً.',
      ),
    },
  },
  {
    id: 'bronchodilator',
    label: bt('Bronchodilator / asthma therapy', 'موسع شعب / علاج الربو'),
    patterns: [
      'bronchodilator',
      'beta2-adrenergic agonist',
      'beta-2 adrenergic agonist',
      'leukotriene',
    ],
    items: {
      assessment: bt(
        'Assess breathing, oxygen saturation, wheeze, inhaler technique, triggers and how often rescue therapy is being needed.',
        'قيّم التنفس وتشبع الأكسجين والصفير وتقنية البخاخ والمحفزات وعدد مرات الحاجة لعلاج الإنقاذ.',
      ),
      administration: bt(
        'Check inhaler/spacer technique and inhaler order per care plan; rinse the mouth after an inhaled corticosteroid.',
        'افحص تقنية البخاخ/الأنبوب الفاصل وترتيب البخاخات حسب خطة الرعاية؛ وتمضمض بعد الكورتيكوستيرويد المستنشق.',
      ),
      monitoring: bt(
        'Monitor breathing relief, tremor, palpitations, and whether rescue use is increasing.',
        'راقب تحسن التنفس والرعشة وخفقان القلب وما إذا كان استخدام الإنقاذ يتزايد.',
      ),
      redFlags: bt(
        'Worsening breathlessness, rescue therapy not helping, blue lips or inability to speak in full sentences is an emergency.',
        'تدهور ضيق النفس أو عدم مساعدة علاج الإنقاذ أو ازرقاق الشفاه أو عدم القدرة على الكلام بجمل كاملة حالة طارئة.',
      ),
      teaching: bt(
        'Teach technique, the controller-versus-rescue difference, the written action plan, and keeping rescue therapy accessible.',
        'علّم التقنية والفرق بين العلاج الوقائي والإنقاذي وخطة العمل المكتوبة وإبقاء علاج الإنقاذ في المتناول.',
      ),
    },
  },
  {
    id: 'statin',
    label: bt('Statin / lipid-lowering', 'ستاتين / خافض دهون'),
    patterns: ['hmg-coa reductase inhibitor'],
    items: {
      assessment: bt(
        'Ask about muscle pain history, liver problems, interacting medicines, and ordered lipid/liver labs before giving.',
        'اسأل عن تاريخ ألم العضلات ومشاكل الكبد والأدوية المتفاعلة وتحاليل الدهون/الكبد المأمور بها قبل الإعطاء.',
      ),
      administration: bt(
        'Give at the exact ordered time — timing differs between products, so follow this label.',
        'أعطِه في الوقت المأمور به بدقة — التوقيت يختلف بين المنتجات، فاتبع نشرة هذا الدواء.',
      ),
      monitoring: bt(
        'Watch for unexplained muscle pain/weakness and jaundice, and follow ordered lipid results.',
        'راقب ألم/ضعف عضلات غير مفسّر واليرقان، وتابع نتائج الدهون المأمور بها.',
      ),
      redFlags: bt(
        'Hold and notify for severe muscle pain/weakness with dark urine or fever, or for jaundice.',
        'أوقف وأبلغ عند ألم/ضعف عضلات شديد مع بول داكن أو حرارة، أو عند اليرقان.',
      ),
      teaching: bt(
        'Teach reporting muscle symptoms, following the diet/activity plan, and checking new medicines with the pharmacist.',
        'علّم الإبلاغ عن أعراض العضلات واتباع خطة الغذاء/النشاط وفحص الأدوية الجديدة مع الصيدلي.',
      ),
    },
  },
  {
    id: 'acid-suppression',
    label: bt('PPI / H2 blocker (acid suppression)', 'مثبط مضخة بروتون / حاصر H2 (تقليل الحموضة)'),
    patterns: ['proton pump inhibitor', 'histamine h2', 'h2 receptor antagonist'],
    items: {
      assessment: bt(
        'Assess reflux/ulcer symptoms and alarm signs (bleeding, persistent vomiting, weight loss), plus interacting medicines.',
        'قيّم أعراض الارتجاع/القرحة وعلامات الإنذار (نزيف، قيء مستمر، فقدان وزن) مع الأدوية المتفاعلة.',
      ),
      administration: bt(
        'Give in relation to meals exactly as the label states and swallow the form as directed.',
        'أعطِه بالنسبة للوجبات تماماً كما تنص النشرة وابتلع الشكل كما هو موجّه.',
      ),
      monitoring: bt(
        'Monitor symptom relief, diarrhea and headache; follow long-term labs only when ordered.',
        'راقب تحسن الأعراض والإسهال والصداع؛ وتابع تحاليل المدى الطويل فقط عندما تُطلب.',
      ),
      redFlags: bt(
        'Notify urgently for vomiting blood, black stool, severe abdominal pain, persistent vomiting or weight loss.',
        'أبلغ فوراً عند قيء دموي أو براز أسود أو ألم بطن شديد أو قيء مستمر أو فقدان وزن.',
      ),
      teaching: bt(
        'Teach taking it as directed, asking about antacid spacing, reporting alarm symptoms, and not continuing indefinitely without review.',
        'علّم تناوله كما وُجّه والسؤال عن فواصل مضادات الحموضة والإبلاغ عن علامات الإنذار وعدم الاستمرار بلا نهاية دون مراجعة.',
      ),
    },
  },
  {
    id: 'antidepressant',
    label: bt('Antidepressant (SSRI/SNRI)', 'مضاد اكتئاب (SSRI/SNRI)'),
    patterns: ['selective serotonin reuptake', 'serotonin and norepinephrine reuptake'],
    items: {
      assessment: bt(
        'Assess mood and suicide-risk safety, other serotonergic medicines, bleeding risk, and ordered labs before giving.',
        'قيّم المزاج وسلامة خطر الانتحار والأدوية السيروتونينية الأخرى وخطر النزيف والتحاليل المأمور بها قبل الإعطاء.',
      ),
      administration: bt(
        'Give at the same time daily and never stop abruptly — discontinuation symptoms need a prescriber taper.',
        'أعطِه في نفس الوقت يومياً ولا توقفه فجأة أبداً — أعراض الإيقاف تحتاج إيقافاً تدريجياً من الطبيب.',
      ),
      monitoring: bt(
        'Monitor mood/safety especially early and after dose changes, sleep, GI effects, and serotonin-syndrome signs.',
        'راقب المزاج/السلامة خاصة مبكراً وبعد تغيير الجرعة والنوم وآثار الجهاز الهضمي وعلامات متلازمة السيروتونين.',
      ),
      redFlags: bt(
        'Suicidal intent needs urgent safety escalation; agitation with fever, rigidity, tremor or diarrhea may be serotonin syndrome — escalate urgently.',
        'نية الانتحار تحتاج تصعيد سلامة فورياً؛ والهياج مع حرارة وتيبس ورعشة أو إسهال قد يكون متلازمة سيروتونين — صعّد فوراً.',
      ),
      teaching: bt(
        'Explain benefit builds over weeks as counselled, keep taking it, report worsening mood, and ask before alcohol or new medicines.',
        'اشرح أن الفائدة تتراكم عبر أسابيع كما نُصح، واستمر في تناوله، وأبلغ عن تدهور المزاج، واسأل قبل الكحول أو أدوية جديدة.',
      ),
    },
  },
  {
    id: 'antipsychotic',
    label: bt('Antipsychotic', 'مضاد ذهان'),
    patterns: ['antipsychotic'],
    items: {
      assessment: bt(
        'Assess mental state and safety, movement-disorder history, blood pressure/metabolic status, and ordered ECG/labs.',
        'قيّم الحالة العقلية والسلامة وتاريخ اضطرابات الحركة وضغط الدم/الحالة الأيضية وتخطيط القلب/التحاليل المأمور بها.',
      ),
      administration: bt(
        'Supervise adherence, help the patient rise slowly, and use label injection-site technique for long-acting forms.',
        'أشرف على الالتزام وساعد المريض على النهوض ببطء واستخدم تقنية مكان الحقن في النشرة للأشكال طويلة المفعول.',
      ),
      monitoring: bt(
        'Monitor sedation, postural dizziness, stiffness/restlessness, weight, glucose and lipids as ordered.',
        'راقب التخدير ودوخة الوضعية والتيبس/التململ والوزن والسكر والدهون كما هو مأمور.',
      ),
      redFlags: bt(
        'Fever with rigidity and confusion is an emergency; also escalate uncontrolled movements, fainting or suicidal thoughts.',
        'الحرارة مع التيبس والتشوش حالة طارئة؛ وصعّد أيضاً الحركات غير المتحكم بها أو الإغماء أو أفكار الانتحار.',
      ),
      teaching: bt(
        'Teach rising slowly, reporting stiffness/restlessness/fever, and keeping metabolic follow-up appointments.',
        'علّم النهوض ببطء والإبلاغ عن التيبس/التململ/الحرارة والالتزام بمواعيد متابعة الأيض.',
      ),
    },
  },
  {
    id: 'antiepileptic',
    label: bt('Antiepileptic / anticonvulsant', 'مضاد صرع / مضاد تشنجات'),
    patterns: ['anticonvulsant', 'antiepileptic'],
    items: {
      assessment: bt(
        'Review seizure type/frequency, adherence, mood/safety, interacting medicines and ordered drug-level labs.',
        'راجع نوع/تكرار النوبات والالتزام والمزاج/السلامة والأدوية المتفاعلة وتحاليل مستوى الدواء المأمور بها.',
      ),
      administration: bt(
        'Give at the same times daily, swallow the form as directed, and never stop abruptly.',
        'أعطِه في نفس الأوقات يومياً وابتلع الشكل كما هو موجّه ولا توقفه فجأة أبداً.',
      ),
      monitoring: bt(
        'Keep a seizure diary; monitor sedation, balance, rash and ordered labs.',
        'احتفظ بمفكرة نوبات؛ وراقب التخدير والتوازن والطفح والتحاليل المأمور بها.',
      ),
      redFlags: bt(
        'Notify urgently for increased seizures, severe/blistering rash, suicidal thoughts, or severe dizziness with falls.',
        'أبلغ فوراً عند زيادة النوبات أو طفح شديد/متقرح أو أفكار انتحار أو دوخة شديدة مع سقوط.',
      ),
      teaching: bt(
        'Teach strict adherence, seizure precautions and local driving rules, and reporting rash or mood change.',
        'علّم الالتزام الصارم واحتياطات النوبات وقواعد القيادة المحلية والإبلاغ عن الطفح أو تغير المزاج.',
      ),
    },
  },
  {
    id: 'digoxin-antiarrhythmic',
    label: bt('Digoxin / antiarrhythmic', 'ديجوكسين / مضاد اضطراب نظم'),
    patterns: ['cardiac glycoside', 'digoxin', 'antiarrhythmic'],
    items: {
      assessment: bt(
        'Check apical pulse and rhythm, blood pressure/ECG, ordered potassium/magnesium and renal labs, and toxicity signs before giving.',
        'افحص النبض القمي والنظم وضغط الدم/تخطيط القلب وتحاليل البوتاسيوم/المغنيسيوم والكلى المأمور بها وعلامات السمية قبل الإعطاء.',
      ),
      administration: bt(
        'Confirm the ordered pulse hold parameters first, give at the same time daily, and follow label rate for any IV form.',
        'تأكد أولاً من حدود إيقاف النبض المأمور بها، وأعطِه في نفس الوقت يومياً، واتبع معدل النشرة لأي شكل وريدي.',
      ),
      monitoring: bt(
        'Monitor rhythm, nausea/appetite, vision changes, confusion and ordered electrolytes.',
        'راقب النظم والغثيان/الشهية وتغيرات الرؤية والتشوش والأملاح المأمور بها.',
      ),
      redFlags: bt(
        'Hold and notify for vomiting, yellow/green vision or halos, confusion, palpitations, fainting or symptomatic slow pulse.',
        'أوقف وأبلغ عند القيء أو رؤية صفراء/خضراء أو هالات أو تشوش أو خفقان أو إغماء أو بطء نبض مصحوب بأعراض.',
      ),
      teaching: bt(
        'Teach pulse checking if instructed, reporting nausea/vision change/palpitations, and asking before doubling a missed dose.',
        'علّم فحص النبض إذا طُلب والإبلاغ عن الغثيان/تغير الرؤية/الخفقان والسؤال قبل مضاعفة جرعة فائتة.',
      ),
    },
  },
  {
    id: 'nitrate-vasodilator',
    label: bt('Nitrate', 'نترات'),
    patterns: ['nitrate', 'nitroglycerin'],
    items: {
      assessment: bt(
        'Assess chest pain, blood pressure and pulse, and ask about erectile-dysfunction medicines (dangerous interaction) before giving.',
        'قيّم ألم الصدر وضغط الدم والنبض، واسأل عن أدوية ضعف الانتصاب (تفاعل خطير) قبل الإعطاء.',
      ),
      administration: bt(
        'Have the patient sit or lie down first; use the exact label technique for the form, and rotate/remove patches as directed.',
        'اجعل المريض يجلس أو يستلقي أولاً؛ واستخدم تقنية النشرة الدقيقة للشكل، وبدّل/أزل اللصقات كما هو موجّه.',
      ),
      monitoring: bt(
        'Monitor pain relief, blood pressure, headache, flushing and dizziness.',
        'راقب تخفيف الألم وضغط الدم والصداع والاحمرار والدوخة.',
      ),
      redFlags: bt(
        'Chest pain that persists or worsens is an emergency; also notify for fainting or severe headache.',
        'ألم الصدر المستمر أو المتدهور حالة طارئة؛ وأبلغ أيضاً عن الإغماء أو الصداع الشديد.',
      ),
      teaching: bt(
        'Teach sitting down to take it, following the chest-pain action plan/emergency advice, and telling every clinician about interacting medicines.',
        'علّم الجلوس لتناوله واتباع خطة عمل ألم الصدر/نصيحة الطوارئ وإخبار كل طبيب عن الأدوية المتفاعلة.',
      ),
    },
  },
  {
    id: 'thyroid',
    label: bt('Thyroid hormone', 'هرمون الغدة الدرقية'),
    patterns: ['thyroid hormone', 'levothyroxine'],
    items: {
      assessment: bt(
        'Check pulse, blood pressure, weight, hypo/hyperthyroid symptoms, cardiac history and ordered thyroid labs.',
        'افحص النبض وضغط الدم والوزن وأعراض قصور/فرط الدرقية وتاريخ القلب وتحاليل الدرقية المأمور بها.',
      ),
      administration: bt(
        'Give at the same time on an empty stomach as labelled, spacing iron, calcium and antacids per label/pharmacist.',
        'أعطِه في نفس الوقت على معدة فارغة كما في النشرة، مع مباعدة الحديد والكالسيوم ومضادات الحموضة حسب النشرة/الصيدلي.',
      ),
      monitoring: bt(
        'Monitor pulse, palpitations, tremor, weight, heat intolerance and ordered thyroid results.',
        'راقب النبض والخفقان والرعشة والوزن وعدم تحمل الحرارة ونتائج الدرقية المأمور بها.',
      ),
      redFlags: bt(
        'Notify urgently for chest pain, palpitations, severe tremor, fever or confusion.',
        'أبلغ فوراً عند ألم الصدر أو الخفقان أو رعشة شديدة أو حرارة أو تشوش.',
      ),
      teaching: bt(
        'Teach long-term adherence, spacing supplements, keeping the same product if advised, and reporting palpitations.',
        'علّم الالتزام طويل المدى ومباعدة المكملات والثبات على نفس المنتج إذا نُصح والإبلاغ عن الخفقان.',
      ),
    },
  },
  {
    id: 'antihistamine',
    label: bt('Antihistamine', 'مضاد هيستامين'),
    patterns: ['antihistamine', 'histamine h1'],
    items: {
      assessment: bt(
        'Assess allergy symptoms, sedation/fall risk, urinary retention and glaucoma history per label warnings.',
        'قيّم أعراض الحساسية وخطر التخدير/السقوط واحتباس البول وتاريخ الجلوكوما حسب تحذيرات النشرة.',
      ),
      administration: bt(
        'Give sedating forms at bedtime when so ordered, and supervise walking afterwards.',
        'أعطِ الأشكال المهدئة قبل النوم عندما تُطلب كذلك، وأشرف على المشي بعدها.',
      ),
      monitoring: bt(
        'Monitor symptom relief, drowsiness, dry mouth, urinary retention and confusion in older patients.',
        'راقب تحسن الأعراض والنعاس وجفاف الفم واحتباس البول والتشوش عند كبار السن.',
      ),
      redFlags: bt(
        'Notify urgently if hard to arouse, breathing is difficult, urine is retained, or confusion is severe.',
        'أبلغ فوراً إذا صعب الإيقاظ أو صعب التنفس أو احتُبس البول أو كان التشوش شديداً.',
      ),
      teaching: bt(
        'Teach driving/alcohol caution while drowsy and sips of fluid for dry mouth if fluids are allowed.',
        'علّم الحذر في القيادة/الكحول أثناء النعاس ورشفات سوائل لجفاف الفم إذا كانت السوائل مسموحة.',
      ),
    },
  },
  {
    id: 'antineoplastic',
    label: bt('Antineoplastic (chemotherapy)', 'مضاد أورام (علاج كيميائي)'),
    patterns: ['antineoplastic', 'cytotoxic'],
    items: {
      assessment: bt(
        'Verify protocol/cycle with a second checker, ordered labs and organ function, infection signs, allergy and extravasation risk.',
        'تحقق من البروتوكول/الدورة مع فاحص ثانٍ والتحاليل ووظائف الأعضاء المأمور بها وعلامات العدوى والحساسية وخطر التسرب خارج الوريد.',
      ),
      administration: bt(
        'Use label/policy protective handling, confirm line patency, monitor the infusion closely, and give ordered pre-medication (for example antiemetic) first.',
        'استخدم التعامل الوقائي حسب النشرة/السياسة، وتأكد من سلامة الخط، وراقب التسريب عن قرب، وأعطِ الدواء التمهيدي المأمور به (مثل مضاد القيء) أولاً.',
      ),
      monitoring: bt(
        'Watch infusion reaction, site pain/swelling (extravasation), nausea, and ordered blood counts for infection/bleeding risk.',
        'راقب تفاعل التسريب وألم/تورم المكان (التسرب) والغثيان وتعداد الدم المأمور به لخطر العدوى/النزيف.',
      ),
      redFlags: bt(
        'Stop the infusion and notify per protocol for leakage, site pain/swelling or allergic signs; fever during low immunity is urgent.',
        'أوقف التسريب وأبلغ حسب البروتوكول عند التسرب أو ألم/تورم المكان أو علامات الحساسية؛ والحرارة أثناء نقص المناعة عاجلة.',
      ),
      teaching: bt(
        'Teach infection/bleeding precautions, reporting fever, site pain, mouth sores or vomiting, and safe body-fluid handling as instructed.',
        'علّم احتياطات العدوى/النزيف والإبلاغ عن الحرارة أو ألم المكان أو قرح الفم أو القيء والتعامل الآمن مع سوائل الجسم كما وُجّه.',
      ),
    },
  },
  {
    id: 'immunosuppressant',
    label: bt('Immunosuppressant', 'مثبط مناعة'),
    patterns: ['immunosuppressant', 'calcineurin inhibitor'],
    items: {
      assessment: bt(
        'Check infection signs, ordered renal/blood-pressure/glucose labs and drug levels, interacting medicines, and vaccine questions for the team.',
        'افحص علامات العدوى وتحاليل الكلى/ضغط الدم/السكر ومستويات الدواء المأمور بها والأدوية المتفاعلة وأسئلة اللقاحات للفريق.',
      ),
      administration: bt(
        'Keep exact timing; take ordered trough levels before the dose, and keep food relation consistent per label.',
        'حافظ على التوقيت الدقيق؛ وخذ مستويات ما قبل الجرعة المأمور بها قبل الجرعة، وثبّت العلاقة بالأكل حسب النشرة.',
      ),
      monitoring: bt(
        'Monitor infection signs, renal function, blood pressure, tremor, glucose and ordered drug levels.',
        'راقب علامات العدوى ووظائف الكلى وضغط الدم والرعشة والسكر ومستويات الدواء المأمور بها.',
      ),
      redFlags: bt(
        'Notify urgently for fever or infection signs, reduced urine, severe tremor or confusion.',
        'أبلغ فوراً عند الحرارة أو علامات العدوى أو نقص البول أو رعشة شديدة أو تشوش.',
      ),
      teaching: bt(
        'Teach hand hygiene, avoiding sick contacts, exact adherence, reporting fever, and informing every clinician/dentist.',
        'علّم نظافة اليدين وتجنب مخالطة المرضى والالتزام الدقيق والإبلاغ عن الحرارة وإخبار كل طبيب/طبيب أسنان.',
      ),
    },
  },
];

/** Administration tips derived from the label route field. */
const NURSING_ROUTE_TIPS: Record<string, BilingualText> = {
  ORAL: bt(
    'Oral: check swallowing, sit the patient upright, and follow the label food relation; confirm the dose was swallowed.',
    'بالفم: افحص البلع وأجلس المريض منتصباً واتبع علاقة الأكل في النشرة؛ وتأكد من بلع الجرعة.',
  ),
  INTRAVENOUS: bt(
    'Intravenous: verify line patency, dilution, rate and compatibility from the label/pharmacy — never guess them — and monitor site and reaction during infusion.',
    'وريدي: تحقق من سلامة الخط والتخفيف والمعدل والتوافق من النشرة/الصيدلية — لا تخمّنها أبداً — وراقب المكان والتفاعل أثناء التسريب.',
  ),
  SUBCUTANEOUS: bt(
    'Subcutaneous: rotate sites, use label pinch/angle technique, record the site, and inspect for lipodystrophy or bruising.',
    'تحت الجلد: بدّل الأماكن واستخدم تقنية القرص/الزاوية في النشرة وسجّل المكان وافحص ضمور الدهون أو الكدمات.',
  ),
  INTRAMUSCULAR: bt(
    'Intramuscular: choose and rotate sites per policy/label, record site and side, and watch for pain, swelling or bleeding at the site.',
    'عضلي: اختر وبدّل الأماكن حسب السياسة/النشرة وسجّل المكان والجانب وراقب الألم أو التورم أو النزيف في المكان.',
  ),
  INHALATION: bt(
    'Inhalation: coach device technique and breathing pattern, check dose counter, and rinse mouth after inhaled corticosteroids.',
    'استنشاق: درّب على تقنية الجهاز ونمط التنفس وافحص عدّاد الجرعات وتمضمض بعد الكورتيكوستيرويدات المستنشقة.',
  ),
  TOPICAL: bt(
    'Topical: apply to clean skin as directed with gloves when required, avoid broken skin unless labelled, and note amount/site.',
    'موضعي: ضع على جلد نظيف كما هو موجّه بقفازات عند الحاجة وتجنب الجلد المجروح إلا إذا ذكرت النشرة ودوّن الكمية/المكان.',
  ),
  TRANSDERMAL: bt(
    'Transdermal patch: remove the old patch first, rotate clean dry sites, never cut the patch unless the label allows, and record site/time.',
    'لصقة جلدية: أزل اللصقة القديمة أولاً وبدّل أماكن نظيفة جافة ولا تقطع اللصقة أبداً إلا إذا سمحت النشرة وسجّل المكان/الوقت.',
  ),
  OPHTHALMIC: bt(
    'Eye drops: hand hygiene, never touch the tip to the eye, use punctal pressure if instructed, and ask about spacing multiple drops.',
    'قطرات عين: نظافة اليدين ولا تلمس الطرف بالعين أبداً واضغط على القناة الدمعية إذا طُلب واسأل عن مباعدة القطرات المتعددة.',
  ),
  OTIC: bt(
    'Ear drops: warm the bottle in the hand, position the ear as directed, and keep the patient still briefly after instilling.',
    'قطرات أذن: دفّئ الزجاجة في اليد وضع الأذن كما هو موجّه وأبقِ المريض ثابتاً قليلاً بعد التقطير.',
  ),
  NASAL: bt(
    'Nasal: clear the nose gently first, aim as the label directs, and watch for nosebleeds or irritation.',
    'أنفي: نظّف الأنف بلطف أولاً ووجّه كما تنص النشرة وراقب نزيف الأنف أو التهيج.',
  ),
  RECTAL: bt(
    'Rectal: privacy, left-side position when appropriate, gentle insertion as directed, and confirm retention.',
    'شرجي: الخصوصية ووضع الجانب الأيسر عند المناسبة وإدخال لطيف كما هو موجّه والتأكد من الاحتفاظ.',
  ),
  VAGINAL: bt(
    'Vaginal: privacy, hand hygiene, applicator technique as directed, and note discharge or irritation.',
    'مهبلي: الخصوصية ونظافة اليدين وتقنية الأداة كما هو موجّه ودوّن الإفرازات أو التهيج.',
  ),
  SUBLINGUAL: bt(
    'Sublingual: place under the tongue and let it dissolve — no chewing, swallowing or drinking until dissolved, per label.',
    'تحت اللسان: ضع تحت اللسان ودعه يذوب — لا مضغ أو بلع أو شرب حتى يذوب، حسب النشرة.',
  ),
};

/** Coverage counters for tests/reporting (class rules + route tips). */
export const NURSING_GUIDE_CLASS_RULE_COUNT = NURSING_CLASS_RULES.length;
export const NURSING_GUIDE_ROUTE_TIP_COUNT = Object.keys(NURSING_ROUTE_TIPS).length;

/**
 * Build the nursing guide for one looked-up drug. Works for every
 * result: class rules match the label pharmacologic class (and the
 * generic/concept name for well-known ingredients), route tips match
 * the label route, boxed-warning/contraindication prompts point back
 * to the verbatim label sections above, and universal checks always
 * apply — including when no FDA label was found (label === null).
 */
export function buildNursingGuide(
  label: DrugLabelSummary | null,
  conceptName?: string,
): NursingGuide {
  const haystack = [...(label?.pharmClasses ?? []), label?.genericName ?? '', conceptName ?? '']
    .join(' ')
    .toLowerCase();
  const matchedRules = NURSING_CLASS_RULES.filter((rule) =>
    rule.patterns.some((pattern) => haystack.includes(pattern)),
  );
  const matchedRoutes = (label?.routes ?? []).filter(
    (route) => route.toUpperCase() in NURSING_ROUTE_TIPS,
  );

  const itemsBySection: Record<NursingGuideSectionId, BilingualText[]> = {
    assessment: [],
    administration: [],
    monitoring: [],
    redFlags: [],
    teaching: [],
  };
  const push = (section: NursingGuideSectionId, item: BilingualText) => {
    if (!itemsBySection[section].some((existing) => existing.en === item.en)) {
      itemsBySection[section].push(item);
    }
  };

  // Label-derived prompts first: they point at the verbatim FDA text.
  if (label?.contraindications) {
    push(
      'assessment',
      bt(
        'This label lists contraindications above — confirm none of them applies to this patient before giving.',
        'هذه النشرة تذكر موانع استعمال أعلاه — تأكد أن أياً منها لا ينطبق على هذا المريض قبل الإعطاء.',
      ),
    );
  }
  if (label?.boxedWarning) {
    push(
      'redFlags',
      bt(
        'This drug carries a boxed warning above — read it before giving and follow its monitoring instructions exactly.',
        'هذا الدواء يحمل تحذيراً مؤطّراً أعلاه — اقرأه قبل الإعطاء واتبع تعليمات متابعته بدقة.',
      ),
    );
  }
  // Class-specific guidance, then route tips, then universal checks.
  for (const rule of matchedRules) {
    for (const section of NURSING_SECTION_ORDER) {
      const item = rule.items[section];
      if (item) push(section, item);
    }
  }
  for (const route of matchedRoutes) {
    push('administration', NURSING_ROUTE_TIPS[route.toUpperCase()]);
  }
  for (const section of NURSING_SECTION_ORDER) {
    for (const item of UNIVERSAL_NURSING[section]) push(section, item);
  }

  const matchedClasses = matchedRules.map((rule) => rule.label);
  const scope: BilingualText =
    matchedClasses.length > 0
      ? bt(
          'General nursing guidance for the matched drug class(es) and route, written for learning — not a drug-specific order and not FDA label text. It gives no dose: always verify dose, hold parameters and monitoring against the official label, the prescriber’s order and local protocol.',
          'إرشادات تمريض عامة لفئة/فئات الدواء وطريقة الإعطاء المطابقة، مكتوبة للتعلم — ليست أمراً خاصاً بهذا الدواء وليست نص نشرة FDA. لا تعطي أي جرعة: تحقق دائماً من الجرعة وحدود الإيقاف والمتابعة من النشرة الرسمية وأمر الطبيب وبروتوكول مكان عملك.',
        )
      : bt(
          'No class-specific rule matched this result, so only universal nursing checks are shown — written for learning, not a drug-specific order and not FDA label text. It gives no dose: always verify dose, hold parameters and monitoring against the official label, the prescriber’s order and local protocol.',
          'لم تطابق أي قاعدة فئة خاصة هذه النتيجة، لذلك تظهر فحوص التمريض العامة فقط — مكتوبة للتعلم وليست أمراً خاصاً بهذا الدواء ولا نص نشرة FDA. لا تعطي أي جرعة: تحقق دائماً من الجرعة وحدود الإيقاف والمتابعة من النشرة الرسمية وأمر الطبيب وبروتوكول مكان عملك.',
        );

  return {
    isClassSpecific: matchedClasses.length > 0,
    matchedClasses,
    matchedRoutes,
    scope,
    sections: NURSING_SECTION_ORDER.map((id) => ({
      id,
      title: NURSING_SECTION_TITLES[id].title,
      titleAr: NURSING_SECTION_TITLES[id].titleAr,
      items: itemsBySection[id],
    })),
  };
}

/** Source attribution shown with every result (EN first, AR underneath). */
export const DRUG_REFERENCE_SOURCES = {
  en: 'Sources: RxNorm (U.S. National Library of Medicine) for drug names, and the openFDA drug label (U.S. FDA) for indications and warnings. Fetched live when you search — nothing is stored in the app.',
  ar: 'المصادر: RxNorm (المكتبة الوطنية الأمريكية للطب) لأسماء الأدوية، ونشرة openFDA (إدارة الغذاء والدواء الأمريكية) لدواعي الاستعمال والتحذيرات. يتم الجلب مباشرة عند البحث — لا يتم تخزين شيء داخل التطبيق.',
} as const;

/** Disclaimer shown with every result (EN first, AR underneath). */
export const DRUG_REFERENCE_DISCLAIMER = {
  en: 'For education only — this is not medical advice and does not replace the official label, your prescriber, or local protocols. Always verify dose, contraindications and warnings before giving any drug.',
  ar: 'لأغراض تعليمية فقط — هذا ليس نصيحة طبية ولا يغني عن النشرة الرسمية أو الطبيب المعالج أو بروتوكولات مكان عملك. تحقق دائماً من الجرعة وموانع الاستعمال والتحذيرات قبل إعطاء أي دواء.',
} as const;
