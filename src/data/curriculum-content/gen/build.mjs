// NurseVerse V3 — Stage C generator for Levels 7-12.
// Usage: node build.mjs 07        (builds ../level-07.ts + ../quizzes-level-07.ts)
// Reads meta-NN.json (index metadata) and content/lNN-*.mjs (compact authored content),
// validates every lesson and quiz, then writes the TypeScript data files.
// Content is aligned to recognised standards; it is not certified by any of the bodies named.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(here, '..');
export const EXPECTED = { '05': 44, '06': 42, '07': 42, '08': 44, '09': 44, '10': 42, '11': 40, '12': 40 };
export const MIN_QUESTIONS = 12;
const AR = /[\u0600-\u06FF]/;

const STD = {
  'NCLEX-RN': 'NCLEX-RN Test Plan (NCSBN) client-needs categories',
  ICN: 'ICN Code of Ethics for Nurses and ICN competency guidance',
  WHO: 'WHO clinical and public-health guidance',
  AHA: 'AHA Guidelines for CPR and Emergency Cardiovascular Care',
  ERC: 'ERC Guidelines',
  NICE: 'NICE clinical guidance',
  QSEN: 'QSEN nursing competencies',
  ISMP: 'ISMP medication-safety guidance',
  AAP: 'American Academy of Pediatrics guidance',
  ACOG: 'ACOG practice guidance',
  APA: 'APA DSM-5-TR diagnostic framework',
  ANA: 'ANA Psychiatric-Mental Health Nursing: Scope and Standards of Practice',
  ASPEN: 'ASPEN nutrition-support guidance',
  ESPEN: 'ESPEN nutrition guidance',
  CDC: 'CDC clinical guidance',
  KDIGO: 'KDIGO guidelines',
  ADA: 'ADA Standards of Care',
  BAPEN: 'BAPEN MUST screening guidance',
  GINA: 'GINA asthma strategy',
  GOLD: 'GOLD COPD strategy',
  ESC: 'ESC Guidelines',
};

export function refsFor(std) {
  return std.map((k) => {
    if (!STD[k]) throw new Error(`unknown standard ${k}`);
    return `Aligned to ${STD[k]} (aligned to, not certified by ${k})`;
  });
}

