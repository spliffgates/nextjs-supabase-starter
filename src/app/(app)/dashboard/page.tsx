import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('display_name')
    .eq('id', user.id)
    .single()

  return (
    <div className="min-h-screen px-6 pt-12" style={{ backgroundColor: '#0F1729' }}>
      <h1 className="text-2xl font-semibold text-white">
        Hey, {profile?.display_name ?? 'there'}.
      </h1>
      <p className="mt-2 text-sm" style={{ color: '#94a3b8' }}>
        Dashboard coming soon.
      </p>
    </div>
  )
}
