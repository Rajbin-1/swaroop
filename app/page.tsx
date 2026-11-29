import { WaitlistLanding } from '@/components/waitlist-landing'
import { createClient } from '@supabase/supabase-js'

export const dynamic = 'force-dynamic'

export default async function Page() {
  let initialCount: number | null = null
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  if (url && key) {
    const supabase = createClient(url, key)
    const { data, error } = await supabase.rpc('waitlist_count')
    if (!error && typeof data === 'number') initialCount = data
  }
  return <WaitlistLanding initialCount={initialCount} />
}
