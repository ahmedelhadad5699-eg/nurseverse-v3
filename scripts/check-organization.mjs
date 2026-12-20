#!/usr/bin/env node
// Organization guard: keeps the repo root clean and docs discoverable.
// Fails (exit 1) if scratch files return to the root, required developer
// docs disappear, or review reports drift out of docs/reviews/.
import { existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];

const rootEntries = readdirSync(root);
for (const name of rootEntries) {
  if (/^(shoot.*\.mjs|debug\.mjs|nv-test-evidence\.mjs|scripts-.*\.py)$/.test(name)) {
    problems.push(`scratch file at repo root: ${name} (belongs in scripts/dev/)`);
  }
  if (/^\.p\d+-audio/.test(name) && !existsSync(join(root, '.gitignore'))) {
    problems.push(`audio backup not covered by .gitignore: ${name}`);
  }
}

const required = [
  'README.md',
  'AGENTS.md',
  'DEVELOPERS.md',
  'docs/README.md',
  'docs/DEVELOPER-ONBOARDING.md',
  'docs/ARCHITECTURE.md',
  'docs/DESIGN-GUARDRAILS.md',
  'docs/CODE-ORGANIZATION.md',
  'scripts/live-smoke.mjs',
  'scripts/verify-audio-index.mjs',
  'scripts/check-publish-snapshot.mjs',
];
for (const rel of required) {
  if (!existsSync(join(root, rel))) problems.push(`missing required file: ${rel}`);
}

const strayReviews = readdirSync(join(root, 'docs')).filter((n) => /^REVIEW-.*\.md$/.test(n));
for (const name of strayReviews) {
  problems.push(`review report outside docs/reviews/: docs/${name}`);
}

if (problems.length) {
  console.error('Organization check FAILED:');
  for (const p of problems) console.error(` - ${p}`);
  process.exit(1);
}
console.log('Organization check OK: clean root, docs indexed, reviews archived.');
