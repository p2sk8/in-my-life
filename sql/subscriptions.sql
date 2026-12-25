-- Subscriptions for the expenses tracker.
--
-- Run this whole file once in the Supabase SQL editor. It is one transaction:
-- if anything fails, or if it was run before, nothing changes.
-- To undo it, see the end of the file.
--
-- How it works
--   subscriptions          what repeats; `next_date` is the next date to add
--   subscription_payments  every date already done; it is unique, and it stays
--                          when the user deletes the expense
--   A job runs every day just after midnight in Thailand and adds an expense
--   for every date that has come. Saving a subscription does the same for that
--   one, so that a payment due today shows at once.

begin;

create extension if not exists pg_cron with schema pg_catalog;

-- The repeat mark. It is on the expense itself, so that deleting the
-- subscription leaves the expense exactly as it was.
alter table public.expenses
  add column from_subscription boolean not null default false;

-- ---------------------------------------------------------------- tables ---

create table public.subscriptions (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid()
    references auth.users (id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 100),
  amount numeric(12, 2) not null check (amount > 0 and amount <= 1000000000),
  category text not null check (char_length(category) between 1 and 50),
  -- Not a link table, so that a subscription is saved in one step. A tag that
  -- was deleted, or is not the user's, is left out when an expense is added.
  tag_ids bigint[] not null default '{}' check (cardinality(tag_ids) <= 50),
  frequency text not null check (frequency in ('monthly', 'yearly')),
  first_date date not null
    check (first_date between date '2000-01-01' and date '2100-12-31'),
  -- The day the user chose: 31 for one that starts on 28 February but is paid
  -- on the last day of every month.
  pay_day smallint not null check (pay_day between 1 and 31),
  end_date date,
  paused boolean not null default false,
  -- The user's answer when the first date is in the past.
  add_past boolean not null default false,
  -- Always worked out by the database; users have no right to write it.
  next_date date not null,
  created_at timestamptz not null default now(),
  constraint end_after_first check (end_date >= first_date),
  constraint first_date_is_a_payment_date check (
    extract(day from first_date) = least(
      pay_day,
      extract(day from date_trunc('month', first_date::timestamp)
        + interval '1 month - 1 day')
    )
  )
);

create index subscriptions_user_id_idx on public.subscriptions (user_id);
create index subscriptions_due_idx on public.subscriptions (next_date)
  where not paused;

create table public.subscription_payments (
  subscription_id bigint not null
    references public.subscriptions (id) on delete cascade,
  payment_date date not null,
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  -- The rule that makes a repeated run safe.
  primary key (subscription_id, payment_date)
);

create index subscription_payments_user_id_idx
  on public.subscription_payments (user_id);

-- -------------------------------------------------------------- security ---

alter table public.subscriptions enable row level security;
alter table public.subscription_payments enable row level security;

create policy "Users can view their own subscriptions"
  on public.subscriptions for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "Users can insert their own subscriptions"
  on public.subscriptions for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy "Users can update their own subscriptions"
  on public.subscriptions for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy "Users can delete their own subscriptions"
  on public.subscriptions for delete to authenticated
  using ((select auth.uid()) = user_id);

-- Only the functions below write here, so there is nothing but reading.
create policy "Users can view their own subscription payments"
  on public.subscription_payments for select to authenticated
  using ((select auth.uid()) = user_id);

-- Tokens given to AI agents have a client_id. A subscription goes on adding
-- expenses by itself, so agents may only read them.
do $$
declare
  t text;
begin
  foreach t in array array['subscriptions', 'subscription_payments'] loop
    execute format('create policy "Agents cannot add" on public.%I as restrictive for insert to authenticated with check ((select auth.jwt() ->> ''client_id'') is null)', t);
    execute format('create policy "Agents cannot change" on public.%I as restrictive for update to authenticated using ((select auth.jwt() ->> ''client_id'') is null)', t);
    execute format('create policy "Agents cannot delete" on public.%I as restrictive for delete to authenticated using ((select auth.jwt() ->> ''client_id'') is null)', t);
  end loop;
end $$;

-- Supabase gives every right on a new table; keep only what the app needs.
-- `user_id` and `next_date` are left out on purpose.
revoke all on public.subscriptions, public.subscription_payments
  from public, anon, authenticated;
grant select, delete on public.subscriptions to authenticated;
grant insert (name, amount, category, tag_ids, frequency, first_date, pay_day,
  end_date, add_past) on public.subscriptions to authenticated;
grant update (name, amount, category, tag_ids, frequency, first_date, pay_day,
  end_date, paused) on public.subscriptions to authenticated;
grant select on public.subscription_payments to authenticated;

-- ------------------------------------------------------------- functions ---

-- A schema of its own, which the Supabase API does not serve.
create schema subscriptions_internal;
revoke all on schema subscriptions_internal from public;

create function subscriptions_internal.today() returns date
language sql stable set search_path = ''
as $$ select (now() at time zone 'Asia/Bangkok')::date $$;

