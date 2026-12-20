# Free error monitoring (local-first, opt-in endpoint)

Implemented 2026-12-11. No paid service, no third-party SDK, no account.

## How it works

- **Local log (always on, on-device only):** render crashes
  (`ErrorBoundary.onError` in `App.tsx`), web `window.onerror` /
  `unhandledrejection`, and the native `ErrorUtils` global handler
  (chained, fatal behaviour unchanged) record into a capped ring buffer
  (50 entries, consecutive repeats collapse into a count) at
  AsyncStorage key `@nurseverse/error-log/v1`.
  Code: `src/reliability/errorLog.ts`.
- **Privacy:** entries hold only timestamp, coarse source, error name,
  scrubbed+truncated message/stack head, repeat count and a coarse
  `web|native` tag. No name/email/account/device id/user-agent/route.
  Emails, phones, UUIDs, JWTs, bearer/API-key tokens, `key=value`
  secrets and URL query/fragments are redacted **before** storage, and
  re-scrubbed on read/export/send.
- **Learner control:** Settings → Your Data & Privacy → *Error log &
  crash reports* shows the real count, exports JSON, clears the log,
  and holds the external-reporting opt-in. Both keys are in
  `src/state/localData.ts`, so full data export and reset cover them.
  Privacy/Data-Deletion legal copy describes the log.

## Optional free endpoint hook (off by default)

There is **no built-in endpoint** and nothing is sent until a user
explicitly switches reporting on in Settings and supplies their own
HTTPS endpoint (e.g. a free-tier collector they control — a small
serverless function writing to a free database/log). Validation rejects
non-HTTPS (HTTP allowed only for localhost dev), embedded credentials,
and query/fragment (tokens belong in server config, not URLs).

Payload per new (non-repeat) crash, best-effort, no credentials/cookies,
max 20 sends per app session, failures swallowed (local log is truth):

```json
{ "app": "nurseverse-v3", "kind": "error",
  "entry": { "at": "…", "lastAt": "…", "source": "error-boundary",
             "name": "TypeError", "message": "…[redacted]…",
             "stack": "…", "count": 1, "platform": "web" } }
```

The app never claims a report was received; a collector that needs
auth/rate-limiting must enforce it server-side (the client sends no
secret, by design — any shipped secret would be public).

## Limits (honest)

- Crashes before JS loads / native hard crashes are not captured.
- Opt-in is per device and per user; with zero users opted in, the
  owner sees nothing remotely — learners can export and share the log.
- Scrubbing is pattern-based defence-in-depth, not a proof that a
  novel PII format inside an error message can never appear; that is
  why message/stack are also truncated and context is never attached.
