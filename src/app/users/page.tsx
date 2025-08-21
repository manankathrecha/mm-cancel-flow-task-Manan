
import {supabaseAdmin} from '@/lib/supabaseServer'

export default async function UsersPage() {

  const { count, error} = await supabaseAdmin
    .from('users')
    .select('*', { count: 'exact', head: true }) // head: true fetches only count

  if (error) {
    console.error("Error fetching user count:", error)
    return 0
  }
  console.log(count)
  return (
    <div></div>
  )
}
