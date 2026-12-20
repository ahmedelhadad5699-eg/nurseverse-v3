# NurseVerse V3 — Documentation index

Start here, in order:

1. [`../AGENTS.md`](../AGENTS.md) — binding rules (identity, no fake data/buttons, free-only, publish gates).
2. [`DEVELOPER-ONBOARDING.md`](DEVELOPER-ONBOARDING.md) — setup, env, folder map, conventions, deploy, known limits.
3. [`ARCHITECTURE.md`](ARCHITECTURE.md) — system architecture.
4. [`DESIGN-GUARDRAILS.md`](DESIGN-GUARDRAILS.md) — locked visual identity (navy `#04101F` / cyan `#00E5FF`).
5. [`../DEVELOPERS.md`](../DEVELOPERS.md) — process and review gates.
6. [`CODE-ORGANIZATION.md`](CODE-ORGANIZATION.md) — organization criteria and honest rating.

## Reference docs

| Doc | What |
|---|---|
| `AUTH-PROVIDER-SETUP-AR.md` | Google/Facebook OAuth setup (owner steps, Arabic) |
| `SUPABASE-MIGRATION-TO-OWNER.md` | Supabase ownership/migration |
| `OWNER-HANDOVER.md` | Owner handover notes |
| `ERROR-MONITORING.md` | Error monitoring |
| `NARRATION-DAILY-PLAN-AR.md` | Narration voice plan |
| `ai-security.md`, `supabase-audit.md` | Security audits |
| `governance.md`, `competency-validation.md`, `coverage-audit.md` | Governance/validation |
| `lesson-template.md` | Lesson authoring template |
| `reviews/` | Dated phase REVIEW reports — history, not spec |

## Verify before claiming anything live

```bash
npm run lint        # typecheck + organization guard
npm test            # jest suite
npm run build:web   # web export + bundle budget
node scripts/live-smoke.mjs          # after any publish
node scripts/verify-audio-index.mjs  # narration index guard
```
