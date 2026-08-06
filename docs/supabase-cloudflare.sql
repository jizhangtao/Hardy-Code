-- Hardy Portfolio: Supabase tables + RLS policies
-- 管理员邮箱需同步配置到 Cloudflare Pages 环境变量 VITE_ADMIN_EMAIL。

create extension if not exists pgcrypto;

create table if not exists public.access_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  role text,
  reason text,
  status text not null default 'pending',
  reviewed_at timestamp with time zone,
  reviewed_by text,
  admin_note text,
  created_at timestamp with time zone not null default now()
);

alter table public.access_requests
  add column if not exists reviewed_at timestamp with time zone,
  add column if not exists reviewed_by text,
  add column if not exists admin_note text;

alter table public.access_requests
  drop constraint if exists access_requests_status_check;

alter table public.access_requests
  add constraint access_requests_status_check
  check (status in ('pending', 'approved', 'rejected', 'revoked'));

create index if not exists access_requests_email_created_at_idx
on public.access_requests (lower(email), created_at desc);

create table if not exists public.page_views (
  id uuid primary key default gen_random_uuid(),
  page_path text not null,
  referrer text,
  user_agent text,
  created_at timestamp with time zone not null default now()
);

create table if not exists public.click_events (
  id uuid primary key default gen_random_uuid(),
  event_name text not null,
  page_path text not null,
  target_id text,
  target_label text,
  created_at timestamp with time zone not null default now()
);

alter table public.access_requests enable row level security;
alter table public.page_views enable row level security;
alter table public.click_events enable row level security;

drop policy if exists "Anon can create access requests" on public.access_requests;
drop policy if exists "Admin can read access requests" on public.access_requests;
drop policy if exists "Admin can review access requests" on public.access_requests;
drop policy if exists "Admin can delete access requests" on public.access_requests;
drop policy if exists "Anon can create page views" on public.page_views;
drop policy if exists "Anon can create click events" on public.click_events;

create policy "Anon can create access requests"
on public.access_requests
for insert
to anon, authenticated
with check (
  status = 'pending'
  and reviewed_at is null
  and reviewed_by is null
  and admin_note is null
);

create policy "Admin can read access requests"
on public.access_requests
for select
to authenticated
using (lower(auth.jwt() ->> 'email') = lower('jizhangtao@gmail.com'));

create policy "Admin can review access requests"
on public.access_requests
for update
to authenticated
using (lower(auth.jwt() ->> 'email') = lower('jizhangtao@gmail.com'))
with check (lower(auth.jwt() ->> 'email') = lower('jizhangtao@gmail.com'));

create policy "Admin can delete access requests"
on public.access_requests
for delete
to authenticated
using (lower(auth.jwt() ->> 'email') = lower('jizhangtao@gmail.com'));

create or replace function public.get_access_status_by_email(request_email text)
returns text
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (
      select status
      from public.access_requests
      where lower(email) = lower(trim(request_email))
      order by created_at desc
      limit 1
    ),
    'idle'
  );
$$;

grant execute on function public.get_access_status_by_email(text) to anon, authenticated;

create policy "Anon can create page views"
on public.page_views
for insert
to anon, authenticated
with check (true);

create policy "Anon can create click events"
on public.click_events
for insert
to anon, authenticated
with check (true);
