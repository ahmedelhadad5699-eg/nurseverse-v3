begin;
set local role anon;
select 'anon_reads_profiles' as check, count(*)::text as value from public.profiles;
commit;
