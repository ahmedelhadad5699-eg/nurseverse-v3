/**
 * Certificates over the wire — Phase 7I.
 *
 * The engine decides whether a certificate may exist; this module only stores and
 * reads it. Two properties matter and both come from the database, not from here:
 * reading needs no account (a certificate anyone cannot check is a screenshot),
 * and there is no update path at all, so an issued record cannot be rewritten.
 */
import type {
  Certificate,
  CertificateStatus,
  CertificateRequirementResult,
} from '../engine/certificate';
import { SUPABASE_ANON_KEY, SUPABASE_URL } from '../backend/config';
import { fetchWithTimeout } from '../reliability/fetchWithRetry';
/** v94: every request here carries a 15s deadline, single attempt.
 *  No retry — several of these are writes (issue certificate, record
 *  review, invite/assign) and a blind retry could double-apply them.
 *  A timeout throws into the existing honest catch in each caller. */
const REMOTE_TIMEOUT_MS = 15_000;
function timedFetch(fetchImpl: typeof fetch, url: string, init?: RequestInit): Promise<Response> {
  return fetchWithTimeout(url, init, { fetchImpl, timeoutMs: REMOTE_TIMEOUT_MS });
}

export interface CertificateApi {
  url: string;
  key: string;
}

export function certificateApiConfig(): CertificateApi {
  // Same fallback as reviews/remote.ts apiConfig(): a build made without
  // the EXPO_PUBLIC_* variables must still reach the one public project
  // in src/backend/config.ts, or certificates silently report "not
  // configured" while sign-in and progress sync work. The publishable
  // key is public by design; RLS is the protection, not key secrecy.
  const url = ((process.env.EXPO_PUBLIC_SUPABASE_URL ?? '').trim() || SUPABASE_URL).replace(
    /\/+$/,
    '',
  );
  const key = (process.env.EXPO_PUBLIC_SUPABASE_APP_KEY ?? '').trim() || SUPABASE_ANON_KEY;
  return { url, key };
}

export function certificatesConfigured(config: CertificateApi = certificateApiConfig()): boolean {
  return Boolean(config.url && config.key);
}

interface CertificateRow {
  public_id: string;
  learner_id: string;
  learner_name: string;
  definition_id: string;
  definition_title: string;
  definition_version: string;
  issued_at: string;
  status: CertificateStatus;
  superseded_by: string | null;
  revoked_reason: string | null;
  overall: number;
  requirements: CertificateRequirementResult[];
  evidence_ids: string[];
  disclaimer: string;
}

function fromRow(row: CertificateRow): Certificate {
  return {
    publicId: row.public_id,
    learnerId: row.learner_id,
    learnerName: row.learner_name,
    definitionId: row.definition_id,
    definitionTitle: row.definition_title,
    definitionVersion: row.definition_version,
    issuedAt: row.issued_at,
    status: row.status,
    supersededBy: row.superseded_by ?? undefined,
    revokedReason: row.revoked_reason ?? undefined,
    requirements: row.requirements,
    overall: row.overall,
    evidenceIds: row.evidence_ids ?? [],
    disclaimer: row.disclaimer,
  };
}

function toRow(certificate: Certificate): CertificateRow {
  return {
    public_id: certificate.publicId,
    learner_id: certificate.learnerId,
    learner_name: certificate.learnerName,
    definition_id: certificate.definitionId,
    definition_title: certificate.definitionTitle,
    definition_version: certificate.definitionVersion,
    issued_at: certificate.issuedAt,
    status: certificate.status,
    superseded_by: certificate.supersededBy ?? null,
    revoked_reason: certificate.revokedReason ?? null,
    overall: certificate.overall,
    requirements: certificate.requirements,
    evidence_ids: certificate.evidenceIds,
    disclaimer: certificate.disclaimer,
  };
}

export type IssueRemoteResult =
  { ok: true; certificate: Certificate } | { ok: false; reason: string };

