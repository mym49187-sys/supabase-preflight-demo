-- Demo-only danger pattern:
-- This public table intentionally does not include RLS enablement in this file.
-- Supabase Preflight should report this as a possible RLS enablement omission.

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  body text,
  created_at timestamptz default now()
);
