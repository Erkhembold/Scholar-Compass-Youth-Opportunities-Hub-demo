-- ScholarCompass Winter '26 100-Word Pitch Competition
-- Run in the Supabase SQL Editor (safe to run again).
--
-- What this does
--   1. Adds profiles.phone (private: profiles can only be read by their owner).
--   2. competition_settings: one row per competition holding the DEADLINE.
--      The website countdown and the database both read this same row.
--      While deadline is NULL the competition shows as "not open yet" and
--      nobody can submit.
--   3. competition_submissions: ONE row per user (UNIQUE user_id), RLS
--      auth.uid() = user_id. Students can only write pitch_text and the
--      terms fields. Everything else (name, school, grade, email, phone,
--      terms timestamp, review flags) is filled in by the database itself
--      in a trigger, so it cannot be faked from the browser.
--   4. The trigger also refuses: after the deadline, an incomplete profile,
--      missing terms, a pitch over 100 words.
--   5. review_flags is a hidden list for admin triage (shared phone, near
--      duplicate email alias, account < 24h old, very similar text, same
--      name+school). It is never readable by students and nothing is ever
--      banned automatically. No IP addresses are used.
--
-- To set or change the deadline later (Ulaanbaatar time = +08:00):
--   update public.competition_settings
--      set deadline = '2027-01-10 23:59:00+08'
--    where competition = 'winter-26-pitch';

-- ---------------------------------------------------------------- 1. phone
alter table public.profiles add column if not exists phone text;

-- ------------------------------------------------------- normalizers (shared)
create or replace function public.normalize_email(p text)
returns text language sql immutable as $$
  select nullif(lower(btrim(p)), '');
$$;

-- gmail ignores dots and +tags: used only to spot alias accounts.
create or replace function public.email_alias_key(p text)
returns text language sql immutable as $$
  select case
    when split_part(lower(btrim(p)), '@', 2) in ('gmail.com', 'googlemail.com')
      then replace(split_part(split_part(lower(btrim(p)), '@', 1), '+', 1), '.', '') || '@gmail.com'
    else lower(btrim(p))
  end;
$$;

-- '+976 8811 2233', '88112233', '976-88112233', '0097688112233' -> '+97688112233'
-- Returns NULL when it does not look like a phone number (8-15 digits).
create or replace function public.normalize_phone(p text)
returns text language plpgsql immutable as $$
declare
  raw text := btrim(coalesce(p, ''));
  d text;
  has_plus boolean;
begin
  if raw = '' then return null; end if;
  has_plus := left(raw, 1) = '+' or left(raw, 2) = '00';
  d := regexp_replace(raw, '\D', '', 'g');
  if left(raw, 2) = '00' then d := substr(d, 3); end if;
  if d = '' then return null; end if;
  if not has_plus then
    if length(d) = 8 then d := '976' || d;
    end if;
  end if;
  if length(d) < 8 or length(d) > 15 then return null; end if;
  return '+' || d;
end;
$$;

-- --------------------------------------------------------- 2. settings (deadline)
create table if not exists public.competition_settings (
  competition text primary key,
  title text not null,
  deadline timestamptz,                 -- NULL = not open yet
  updated_at timestamptz not null default now()
);
alter table public.competition_settings enable row level security;
drop policy if exists "Anyone can read competition settings" on public.competition_settings;
create policy "Anyone can read competition settings"
  on public.competition_settings for select using (true);
revoke all on public.competition_settings from anon, authenticated;
grant select on public.competition_settings to anon, authenticated;

insert into public.competition_settings (competition, title, deadline)
values ('winter-26-pitch', 'ScholarCompass Winter 26 100 Word Pitch Competition', null)
on conflict (competition) do nothing;

-- ------------------------------------------------------------- 3. submissions
create table if not exists public.competition_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  competition text not null default 'winter-26-pitch' references public.competition_settings (competition),
  pitch_text text not null,
  word_count integer not null default 0,
  full_name text not null default '',
  school_name text not null default '',
  grade_level text not null default '',
  email_normalized text not null default '',
  phone_normalized text not null default '',
  terms_accepted boolean not null default false,
  terms_accepted_at timestamptz,
  terms_version text,
  terms_items jsonb,
  review_flags jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.competition_submissions enable row level security;

