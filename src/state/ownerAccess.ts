/**
 * Owner identity gate for the Owner Console.
 *
 * The console is Ahmed's alone. A device PIN alone cannot prove that —
 * anyone who reached the screen first could set the PIN and claim the
 * console. So entry now requires BOTH:
 *   1. a signed-in server account whose `reviewer_roles` row (assigned
 *      only through the Supabase dashboard / service role, never by the
 *      client) carries the `owner` role — or `publisher`, the pre-existing
 *      role that already gates publishing, until the owner role migration
 *      (db/schema-v5.3-owner-publish.sql) is applied and assigned; and
 *   2. the on-device owner PIN as a second, device-local factor.
 *
 * Anyone else gets a generic refusal that does not reveal the console
 * exists. This module never creates a role and never trusts a role the
 * client typed: it reads the row the server holds for the session.
 */
import { apiConfig, type ReviewApi } from '../reviews/remote';
import { loadValidStudentSession } from '../student/account';
import type { StudentSession } from '../student/remote';

export type OwnerRole = 'owner' | 'publisher';

export interface OwnerIdentity {
  session: StudentSession;
  role: OwnerRole;
  displayName: string;
  credentials?: string;
  organisation?: string;
}

/** Pure: does this reviewer_roles row make the account the owner? */
export function ownerRoleOf(row: { role?: unknown } | null | undefined): OwnerRole | null {
  if (!row) return null;
  if (row.role === 'owner') return 'owner';
  if (row.role === 'publisher') return 'publisher';
  return null;
}

/**
 * Read the signed-in account's role row from the server.
 * Null for: no session, no row, a non-owner role, or any failure —
 * all of which render the same generic refusal.
 */
export async function fetchOwnerIdentity(
  session: StudentSession | null,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<OwnerIdentity | null> {
  if (!session || !config.url || !config.key) return null;
  try {
    const res = await fetchImpl(
      `${config.url}/rest/v1/reviewer_roles?select=role,display_name,credentials,organisation&user_id=eq.${session.userId}`,
      { headers: { apikey: config.key, Authorization: `Bearer ${session.accessToken}` } },
    );
    if (!res.ok) return null;
    const rows = (await res.json().catch(() => null)) as Array<{
      role?: string;
      display_name?: string;
      credentials?: string | null;
      organisation?: string | null;
    }> | null;
    const row = Array.isArray(rows) ? rows[0] : undefined;
    const role = ownerRoleOf(row);
    if (!role || !row) return null;
    return {
      session,
      role,
      displayName: row.display_name?.trim() || session.email,
      credentials: row.credentials ?? undefined,
      organisation: row.organisation ?? undefined,
    };
  } catch {
    return null;
  }
}

/** The current device's owner identity, or null (generic refusal). */
export async function currentOwnerIdentity(): Promise<OwnerIdentity | null> {
  const session = await loadValidStudentSession();
  return fetchOwnerIdentity(session);
}

/**
 * What the owner may do to a record at each stage, mirroring the RLS
 * policy in db/schema-v5.3-owner-publish.sql. `reject` (back to draft,
 * reason required) needs the `owner` role; a `publisher` can publish
 * and retire but not reject. Earlier stages belong to the clinical
 * reviewers — the owner does not bypass clinical/safety review.
 */
export function ownerActionsFor(
  stage: string,
  role: OwnerRole,
): Array<'publish' | 'reject' | 'retire'> {
  if (stage === 'approved') return role === 'owner' ? ['publish', 'reject'] : ['publish'];
  if (stage === 'published') return role === 'owner' ? ['retire', 'reject'] : ['retire'];
  return [];
}
