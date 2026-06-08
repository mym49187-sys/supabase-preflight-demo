-- Demo-only danger pattern:
-- This bucket name suggests private documents, but public is set to true.
-- Supabase Preflight should report this as 推奨確認.

insert into storage.buckets (id, name, public)
values ('private-documents', 'private-documents', true);
