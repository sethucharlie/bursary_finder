import { createServerClient } from '@/lib/supabase-server'
import FeedClient from '@/components/FeedClient'

export default async function Page() {
  const supabase = createServerClient()
  const { data: listings } = await supabase
    .from('listings')
    .select('*')
    .order('closing_date', { ascending: true })

  return (
    <main style={{ minHeight: '100vh' }}>
      <FeedClient listings={listings ?? []} />
    </main>
  )
}
