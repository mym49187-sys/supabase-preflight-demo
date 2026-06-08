-- Demo-only danger pattern:
-- This policy is intentionally broad for sample report purposes.
-- It should be reported as 推奨確認, not as a definite issue.

create policy "Anyone can read profiles"
on public.profiles
for select
to anon
using (true);
