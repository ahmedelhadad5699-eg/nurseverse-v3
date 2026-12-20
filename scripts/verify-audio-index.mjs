#!/usr/bin/env node
/**
 * Guard: narration audio/index.json must never be empty or shrink silently.
 *
 * Root cause of the 2026-12-20 incident: audio/ lives ONLY on gh-pages
 * (published by the voice pipeline), not in public/ or dist/. Any publish
 * step that materialises a placeholder audio/index.json ({}), or a full
 * dist snapshot that includes one, wipes narration for every lesson while
 * the app shell still passes smoke checks. This guard fails loudly instead.
 *
 * Usage:
 *   node scripts/verify-audio-index.mjs                 # check live index
 *   node scripts/verify-audio-index.mjs <file>          # check local file
 *   NV_AUDIO_MIN_TRACKS=1299 node scripts/verify-audio-index.mjs
 * Exit: 0 ok, 1 empty/shrunk/invalid, 2 bad args.
 */
import { readFile } from 'node:fs/promises';
import process from 'node:process';

const LIVE = 'https://ahmedelhadad5699-eg.github.io/nurseverse-v3/audio/index.json';
const MIN_TRACKS = Number(process.env.NV_AUDIO_MIN_TRACKS || 1000);

export function countTracks(index) {
  if (!index || typeof index !== 'object' || Array.isArray(index)) return -1;
  let tracks = 0;
  for (const entry of Object.values(index)) {
    if (entry && typeof entry === 'object') {
      if (entry.en) tracks += 1;
      if (entry.ar) tracks += 1;
    }
  }
  return tracks;
}

async function main() {
  const arg = process.argv[2];
  let text;
  if (arg && arg !== '--live') {
    text = await readFile(arg, 'utf8');
  } else {
    const res = await fetch(`${LIVE}?nv-audio-guard=${Date.now()}`);
    if (!res.ok) {
      console.error(`FAIL audio index HTTP ${res.status}`);
      process.exit(1);
    }
    text = await res.text();
  }
  let index;
  try {
    index = JSON.parse(text);
  } catch {
    console.error('FAIL audio index is not JSON');
    process.exit(1);
  }
  const tracks = countTracks(index);
  const lessons = index && typeof index === 'object' ? Object.keys(index).length : 0;
  if (tracks < MIN_TRACKS) {
    console.error(
      `FAIL audio index: ${lessons} lessons / ${tracks} tracks (< ${MIN_TRACKS}). ` +
        'Do NOT publish; restore from the voice pipeline source (nv-voice-publish/audio/index.json).',
    );
    process.exit(1);
  }
  console.log(`OK audio index: ${lessons} lessons / ${tracks} tracks (>= ${MIN_TRACKS})`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
