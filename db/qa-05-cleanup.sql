delete from auth.users where id in ('11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222');
select 'profiles_left' as check, count(*)::text as value from public.profiles
union all select 'progress_left', count(*)::text from public.lesson_progress;
