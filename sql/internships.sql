-- Applications for the internship tracker.
--
-- Run this whole file once in the Supabase SQL editor. It is one transaction:
-- if anything fails, or if it was run before, nothing changes.
-- To undo it, see the end of the file.

begin;

create table public.internship_applications (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid()
    references auth.users (id) on delete cascade,
  company text not null check (char_length(btrim(company)) between 1 and 120),
  role text not null default '' check (char_length(role) <= 160),
  section text not null default 'self' check (section in ('cedt', 'self')),
  stage text not null default 'save'
    check (stage in ('save', 'applied', 'test', 'offer', 'closed')),
  applied_on date,
  next_step text not null default '' check (char_length(next_step) <= 160),
  due_on date,
  via text not null default '' check (char_length(via) <= 80),
  -- Shown as a link, so nothing but a web address.
  link text not null default ''
    check (link = '' or (link ~* '^https?://' and char_length(link) <= 2000)),
  note text not null default '' check (char_length(note) <= 1500),
  created_at timestamptz not null default now()
);

create index internship_applications_user_id_idx
  on public.internship_applications (user_id);

alter table public.internship_applications enable row level security;

create policy "Users can view their own applications"
  on public.internship_applications for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "Users can insert their own applications"
  on public.internship_applications for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy "Users can update their own applications"
  on public.internship_applications for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy "Users can delete their own applications"
  on public.internship_applications for delete to authenticated
  using ((select auth.uid()) = user_id);

-- Tokens given to AI agents have a client_id. As everywhere, no deleting.
create policy "Agents cannot delete"
  on public.internship_applications as restrictive for delete to authenticated
  using ((select auth.jwt() ->> 'client_id') is null);

-- Supabase gives every right on a new table; keep only what the app needs.
-- `user_id` is left out on purpose.
revoke all on public.internship_applications from public, anon, authenticated;
grant select, delete on public.internship_applications to authenticated;
grant insert (company, role, section, stage, applied_on, next_step, due_on, via,
  link, note) on public.internship_applications to authenticated;
grant update (company, role, section, stage, applied_on, next_step, due_on, via,
  link, note) on public.internship_applications to authenticated;

-- Let the API see the new table.
notify pgrst, 'reload schema';

commit;

-- ----------------------------------------------------------------- undo ---
-- Deletes every application. The rest of the app goes on working. Remove the
-- dashes and run:
--
-- begin;
-- drop table public.internship_applications;
-- notify pgrst, 'reload schema';
-- commit;