export function validateLesson(c, meta, errs) {
  const id = c.id;
  const e = (m) => errs.push(`${id}: ${m}`);
  if (!meta) return e('no index metadata');
  if (!c.sub || !AR.test(c.sub[1] || '') || !c.sub[0]) e('subtitle EN/AR missing');
  if (!c.tAr || !AR.test(c.tAr)) e('Arabic title (tAr) missing');
  if (!Array.isArray(c.std) || c.std.length < 1) e('no standards');
  else if (!c.std.includes('NCLEX-RN') && !c.std.includes('ICN')) e('std must include NCLEX-RN or ICN');
  if (!Array.isArray(c.s) || c.s.length !== 4) return e("need exactly 4 sections");
  c.s.forEach((s, i) => {
    if (s.length !== 6) e(`section ${i} shape`);
    const [t, ta, b, ba, kp, kpa] = s;
    if (!t || !AR.test(ta)) e(`section ${i} title`);
    if (b.length < 150) e(`section ${i} body EN too short`);
    if (!AR.test(ba) || ba.length < 120) e(`section ${i} body AR too short`);
    if (kp.length < 3 || kp.length !== kpa.length) e(`section ${i} keypoints`);
    if (!kpa.every((x) => AR.test(x))) e(`section ${i} keypoints AR`);
  });
  if (c.cs) {
    const cs = c.cs;
    const ar = (v) => typeof v === 'string' && AR.test(v);
    if (!Array.isArray(cs.pat) || !cs.pat[0] || !ar(cs.pat[1])) e('case: patient EN/AR');
    if (!Array.isArray(cs.vit) || cs.vit.length < 5) e('case: needs 5+ vitals');
    else if (!cs.vit.every((v) => Array.isArray(v) && v.length === 3 && v[0] && ar(v[1]) && v[2])) e('case: vital rows need label, Arabic label and value');
    if (!Array.isArray(cs.why) || !cs.why[0] || !ar(cs.why[1])) e('case: reasoning EN/AR');
    const pairList = (list, min, name) => {
      if (!Array.isArray(list) || list.length < min) return e(`case: needs ${min}+ ${name}`);
      if (!list.every((row) => Array.isArray(row) && row[0] && ar(row[1]))) e(`case: ${name} EN/AR`);
    };
    pairList(cs.steps, 5, 'ordered steps');
    pairList(cs.err, 3, 'mistakes');
    pairList(cs.esc, 2, 'escalation triggers');
    if (!Array.isArray(cs.ask) || cs.ask.length < 3) e('case: needs 3+ self-check questions');
    else if (!cs.ask.every((a) => Array.isArray(a) && a.length === 4 && a[0] && ar(a[1]) && a[2] && ar(a[3]))) e('case: self-check needs question, Arabic question, answer, Arabic answer');
  }
  const q = c.q || [];
  if (q.length < MIN_QUESTIONS) e(`only ${q.length} questions`);
  const stems = new Set();
  const diff = { e: 0, m: 0, h: 0 };
  const idx = [0, 0, 0, 0];
  q.forEach((x, i) => {
    const [d, st, sta, opts, ci, ex, exa, optsAr] = x;
    const w = `q${i + 1}`;
    if (!(d in diff)) e(`${w} difficulty`);
    else diff[d]++;
    if (!st || !AR.test(sta)) e(`${w} stem EN/AR`);
    if (!Array.isArray(opts) || opts.length !== 4) e(`${w} needs 4 options`);
    else {
      if (new Set(opts.map((o) => o.trim().toLowerCase())).size !== 4) e(`${w} duplicate options`);
      if (opts.some((o) => !o || !o.trim())) e(`${w} empty option`);
    }
    if (!Number.isInteger(ci) || ci < 0 || ci > 3) e(`${w} correct index`);
    else idx[ci]++;
    if (!ex || ex.length < 25 || !AR.test(exa) || exa.length < 20) e(`${w} explanations`);
    // Arabic options (options-ar overlay, Phase 2): when present they must be
    // four non-empty strings aligned with the English options. Purely
    // numeric/symbol options and short abbreviations may stay as they are.
    if (optsAr !== undefined) {
      if (!Array.isArray(optsAr) || optsAr.length !== 4) e(`${w} needs 4 Arabic options`);
      else {
        optsAr.forEach((a, k) => {
          if (!a || !a.trim()) e(`${w} empty Arabic option ${k}`);
          else if (!AR.test(a) && /[A-Za-z]{3,}/.test(opts[k]) && a.trim().length > 12) {
            e(`${w} Arabic option ${k} has no Arabic script`);
          }
        });
        if (new Set(optsAr.map((a) => a.trim())).size !== 4) e(`${w} duplicate Arabic options`);
      }
    }
    const k = st.trim().toLowerCase();
    if (stems.has(k)) e(`${w} duplicate stem`);
    stems.add(k);
  });
  if (q.length >= MIN_QUESTIONS) {
    if (diff.e < 2 || diff.m < 3 || diff.h < 2) e(`difficulty mix ${JSON.stringify(diff)}`);
    if (idx.filter((n) => n > 0).length < 3 || Math.max(...idx) > Math.ceil(q.length * 0.5)) e(`answer positions skewed ${idx}`);
  }
}

const ts = (obj) => JSON.stringify(obj, null, 2).replace(/"([A-Za-z_]\w*)":/g, '$1:');

