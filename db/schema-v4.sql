-- NurseVerse V4 — additive schema for the upgrade (Supabase / Postgres).
--
-- Same privacy rules as db/schema.sql:
--   * Row Level Security is ON for every new table.
--   * `anon` keeps no privileges: a request without a signed-in user cannot query.
--   * `authenticated` only touches rows whose user_id is auth.uid().
--   * Shared reference data (competencies, question bank, content reviews) is
--     readable by signed-in users and writable only with the service role.
--
-- Idempotent: safe to run more than once in the Supabase SQL editor.

-- ------------------------------------------------------- competency engine
-- What a nurse must be able to do. Reference data, shared by all users.
create table if not exists public.competency_definitions (
  id          text primary key,                 -- e.g. 'assessment', 'medication-safety'
  title       text not null,
  title_ar    text,
  domain      text,                             -- nursing domain the competency belongs to
  description text,
  created_at  timestamptz not null default now()
);

-- One row per user and competency: mastery is earned from evidence, never typed in.
create table if not exists public.user_competencies (
  user_id        uuid not null references auth.users (id) on delete cascade,
  competency_id  text not null references public.competency_definitions (id) on delete cascade,
  mastery        numeric(5,2) not null default 0 check (mastery between 0 and 100),
  confidence     numeric(5,2) not null default 0 check (confidence between 0 and 100),
  evidence_count integer not null default 0,
  last_evidence_at timestamptz,
  updated_at     timestamptz not null default now(),
  primary key (user_id, competency_id)
);

-- ---------------------------------------------------------- question bank
-- Metadata for every question so mastery and analytics can be computed
-- without shipping the whole bank to the client. The question text itself is
-- served from the app bundle (offline-first) or content_lessons payloads.
create table if not exists public.questions (
  id             text primary key,              -- matches the app question id
  lesson_id      text,
  quiz_set_id    text,
  level          integer,
  topic          text,
  difficulty     text check (difficulty in ('easy', 'intermediate', 'advanced')),
  competency_ids text[] not null default '{}',
  objectives     text[] not null default '{}',
  reference      text,
  status         text not null default 'draft' check (status in ('draft', 'in_review', 'approved', 'retired')),
  version        integer not null default 1,
  reviewed_by    text,
  reviewed_at    timestamptz,
  updated_at     timestamptz not null default now()
);

create index if not exists questions_lesson_idx on public.questions (lesson_id);
create index if not exists questions_status_idx on public.questions (status);

-- Every answer a user gives, per question, for mastery and analytics.
create table if not exists public.question_attempts (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references auth.users (id) on delete cascade,
  question_id  text not null,
  quiz_set_id  text,
  lesson_id    text,
  chosen_index integer,
  correct      boolean not null,
  seconds      integer,
  answered_at  timestamptz not null default now()
);

create index if not exists question_attempts_user_idx on public.question_attempts (user_id, answered_at desc);

-- ------------------------------------------------------ simulation engine
create table if not exists public.simulation_runs (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users (id) on delete cascade,
  scenario_id   text not null,
  started_at    timestamptz not null default now(),
  finished_at   timestamptz,
  outcome       text,                           -- 'completed', 'abandoned', 'failed'
  score_total   numeric(5,2),
  score_detail  jsonb not null default '{}',     -- assessment, safety, prioritisation, communication…
  actions       jsonb not null default '[]',     -- ordered learner actions with timestamps
  debrief       jsonb                            -- what happened / errors / what to practise next
);

create index if not exists simulation_runs_user_idx on public.simulation_runs (user_id, started_at desc);

-- ------------------------------------------------------ content governance
-- Review trail for any clinical item: lesson section, question or scenario.
create table if not exists public.content_reviews (
  id           uuid primary key default gen_random_uuid(),
  item_type    text not null check (item_type in ('lesson', 'section', 'question', 'scenario')),
  item_id      text not null,
  status       text not null check (status in ('draft', 'in_review', 'approved', 'changes_requested')),
  reviewer     text,
  notes        text,
  source       text,                            -- guideline / reference the review used
  reviewed_at  timestamptz,
  created_at   timestamptz not null default now()
);