-- The first payment date on or after a day. It always counts from the first
-- date and the chosen day, never from the last payment, so that 31 January,
-- 28 February is followed by 31 March and not 28 March.
-- `src/components/expenses/subscriptions/schedule.ts` has the same rule for
-- the form; a test compares the two. Strict, so that a missing value ends in a
-- "not null" error instead of an endless loop.
create function subscriptions_internal.payment_on_or_after(
  first_date date, frequency text, pay_day integer, from_date date
) returns date
language plpgsql immutable strict set search_path = ''
as $$
declare
  target date := greatest(first_date, from_date);
  step integer := case frequency when 'yearly' then 12 else 1 end;
  months integer :=
    (extract(year from target) - extract(year from first_date)) * 12
    + extract(month from target) - extract(month from first_date);
  month_start date;
  candidate date;
begin
  months := months / step * step;
  loop
    month_start := date_trunc('month', first_date::timestamp)
      + make_interval(months => months);
    candidate := least(
      month_start + pay_day - 1,
      (month_start + interval '1 month - 1 day')::date
    );
    if candidate >= target then
      return candidate;
    end if;
    months := months + step;
  end loop;
end $$;

-- Adds an expense for each date of one subscription up to `today`, and returns
-- the date after them. The expense gets the subscription's own user_id.
create function subscriptions_internal.add_due(
  s public.subscriptions, today date
) returns date
language plpgsql set search_path = ''
as $$
declare
  due date := s.next_date;
  new_expense bigint;
begin
  if s.paused then
    return due;
  end if;
  while due <= least(today, s.end_date) loop
    insert into public.subscription_payments
      (subscription_id, payment_date, user_id)
    values (s.id, due, s.user_id)
    on conflict do nothing;
    -- Not found means that this date was done before.
    if found then
      insert into public.expenses
        (user_id, type, amount, description, category, date, from_subscription)
      values (s.user_id, 'expense', s.amount, s.name, s.category, due, true)
      returning id into new_expense;

      insert into public.expense_tags (expense_id, tag_id)
      select new_expense, t.id
      from public.tags t
      where t.id = any (s.tag_ids)
        and (t.user_id is null or t.user_id = s.user_id);
    end if;
    due := subscriptions_internal.payment_on_or_after(
      s.first_date, s.frequency, s.pay_day, due + 1);
  end loop;
  return due;
end $$;

-- What the daily job runs. One subscription that fails does not stop the
-- others; it is tried again the next day.
create function subscriptions_internal.add_all_due() returns void
language plpgsql security definer set search_path = ''
as $$
declare
  today date := subscriptions_internal.today();
  s public.subscriptions;
begin
  for s in
    select * from public.subscriptions
    where not paused and next_date <= least(today, end_date)
    order by id
    for update
  loop
    begin
      update public.subscriptions
      set next_date = subscriptions_internal.add_due(s, today)
      where id = s.id;
    exception when others then
      raise warning 'Subscription % was not added: %', s.id, sqlerrm;
    end;
  end loop;
end $$;

-- Before a save: find the next date.
create function subscriptions_internal.before_save() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  today date := subscriptions_internal.today();
begin
  if tg_op = 'INSERT' then
    new.next_date := subscriptions_internal.payment_on_or_after(
      new.first_date, new.frequency, new.pay_day,
      case when new.add_past then new.first_date else today end);
    return new;
  end if;

  -- If the job missed a day, add it now, as things were on that day.
  new.next_date := subscriptions_internal.add_due(old, today);

  -- After a new schedule, a new end or a pause, go on from today: dates that
  -- have passed are not added. A date already done is skipped by the unique
  -- rule.
  if (new.first_date, new.frequency, new.pay_day, new.end_date, new.paused)
    is distinct from
    (old.first_date, old.frequency, old.pay_day, old.end_date, old.paused)
  then
    new.next_date := subscriptions_internal.payment_on_or_after(
      new.first_date, new.frequency, new.pay_day, today);
  end if;
  return new;
end $$;

-- After a save: add what is due today, without waiting for the job.
create function subscriptions_internal.after_save() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  -- Changes only `next_date`, which does not start these triggers again.
  update public.subscriptions
  set next_date = subscriptions_internal.add_due(
    new, subscriptions_internal.today())
  where id = new.id;
  return null;
end $$;

create trigger before_save
  before insert or update of name, amount, category, tag_ids, frequency,
    first_date, pay_day, end_date, paused
  on public.subscriptions
  for each row execute function subscriptions_internal.before_save();
create trigger after_save
  after insert or update of name, amount, category, tag_ids, frequency,
    first_date, pay_day, end_date, paused
  on public.subscriptions
  for each row execute function subscriptions_internal.after_save();

-- Nobody but the owner of the database may call any of them.
revoke all on all functions in schema subscriptions_internal
  from public, anon, authenticated, service_role;

-- ------------------------------------------------------------- daily job ---

-- pg_cron uses UTC: 17:05 is 00:05 in Thailand.
select cron.schedule(
  'add-subscription-expenses',
  '5 17 * * *',
  'select subscriptions_internal.add_all_due()'
);

-- Let the API see the new tables.
notify pgrst, 'reload schema';

commit;

-- ----------------------------------------------------------------- undo ---
-- Deletes every subscription. Expenses already added stay, but lose their
-- repeat mark. The app goes on working. Remove the dashes and run:
--
-- begin;
-- select cron.unschedule('add-subscription-expenses');
-- drop schema subscriptions_internal cascade;
-- drop table public.subscription_payments, public.subscriptions;
-- alter table public.expenses drop column from_subscription;
-- notify pgrst, 'reload schema';
-- commit;
