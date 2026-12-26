-- Priority stars for the internship tracker.
--
-- Run this whole file once in the Supabase SQL editor, after internships.sql
-- and before the app that uses it goes live. It is one transaction: if
-- anything fails, or if it was run before, nothing changes. Applications
-- already saved get no stars. To undo it, see the end of the file.

begin;

alter table public.internship_applications
  add column priority smallint not null default 0
    check (priority between 0 and 3);

-- Rights on this table are given column by column.
grant insert (priority), update (priority)
  on public.internship_applications to authenticated;

-- Let the API see the new column.
notify pgrst, 'reload schema';

commit;

-- ----------------------------------------------------------------- undo ---
-- Deletes the stars of every application. Go back to the older app first.
-- Remove the dashes and run:
--
-- begin;
-- alter table public.internship_applications drop column priority;
-- notify pgrst, 'reload schema';
-- commit;
