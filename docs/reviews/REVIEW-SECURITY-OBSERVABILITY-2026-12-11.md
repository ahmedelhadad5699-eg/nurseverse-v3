# Security / observability / quality pass — 2026-12-11

Scope: CSP tightening, error log, free dependency audit, critical-path
test gaps. No publish. Free tools only; no keys touched or exposed.

## Fixed

1. **CSP (`scripts/patch-web-html.mjs`)**
   - `connect-src`: `https://*.supabase.co` / `wss://*.supabase.co`
     wildcard → the one project host
     (`tqdoaoubsiidslemwnpf.supabase.co`, keep in sync with
     `SUPABASE_URL` in `src/backend/config.ts`). A wildcard would let
     injected code exfiltrate to any attacker's Supabase project.
   - `media-src`: dropped `https:` (lesson audio is same-origin or
     `blob:`; only forum images need `img-src https:`).
   - Added `frame-src 'none'` (no iframe/WebView in the app; OAuth is
     a top-level redirect) and `upgrade-insecure-requests`.
   - Re-running the patch on an existing `dist/` now upgrades an old
     CSP meta in place instead of silently keeping the weaker policy.
   - Kept (documented in-file): `script/style 'unsafe-inline'`
     (Expo/RN-web + injected shell scripts; removing blanks the app),
     `img-src https:` (validated forum images).
   - Consequence, now stated honestly in Settings: on web, the
     opt-in error-reporting endpoint outside the CSP allow-list is
     browser-blocked; Export works on web, endpoint sending in-app.

2. **Error log (`src/reliability/errorLog.ts`)**
   - Scrubber: known credential shapes (`sb_secret_`/`sb_publishable_`,
     `sk-`, `ghp_`/`github_pat_`, `AKIA…`, `AIza…`, PEM blocks) that
     the generic 32+ sweep missed; URL userinfo
     (`https://user:pass@host`) — and URL scrubbing now runs before
     the email sweep, which previously ate `pass@host` as an "email"
     and left the username behind.
   - A hanging collector endpoint can no longer stall recording:
     5 s abort + race (`ERROR_SEND_TIMEOUT_MS`). Previously
     `recordError` awaited the send inside its serialized write
     chain, so one hung endpoint blocked every later crash record.
   - Component stack is kept alongside the JS stack (each capped
     separately) instead of being shadowed by `stack ?? component`.
   - Stored-log parsing validates timestamps and caps repeat count.
   - Endpoint validation rejects metadata/link-local/unspecified
     hosts (`169.254.*`, `metadata.google.internal`, `0.0.0.0`);
     LAN https collectors remain allowed (owner's own network).

3. **Dependency lockfile sync** — `package-lock.json` was missing
   `fuse.js`, `lucide-react-native`, `ts-fsrs` (present in
   `package.json`/`bun.lock`), so the android-apk workflow's
   `npm ci` failed ("Missing: ts-fsrs@5.2.3 from lock file").
   Regenerated lock-only: exactly those 3 entries added, zero
   version changes; `npm ci --dry-run` passes. A guard test now
   pins lock root deps == `package.json` deps.

4. **Test gaps** — `src/community/shareLink.test.ts` (was untested:
   origin validation, encoded post links, dismissed/failed share
   honesty, native image-picker unavailability) plus hardening
   tests for the scrubber/endpoint/timeout/CSP above.

## Dependency audit (free)

`npm audit` / `bun audit` are blocked by the registry policy (403),
so the full lockfile (1,156 packages) was checked against OSV
(api.osv.dev, free): **66 advisories across 9 packages**, all
transitive, none direct:

| Package | Version | Via | Ships? |
|---|---|---|---|
| tar, glob, minimatch, postcss, image-size, @xmldom/xmldom, uuid | various | Expo CLI / Metro / Jest | build-time only |
| decode-uri-component | 0.2.2 | query-string ← @react-navigation/core | **yes — deep-link parsing** |
| css-what | 6.2.2 | css-select ← react-native-svg | yes — app-controlled SVG only |

- `decode-uri-component@0.2.2`: DoS via malformed percent-encoding
  (GHSA-qr28-fpjm-wq7f high, GHSA-vcc3-ghjq-m6fr moderate; fixed
  0.5.1). Impact here is self-DoS of the learner's own tab from a
  crafted link; no data exposure. The fix is ESM-only and
  query-string v7 (navigation v6) expects CJS, so an override is
  **not** a safe blind fix — it needs a navigation v7 upgrade or a
  tested override + full deep-link regression. Recorded, not faked.
- Build-time advisories are pinned by Expo SDK 52; clearing them
  means the SDK upgrade (52 → current), a planned migration, not a
  patch. Direct deps are at the top of their ranges (`bun outdated`:
  only lucide-react-native 1.89 → 1.90 within range).

## Verification

- Targeted jest: errorLog, ErrorLogCard, clientSecrets, shareLink —
  4 suites, 33 tests pass (incl. 10 new).
- CSP patch exercised on a scratch dist with a stale weak CSP:
  upgraded in place, exactly one CSP meta, new directives present.
- `tsc --noEmit`: no errors in touched files; 3 pre-existing errors
  in parallel in-flight work (`src/content/lessonSearch.ts`,
  `src/gui/phase2Logic.ts` — `summary` on `LessonLightMeta`).
- Coverage note: critical paths are broadly covered via aggregate
  suites (simulation engines, diagnostic logic, premium gate, AI
  tutor/retrieval, moderation) — file-name matching alone
  overstates gaps; shareLink was the real one found.
