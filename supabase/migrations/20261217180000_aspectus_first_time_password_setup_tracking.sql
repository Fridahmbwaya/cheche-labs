-- Record explicit, in-app first-time password setup. Never infer completion
-- from auth.users.encrypted_password (passwordless flows may populate it).
-- This table does not change user identity, roles, learning data or auth.
create table if not exists public.aspectus_password_setup (
 user_id uuid primary key references auth.users(id) on delete cascade,
 completed_at timestamptz not null default now()
);
alter table public.aspectus_password_setup enable row level security;
revoke all on public.aspectus_password_setup from public, anon, authenticated;
grant select, insert on public.aspectus_password_setup to authenticated;

drop policy if exists aspectus_password_setup_self_select on public.aspectus_password_setup;
create policy aspectus_password_setup_self_select on public.aspectus_password_setup
 for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists aspectus_password_setup_self_insert on public.aspectus_password_setup;
create policy aspectus_password_setup_self_insert on public.aspectus_password_setup
 for insert to authenticated with check (
   (select auth.uid()) = user_id
   and exists (select 1 from public.users u where u.id=(select auth.uid()) and u.is_active)
 );