// Authors write the correct option anywhere; the generator moves it to a balanced position
// (question i of lesson n lands on position (i + n) % 4, so each slot gets 3 of 12) and keeps the
// remaining options in authored order. This keeps answer positions varied without hand-shuffling.
function balance(c) {
  const n = parseInt(c.id.slice(-3), 10);
  c.q = c.q.map((x, i) => {
    const [d, st, sta, opts, ci, ex, exa, optsAr] = x;
    const right = opts[ci];
    const rest = opts.filter((_, k) => k !== ci);
    const target = (i + n) % 4;
    const out = [...rest.slice(0, target), right, ...rest.slice(target)];
    // Arabic options move with their English counterparts, so optionsAr[i]
    // always translates options[i] and correctIndex is unchanged in meaning.
    let outAr;
    if (optsAr) {
      const rightAr = optsAr[ci];
      const restAr = optsAr.filter((_, k) => k !== ci);
      outAr = [...restAr.slice(0, target), rightAr, ...restAr.slice(target)];
    }
    return [d, st, sta, out, target, ex, exa, outAr];
  });
}

// Authored Arabic answer options live in options-ar/lNN.mjs (Phase 2):
// { lessonId: [{ en: [...4 authored English options], ar: [...4 Arabic] }] }.
// The English snapshot must match the authored options exactly, so if a
// question's options are ever edited the build fails loudly instead of
// silently pairing Arabic text with the wrong English option. When an
// overlay file exists for a level it must cover every lesson and question.
async function attachArabicOptions(nn, items) {
  const file = path.join(here, 'options-ar', `l${nn}.mjs`);
  if (!fs.existsSync(file)) return;
  const overlay = (await import(pathToFileURL(file).href)).default;
  for (const c of items) {
    const rows = overlay[c.id];
    if (!rows) throw new Error(`options-ar/l${nn}.mjs: no Arabic options for ${c.id}`);
    if (rows.length !== c.q.length) {
      throw new Error(`options-ar/l${nn}.mjs: ${c.id} has ${rows.length} rows for ${c.q.length} questions`);
    }
    c.q = c.q.map((x, i) => {
      const row = rows[i];
      if (JSON.stringify(row.en) !== JSON.stringify(x[3])) {
        throw new Error(
          `options-ar/l${nn}.mjs: ${c.id} q${i + 1} English snapshot does not match authored options`,
        );
      }
      return [...x.slice(0, 7), row.ar];
    });
  }
  const extra = Object.keys(overlay).filter((id) => !items.some((c) => c.id === id));
  if (extra.length) throw new Error(`options-ar/l${nn}.mjs: unknown lesson ids ${extra.join(', ')}`);
}

export async function load(nn) {
  const meta = JSON.parse(fs.readFileSync(path.join(here, `meta-${nn}.json`), 'utf8'));
  const dir = path.join(here, 'content');
  const files = fs.readdirSync(dir).filter((f) => f.startsWith(`l${nn}-`) && f.endsWith('.mjs')).sort();
  const items = [];
  for (const f of files) items.push(...(await import(pathToFileURL(path.join(dir, f)).href)).default);
  await attachArabicOptions(nn, items);
  items.forEach(balance);
  return { meta, items };
}

