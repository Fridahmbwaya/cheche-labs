-- Private Foundations pilot: isolated progress store; no changes to existing learner data.
create table if not exists public.aspectus_foundations_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  course_slug text not null default 'aspectus-foundations-v1',
  progress jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, course_slug),
  constraint aspectus_foundations_pilot_slug_check check (course_slug = 'aspectus-foundations-v1'),
  constraint aspectus_foundations_progress_object_check check (jsonb_typeof(progress) = 'object')
);

alter table public.aspectus_foundations_progress enable row level security;
revoke all on public.aspectus_foundations_progress from anon, public;
grant select, insert, update on public.aspectus_foundations_progress to authenticated;

drop policy if exists "foundations_owner_read" on public.aspectus_foundations_progress;
create policy "foundations_owner_read" on public.aspectus_foundations_progress
  for select to authenticated
  using ((select auth.uid()) = user_id and lower((select auth.jwt()->>'email')) = 'fridahmunji@gmail.com');

drop policy if exists "foundations_owner_insert" on public.aspectus_foundations_progress;
create policy "foundations_owner_insert" on public.aspectus_foundations_progress
  for insert to authenticated
  with check ((select auth.uid()) = user_id and lower((select auth.jwt()->>'email')) = 'fridahmunji@gmail.com');

drop policy if exists "foundations_owner_update" on public.aspectus_foundations_progress;
create policy "foundations_owner_update" on public.aspectus_foundations_progress
  for update to authenticated
  using ((select auth.uid()) = user_id and lower((select auth.jwt()->>'email')) = 'fridahmunji@gmail.com')
  with check ((select auth.uid()) = user_id and lower((select auth.jwt()->>'email')) = 'fridahmunji@gmail.com');
