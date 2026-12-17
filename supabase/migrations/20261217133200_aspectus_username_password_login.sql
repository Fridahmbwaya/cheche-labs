-- Aspectus username/password authentication. Supabase Auth continues to store and verify password hashes.
create schema if not exists aspectus_private;
revoke all on schema aspectus_private from public, anon, authenticated;

create table if not exists aspectus_private.login_lookup_config (
  id boolean primary key default true check (id = true),
  lookup_secret text not null
);

create table if not exists public.aspectus_usernames (
  user_id uuid primary key references auth.users(id) on delete cascade,
  username text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint aspectus_username_format check (username ~ '^[a-z][a-z0-9._-]{2,23}$'),
  constraint aspectus_username_reserved check (username not in ('admin','administrator','root','support','system','help','aspectus','login','signup'))
);
create unique index if not exists aspectus_username_unique_ci on public.aspectus_usernames (lower(username));
alter table public.aspectus_usernames enable row level security;
revoke all on public.aspectus_usernames from public, anon, authenticated;
grant select on public.aspectus_usernames to authenticated;
drop policy if exists aspectus_username_self_read on public.aspectus_usernames;
create policy aspectus_username_self_read on public.aspectus_usernames for select to authenticated using ((select auth.uid()) = user_id);

create or replace function public.aspectus_set_username(p_username text)
returns text language plpgsql security definer set search_path = '' as $$
declare v_username text := lower(trim(coalesce(p_username,'')));
begin
  if v_username !~ '^[a-z][a-z0-9._-]{2,23}$'
    or v_username in ('admin','administrator','root','support','system','help','aspectus','login','signup') then
    raise exception 'Choose 3–24 characters, beginning with a letter; use letters, numbers, periods, underscores or hyphens.';
  end if;
  if auth.uid() is null or not exists (
    select 1 from public.users p join auth.users a on a.id=p.id
    where p.id=auth.uid() and p.is_active and a.email_confirmed_at is not null
  ) then raise exception 'An active, verified Aspectus account is required.'; end if;
  insert into public.aspectus_usernames(user_id,username) values(auth.uid(),v_username)
    on conflict(user_id) do update set username=excluded.username, updated_at=now();
  return v_username;
exception when unique_violation then
  raise exception 'That username is already taken. Please choose another.';
end
$$;
revoke all on function public.aspectus_set_username(text) from public, anon;
grant execute on function public.aspectus_set_username(text) to authenticated;

-- The internal email lookup accepts a high-entropy secret, supplied only from a server-side Vercel environment variable.
-- The secret itself is set out of band and never checked into git.
create or replace function public.aspectus_login_email_for_username(p_username text,p_lookup_secret text)
returns text language plpgsql security definer set search_path = '' as $$
declare v_email text;
begin
  if length(coalesce(p_lookup_secret,'')) < 48 or not exists (
    select 1 from aspectus_private.login_lookup_config c where c.id=true and c.lookup_secret=p_lookup_secret
  ) then return null; end if;
  if length(coalesce(p_username,'')) > 24 then return null; end if;
  select a.email into v_email from public.aspectus_usernames u
    join public.users p on p.id=u.user_id and p.is_active
    join auth.users a on a.id=u.user_id and a.email_confirmed_at is not null
    where u.username=lower(trim(p_username));
  return v_email;
end
$$;
revoke all on function public.aspectus_login_email_for_username(text,text) from public;
grant execute on function public.aspectus_login_email_for_username(text,text) to anon, authenticated;

create or replace function public.aspectus_invited_email(p_email text,p_lookup_secret text)
returns boolean language plpgsql security definer set search_path='' as $$
begin
  if length(coalesce(p_lookup_secret,'')) < 48 or not exists (
    select 1 from aspectus_private.login_lookup_config c where c.id=true and c.lookup_secret=p_lookup_secret
  ) then return false; end if;
  return exists (select 1 from public.aspectus_pending_accounts p
    where lower(p.email)=lower(trim(p_email)));
end
$$;
revoke all on function public.aspectus_invited_email(text,text) from public;
grant execute on function public.aspectus_invited_email(text,text) to anon, authenticated;
