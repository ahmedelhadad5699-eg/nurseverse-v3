# scripts/dev — local developer scratch tools

Screenshot/debug helpers used during design and QA. Not part of the app
build, CI, or publish pipeline; nothing here ships to users.

- `shoot-*.mjs` — puppeteer screenshot scripts (serve `dist/` first).
- `debug.mjs`, `nv-test-evidence.mjs` — ad-hoc debug/evidence helpers.
- `scripts-mkbg.py` — background-image helper.

Production tooling lives one level up in `scripts/` (build, patch,
bundle budget, live-smoke, audio guard). Keep the repo root clean:
`scripts/check-organization.mjs` enforces it via `npm run lint`.
