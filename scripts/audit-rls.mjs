// Static RLS audit over db/*.sql.
//
// The database is the tenant boundary, so every table that holds learner,
// instructor, reviewer, credential or institution data must have row level
// security on and at least one policy. This reads the migration files and
// prints a matrix; it exits non-zero if a table is missing either.
//
// Usage: node scripts/audit-rls.mjs [--json]

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = new URL('../db/', import.meta.url).pathname;
const files = readdirSync(dir)
  .filter((f) => f.endsWith('.sql'))
  .sort();

const tables = new Map();
const anonGranted = new Map();
const DENY_ALL = ['ai_usage'];
const viewNames = new Set();

const bump = (map, key) => map.set(key, (map.get(key) ?? 0) + 1);

for (const file of files) {
  const sql = readFileSync(join(dir, file), 'utf8')
    .replace(/--[^\n]*/g, '')
    .toLowerCase();

  for (const m of sql.matchAll(
    /create\s+(?:or\s+replace\s+)?view\s+(?:public\.)?([a-z_][a-z0-9_]*)/g,
  )) {
    viewNames.add(m[1]);
  }
  for (const m of sql.matchAll(
    /create\s+table\s+(?:if\s+not\s+exists\s+)?(?:public\.)?([a-z_][a-z0-9_]*)/g,
  )) {
    if (!tables.has(m[1])) tables.set(m[1], { rls: 0, policies: 0, anonSelect: 0, anonWrite: 0 });
  }
  for (const m of sql.matchAll(
    /alter\s+table\s+(?:if\s+exists\s+)?(?:only\s+)?(?:public\.)?([a-z_][a-z0-9_]*)\s+enable\s+row\s+level\s+security/g,
  )) {
    if (!tables.has(m[1])) tables.set(m[1], { rls: 0, policies: 0, anonSelect: 0, anonWrite: 0 });
    tables.get(m[1]).rls += 1;
  }
  for (const m of sql.matchAll(
    /create\s+policy\s+[a-z_0-9]+\s+on\s+(?:public\.)?([a-z_][a-z0-9_]*)/g,
  )) {
    if (!tables.has(m[1])) tables.set(m[1], { rls: 0, policies: 0, anonSelect: 0, anonWrite: 0 });
    tables.get(m[1]).policies += 1;
  }
  for (const m of sql.matchAll(
    /grant\s+([a-z\s,]+)\s+on\s+(?:table\s+)?(?:public\.)?([a-z_][a-z0-9_]*)\s+to\s+([a-z\s,]+)/g,
  )) {
    const privs = m[1].trim();
    const table = m[2];
    const roles = m[3].split(',').map((r) => r.trim());
    if (!roles.includes('anon')) continue;
    if (!tables.has(table)) tables.set(table, { rls: 0, policies: 0, anonSelect: 0, anonWrite: 0 });
    const row = tables.get(table);
    if (privs.includes('select')) row.anonSelect += 1;
    if (/insert|update|delete|all/.test(privs)) row.anonWrite += 1;
    bump(anonGranted, table);
  }
}

const rows = [...tables.entries()]
  .map(([table, v]) => ({ table, ...v }))
  .sort((a, b) => a.table.localeCompare(b.table));

const problems = rows.filter(
  (r) =>
    !viewNames.has(r.table) && (r.rls === 0 || (r.policies === 0 && !DENY_ALL.includes(r.table))),
);

if (process.argv.includes('--json')) {
  console.log(JSON.stringify({ rows, problems }, null, 2));
} else {
  console.log('table'.padEnd(26), 'rls', 'policies', 'anon-select', 'anon-write');
  for (const r of rows) {
    console.log(
      r.table.padEnd(26),
      String(r.rls).padEnd(3),
      String(r.policies).padEnd(8),
      String(r.anonSelect).padEnd(11),
      String(r.anonWrite),
    );
  }
  console.log(`\n${rows.length} tables, ${problems.length} without RLS or without a policy`);
  for (const p of problems)
    console.log(`  MISSING: ${p.table} rls=${p.rls} policies=${p.policies}`);
}

process.exit(problems.length === 0 ? 0 : 1);
