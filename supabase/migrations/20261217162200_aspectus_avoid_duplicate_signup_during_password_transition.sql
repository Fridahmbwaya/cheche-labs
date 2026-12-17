-- Existing Aspectus members must update the existing Supabase Auth identity.
-- Never offer signup for an email that already owns a public.users profile.
create or replace function public.aspectus_invited_email(p_email text,p_lookup_secret text)
returns boolean language plpgsql security definer set search_path='' as $$
declare v_email text := lower(trim(coalesce(p_email,'')));
begin
  if length(coalesce(p_lookup_secret,'')) < 48 or not exists (
    select 1 from aspectus_private.login_lookup_config c where c.id=true and c.lookup_secret=p_lookup_secret
  ) then return false; end if;

  return exists (
    select 1 from public.aspectus_pending_accounts p where lower(p.email)=v_email
  ) and not exists (
    select 1 from public.users u where lower(u.email)=v_email
  );
end
$$;
revoke all on function public.aspectus_invited_email(text,text) from public;
grant execute on function public.aspectus_invited_email(text,text) to anon, authenticated;
