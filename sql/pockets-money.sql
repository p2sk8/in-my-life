-- Picture icons and money for the pockets of the expenses tracker.
--
-- Run this whole file once in the Supabase SQL editor, after pockets.sql and
-- before the app that uses it goes live. It is one transaction: if anything
-- fails, or if it was run before, nothing changes. Pockets already made keep
-- their icon and have no amount of money. To undo it, see the end of the file.

begin;

alter table public.pockets
  -- Shown as a picture in place of the icon, so nothing but a web address.
  add column logo_url text
    check (logo_url ~* '^https?://' and char_length(logo_url) <= 2000),
  -- What the user said is in the pocket, in baht, and when. The app takes off
  -- the expenses added since. Null is not set.
  add column balance numeric(12, 2) check (balance >= 0),
  add column balance_set_at timestamptz;

-- By the clock of the database, like `created_at` of the expenses. It fires
-- whenever the amount is saved, even if it is the same as before.
create function public.mark_pocket_balance_set() returns trigger
language plpgsql set search_path = ''
as $$
begin
  new.balance_set_at := case when new.balance is not null then now() end;
  return new;
end
$$;
revoke all on function public.mark_pocket_balance_set()
  from public, anon, authenticated;

create trigger mark_balance_set
  before insert or update of balance on public.pockets
  for each row execute function public.mark_pocket_balance_set();

-- Rights on this table are given column by column. `balance_set_at` is left
-- out on purpose.
grant insert (logo_url, balance), update (logo_url, balance)
  on public.pockets to authenticated;

-- Let the API see the new columns.
notify pgrst, 'reload schema';

commit;

-- ----------------------------------------------------------------- undo ---
-- Deletes the picture links and amounts of every pocket. Go back to the older
-- app first. Remove the dashes and run:
--
-- begin;
-- drop trigger mark_balance_set on public.pockets;
-- drop function public.mark_pocket_balance_set();
-- alter table public.pockets drop column logo_url, drop column balance,
--   drop column balance_set_at;
-- notify pgrst, 'reload schema';
-- commit;
