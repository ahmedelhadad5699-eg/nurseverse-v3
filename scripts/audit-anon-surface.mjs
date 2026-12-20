// Live check of what the anonymous role can actually reach.
//
// The static audit (src/security/rlsAudit.test.ts) proves every table has RLS
// and a policy; this asks the running PostgREST endpoint what anon really gets,
// which is the grant plus the policy together. Run it after any migration.
//
// Usage:
//   SUPA_URL=https://<project>.supabase.co \
//   SUPA_PUBLISHABLE_KEY=sb_publishable_... \
//   node scripts/audit-anon-surface.mjs
//
// Exit code 0 when only the public certificate and clinical review records are
// readable, 1 when anything else answers.

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const url = process.env.SUPA_URL;
const key = process.env.SUPA_PUBLISHABLE_KEY;
if (!url || !key) {
  console.error('Set SUPA_URL and SUPA_PUBLISHABLE_KEY.');
  process.exit(2);
}

// Tables anon may read: the public certificate record, the public clinical
// review trail, and the view over it. Everything else must be refused.
const EXPECTED_READABLE = new Set(['certificates', 'clinical_reviews', 'clinical_review_current']);

const dir = new URL('../db/', import.meta.url).pathname;
const tables = new Set();
for (const file of readdirSync(dir).filter((f) => f.endsWith('.sql'))) {
  const sql = readFileSync(join(dir, file), 'utf8')
    .replace(/--[^\n]*/g, '')
    .toLowerCase();
  for (const m of sql.matchAll(
    /create\s+table\s+(?:if\s+not\s+exists\s+)?(?:public\.)?([a-z_][a-z0-9_]*)/g,
  )) {
    tables.add(m[1]);
  }
  for (const m of sql.matchAll(
    /create\s+(?:or\s+replace\s+)?view\s+(?:public\.)?([a-z_][a-z0-9_]*)/g,
  )) {
    tables.add(m[1]);
  }
}

const results = [];
for (const table of [...tables].sort()) {
  const res = await fetch(`${url}/rest/v1/${table}?select=*&limit=1`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
  });
  const body = res.status === 200 ? '' : (await res.text()).slice(0, 120);
  results.push({ table, status: res.status, readable: res.status === 200, body });
}

const leaked = results.filter((r) => r.readable && !EXPECTED_READABLE.has(r.table));
const closed = results.filter((r) => !r.readable && EXPECTED_READABLE.has(r.table));

for (const r of results) {
  const mark = r.readable
    ? EXPECTED_READABLE.has(r.table)
      ? 'open (by design)'
      : 'OPEN - UNEXPECTED'
    : 'refused';
  console.log(`${r.table.padEnd(26)} ${String(r.status).padEnd(4)} ${mark}`);
}

if (leaked.length)
  console.error(`\nUnexpected anon reads: ${leaked.map((r) => r.table).join(', ')}`);
if (closed.length)
  console.error(`\nExpected public reads refused: ${closed.map((r) => r.table).join(', ')}`);
process.exit(leaked.length === 0 && closed.length === 0 ? 0 : 1);
