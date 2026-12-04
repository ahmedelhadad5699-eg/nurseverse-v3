begin;
set local role authenticated;
set local request.jwt.claims = '{"sub":"11111111-1111-1111-1111-111111111111","role":"authenticated"}';
select 'user_a_sees_profiles' as check, count(*)::text as value from public.profiles
union all select 'user_a_sees_progress', count(*)::text from public.lesson_progress
union all select 'user_a_sees_other_users_progress', count(*)::text from public.lesson_progress where user_id <> '11111111-1111-1111-1111-111111111111';
commit;
