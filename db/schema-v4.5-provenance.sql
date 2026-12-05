-- Provenance on a competency record.
--
-- A score with no provenance is not usable in a school: the instructor has to
-- see what produced it. Each synced row now carries the kind of evidence, the
-- item that produced it, and when, so the instructor view can say
-- "quiz · DKA Deep Dive · 2026-12-05" instead of a bare number.
alter table public.competency_records
  add column if not exists source text check (source is null or length(source) <= 40),
  add column if not exists source_id text check (source_id is null or length(source_id) <= 120),
  add column if not exists last_evidence_at timestamptz;
