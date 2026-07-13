-- Hardy Portfolio: Supabase tables + RLS policies
-- 执行前请把 YOUR_ADMIN_EMAIL@example.com 替换成你的管理员邮箱。
-- 该邮箱也必须同步配置到 Cloudflare Pages 环境变量 VITE_ADMIN_EMAIL。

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

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'access_requests_status_check'
  ) then
    alter table public.access_requests
      add constraint access_requests_status_check
      check (status in ('pending', 'approved', 'rejected'));
  end if;
end $$;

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
drop policy if exists "Anon can create page views" on public.page_views;
drop policy if exists "Anon can create click events" on public.click_events;

create policy "Anon can create access requests"
on public.access_requests
for insert
to anon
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
using ((auth.jwt() ->> 'email') = 'YOUR_ADMIN_EMAIL@example.com');

create policy "Admin can review access requests"
on public.access_requests
for update
to authenticated
using ((auth.jwt() ->> 'email') = 'YOUR_ADMIN_EMAIL@example.com')
with check ((auth.jwt() ->> 'email') = 'YOUR_ADMIN_EMAIL@example.com');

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