drop policy if exists "Own submission: read" on public.competition_submissions;
create policy "Own submission: read" on public.competition_submissions
  for select using (auth.uid() = user_id);
drop policy if exists "Own submission: insert" on public.competition_submissions;
create policy "Own submission: insert" on public.competition_submissions
  for insert with check (auth.uid() = user_id);
drop policy if exists "Own submission: update" on public.competition_submissions;
create policy "Own submission: update" on public.competition_submissions
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
-- No delete policy on purpose.

-- Column-level rights: review_flags is not readable, and the trigger-owned
-- columns are not writable from the browser.
revoke all on public.competition_submissions from anon, authenticated;
grant select (id, user_id, competition, pitch_text, word_count, full_name, school_name,
              grade_level, email_normalized, phone_normalized, terms_accepted,
              terms_accepted_at, terms_version, created_at, updated_at)
  on public.competition_submissions to authenticated;
grant insert (user_id, pitch_text, terms_accepted, terms_version, terms_items)
  on public.competition_submissions to authenticated;
grant update (pitch_text, terms_accepted, terms_version, terms_items)
  on public.competition_submissions to authenticated;

-- -------------------------------------------------------- 4. guard + flags trigger
create or replace function public.competition_submissions_guard()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  s public.competition_settings;
  p public.profiles;
  au_email text;
  au_created timestamptz;
  v_email text;
  v_phone text;
  v_text text;
  v_words text[];
  my_set text[];
  other_set text[];
  inter integer;
  uni integer;
  flags jsonb := '[]'::jsonb;
  ids uuid[];
  n integer;
  rec record;
