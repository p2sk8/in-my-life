-- Pockets for the expenses tracker.
--
-- Run this whole file once in the Supabase SQL editor, before the app that
-- uses it goes live. It is one transaction: if anything fails, or if it was
-- run before, nothing changes. Expenses already saved have no pocket.
-- To undo it, see the end of the file.

begin;

create table public.pockets (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid()
    references auth.users (id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 40),
  icon text not null default 'tag' check (char_length(icon) <= 40),
  -- Baht for each calendar month. Null is no limit.
  monthly_limit numeric(12, 2) check (monthly_limit > 0),
  created_at timestamptz not null default now(),
  -- For the key on expenses below.
  unique (id, user_id)
);

create unique index pockets_user_id_name_idx
  on public.pockets (user_id, lower(btrim(name)));

alter table public.pockets enable row level security;

create policy "Users can view their own pockets"
  on public.pockets for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "Users can insert their own pockets"
  on public.pockets for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy "Users can update their own pockets"
  on public.pockets for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy "Users can delete their own pockets"
  on public.pockets for delete to authenticated
  using ((select auth.uid()) = user_id);

-- Tokens given to AI agents have a client_id. As for tags, they only read.
create policy "Agents cannot add"
  on public.pockets as restrictive for insert to authenticated
  with check ((select auth.jwt() ->> 'client_id') is null);
create policy "Agents cannot change"
  on public.pockets as restrictive for update to authenticated
  using ((select auth.jwt() ->> 'client_id') is null);
create policy "Agents cannot delete"
  on public.pockets as restrictive for delete to authenticated
  using ((select auth.jwt() ->> 'client_id') is null);

-- Supabase gives every right on a new table; keep only what the app needs.
-- `user_id` is left out on purpose.
revoke all on public.pockets from public, anon, authenticated;
grant select, delete on public.pockets to authenticated;
grant insert (name, icon, monthly_limit), update (name, icon, monthly_limit)
  on public.pockets to authenticated;

-- With `user_id` in the key, an expense can only be in a pocket of its owner.
-- Deleting a pocket keeps its expenses.
alter table public.expenses
  add column pocket_id bigint,
  add constraint expenses_pocket_fkey
    foreign key (pocket_id, user_id) references public.pockets (id, user_id)
    on delete set null (pocket_id);

create index expenses_pocket_id_idx
  on public.expenses (pocket_id) where pocket_id is not null;

-- Let the API see the new table and column.
notify pgrst, 'reload schema';

commit;

-- ----------------------------------------------------------------- undo ---
-- Deletes every pocket; expenses stay. Go back to the older app first. Remove
-- the dashes and run:
--
-- begin;
-- alter table public.expenses drop column pocket_id;
-- drop table public.pockets;
-- notify pgrst, 'reload schema';
-- commit;
