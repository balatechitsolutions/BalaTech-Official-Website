import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export async function requireAdmin() {
  const supabase = await createClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) redirect('/admin/login?error=login');

  const { data: admin, error } = await supabase
    .from('admin_users')
    .select('user_id,email')
    .eq('user_id', user.id)
    .maybeSingle();

  if (error || !admin) {
    await supabase.auth.signOut();
    redirect('/admin/login?error=not-admin');
  }

  return { supabase, user, admin };
}