/** Store a certificate the engine has already agreed to. The server refuses one for another user. */
export async function storeCertificate(
  accessToken: string,
  certificate: Certificate,
  fetchImpl: typeof fetch = fetch,
  config: CertificateApi = certificateApiConfig(),
): Promise<IssueRemoteResult> {
  if (!config.url || !config.key)
    return { ok: false, reason: 'Certificates are not configured in this build.' };
  if (!accessToken)
    return {
      ok: false,
      reason: 'Sign in to issue a certificate: a record nobody can check is not a record.',
    };
  let res: Response;
  let body: unknown;
  try {
    res = await timedFetch(fetchImpl, `${config.url}/rest/v1/certificates`, {
      method: 'POST',
      headers: {
        apikey: config.key,
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
      },
      body: JSON.stringify(toRow(certificate)),
    });
    body = await res.json().catch(() => null);
  } catch {
    return { ok: false, reason: 'Could not reach the certificate store. Nothing was issued.' };
  }
  if (!res.ok) {
    const message = (body as { message?: string } | null)?.message;
    if (res.status === 409)
      return { ok: false, reason: 'This exact certificate has already been issued.' };
    if (res.status === 403)
      return {
        ok: false,
        reason: 'The server refused to issue this certificate for your account.',
      };
    return {
      ok: false,
      reason: message
        ? `The certificate store refused it: ${message}`
        : 'The certificate store refused it.',
    };
  }
  const row = Array.isArray(body) ? (body[0] as CertificateRow) : (body as CertificateRow);
  return { ok: true, certificate: fromRow(row) };
}

/**
 * Read one certificate by its public id. No account, no token: this is
 * the employer's view.
 *
 * Security hardening (2026-12-11): prefer the verify_certificate RPC,
 * which returns only the single record matching the public id, so the
 * anon role never needs table-wide SELECT (which let anyone enumerate
 * every certificate with the public key). The RPC ships in the hardened
 * SQL Ahmed runs himself; until he runs it the RPC 404s, so any RPC
 * miss falls back to the previous direct read — live behaviour is
 * unchanged pre-SQL, and once OPTIONAL A revokes anon table SELECT the
 * fallback simply returns nothing while the RPC keeps working.
 */
export async function fetchCertificate(
  publicId: string,
  fetchImpl: typeof fetch = fetch,
  config: CertificateApi = certificateApiConfig(),
): Promise<Certificate | null> {
  if (!config.url || !config.key) return null;
  try {
    const rpcRes = await timedFetch(fetchImpl, `${config.url}/rest/v1/rpc/verify_certificate`, {
      method: 'POST',
      headers: {
        apikey: config.key,
        Authorization: `Bearer ${config.key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ p_public_id: publicId }),
    });
    if (rpcRes.ok) {
      const rows = (await rpcRes.json().catch(() => null)) as CertificateRow[] | null;
      if (Array.isArray(rows) && rows[0]) return fromRow(rows[0]);
      // Empty RPC result: fall through to the direct read so a
      // not-yet-deployed / case-mismatched RPC can never hide a
      // certificate that the old path would have found.
    }
  } catch {
    // RPC unreachable — fall through to the direct read below.
  }
  try {
    const res = await timedFetch(
      fetchImpl,
      `${config.url}/rest/v1/certificates?select=*&public_id=eq.${encodeURIComponent(publicId)}&limit=1`,
      { headers: { apikey: config.key } },
    );
    if (!res.ok) return null;
    const rows = (await res.json()) as CertificateRow[];
    return Array.isArray(rows) && rows[0] ? fromRow(rows[0]) : null;
  } catch {
    return null;
  }
}

/** Every certificate this learner holds, newest first. */
export async function fetchMyCertificates(
  learnerId: string,
  fetchImpl: typeof fetch = fetch,
  config: CertificateApi = certificateApiConfig(),
): Promise<Certificate[]> {
  if (!config.url || !config.key) return [];
  try {
    const res = await timedFetch(
      fetchImpl,
      `${config.url}/rest/v1/certificates?select=*&learner_id=eq.${encodeURIComponent(learnerId)}&order=issued_at.desc`,
      { headers: { apikey: config.key } },
    );
    if (!res.ok) return [];
    const rows = (await res.json()) as CertificateRow[];
    return Array.isArray(rows) ? rows.map(fromRow) : [];
  } catch {
    return [];
  }
}
