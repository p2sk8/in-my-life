-- Moving money between pockets in the expenses tracker.
--
-- Run this whole file once in the Supabase SQL editor, after
-- pockets-money.sql and before the app that uses it goes live. It is one
-- transaction: if anything fails, or if it was run before, nothing changes.
-- To undo it, see the end of the file.

begin;

-- Apart from the expenses, so that a transfer is never counted as spending.
create table public.pocket_transfers (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid()
    references auth.users (id) on delete cascade,
  from_pocket bigint,
  to_pocket bigint,
  amount numeric(12, 2) not null check (amount > 0),
  created_at timestamptz not null default now(),
  check (from_pocket <> to_pocket),
  -- With `user_id` in the keys, both pockets must be the owner's. When one is
  -- deleted the transfer stays, as it still counts for the other.
  foreign key (from_pocket, user_id) references public.pockets (id, user_id)
    on delete set null (from_pocket),
  foreign key (to_pocket, user_id) references public.pockets (id, user_id)
    on delete set null (to_pocket)
);

create index pocket_transfers_user_id_idx on public.pocket_transfers (user_id);
create index pocket_transfers_from_idx on public.pocket_transfers (from_pocket);
create index pocket_transfers_to_idx on public.pocket_transfers (to_pocket);

alter table public.pocket_transfers enable row level security;

create policy "Users can view their own transfers"
  on public.pocket_transfers for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "Users can insert their own transfers"
  on public.pocket_transfers for insert to authenticated
  with check (
    (select auth.uid()) = user_id
    and from_pocket is not null
    and to_pocket is not null
  );
create policy "Users can delete their own transfers"
  on public.pocket_transfers for delete to authenticated
  using ((select auth.uid()) = user_id);

-- Tokens given to AI agents have a client_id. As for pockets, they only read.
create policy "Agents cannot add"
  on public.pocket_transfers as restrictive for insert to authenticated
  with check ((select auth.jwt() ->> 'client_id') is null);
create policy "Agents cannot delete"
  on public.pocket_transfers as restrictive for delete to authenticated
  using ((select auth.jwt() ->> 'client_id') is null);

-- Supabase gives every right on a new table; keep only what the app needs. A
-- transfer is not changed, only deleted and made again.
revoke all on public.pocket_transfers from public, anon, authenticated;
grant select, delete on public.pocket_transfers to authenticated;
grant insert (from_pocket, to_pocket, amount)
  on public.pocket_transfers to authenticated;

-- Let the API see the new table.
notify pgrst, 'reload schema';

commit;

-- ----------------------------------------------------------------- undo ---
-- Deletes every transfer, so pockets go back to the money they had without
-- them. Go back to the older app first. Remove the dashes and run:
--
-- begin;
-- drop table public.pocket_transfers;
-- notify pgrst, 'reload schema';
-- commit;
