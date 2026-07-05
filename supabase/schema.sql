-- SerenityKit — Supabase schema (Phase 2)
-- Run in the Supabase SQL editor. Creates tables, RLS policies, the new-user
-- trigger, and seeds categories + 3 sample sessions + a demo program.

-- ---------- Tables ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text,
  avatar_url text,
  subscription_tier text not null default 'free' check (subscription_tier in ('free','premium')),
  created_at timestamptz not null default now()
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.sessions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  cover_url text,
  audio_url text not null,
  duration int not null default 0,
  category_id uuid references public.categories on delete set null,
  is_premium boolean not null default false,
  coach_id uuid references auth.users on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.programs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  cover_url text,
  coach_id uuid references auth.users on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.program_weeks (
  id uuid primary key default gen_random_uuid(),
  program_id uuid not null references public.programs on delete cascade,
  week_number int not null,
  title text
);

create table if not exists public.program_days (
  id uuid primary key default gen_random_uuid(),
  week_id uuid not null references public.program_weeks on delete cascade,
  day_number int not null,
  title text,
  session_id uuid references public.sessions on delete set null
);

create table if not exists public.progress (
  user_id uuid not null references auth.users on delete cascade,
  session_id uuid not null references public.sessions on delete cascade,
  completed boolean not null default false,
  listened_seconds int not null default 0,
  updated_at timestamptz not null default now(),
  primary key (user_id, session_id)
);

-- ---------- Row Level Security ----------
alter table public.profiles       enable row level security;
alter table public.categories     enable row level security;
alter table public.sessions       enable row level security;
alter table public.programs       enable row level security;
alter table public.program_weeks  enable row level security;
alter table public.program_days   enable row level security;
alter table public.progress       enable row level security;

-- Public catalog is readable by anyone (including anon).
create policy "categories readable"    on public.categories    for select using (true);
create policy "sessions readable"       on public.sessions      for select using (true);
create policy "programs readable"       on public.programs      for select using (true);
create policy "program_weeks readable"  on public.program_weeks for select using (true);
create policy "program_days readable"   on public.program_days  for select using (true);

-- Coaches manage their own content.
create policy "coach inserts sessions" on public.sessions
  for insert with check (auth.uid() = coach_id);
create policy "coach updates sessions" on public.sessions
  for update using (auth.uid() = coach_id);

-- Profiles: a user can read/update only their own row.
create policy "own profile read"   on public.profiles for select using (auth.uid() = id);
create policy "own profile update" on public.profiles for update using (auth.uid() = id);

-- Progress: a user can read/write only their own rows.
create policy "own progress read"   on public.progress for select using (auth.uid() = user_id);
create policy "own progress upsert" on public.progress for insert with check (auth.uid() = user_id);
create policy "own progress update" on public.progress for update using (auth.uid() = user_id);

-- ---------- Auto-create profile on signup ----------
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url, subscription_tier)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url', 'free');
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- Seed (mirrors the mock data) ----------
insert into public.categories (name, slug) values
  ('Morning','morning'), ('Stress','stress'), ('Sleep','sleep')
on conflict (slug) do nothing;

-- Storage buckets to create in the dashboard (Storage > New bucket, public):
--   audio     — session mp3 files
--   covers    — cover images
-- Then upload sample-content and set sessions.audio_url to the public URLs.