create index if not exists content_reviews_item_idx on public.content_reviews (item_type, item_id);

-- --------------------------------------------------------------- AI tutor
-- One row per AI interaction so quotas, provider fallbacks and safety checks
-- can be audited. The message text is stored for the user's own history only.
create table if not exists public.ai_interactions (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references auth.users (id) on delete cascade,
  agent        text not null default 'tutor',   -- tutor, clinical-reasoning, question-generator…
  provider     text,                            -- groq, openrouter, google, none
  model        text,
  prompt       text,
  answer       text,
  citations    jsonb not null default '[]',      -- lesson/question ids the answer was grounded in
  fell_back    boolean not null default false,   -- true when no model was called (quota or offline)
  created_at   timestamptz not null default now()
);

create index if not exists ai_interactions_user_idx on public.ai_interactions (user_id, created_at desc);

-- ------------------------------------------------------------------ RLS
alter table public.competency_definitions enable row level security;
alter table public.user_competencies    enable row level security;
alter table public.questions            enable row level security;
alter table public.question_attempts    enable row level security;
alter table public.simulation_runs      enable row level security;
alter table public.content_reviews      enable row level security;
alter table public.ai_interactions      enable row level security;

revoke all on public.competency_definitions, public.user_competencies, public.questions,
  public.question_attempts, public.simulation_runs, public.content_reviews,
  public.ai_interactions from anon;

grant select on public.competency_definitions, public.questions, public.content_reviews to authenticated;
grant select, insert, update, delete on public.user_competencies, public.question_attempts,
  public.simulation_runs, public.ai_interactions to authenticated;

drop policy if exists competency_definitions_read on public.competency_definitions;
create policy competency_definitions_read on public.competency_definitions
  for select to authenticated using (true);

drop policy if exists questions_read on public.questions;
create policy questions_read on public.questions
  for select to authenticated using (true);

drop policy if exists content_reviews_read on public.content_reviews;
create policy content_reviews_read on public.content_reviews
  for select to authenticated using (true);

drop policy if exists user_competencies_own on public.user_competencies;
create policy user_competencies_own on public.user_competencies
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists question_attempts_own on public.question_attempts;
create policy question_attempts_own on public.question_attempts
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists simulation_runs_own on public.simulation_runs;
create policy simulation_runs_own on public.simulation_runs
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists ai_interactions_own on public.ai_interactions;
create policy ai_interactions_own on public.ai_interactions
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ------------------------------------------------- competency seed (core 8)
-- The competencies the app already tags content with. Idempotent seed.
insert into public.competency_definitions (id, title, title_ar, domain, description) values
  ('assessment',        'Patient assessment',            'تقييم المريض',            'Clinical',    'Systematic assessment: ABCDE, vital signs, focused examination and recognising change.'),
  ('clinical-judgment', 'Clinical judgement',            'الحكم السريري',           'Clinical',    'Interpreting findings, prioritising and deciding the next action.'),
  ('patient-safety',    'Patient safety',                'سلامة المريض',            'Safety',      'Preventing harm: identification, falls, pressure injury, escalation.'),
  ('infection-control', 'Infection prevention',          'مكافحة العدوى',           'Safety',      'Hand hygiene, isolation, asepsis and safe device care.'),
  ('medication-safety', 'Medication safety',             'سلامة الأدوية',           'Safety',      'The rights of administration, calculations, high-alert medicines and error prevention.'),
  ('emergency-response','Emergency response',            'الاستجابة للطوارئ',        'Acute care',  'Recognising and responding to deterioration, arrest and time-critical events.'),
  ('communication',     'Communication',                 'التواصل',                 'Professional','Therapeutic communication, handover and documentation.'),
  ('patient-education', 'Patient education',             'تثقيف المريض',            'Professional','Teaching self-care, medicines and safety in plain language.')
on conflict (id) do nothing;