begin
  -- Direct edits from the SQL editor / service role (no signed-in user) are trusted.
  if auth.uid() is null then
    return new;
  end if;

  if tg_op = 'UPDATE' then
    new.user_id := old.user_id;
    new.competition := old.competition;
    new.created_at := old.created_at;
  end if;

  select * into s from public.competition_settings where competition = new.competition;
  if not found or s.deadline is null then
    raise exception 'competition_not_open';
  end if;
  if now() >= s.deadline then
    raise exception 'competition_closed';
  end if;

  -- Terms: all four boxes, current version.
  if new.terms_accepted is not true
     or new.terms_version is distinct from 'winter-26-v1'
     or new.terms_items is null
     or coalesce((new.terms_items ->> 'original')::boolean, false) is not true
     or coalesce((new.terms_items ->> 'duplicates')::boolean, false) is not true
     or coalesce((new.terms_items ->> 'privacy')::boolean, false) is not true
     or coalesce((new.terms_items ->> 'display')::boolean, false) is not true then
    raise exception 'terms_required';
  end if;
  new.terms_accepted_at := now();

  -- Profile must be complete (name, school, grade, email, phone).
  select * into p from public.profiles where id = new.user_id;
  select u.email, u.created_at into au_email, au_created from auth.users u where u.id = new.user_id;
  v_email := public.normalize_email(coalesce(nullif(btrim(p.email), ''), au_email));
  v_phone := public.normalize_phone(p.phone);
  if p.id is null
     or nullif(btrim(p.name), '') is null
     or nullif(btrim(p.school), '') is null
     or nullif(btrim(p.grade), '') is null
     or v_email is null
     or v_phone is null then
    raise exception 'profile_incomplete';
  end if;
  new.full_name := btrim(p.name);
  new.school_name := btrim(p.school);
  new.grade_level := btrim(p.grade);
  new.email_normalized := v_email;
  new.phone_normalized := v_phone;

  -- Pitch: 1-100 words.
  v_text := btrim(coalesce(new.pitch_text, ''));
  if v_text = '' then raise exception 'pitch_empty'; end if;
  v_words := regexp_split_to_array(v_text, '\s+');
  new.pitch_text := v_text;
  new.word_count := array_length(v_words, 1);
  if new.word_count > 100 or length(v_text) > 1500 then
    raise exception 'pitch_too_long';
  end if;

  -- ---- review flags (for admins only; never an automatic ban) ----
  -- same phone on another submission or another account's profile
  select coalesce(array_agg(cs.id), '{}') into ids
    from public.competition_submissions cs
   where cs.user_id <> new.user_id and cs.phone_normalized = v_phone;
  select count(*) into n
    from public.profiles pr
   where pr.id <> new.user_id and public.normalize_phone(pr.phone) = v_phone;
  if coalesce(array_length(ids, 1), 0) > 0 or n > 0 then
    flags := flags || jsonb_build_array(jsonb_build_object(
      'code', 'phone_shared', 'other_submission_ids', to_jsonb(ids), 'other_profiles', n));
  end if;

  -- gmail dot/+tag alias of another submission's email
  select coalesce(array_agg(cs.id), '{}') into ids
    from public.competition_submissions cs
   where cs.user_id <> new.user_id
     and public.email_alias_key(cs.email_normalized) = public.email_alias_key(v_email);
  if coalesce(array_length(ids, 1), 0) > 0 then
    flags := flags || jsonb_build_array(jsonb_build_object(
      'code', 'email_alias_match', 'other_submission_ids', to_jsonb(ids)));
  end if;

  -- account created less than 24 hours before submitting
  if au_created > now() - interval '24 hours' then
    flags := flags || jsonb_build_array(jsonb_build_object('code', 'new_account'));
  end if;

  -- same name + school on a different account
  select coalesce(array_agg(cs.id), '{}') into ids
    from public.competition_submissions cs
   where cs.user_id <> new.user_id
     and lower(btrim(cs.full_name)) = lower(new.full_name)
     and lower(btrim(cs.school_name)) = lower(new.school_name);
  if coalesce(array_length(ids, 1), 0) > 0 then
    flags := flags || jsonb_build_array(jsonb_build_object(
      'code', 'name_school_match', 'other_submission_ids', to_jsonb(ids)));
  end if;

  -- very similar text (Jaccard similarity of word sets >= 0.7)
  select array(select distinct w from unnest(regexp_split_to_array(
           btrim(regexp_replace(lower(v_text), '[.,;:!?"''()\[\]{}\-–—…]', ' ', 'g')), '\s+')) w
           where w <> '') into my_set;
  ids := '{}';
  for rec in select cs.id, cs.pitch_text from public.competition_submissions cs where cs.user_id <> new.user_id loop
    select array(select distinct w from unnest(regexp_split_to_array(
             btrim(regexp_replace(lower(rec.pitch_text), '[.,;:!?"''()\[\]{}\-–—…]', ' ', 'g')), '\s+')) w
             where w <> '') into other_set;
    select count(*) into inter from unnest(my_set) a where a = any (other_set);
    uni := coalesce(array_length(my_set, 1), 0) + coalesce(array_length(other_set, 1), 0) - inter;
    if uni > 0 and inter::numeric / uni >= 0.7 then
      ids := ids || rec.id;
    end if;
  end loop;
  if coalesce(array_length(ids, 1), 0) > 0 then
    flags := flags || jsonb_build_array(jsonb_build_object(
      'code', 'similar_text', 'other_submission_ids', to_jsonb(ids)));
  end if;

  new.review_flags := flags;
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists competition_submissions_guard_trg on public.competition_submissions;
create trigger competition_submissions_guard_trg
  before insert or update on public.competition_submissions
  for each row execute function public.competition_submissions_guard();

-- --------------------------------------------------------- admin triage list
-- Admins (rows in public.admins) can list every pitch with its flags,
-- most-flagged first. Students cannot call this successfully.
create or replace function public.admin_pitch_submissions()
returns table (
  id uuid, user_id uuid, full_name text, school_name text, grade_level text,
  email_normalized text, phone_normalized text, pitch_text text, word_count integer,
  terms_version text, terms_accepted_at timestamptz, review_flags jsonb,
  created_at timestamptz, updated_at timestamptz
)
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'not_admin';
  end if;
  return query
    select cs.id, cs.user_id, cs.full_name, cs.school_name, cs.grade_level,
           cs.email_normalized, cs.phone_normalized, cs.pitch_text, cs.word_count,
           cs.terms_version, cs.terms_accepted_at, cs.review_flags,
           cs.created_at, cs.updated_at
      from public.competition_submissions cs
     order by jsonb_array_length(cs.review_flags) desc, cs.created_at;
end;
$$;
revoke all on function public.admin_pitch_submissions() from public, anon;
grant execute on function public.admin_pitch_submissions() to authenticated;
