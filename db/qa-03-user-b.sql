begin;
set local role authenticated;
set local request.jwt.claims = '{"sub":"22222222-2222-2222-2222-222222222222","role":"authenticated"}';
select 'user_b_sees_profiles' as check, count(*)::text as value from public.profiles
union all select 'user_b_sees_progress', count(*)::text from public.lesson_progress
union all select 'user_b_sees_user_a_progress', count(*)::text from public.lesson_progress where user_id = '11111111-1111-1111-1111-111111111111';
commit;
