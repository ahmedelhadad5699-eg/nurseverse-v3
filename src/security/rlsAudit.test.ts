// Static guard on the database's tenant boundary.
//
// RLS is the security boundary, not frontend filtering, so this test reads the
// migrations in db/ and fails if a table could be reached without it. It is
// deliberately static: it runs on every commit without a database, and the live
// anon surface is checked separately by scripts/audit-anon-surface.mjs.

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const dbDir = join(__dirname, '..', '..', 'db');

// Tables that are service-role only on purpose: RLS on with no policy means
// nothing but the service role can touch them. public.ai_usage is written and
// read only by the ai-proxy edge function.
const DENY_ALL = ['ai_usage'];

// The only tables anon may read at all: the public certificate record and the
// public clinical review trail. Nothing may be writable by anon.
const ANON_READABLE = ['certificates', 'clinical_reviews', 'clinical_review_current'];

type TableFacts = {
  kind: 'table' | 'view';
  rls: number;
  policies: number;
  anonPrivileges: Set<string>;
};

function readMigrations() {
  return readdirSync(dbDir)
    .filter((f) => f.endsWith('.sql'))
    .sort()
    .map((f) =>
      readFileSync(join(dbDir, f), 'utf8')
        .replace(/--[^\n]*/g, '')
        .toLowerCase(),
    )
    .join('\n');
}

function collect() {
  const sql = readMigrations();
  const tables = new Map<string, TableFacts>();
  const views: { name: string; securityInvoker: boolean }[] = [];

  // Views are parsed first so a grant on a view never creates a table entry.
  const viewPattern =
    /create\s+(?:or\s+replace\s+)?view\s+(?:public\.)?([a-z_][a-z0-9_]*)([\s\S]{0,200}?)(?:as\b)/g;
  const viewNames = new Set<string>();
  for (const m of sql.matchAll(viewPattern)) {
    viewNames.add(m[1]);
    views.push({ name: m[1], securityInvoker: /security_invoker\s*=\s*true/.test(m[2]) });
  }

  const ensure = (name: string) => {
    if (!tables.has(name)) {
      tables.set(name, {
        kind: viewNames.has(name) ? 'view' : 'table',
        rls: 0,
        policies: 0,
        anonPrivileges: new Set(),
      });
    }
    return tables.get(name)!;
  };

  for (const m of sql.matchAll(
    /create\s+table\s+(?:if\s+not\s+exists\s+)?(?:public\.)?([a-z_][a-z0-9_]*)/g,
  )) {
    ensure(m[1]);
  }
  for (const m of sql.matchAll(
    /alter\s+table\s+(?:if\s+exists\s+)?(?:only\s+)?(?:public\.)?([a-z_][a-z0-9_]*)\s+enable\s+row\s+level\s+security/g,
  )) {
    ensure(m[1]).rls += 1;
  }
  for (const m of sql.matchAll(
    /create\s+policy\s+[a-z_0-9]+\s+on\s+(?:public\.)?([a-z_][a-z0-9_]*)(?![a-z0-9_.])/g,
  )) {
    ensure(m[1]).policies += 1;
  }
  for (const m of sql.matchAll(
    /grant\s+([a-z\s,]+)\s+on\s+(?:table\s+)?(?:public\.)?([a-z_][a-z0-9_]*)\s+to\s+([a-z\s,]+)/g,
  )) {
    const privileges = m[1].trim();
    const roles = m[3].split(',').map((r) => r.trim());
    if (!roles.includes('anon')) continue;
    const row = ensure(m[2]);
    for (const p of privileges.split(',').map((s) => s.trim())) row.anonPrivileges.add(p);
  }

  return { tables, views };
}

const { tables, views } = collect();

describe('database tenant boundary', () => {
  it('reads the migrations', () => {
    expect(tables.size).toBeGreaterThanOrEqual(26);
    expect(views.length).toBeGreaterThanOrEqual(1);
  });

  it('has row level security on every table', () => {
    const missing = [...tables.entries()]
      .filter(([, f]) => f.kind === 'table' && f.rls === 0)
      .map(([n]) => n);
    expect(missing).toEqual([]);
  });

  it('gives every table a policy unless it is service-role only on purpose', () => {
    const withoutPolicy = [...tables.entries()]
      .filter(([name, f]) => f.kind === 'table' && f.policies === 0 && !DENY_ALL.includes(name))
      .map(([name]) => name);
    expect(withoutPolicy).toEqual([]);
  });

  it('keeps the deny-all tables deny-all', () => {
    for (const name of DENY_ALL) {
      const facts = tables.get(name);
      expect(facts).toBeDefined();
      expect(facts!.rls).toBeGreaterThan(0);
      expect(facts!.policies).toBe(0);
      expect([...facts!.anonPrivileges]).toEqual([]);
    }
  });

  it('exposes nothing to anon beyond the public certificate and review records', () => {
    const exposed = [...tables.entries()]
      .filter(([, f]) => f.anonPrivileges.size > 0)
      .map(([name]) => name)
      .sort();
    expect(exposed).toEqual([...ANON_READABLE].sort());
  });

  it('never lets anon write', () => {
    const writes = [...tables.entries()]
      .filter(([, f]) => [...f.anonPrivileges].some((p) => /insert|update|delete|all/.test(p)))
      .map(([name]) => name);
    expect(writes).toEqual([]);
  });

  it('runs every view with the caller’s permissions', () => {
    for (const view of views) {
      expect({ view: view.name, securityInvoker: view.securityInvoker }).toEqual({
        view: view.name,
        securityInvoker: true,
      });
    }
  });
});
