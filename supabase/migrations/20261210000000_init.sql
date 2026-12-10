-- Ads: one brief and its generated prompts
create table public.ads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null,
  brief jsonb not null default '{}'::jsonb,
  prompts jsonb,
  caption text,
  is_public boolean not null default false,
  created_at timestamptz not null default now()
);

-- Assets: character sheet, screen/background reference, video takes
create table public.assets (
  id uuid primary key default gen_random_uuid(),
  ad_id uuid not null references public.ads(id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kind text not null check (kind in ('sheet', 'screen', 'take')),
  path text,
  status text not null default 'ready' check (status in ('pending', 'ready', 'failed')),
  kling_task_id text,
  error text,
  created_at timestamptz not null default now()
);
create index assets_ad_id_idx on public.assets(ad_id);
-- One pending Kling job per user
create unique index assets_one_pending_per_user on public.assets(user_id) where status = 'pending';

alter table public.ads enable row level security;
alter table public.assets enable row level security;

create policy "own ads" on public.ads for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "public ads readable" on public.ads for select to anon, authenticated
  using (is_public);

create policy "own assets" on public.assets for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "assets of public ads readable" on public.assets for select to anon, authenticated
  using (exists (select 1 from public.ads d where d.id = ad_id and d.is_public));

-- Kling keys: write-only from the browser, read only by Edge Functions (service role)
create table public.kling_keys (
  user_id uuid primary key references auth.users(id) on delete cascade,
  access_key text not null,
  secret_key text not null,
  last4 text not null,
  updated_at timestamptz not null default now()
);
alter table public.kling_keys enable row level security;
revoke all on public.kling_keys from anon, authenticated;

create function public.set_kling_key(p_access_key text, p_secret_key text)
returns text language plpgsql security definer set search_path = '' as $$
declare v_last4 text := right(p_access_key, 4);
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if length(coalesce(p_access_key, '')) < 8 or length(coalesce(p_secret_key, '')) < 8 then
    raise exception 'invalid key';
  end if;
  insert into public.kling_keys (user_id, access_key, secret_key, last4)
  values (auth.uid(), p_access_key, p_secret_key, v_last4)
  on conflict (user_id) do update
    set access_key = excluded.access_key, secret_key = excluded.secret_key,
        last4 = excluded.last4, updated_at = now();
  return v_last4;
end $$;

create function public.kling_key_last4()
returns text language sql security definer stable set search_path = '' as $$
  select last4 from public.kling_keys where user_id = auth.uid()
$$;

create function public.delete_kling_key()
returns void language sql security definer set search_path = '' as $$
  delete from public.kling_keys where user_id = auth.uid()
$$;

revoke execute on function public.set_kling_key(text, text), public.kling_key_last4(), public.delete_kling_key() from public, anon;
grant execute on function public.set_kling_key(text, text), public.kling_key_last4(), public.delete_kling_key() to authenticated;

-- Storage: private bucket, one folder per user
insert into storage.buckets (id, name, public, file_size_limit)
values ('media', 'media', false, 52428800);

create policy "own media read" on storage.objects for select to authenticated
  using (bucket_id = 'media' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "own media insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "own media update" on storage.objects for update to authenticated
  using (bucket_id = 'media' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "own media delete" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "public ad media read" on storage.objects for select to anon, authenticated
  using (bucket_id = 'media' and exists (
    select 1 from public.assets a join public.ads d on d.id = a.ad_id
    where a.path = name and d.is_public));

-- Realtime for the library
alter publication supabase_realtime add table public.ads, public.assets;
