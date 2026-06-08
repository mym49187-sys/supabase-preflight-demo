-- Demo-only migration.
-- No real user data is included.

create table public.profiles (
  id uuid primary key default gen_random_uuid(),
  display_name text,
  bio text,
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;
