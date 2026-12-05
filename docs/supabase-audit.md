# Supabase security audit (Phase 6.5)

Project `tqdoaoubsiidslemwnpf`, read live on 2026-12-05 from `pg_class` and `pg_policies`.

## Tables

| table | RLS | policies | anon select | anon insert | authenticated select |
| --- | --- | --- | --- | --- | --- |
| activity_days | on | 1 | no | no | yes |
| ai_interactions | on | 1 | no | no | yes |
| ai_usage | on | 0 | no | no | no |
| competency_definitions | on | 1 | no | no | yes |
| content_lessons | on | 1 | no | no | yes |
| content_reviews | on | 1 | no | no | yes |
| content_versions | on | 1 | no | no | yes |
| lesson_progress | on | 1 | no | no | yes |
| profiles | on | 1 | no | no | yes |
| question_attempts | on | 1 | no | no | yes |
| questions | on | 1 | no | no | yes |
| quiz_attempts | on | 1 | no | no | yes |
| review_items | on | 1 | no | no | yes |
| simulation_runs | on | 1 | no | no | yes |
| user_competencies | on | 1 | no | no | yes |
| user_settings | on | 1 | no | no | yes |

Total: 16 tables, RLS on 16, 15 policies.

## Policies

| table | policy | command | roles | using |
| --- | --- | --- | --- | --- |
| activity_days | activity_days_own | ALL | authenticated | `(user_id = auth.uid())` |
| ai_interactions | ai_interactions_own | ALL | authenticated | `(user_id = auth.uid())` |
| competency_definitions | competency_definitions_read | SELECT | authenticated | `true` |
| content_lessons | content_lessons_read | SELECT | authenticated | `true` |
| content_reviews | content_reviews_read | SELECT | authenticated | `true` |
| content_versions | content_versions_read | SELECT | authenticated | `true` |
| lesson_progress | lesson_progress_own | ALL | authenticated | `(user_id = auth.uid())` |
| profiles | profiles_own | ALL | authenticated | `(id = auth.uid())` |
| question_attempts | question_attempts_own | ALL | authenticated | `(user_id = auth.uid())` |
| questions | questions_read | SELECT | authenticated | `true` |
| quiz_attempts | quiz_attempts_own | ALL | authenticated | `(user_id = auth.uid())` |
| review_items | review_items_own | ALL | authenticated | `(user_id = auth.uid())` |
| simulation_runs | simulation_runs_own | ALL | authenticated | `(user_id = auth.uid())` |
| user_competencies | user_competencies_own | ALL | authenticated | `(user_id = auth.uid())` |
| user_settings | user_settings_own | ALL | authenticated | `(user_id = auth.uid())` |

## Unauthorised access attempts (live)

| attempt | result |
| --- | --- |
| `anon` reading `public.profiles` over REST | 401, `permission denied for table profiles` |
| `anon` inserting into `public.competency_definitions` over REST | 401, `permission denied for table competency_definitions` |
| `anon` reading `public.ai_usage` | 401, `permission denied for table ai_usage` |

Every user-owned table carries an `_own` policy for `authenticated` keyed to the signed-in user, and content tables are read-only for clients. `ai_usage` has RLS on with no client policy and grants only to `service_role`.

## What is not tested yet

Cross-user isolation with two real signed-in accounts. The policies are written as `_own` predicates on the row owner, but the app does not sign learners in yet, so the two-account test is queued for when Supabase Auth is wired.
