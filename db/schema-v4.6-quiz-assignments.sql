-- v4.6 — quiz assignments.
--
-- A competency record produced by a quiz names the question sets it came from.
-- For an instructor view to show "which assignment this record came from", an
-- assignment has to be able to point at a quiz set, not only at a scenario or a
-- skill. Additive: existing scenario/skill rows stay valid.
alter table public.assignments drop constraint if exists assignments_item_kind_check;
alter table public.assignments
  add constraint assignments_item_kind_check check (item_kind in ('scenario', 'skill', 'quiz'));
