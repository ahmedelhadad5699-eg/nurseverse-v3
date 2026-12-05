-- v4.8 — server-side timestamps.
--
-- last_evidence_at used to come from the student's device clock, so a student
-- could move a phone's date and change what an instructor sees. The server now
-- stamps both updated_at and last_evidence_at on every write; the client value
-- is ignored.
create or replace function public.stamp_competency_record()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  new.last_evidence_at := now();
  return new;
end
$$;

drop trigger if exists competency_records_stamp on public.competency_records;
create trigger competency_records_stamp
  before insert or update on public.competency_records
  for each row execute function public.stamp_competency_record();
