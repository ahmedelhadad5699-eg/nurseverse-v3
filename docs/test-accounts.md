# Test accounts

Accounts used to test the live app. Aliases are on the project mailbox
(`alaqadelrateb.eg@gmail.com`), never on a personal address. Passwords live in
the vault, never here.

| Alias | Role | Created | How | Notes |
| --- | --- | --- | --- | --- |
| `alaqadelrateb.eg+nvtest1@gmail.com` | Nursing student | 2026-12-10 | App sign-up on the live site | Test learner for signed-in UI runs. Confirmed through the app's own confirmation email. |

Retired: `e2e.learner7i@example.com` and the other `example.com` learner
aliases cannot receive mail, so they can never be confirmed and cannot sign
in. Do not use them for signed-in testing.

Rules: no dashboard-created accounts, no SQL `email_confirmed_at`. An account
is created through the app's sign-up and confirmed by opening the link the app
emails.
