-- NurseVerse V3 — Phase 7H: authoring covers every kind of content.
--
-- The review trail was written for four kinds of clinical content. Phase 7H adds
-- cases, exams and remediation paths to the CMS, and their approvals have to be
-- recorded in the same trail as everything else — a second, weaker trail for the
-- new kinds would be exactly the bypass the brief forbids. This widens the check
-- constraint and nothing else: the insert policy, the reviewer role rules and the
-- RLS stay as they are.

alter table public.clinical_reviews
  drop constraint if exists clinical_reviews_item_kind_check;

alter table public.clinical_reviews
  add constraint clinical_reviews_item_kind_check
  check (item_kind in ('skill', 'scenario', 'lesson', 'question', 'case', 'exam', 'remediation_path'));

-- A rollback is a lifecycle event in its own right, and the trail should be able
-- to say so rather than pretending a restored version was an advance.
alter table public.clinical_reviews
  drop constraint if exists clinical_reviews_decision_check;

alter table public.clinical_reviews
  add constraint clinical_reviews_decision_check
  check (decision in ('advance', 'revise', 'reject', 'restore'));
