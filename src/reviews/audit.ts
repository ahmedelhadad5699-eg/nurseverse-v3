// Content audit trail — server side (Phase 7A).
//
// The in-app trail in `engine/contentAudit.ts` is the readable history; this is
// the copy that outlives the browser. It is append-only in Postgres: the client
// may insert a row as itself and read the trail, and no policy allows an update
// or a delete, so a review record cannot be rewritten after the fact.
import { apiConfig, type ReviewApi } from './remote';
import type { AuditAction } from '../engine/contentAudit';

export interface AuditRow {
  id: string;
  item_id: string;
  item_kind: string;
  action: string;
  actor_name: string;
  actor_role: string | null;
  version: string;
  field: string | null;
  value_from: string | null;
  value_to: string | null;
  note: string | null;
  at: string;
}

export interface NewAuditEntry {
  item_id: string;
  item_kind: string;
  action: AuditAction;
  version: string;
  field?: string | null;
  value_from?: string | null;
  value_to?: string | null;
  note?: string | null;
}

const SELECT =
  'id,item_id,item_kind,action,actor_name,actor_role,version,field,value_from,value_to,note,at';

export function auditConfigured(config: ReviewApi = apiConfig()): boolean {
  return Boolean(config.url && config.key);
}

/** Every recorded change, newest first. Empty when the build has no project. */
export async function fetchAuditRows(
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<AuditRow[]> {
  if (!config.url || !config.key) return [];
  try {
    const res = await fetchImpl(
      `${config.url}/rest/v1/content_audit?select=${SELECT}&order=at.desc&limit=500`,
      { headers: { apikey: config.key, Authorization: `Bearer ${config.key}` } },
    );
    if (!res.ok) return [];
    const rows = await res.json();
    return Array.isArray(rows) ? (rows as AuditRow[]) : [];
  } catch {
    return [];
  }
}

/**
 * Append one entry as the signed-in account. The actor id is the session's own
 * user id and the database refuses any other, so a client cannot write history
 * in somebody else's name.
 */
export async function postAuditEntry(
  session: { accessToken: string; userId: string; displayName: string; role?: string },
  entry: NewAuditEntry,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<{ ok: true } | { ok: false; reason: string }> {
  if (!config.url || !config.key)
    return { ok: false, reason: 'The audit server is not configured in this build.' };
  try {
    const res = await fetchImpl(`${config.url}/rest/v1/content_audit`, {
      method: 'POST',
      headers: {
        apikey: config.key,
        Authorization: `Bearer ${session.accessToken}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        item_id: entry.item_id,
        item_kind: entry.item_kind,
        action: entry.action,
        actor_id: session.userId,
        actor_name: session.displayName,
        actor_role:
          entry.action === 'advance' || entry.action === 'reject' ? (session.role ?? null) : null,
        version: entry.version,
        field: entry.field ?? null,
        value_from: entry.value_from ?? null,
        value_to: entry.value_to ?? null,
        note: entry.note ?? null,
      }),
    });
    if (!res.ok)
      return {
        ok: false,
        reason:
          res.status === 401
            ? 'Your session expired. Sign in again.'
            : 'The audit server refused this entry.',
      };
    return { ok: true };
  } catch {
    return { ok: false, reason: 'Could not reach the audit server.' };
  }
}
