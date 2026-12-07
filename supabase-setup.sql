-- Run once in the Supabase SQL Editor
-- Stores each user's active learning topic, skill progression, and saved bookcase
create table if not exists public.dive_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  topic text not null default 'Quantum Physics',
  current_level integer not null default 0,
  target_level integer not null default 2,
  bookcase jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- Tracks daily check-ins for streak calculation; composite PK prevents duplicate logs per day
create table if not exists public.dive_learning_days (
  user_id uuid not null references auth.users(id) on delete cascade,
  learning_date date not null,
  primary key (user_id, learning_date)
);

-- Deny all client access by default until explicit per-user policies are evaluated
alter table public.dive_profiles enable row level security;
alter table public.dive_learning_days enable row level security;

-- Allow users to access only their own profile and learning days
create policy "Users read their own dive profile" on public.dive_profiles for select to authenticated using ((select auth.uid()) = user_id);
create policy "Users create their own dive profile" on public.dive_profiles for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users update their own dive profile" on public.dive_profiles for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Users read their own learning days" on public.dive_learning_days for select to authenticated using ((select auth.uid()) = user_id);
create policy "Users add their own learning days" on public.dive_learning_days for insert to authenticated with check ((select auth.uid()) = user_id);

