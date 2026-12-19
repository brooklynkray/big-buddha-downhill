-- Online leaderboard for Big Buddha Downhill.
-- The game (a static page) may only call two functions: submit_score and get_leaderboard.
-- The scores table itself is closed to the public: nobody can read raw rows, edit or delete scores from a browser.
-- Every score is checked here on the server, so a faked request has to look like a real ride.

create table if not exists public.scores (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  client_id   uuid        not null,          -- random id each device makes for itself (no personal data)
  name        text        not null,
  mode        text        not null check (mode in ('race', 'solo')),
  time_ms     integer     not null,
  coconuts    integer     not null,
  splits      integer[]   not null,          -- race clock (ms) passing every 500 m of the course
  version     integer     not null,          -- game version (the V number on screen)
  ip_hash     text                           -- hashed, only used to slow down floods of submissions
);
create index if not exists scores_board on public.scores (mode, time_ms);
create index if not exists scores_client on public.scores (client_id, created_at);
create index if not exists scores_ip on public.scores (ip_hash, created_at);

alter table public.scores enable row level security;   -- no policies: no direct access at all
revoke all on public.scores from anon, authenticated;

-- Nicknames are shown to everyone, and children play, so filter the obvious bad words.
create table if not exists public.banned_words (word text primary key);
alter table public.banned_words enable row level security;
revoke all on public.banned_words from anon, authenticated;
insert into public.banned_words (word) values
  ('fuck'), ('fuk'), ('shit'), ('cunt'), ('bitch'), ('pussy'), ('penis'), ('vagina'),
  ('wank'), ('twat'), ('slut'), ('whore'), ('bastard'), ('asshole'), ('nigg'), ('fagg'), ('retard'),
  ('rape'), ('nazi'), ('hitler'), ('porn'), ('boob'), ('tits')
on conflict do nothing;

-- Course facts the checks rely on (5.84 km, about 275 coconuts; the shortcut squeezes about 300 m of course into less).
create or replace function public.submit_score(
  p_client uuid, p_name text, p_mode text, p_time_ms integer, p_coconuts integer, p_splits integer[], p_version integer
) returns json
language plpgsql security definer set search_path = '' as $$
declare
  v_name   text := btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g'));
  v_flat   text := regexp_replace(translate(lower(coalesce(p_name, '')), '0134578@$!|', 'oieastbasii'), '[^a-z]', '', 'g'); -- sh1t, 5hit, b00b count too
  v_ip     text := encode(extensions.digest(coalesce(split_part(current_setting('request.headers', true)::json->>'x-forwarded-for', ',', 1), 'none'), 'sha256'), 'hex');
  v_prev   integer;
  v_rank   integer;
  v_total  integer;
  i        integer;
begin
  -- the nickname: 2 to 14 letters, numbers, spaces, - _ . (Thai letters allowed), no bad words
  if v_name !~ '^[A-Za-z0-9฀-๿ _.-]{2,14}$' then return json_build_object('ok', false, 'error', 'name'); end if;
  if exists (select 1 from public.banned_words b where v_flat like '%' || b.word || '%') then
    return json_build_object('ok', false, 'error', 'name');
  end if;
  if p_mode not in ('race', 'solo') then return json_build_object('ok', false, 'error', 'mode'); end if;
  -- a believable ride: at least 4 minutes (the fastest possible is about 3:30 flat out all the way), at most 30
  if p_time_ms is null or p_time_ms < 240000 or p_time_ms > 1800000 then return json_build_object('ok', false, 'error', 'time'); end if;
  if p_coconuts is null or p_coconuts < 0 or p_coconuts > 300 then return json_build_object('ok', false, 'error', 'coconuts'); end if;
  -- splits: one per 500 m (11 of them), rising, each stretch at least 9 s (no bike covers 500 m faster, shortcut included)
  if p_splits is null or array_length(p_splits, 1) is distinct from 11 then return json_build_object('ok', false, 'error', 'splits'); end if;
  v_prev := 0;
  for i in 1..11 loop
    if p_splits[i] is null or p_splits[i] - v_prev < 9000 then return json_build_object('ok', false, 'error', 'splits'); end if;
    v_prev := p_splits[i];
  end loop;
  if p_time_ms - v_prev < 5000 then return json_build_object('ok', false, 'error', 'splits'); end if;
  -- slow down floods: one score per device every 20 s, 40 per connection an hour
  if exists (select 1 from public.scores s where s.client_id = p_client and s.created_at > now() - interval '20 seconds')
     or (select count(*) from public.scores s where s.ip_hash = v_ip and s.created_at > now() - interval '1 hour') >= 40 then
    return json_build_object('ok', false, 'error', 'busy');
  end if;

  insert into public.scores (client_id, name, mode, time_ms, coconuts, splits, version, ip_hash)
  values (p_client, v_name, p_mode, p_time_ms, p_coconuts, p_splits, coalesce(p_version, 0), v_ip);

  -- where this player now stands (each player counts once, by their best time)
  with best as (
    select distinct on (s.client_id) s.client_id, s.time_ms, s.coconuts
    from public.scores s where s.mode = p_mode
    order by s.client_id, s.time_ms, s.coconuts desc
  ), ranked as (
    select b.client_id, rank() over (order by b.time_ms, b.coconuts desc) as r from best b
  )
  select r.r, (select count(*) from best) into v_rank, v_total from ranked r where r.client_id = p_client;

  return json_build_object('ok', true, 'rank', v_rank, 'players', v_total);
end $$;

-- Top times, each player once (their best), with their rank; is_me marks the asking device's own row.
create or replace function public.get_leaderboard(p_mode text, p_client uuid default null, p_limit integer default 10)
returns table (rank bigint, name text, time_ms integer, coconuts integer, is_me boolean, players bigint)
language sql stable security definer set search_path = '' as $$
  with best as (
    select distinct on (s.client_id) s.client_id, s.name, s.time_ms, s.coconuts
    from public.scores s where s.mode = p_mode
    order by s.client_id, s.time_ms, s.coconuts desc
  ), ranked as (
    select rank() over (order by b.time_ms, b.coconuts desc) as rank, b.name, b.time_ms, b.coconuts,
           (b.client_id = p_client) as is_me, count(*) over () as players
    from best b
  )
  select * from ranked r
  where r.rank <= least(greatest(coalesce(p_limit, 10), 1), 50) or r.is_me
  order by r.rank
$$;

revoke all on function public.submit_score(uuid, text, text, integer, integer, integer[], integer) from public;
revoke all on function public.get_leaderboard(text, uuid, integer) from public;
grant execute on function public.submit_score(uuid, text, text, integer, integer, integer[], integer) to anon, authenticated;
grant execute on function public.get_leaderboard(text, uuid, integer) to anon, authenticated;
