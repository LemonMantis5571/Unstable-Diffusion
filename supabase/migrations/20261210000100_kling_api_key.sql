-- Kling's current API uses one API key (Bearer). Keep secret_key only for the legacy JWT format.
alter table public.kling_keys alter column secret_key drop not null;
alter table public.kling_keys rename column access_key to api_key;

drop function public.set_kling_key(text, text);
create function public.set_kling_key(p_api_key text)
returns text language plpgsql security definer set search_path = '' as $$
declare v_last4 text := right(trim(p_api_key), 4);
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if length(coalesce(trim(p_api_key), '')) < 12 then raise exception 'invalid key'; end if;
  insert into public.kling_keys (user_id, api_key, last4)
  values (auth.uid(), trim(p_api_key), v_last4)
  on conflict (user_id) do update
    set api_key = excluded.api_key, secret_key = null, last4 = excluded.last4, updated_at = now();
  return v_last4;
end $$;
revoke execute on function public.set_kling_key(text) from public, anon;
grant execute on function public.set_kling_key(text) to authenticated;
