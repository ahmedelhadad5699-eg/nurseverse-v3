-- v4.7 — ownership defaults.
--
-- The client sends instructor_id when it creates a cohort, and does not send
-- created_by when it creates an assignment. Without a default the insert fails
-- the row-level security check (a null owner never equals auth.uid()). Fill both
-- from the token so ownership is always the signed-in account.
alter table public.cohorts alter column instructor_id set default auth.uid();
alter table public.assignments alter column created_by set default auth.uid();
