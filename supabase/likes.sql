-- Site like counter for components/LikeButton.tsx. Run once in Supabase → SQL Editor.
-- The table is locked (RLS on, no policies); visitors can only call the two functions below.

create table if not exists public.site_likes (
  id int primary key check (id = 1),
  count bigint not null default 0
);
insert into public.site_likes (id, count) values (1, 0) on conflict do nothing;
alter table public.site_likes enable row level security;

create or replace function public.get_likes() returns bigint
language sql stable security definer set search_path = public
as $$ select count from site_likes where id = 1 $$;

create or replace function public.like_site() returns bigint
language sql security definer set search_path = public
as $$ update site_likes set count = count + 1 where id = 1 returning count $$;

revoke all on function public.get_likes(), public.like_site() from public;
grant execute on function public.get_likes(), public.like_site() to anon;
