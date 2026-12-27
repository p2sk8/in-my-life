-- The leaderboard of the Vocabulary Builder.
--
-- Run this whole file once in the Supabase SQL editor. It is one transaction:
-- if anything fails, or if it was run before, nothing changes.
-- To undo it, see the end of the file.
--
-- How it works
--   leaderboard_profiles      one row for each person who chose a nickname;
--                             without one, nobody can see their words
--   vocabulary_leaderboard()  everyone on it, by Known words
--   learner_words(id)         the words of one of them, by list
--   Row security on `vocabulary_words` does not change. The two functions are
--   the only way to another person's words, and they give the words and their
--   lists only: never notes, own Thai meanings, pictures, emails or user ids.
--   Only people on the leaderboard can use them, and AI agents cannot.

begin;

create table public.leaderboard_profiles (
  user_id uuid primary key default auth.uid()
    references auth.users (id) on delete cascade,
  -- What others see in place of `user_id`.
  id uuid not null unique default gen_random_uuid(),
  nickname text not null
    check (char_length(nickname) between 2 and 20)
    check (nickname = btrim(nickname))
    -- Nothing invisible, which could make two names look the same.
    check (nickname !~ '[[:cntrl:]\u00AD\u200B-\u200F\u2028-\u202E\u2060-\u206F\uFEFF]'),
  created_at timestamptz not null default now()
);

create unique index leaderboard_profiles_nickname_idx
  on public.leaderboard_profiles (lower(nickname));

alter table public.leaderboard_profiles enable row level security;

create policy "Users can view their own profile"
  on public.leaderboard_profiles for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "Users can insert their own profile"
  on public.leaderboard_profiles for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy "Users can update their own profile"
  on public.leaderboard_profiles for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy "Users can delete their own profile"
  on public.leaderboard_profiles for delete to authenticated
  using ((select auth.uid()) = user_id);

-- Tokens given to AI agents have a client_id. Only the person can decide to
-- show their words to others.
create policy "Agents cannot use the leaderboard"
  on public.leaderboard_profiles as restrictive for all to authenticated
  using ((select auth.jwt() ->> 'client_id') is null)
  with check ((select auth.jwt() ->> 'client_id') is null);

-- Supabase gives every right on a new table; keep only what the app needs.
revoke all on public.leaderboard_profiles from public, anon, authenticated;
grant select, delete on public.leaderboard_profiles to authenticated;
grant insert (nickname), update (nickname)
  on public.leaderboard_profiles to authenticated;

-- Empty for someone who is not on it. Someone without a marked word is shown
-- only to themself. The first 100, and always the person asking.
create function public.vocabulary_leaderboard()
returns table (
  id uuid,
  nickname text,
  rank bigint,
  known bigint,
  learning bigint,
  later bigint,
  is_me boolean,
  learners bigint
)
language sql stable security definer set search_path = ''
as $$
  with counted as (
    select p.id, p.nickname, p.user_id = auth.uid() as is_me,
      count(*) filter (where w.status = 'known') as known,
      count(*) filter (where w.status = 'learning') as learning,
      count(*) filter (where w.status = 'later') as later
    from public.leaderboard_profiles p
    left join public.vocabulary_words w on w.user_id = p.user_id
    where auth.jwt() ->> 'client_id' is null
      and exists (
        select 1 from public.leaderboard_profiles mine
        where mine.user_id = auth.uid()
      )
    group by p.user_id
  ), ranked as (
    select c.*, rank() over (order by c.known desc) as place,
      count(*) over () as total
    from counted c
    where c.is_me or c.known + c.learning + c.later > 0
  )
  select r.id, r.nickname, r.place, r.known, r.learning, r.later, r.is_me,
    r.total
  from ranked r
  where r.place <= 100 or r.is_me
  order by r.place, lower(r.nickname)
$$;

-- One object, as Supabase caps the rows of an answer. Null when that person,
-- or the one asking, is not on the leaderboard.
create function public.learner_words(learner uuid)
returns jsonb
language sql stable security definer set search_path = ''
as $$
  select jsonb_build_object(
    'known', coalesce(
      jsonb_agg(w.word order by w.word) filter (where w.status = 'known'),
      '[]'),
    'learning', coalesce(
      jsonb_agg(w.word order by w.word) filter (where w.status = 'learning'),
      '[]'),
    'later', coalesce(
      jsonb_agg(w.word order by w.word) filter (where w.status = 'later'),
      '[]')
  )
  from public.leaderboard_profiles p
  left join public.vocabulary_words w on w.user_id = p.user_id
  where p.id = learner
    and auth.jwt() ->> 'client_id' is null
    and exists (
      select 1 from public.leaderboard_profiles mine
      where mine.user_id = auth.uid()
    )
  group by p.user_id
$$;

revoke all on function public.vocabulary_leaderboard(),
  public.learner_words(uuid) from public, anon, authenticated;
grant execute on function public.vocabulary_leaderboard(),
  public.learner_words(uuid) to authenticated;

-- Let the API see the new table and functions.
notify pgrst, 'reload schema';

commit;

-- ----------------------------------------------------------------- undo ---
-- Deletes every nickname and the leaderboard; nobody's words change. Remove
-- the dashes and run:
--
-- begin;
-- drop function public.learner_words(uuid);
-- drop function public.vocabulary_leaderboard();
-- drop table public.leaderboard_profiles;
-- notify pgrst, 'reload schema';
-- commit;
