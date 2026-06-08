'use client'

import { supabase } from '@/lib/supabase/client'

export function ProfileUploader() {
  async function showPublicUrlExample() {
    // Demo-only danger pattern:
    // The bucket name sounds private, but getPublicUrl() is used.
    // Supabase Preflight should report this as 推奨確認, not as a definite issue.
    const { data } = supabase.storage
      .from('private-documents')
      .getPublicUrl('demo-only-file.txt')

    console.log('DEMO_ONLY_PUBLIC_URL_EXAMPLE', data.publicUrl)
  }

  return (
    <button type="button" onClick={showPublicUrlExample}>
      Show demo public URL
    </button>
  )
}
