# Clinical review records live on the server (Phase 6.5 follow-up)

A review decision is an audit record. Kept in a browser profile it exists for one
person on one machine: nobody can verify it, two reviewers cannot share it, and
nobody should trust it. So the decisions moved out of `localStorage` and into
Postgres, behind Row Level Security, written only through Supabase Auth.

## What the browser does now

| Path | Who | What |
| --- | --- | --- |
| Read `public.clinical_reviews` | anyone (anon key) | the review trail, shown on the analytics screen |
| Write a decision | a signed-in account holding a reviewer role | one append-only row |
| Sign in | a reviewer | `auth/v1/token`, password grant |

The reviewer's name and role are **never typed into the app**. They come back
from `public.reviewer_roles` for the signed-in account, so a reviewer cannot sign
as somebody else, and the screen cannot invent a reviewer.

## Schema

`db/schema-v4.2-clinical-reviews.sql`:

* `public.reviewer_roles` — one row per reviewer account: `user_id`, `display_name`, `role`.
* `public.clinical_reviews` — append-only: item, kind, version, from/to stage,
  decision, reviewer id, name and role, source, reference, notes, `decided_at`.
* `public.clinical_review_current` — a view: newest decision per item.

Roles follow the workflow in `src/engine/clinicalReview.ts` (`ROLE_FOR_STAGE`),
not a separate scheme:

| Move into | Required role |
| --- | --- |
| clinical_review | author |
| safety_review | clinical_reviewer |
| approved | safety_reviewer |
| published / retired | publisher |

## RLS, proved table by table

Verified 2026-12-05 against the live project (`tqdoaoubsiidslemwnpf`), with a
throwaway reviewer account, a throwaway author account, and the anon key:

| Attempt | Result |
| --- | --- |
| anon insert | **401** `permission denied for table clinical_reviews` |
| anon read | **200**, empty array |
| signed-in account with no reviewer role | **403** RLS |
| clinical_reviewer writing `to_stage = clinical_review` | **403** RLS |
| clinical_reviewer writing `to_stage = safety_review` | **201** |
| author writing `to_stage = clinical_review` | **201** |
| author claiming `reviewer_role = safety_reviewer` | **403** RLS |
| author writing `to_stage = published` | **403** RLS |
| reviewer UPDATE of a row it wrote | **403** `permission denied` (no grant) |
| reviewer DELETE of a row it wrote | **403** `permission denied` (no grant) |
| reviewer reading its own role row | **200**, own row only |

The table is append-only by grant: `anon` and `authenticated` hold `SELECT`
(and `authenticated` holds `INSERT`). There is no `UPDATE` or `DELETE` grant for
either role, so history cannot be rewritten.

## End-to-end proof on the published site

1. Fresh browser, no session: `Draft 8 · clinical review 0`.
2. Signed in as a test author account; recorded a decision on
   `skill-medication-rights` → screen showed "moved to clinical_review, recorded
   on the review server", counts `Draft 7 · clinical review 1`.
3. Server row read back directly from Postgres: `skill-medication-rights`,
   `draft → clinical_review`, reviewer `QA Test Author`, role `author`.
4. A **different** fresh browser with no session then showed
   `clinical review 1` and `clinical: QA Test Author 2026-12-05` — the decision
   is server state, not browser state.
5. Test rows and both test accounts deleted afterwards; `clinical_reviews` = 0
   rows, `reviewer_roles` = 0 rows, `auth.users` = 0 rows.

## Adding a real reviewer

1. Create the account in Supabase Auth (dashboard or admin API), email confirmed.
2. `insert into public.reviewer_roles (user_id, display_name, role) values ('<uuid>', '<their professional name>', 'clinical_reviewer');`
3. They sign in from the Clinical validation panel on the analytics screen.

Only a person who actually performed the review gets a row here. Nothing in the
app can create one.
