#!/usr/bin/env node
/**
 * Publish-snapshot guard — root-cause fix for the 2026-12-20 narration wipe.
 *
 * Incident: a full-tree snapshot publish to gh-pages that did not contain
 * audio/ (or contained a placeholder audio/index.json = {}) replaced the
 * branch tree and wiped all 1,299 narration tracks, while shell smoke
 * checks still passed. audio/ lives only on gh-pages (voice pipeline),
 * never in dist/public, so an app-build snapshot must NEVER be treated
 * as the complete gh-pages tree.
 *
 * Rule enforced here, before any publish:
 *  1. If the snapshot contains audio/index.json, it must parse and hold
 *     >= NV_AUDIO_MIN_TRACKS (default 1000) tracks. {} is rejected.
 *  2. If the snapshot looks like a full app build (index.html present)
 *     and lacks a complete audio/ tree (index + sampled track files),
 *     it is rejected as a full-tree publish. Such builds may only be
 *     published additively (push_files of named paths, index.html last),
 *     never as a tree-replacing snapshot.
 *  3. A paths manifest (NUL-delimited, as used by github push-files)
 *     containing audio/index.json is checked the same way against the
 *     source dir.
 *
 * Usage:
 *   node scripts/check-publish-snapshot.mjs <snapshot-dir>
 *   node scripts/check-publish-snapshot.mjs --paths <paths-file> --source <dir>
 * Exit: 0 ok, 1 rejected, 2 bad args.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';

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

function readIndex(dir) {
  const file = join(dir, 'audio', 'index.json');
  if (!existsSync(file)) return null;
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch {
    return 'invalid';
  }
}

export function checkSnapshotDir(dir) {
  const problems = [];
  const index = readIndex(dir);
  if (index === 'invalid') problems.push('audio/index.json is not valid JSON');
  if (index && index !== 'invalid') {
    const tracks = countTracks(index);
    if (tracks < MIN_TRACKS) {
      problems.push(
        `audio/index.json holds ${tracks} tracks (< ${MIN_TRACKS}); ` +
          'a placeholder/empty index must never be published',
      );
    }
  }
  const isFullBuild = existsSync(join(dir, 'index.html'));
  if (isFullBuild) {
    const audioDir = join(dir, 'audio');
    const trackFiles = existsSync(audioDir)
      ? readdirSync(audioDir).filter((n) => n.endsWith('.b64')).length
      : 0;
    if (!index || trackFiles < MIN_TRACKS) {
      problems.push(
        `full-build snapshot (index.html) without complete audio/ ` +
          `(${trackFiles} track files, index ${index ? 'present' : 'absent'}): ` +
          'tree-replacing publish would wipe narration on gh-pages. ' +
          'Publish additively by named paths instead, index.html last.',
      );
    }
  }
  return problems;
}

export function checkPathsManifest(paths, sourceDir) {
  const problems = [];
  if (paths.includes('audio/index.json')) {
    const index = readIndex(sourceDir);
    if (!index || index === 'invalid' || countTracks(index) < MIN_TRACKS) {
      problems.push(
        'manifest includes audio/index.json but the source index is ' +
          `missing/invalid/below ${MIN_TRACKS} tracks; refusing to publish it`,
      );
    }
  }
  return problems;
}

function main() {
  const args = process.argv.slice(2);
  let problems;
  if (args[0] === '--paths') {
    const pathsFile = args[1];
    const sourceIdx = args.indexOf('--source');
    if (!pathsFile || sourceIdx < 0 || !args[sourceIdx + 1]) {
      console.error('usage: check-publish-snapshot.mjs --paths <file> --source <dir>');
      process.exit(2);
    }
    const paths = readFileSync(pathsFile, 'utf8').split('\0').filter(Boolean);
    problems = checkPathsManifest(paths, args[sourceIdx + 1]);
  } else if (args[0]) {
    problems = checkSnapshotDir(args[0]);
  } else {
    console.error('usage: check-publish-snapshot.mjs <snapshot-dir>');
    process.exit(2);
  }
  if (problems.length) {
    console.error('Publish snapshot REJECTED:');
    for (const p of problems) console.error(` - ${p}`);
    process.exit(1);
  }
  console.log('Publish snapshot OK: narration audio cannot be wiped by this publish.');
}

if (import.meta.url === `file://${process.argv[1]}`) main();
