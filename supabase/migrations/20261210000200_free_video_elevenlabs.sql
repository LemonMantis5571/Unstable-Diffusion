-- One free video per user, paid by the house Kling key (secret KLING_API_KEY).
create table public.free_videos (
  user_id uuid primary key references auth.users(id) on delete cascade,
  take_id uuid references public.assets(id) on delete set null,
  created_at timestamptz not null default now()
);
alter table public.free_videos enable row level security;
revoke all on public.free_videos from anon, authenticated;

alter table public.assets add column if not exists free boolean not null default false;

-- ElevenLabs keys: same write-only pattern as Kling.
create table public.elevenlabs_keys (
  user_id uuid primary key references auth.users(id) on delete cascade,
  api_key text not null,
  last4 text not null,
  updated_at timestamptz not null default now()
);
alter table public.elevenlabs_keys enable row level security;
revoke all on public.elevenlabs_keys from anon, authenticated;

create function public.set_elevenlabs_key(p_api_key text)
returns text language plpgsql security definer set search_path = '' as $$
declare v_last4 text := right(trim(p_api_key), 4);
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if length(coalesce(trim(p_api_key), '')) < 12 then raise exception 'invalid key'; end if;
  insert into public.elevenlabs_keys (user_id, api_key, last4) values (auth.uid(), trim(p_api_key), v_last4)
  on conflict (user_id) do update set api_key = excluded.api_key, last4 = excluded.last4, updated_at = now();
  return v_last4;
end $$;

create function public.delete_elevenlabs_key()
returns void language sql security definer set search_path = '' as $$
  delete from public.elevenlabs_keys where user_id = auth.uid()
$$;

-- Everything the UI needs to know about keys, never the keys themselves.
create function public.my_keys()
returns jsonb language sql security definer stable set search_path = '' as $$
  select jsonb_build_object(
    'kling_last4', (select last4 from public.kling_keys where user_id = auth.uid()),
    'elevenlabs_last4', (select last4 from public.elevenlabs_keys where user_id = auth.uid()),
    'free_video_available', not exists (select 1 from public.free_videos where user_id = auth.uid())
  )
$$;

revoke execute on function public.set_elevenlabs_key(text), public.delete_elevenlabs_key(), public.my_keys() from public, anon;
grant execute on function public.set_elevenlabs_key(text), public.delete_elevenlabs_key(), public.my_keys() to authenticated;
