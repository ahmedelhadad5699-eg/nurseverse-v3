#!/usr/bin/env node
// Narration guard.
//
// The published audio index must never name a track that is not on the
// reviewed allowlist in scripts/narration/allowlist.json. While that list is
// empty, narration is withdrawn: the index must be empty and no tracks may be
// published at all.
//
// Why: on 2026-12-10 the live index pointed lesson IDs at narration that
// taught a different lesson (a nurse revising hyperkalemia heard the
// hypokalemia lesson first). The batch splitter in scripts/narration/
// estimates track boundaries by word proportion, so an unverified track can
// carry another lesson's audio. Nothing goes live without a reviewed entry.
//
//   node scripts/narration-guard.mjs [siteDir]           check only, exit 1 on violation
//   node scripts/narration-guard.mjs --repair [siteDir]  withdraw violations, then exit 1 if it had to
//
// siteDir defaults to '.' and is a published tree (dist/ or a gh-pages checkout).

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const repair = args.includes('--repair');
const siteDir = path.resolve(args.filter((a) => a !== '--repair')[0] || '.');
const allowlistPath = path.join(here, 'narration', 'allowlist.json');

const TRACK_RE = /\.mp3(\.b64)?$/;

function readAllowlist() {
  if (!fs.existsSync(allowlistPath)) return [];
  const parsed = JSON.parse(fs.readFileSync(allowlistPath, 'utf8'));
  const tracks = Array.isArray(parsed) ? parsed : parsed.tracks || [];
  return tracks.filter((t) => t && t.track);
}

const audioDir = path.join(siteDir, 'audio');
const indexPath = path.join(audioDir, 'index.json');
const allowlist = readAllowlist();
const allowed = new Map(allowlist.map((t) => [t.track.replace(/^\.?\//, ''), t]));

const published = fs.existsSync(audioDir)
  ? fs.readdirSync(audioDir).filter((f) => TRACK_RE.test(f)).map((f) => `audio/${f}`)
  : [];

let index = {};
let indexRaw = null;
if (fs.existsSync(indexPath)) {
  indexRaw = fs.readFileSync(indexPath, 'utf8');
  try {
    index = JSON.parse(indexRaw) || {};
  } catch (err) {
    console.error(`narration guard: audio/index.json is not valid JSON (${err.message})`);
    process.exit(1);
  }
}

const violations = [];
const named = [];
for (const [lessonId, entry] of Object.entries(index)) {
  for (const lang of ['en', 'ar']) {
    const p = entry && entry[lang];
    if (!p) continue;
    const rel = String(p).replace(/^\.?\//, '');
    named.push(rel);
    if (!allowed.has(rel)) violations.push(`index names ${lessonId}.${lang} -> ${rel}, which is not on the allowlist`);
  }
}
for (const track of published) {
  if (!allowed.has(track)) violations.push(`published track ${track} is not on the allowlist`);
}
for (const [track, entry] of allowed) {
  if (!published.includes(track)) violations.push(`allowlisted track ${track} is missing from the published tree`);
  if (entry.sha256 && published.includes(track)) {
    const sha = crypto.createHash('sha256').update(fs.readFileSync(path.join(siteDir, track))).digest('hex');
    if (sha !== entry.sha256) violations.push(`allowlisted track ${track} does not match its recorded sha256`);
  }
}
if (!allowed.size && Object.keys(index).length) {
  violations.unshift(`audio/index.json names ${Object.keys(index).length} lesson IDs while the allowlist is empty (narration must stay off)`);
}

if (!violations.length) {
  console.log(
    allowed.size
      ? `narration guard: ok, ${allowed.size} allowlisted tracks, ${named.length} index references`
      : 'narration guard: ok, narration withdrawn (empty allowlist, empty index, no published tracks)'
  );
  process.exit(0);
}

console.error('narration guard: violations');
for (const v of violations) console.error(`  - ${v}`);

if (!repair) process.exit(1);

// Withdraw: empty the index and delete every published track that is not on
// the allowlist. Files on the allowlist are left alone.
let changed = [];
if (Object.keys(index).length) {
  fs.writeFileSync(indexPath, '{}\n');
  changed.push('audio/index.json -> {}');
}
for (const track of published) {
  if (allowed.has(track)) continue;
  fs.unlinkSync(path.join(siteDir, track));
  changed.push(`deleted ${track}`);
}
console.error('narration guard: withdrew');
for (const c of changed) console.error(`  - ${c}`);
process.exit(1);
