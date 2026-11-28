-- نظام متابعة التشغيل (تجربة الطاحونة) — شغّليه مرة وحدة في Supabase > SQL Editor
-- لا يحتوي أي مفاتيح أو بيانات عملاء.

create extension if not exists pgcrypto;

create table if not exists branches (
  id uuid primary key default gen_random_uuid(),
  name text not null unique
);

create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  shift text check (shift in ('am','pm')),
  due_time time,                          -- null = بدون وقت محدد
  grace_minutes int not null default 60,  -- قيمة افتراضية للتجربة، تتعدل من الجدول
  photo_required boolean not null default false,
  active boolean not null default true
);

create table if not exists profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'employee' check (role in ('employee','manager')),
  branch_id uuid references branches(id)
);

create table if not exists executions (
  id uuid primary key default gen_random_uuid(),
  task_id uuid not null references tasks(id),
  branch_id uuid not null references branches(id),
  exec_date date not null,                -- تاريخ اليوم بتوقيت الرياض
  executed_at timestamptz not null default now(),
  employee_id uuid not null default auth.uid() references auth.users(id),
  photo_path text,
  note text,
  unique (task_id, branch_id, exec_date)
);

-- دوال مساعدة
create or replace function public.is_manager() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where user_id = auth.uid() and role = 'manager');
$$;

create or replace function public.my_branch() returns uuid
language sql stable security definer set search_path = public as $$
  select branch_id from profiles where user_id = auth.uid();
$$;

-- الصلاحيات (RLS)
alter table branches   enable row level security;
alter table tasks      enable row level security;
alter table profiles   enable row level security;
alter table executions enable row level security;

drop policy if exists branches_read on branches;
create policy branches_read on branches for select to authenticated using (true);

drop policy if exists tasks_read on tasks;
create policy tasks_read on tasks for select to authenticated using (true);

drop policy if exists profiles_read_own on profiles;
create policy profiles_read_own on profiles for select to authenticated using (user_id = auth.uid());

drop policy if exists exec_read on executions;
create policy exec_read on executions for select to authenticated
  using (public.is_manager() or branch_id = public.my_branch());

drop policy if exists exec_insert on executions;
create policy exec_insert on executions for insert to authenticated
  with check (branch_id = public.my_branch() and employee_id = auth.uid());

-- مخزن الصور (خاص)
insert into storage.buckets (id, name, public)
values ('proofs', 'proofs', false)
on conflict (id) do nothing;

drop policy if exists proofs_insert on storage.objects;
create policy proofs_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'proofs' and (storage.foldername(name))[1] = public.my_branch()::text);

drop policy if exists proofs_read on storage.objects;
create policy proofs_read on storage.objects for select to authenticated
  using (bucket_id = 'proofs' and (public.is_manager() or (storage.foldername(name))[1] = public.my_branch()::text));

-- الدوال المساعدة للصلاحيات: ما أحد بدون دخول يقدر يستدعيها
revoke execute on function public.is_manager() from public, anon;
revoke execute on function public.my_branch() from public, anon;
grant execute on function public.is_manager() to authenticated;
grant execute on function public.my_branch() to authenticated;