export async function build(nn, { write = true } = {}) {
  const { meta, items } = await load(nn);
  const errs = [];
  const byId = new Map(meta.map((m) => [m.id, m]));
  const seen = new Set();
  for (const c of items) {
    if (seen.has(c.id)) errs.push(`${c.id}: duplicated`);
    seen.add(c.id);
    validateLesson(c, byId.get(c.id), errs);
  }
  const missing = meta.filter((m) => !seen.has(m.id)).map((m) => m.id);
  const complete = missing.length === 0;
  if (errs.length) throw new Error(`Validation failed (${errs.length}):\n${errs.slice(0, 60).join('\n')}`);
  if (complete && items.length !== EXPECTED[nn]) throw new Error(`count ${items.length} != ${EXPECTED[nn]}`);
  items.sort((a, b) => a.id.localeCompare(b.id));
  const lessons = items.map((c) => {
    const m = byId.get(c.id);
    return {
      id: m.id, level: m.level, levelId: m.levelId, levelName: m.levelName, domainIds: m.domainIds,
      unit: m.levelName, title: m.title, subtitle: c.sub[0], subtitleAr: c.sub[1],
      durationMin: m.estimatedMinutes, estimatedMinutes: m.estimatedMinutes, difficulty: m.difficulty,
      summary: m.summary, learningObjectives: m.learningObjectives, competencyTags: m.competencyTags,
      status: 'published', quizSetId: `quiz-${m.id}`, references: refsFor(c.std),
      sections: c.s.map(([title, titleAr, bodyEn, bodyAr, keyPoints, keyPointsAr]) => ({ title, titleAr, bodyEn, bodyAr, keyPoints, keyPointsAr })),
      caseStudy: c.cs
        ? {
            patient: c.cs.pat[0], patientAr: c.cs.pat[1],
            vitals: c.cs.vit.map(([label, labelAr, value]) => ({ label, labelAr, value })),
            reasoningEn: c.cs.why[0], reasoningAr: c.cs.why[1],
            steps: c.cs.steps.map(([en, ar]) => ({ en, ar })),
            mistakes: c.cs.err.map(([en, ar]) => ({ en, ar })),
            escalate: c.cs.esc.map(([en, ar]) => ({ en, ar })),
            selfCheck: c.cs.ask.map(([q, qAr, a, aAr]) => ({ q, qAr, a, aAr })),
          }
        : undefined,
    };
  });
  const quizzes = items.map((c) => {
    const m = byId.get(c.id);
    const n3 = m.id.slice(-3);
    return {
      id: `quiz-${m.id}`, title: `${m.title} — Practice Questions`, titleAr: `${c.tAr} — أسئلة تدريبية`,
      description: `${c.q.length} NCLEX-style questions on ${m.title.toLowerCase()}.`,
      descriptionAr: `${c.q.length} سؤالاً على نمط NCLEX عن: ${c.tAr}.`,
      category: m.levelName, level: m.level,
      questions: c.q.map(([, question, questionAr, options, correctIndex, explanation, explanationAr, optionsAr], i) => ({
        id: `q-L${nn}-${n3}-${String(i + 1).padStart(2, '0')}`, question, questionAr, options, optionsAr, correctIndex, explanation, explanationAr,
      })),
    };
  });
  if (write && complete) {
    const hdr = (what) => `// NurseVerse V3 — Stage C ${what}, Level ${nn} (${m0(meta)}).\n// GENERATED by gen/build.mjs from gen/content/l${nn}-*.mjs — edit the sources, not this file.\n// English first with Arabic under every section. Aligned to recognised standards (NCLEX-RN, ICN, WHO,\n// AHA/ERC and others as cited per lesson); aligned to, not certified by, those bodies.\n`;
    fs.writeFileSync(path.join(OUT, `level-${nn}.ts`), `${hdr('full lesson content')}import type { Lesson } from '../types';\n\nexport const LEVEL_${nn}_CONTENT: Lesson[] = ${ts(lessons)};\n`);
    fs.writeFileSync(path.join(OUT, `quizzes-level-${nn}.ts`), `${hdr('quiz banks')}import type { QuizSet } from '../types';\n\nexport const LEVEL_${nn}_QUIZZES: QuizSet[] = ${ts(quizzes)};\n`);
  }
  return { lessons: lessons.length, questions: quizzes.reduce((a, q) => a + q.questions.length, 0), complete, missing };
}
const m0 = (meta) => `${meta[0].id}..${meta[meta.length - 1].id}`;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const nn of process.argv.slice(2)) {
    const r = await build(nn);
    console.log(`L${nn}: ${r.lessons} lessons, ${r.questions} questions, complete=${r.complete}${r.complete ? '' : ' missing ' + r.missing.length}`);
  }
}
