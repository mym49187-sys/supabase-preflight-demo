import { createClient } from '@supabase/supabase-js'

// Demo-only danger pattern:
// This client-side file intentionally references a NEXT_PUBLIC_* variable
// with SERVICE_ROLE in its name so Supabase Preflight can report it as 要確認.
// The value in .env.example is a dummy value: DEMO_ONLY_NOT_A_REAL_SECRET.

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  process.env.NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY || ''
)
