/**
 * NurseVerse V3 — public-URL safety for user-supplied destinations.
 *
 * safeUrl.ts answers "is this a well-formed https URL with no embedded
 * credentials?". That is not enough for URLs a learner supplies (forum
 * image attachments, partner registration links): https://127.0.0.1/…,
 * https://192.168.1.1/… and https://169.254.169.254/… (cloud metadata)
 * are all well-formed https, but loading/opening them points the
 * learner's device at loopback, LAN or link-local services — an SSRF-
 * shaped probe from the browser and a tracking/privacy leak at best.
 *
 * This layer adds: the host must be a public destination. IP literals
 * in private/reserved ranges, IPv6 literals (public forum/partner links
 * never need them, and zone/loopback forms are a smuggling favourite),
 * numeric/hex host encodings (https://2130706433, https://0x7f.1 —
 * some URL parsers normalise these to 127.0.0.1, React Native's may
 * not), and intranet suffixes (.local/.internal/.lan/…) are rejected.
 * DNS rebinding to a private address cannot be detected client-side;
 * that residual risk is why forum images also render under the CSP
 * img-src allow-list and are never fetched by app code.
 */
import { safeHttpsUrl } from './safeUrl';

const INTRANET_SUFFIXES = [
  '.local',
  '.internal',
  '.intranet',
  '.lan',
  '.home',
  '.corp',
  '.localhost',
];

/** True for an IPv4 literal in a private/reserved/documentation range. */
function isPrivateIpv4(host: string): boolean {
  const parts = host.split('.');
  if (parts.length !== 4 || !parts.every((p) => /^\d{1,3}$/.test(p))) return false;
  const [a, b] = parts.map(Number);
  if (parts.some((p) => Number(p) > 255)) return true; // malformed literal: refuse
  return (
    a === 0 || // "this host" / unspecified
    a === 10 || // private
    a === 127 || // loopback
    (a === 169 && b === 254) || // link-local + cloud metadata
    (a === 172 && b >= 16 && b <= 31) || // private
    (a === 192 && b === 168) || // private
    (a === 192 && b === 0) || // IETF special registry / TEST-NET-1 neighbours
    (a === 198 && (b === 18 || b === 19)) || // benchmarking
    (a === 198 && b === 51) || // TEST-NET-2
    (a === 203 && b === 0) || // TEST-NET-3
    a >= 224 // multicast + reserved + broadcast
  );
}

/**
 * True when the host is not a public internet destination: loopback,
 * private/reserved IP literal, any IPv6 literal, an intranet name, or
 * a numeric/hex encoding of an address.
 */
export function isNonPublicHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (!host) return true;
  if (host.includes(':')) return true; // IPv6 literal (incl. ::1, fe80::, ::ffff:127.0.0.1)
  if (host === 'localhost' || INTRANET_SUFFIXES.some((s) => host.endsWith(s))) return true;
  // All-numeric or hex labels: 2130706433, 0x7f000001, 0177.0.0.1,
  // 127.1 — address encodings, never a public hostname a learner
  // legitimately links to. (A real dotted quad is handled below.)
  const labels = host.split('.');
  const numericForm =
    labels.every((label) => /^(0x[0-9a-f]+|\d+)$/.test(label)) &&
    !(labels.length === 4 && labels.every((label) => /^\d{1,3}$/.test(label)));
  if (numericForm) return true;
  if (isPrivateIpv4(host)) return true;
  return false;
}

/**
 * The URL itself when it is safe https AND points at a public host,
 * otherwise null. Use for every user-supplied link/image; safeUrl's
 * plain check stays for first-party configuration (proxy, OAuth).
 */
export function safePublicHttpsUrl(value: unknown): string | null {
  const url = safeHttpsUrl(value);
  if (!url) return null;
  try {
    return isNonPublicHost(new URL(url).hostname) ? null : url;
  } catch {
    return null;
  }
}

export function isSafePublicHttpsUrl(value: unknown): boolean {
  return safePublicHttpsUrl(value) !== null;
}
