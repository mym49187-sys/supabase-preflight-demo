import { createClient } from '@supabase/supabase-js'

// Demo-only server-side pattern:
// Using a service role style variable on the server can be intentional,
// but it should be kept out of client-side bundles and Git-tracked real env files.
// This demo uses only DEMO_ONLY_NOT_A_REAL_SECRET.

export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  process.env.SUPABASE_SERVICE_ROLE_KEY || ''
)
