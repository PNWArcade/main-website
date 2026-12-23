-- Separate public leaderboards for the two arcade games.
-- All access goes through the site's server-side API.
create table if not exists public.game_leaderboard (
  game text not null check (game in ('canyon-flight', 'rocket-lander')),
  player_key text not null,
  player_name text not null check (char_length(player_name) between 2 and 24),
  score integer not null check (score between 1 and 1000000),
  achieved_at timestamptz not null default now(),
  primary key (game, player_key)
);

create index if not exists game_leaderboard_ranking
  on public.game_leaderboard (game, score desc, achieved_at asc, player_key asc);

alter table public.game_leaderboard enable row level security;
revoke all on public.game_leaderboard from anon, authenticated;
grant select, insert, update on public.game_leaderboard to service_role;

-- Atomic personal best update. Lower or tied scores leave the original record intact.
create or replace function public.submit_game_score(
  p_game text, p_player_name text, p_score integer
) returns void language sql security invoker set search_path = '' as $$
  insert into public.game_leaderboard (game, player_key, player_name, score)
  values (p_game, lower(p_player_name), p_player_name, p_score)
  on conflict (game, player_key) do update
  set player_name = excluded.player_name, score = excluded.score, achieved_at = now()
  where public.game_leaderboard.score < excluded.score;
$$;

revoke execute on function public.submit_game_score(text, text, integer) from public, anon, authenticated;
grant execute on function public.submit_game_score(text, text, integer) to service_role;
