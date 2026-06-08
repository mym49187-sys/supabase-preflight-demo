import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase/admin'

export async function GET() {
  // Demo-only example:
  // This route imports a server-side admin client.
  // Supabase Preflight sample report treats this as Info, not as an automatic failure.
  // In a real app, verify that this file is server-only and does not expose secrets.

  const demoOnlyQueryDescription = 'DEMO_ONLY_ADMIN_ROUTE_NO_REAL_DB_REQUEST'

  return NextResponse.json({
    ok: true,
    note: demoOnlyQueryDescription,
    clientConfigured: Boolean(supabaseAdmin)
  })
}
