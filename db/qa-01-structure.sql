-- QA: structure, privileges and policies
select 'public_tables' as check, count(*)::text as value from pg_tables where schemaname = 'public'
union all select 'tables_with_rls', count(*)::text from pg_tables where schemaname = 'public' and rowsecurity
union all select 'policies_defined', count(*)::text from pg_policies where schemaname = 'public'
union all select 'anon_select_profiles', has_table_privilege('anon', 'public.profiles', 'select')::text
union all select 'anon_select_progress', has_table_privilege('anon', 'public.lesson_progress', 'select')::text
union all select 'anon_insert_progress', has_table_privilege('anon', 'public.lesson_progress', 'insert')::text
union all select 'authenticated_select_profiles', has_table_privilege('authenticated', 'public.profiles', 'select')::text
union all select 'trigger_installed', count(*)::text from pg_trigger where tgname = 'on_auth_user_created';

-- two throwaway users so the policies can be tested from both sides
insert into auth.users (id, email, instance_id, aud, role)
values
  ('11111111-1111-1111-1111-111111111111', 'qa-a@example.invalid', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated'),
  ('22222222-2222-2222-2222-222222222222', 'qa-b@example.invalid', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated')
on conflict (id) do nothing;

-- each user writes one progress row of their own
insert into public.lesson_progress (user_id, lesson_id)
values ('11111111-1111-1111-1111-111111111111', 'NV-L01-001'),
       ('22222222-2222-2222-2222-222222222222', 'NV-L02-001')
on conflict do nothing;

select 'profiles_after_bootstrap' as check, count(*)::text as value from public.profiles;
