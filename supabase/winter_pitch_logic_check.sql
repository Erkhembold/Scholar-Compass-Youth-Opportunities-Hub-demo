-- Winter '26 pitch competition: add the "logic check" answer (30 words or fewer),
-- the optional research-consent flag, and (re)assert the deadline. Run ONCE in the Supabase SQL editor, BEFORE the
-- matching website update goes live. Safe to run again.
--   https://supabase.com/dashboard/project/ahcoccmcyumnvmakmlve/sql/new
--
-- Does not touch: UNIQUE (user_id), the RLS policies, the existing guard
-- trigger, review_flags, or terms_version 'winter-26-v1'.

-- 1. The new column (nothing is required of old rows; there are none yet).
alter table public.competition_submissions
  add column if not exists logic_check text not null default '';

-- Optional research consent (an unticked box = false; never required).
alter table public.competition_submissions
  add column if not exists research_consent boolean not null default false;

-- 2. Same column-level rights as pitch_text.
grant select (logic_check, research_consent) on public.competition_submissions to authenticated;
grant insert (logic_check, research_consent) on public.competition_submissions to authenticated;
grant update (logic_check, research_consent) on public.competition_submissions to authenticated;

-- 3. Its own small guard (the existing guard function is left as it is).
create or replace function public.competition_logic_check_guard()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  w integer;
begin
  -- Direct edits from the SQL editor / service role are trusted.
  if auth.uid() is null then
    return new;
  end if;
  new.logic_check := btrim(coalesce(new.logic_check, ''));
  if new.logic_check = '' then
    raise exception 'logic_check_empty';
  end if;
  w := coalesce(array_length(regexp_split_to_array(new.logic_check, '\s+'), 1), 0);
  if w > 30 or length(new.logic_check) > 400 then
    raise exception 'logic_check_too_long';
  end if;
  return new;
end;
$$;

drop trigger if exists competition_logic_check_guard on public.competition_submissions;
create trigger competition_logic_check_guard
  before insert or update on public.competition_submissions
  for each row execute function public.competition_logic_check_guard();

-- 4. Deadline: Jan 17, 2027, 23:59 Ulaanbaatar time (= 2027-01-17 15:59 UTC). Extended from Dec 28, 2026 (via Jan 7).
update public.competition_settings
   set deadline = '2027-01-17 23:59:00+08', updated_at = now()
 where competition = 'winter-26-pitch';
