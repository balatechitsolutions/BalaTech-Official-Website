'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { requireAdmin } from '@/lib/admin';

function createMediaAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRoleKey) throw new Error('Server-side Supabase admin access is not configured. Add SUPABASE_SERVICE_ROLE_KEY to Vercel.');
  return createSupabaseClient(url, serviceRoleKey, { auth: { autoRefreshToken: false, persistSession: false } });
}

function field(data: FormData, name: string, max: number) {
  return String(data.get(name) ?? '').trim().slice(0, max);
}
const validSlot = (value: string) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);

export async function saveMedia(data: FormData) {
  await requireAdmin();
  const supabase = createMediaAdminClient();
  const id = field(data, 'id', 40);
  const title = field(data, 'title', 140);
  const slot = field(data, 'slot', 100).toLowerCase();
  const requestedCategory = field(data, 'category', 20);
  const category = slot === 'hero' ? 'hero' : slot === 'welcome' ? 'welcome' : slot.startsWith('poster-') ? 'poster' : slot.startsWith('service-') ? 'service' : slot.startsWith('project-') ? 'project' : slot.startsWith('icon-') ? 'icon' : requestedCategory;
  const imageUrl = field(data, 'image_url', 1200);
  const publicId = field(data, 'cloudinary_public_id', 300);
  const altText = field(data, 'alt_text', 240);
  const active = data.get('is_active') === 'on';
  const orderRaw = Number(data.get('sort_order') ?? 0);
  const sortOrder = Number.isFinite(orderRaw) ? Math.max(-10000, Math.min(10000, Math.trunc(orderRaw))) : 0;
  if (title.length < 2 || !validSlot(slot) || !imageUrl.startsWith('https://res.cloudinary.com/') || !publicId || !['hero','welcome','poster','service','project','icon','general'].includes(category)) {
    redirect('/admin/media?error=validation');
  }
  const values = { title, slot, category, image_url: imageUrl, cloudinary_public_id: publicId, alt_text: altText, is_active: active, sort_order: sortOrder };
  const result = id
    ? await supabase.from('site_media').update(values).eq('id', id)
    : await supabase.from('site_media').upsert(values, { onConflict: 'slot' });
  if (result.error) redirect('/admin/media?error=save');
  for (const path of ['/admin','/admin/media','/','/projects','/services']) revalidatePath(path);
  redirect('/admin/media?notice=saved');
}

export async function deleteMedia(data: FormData) {
  await requireAdmin();
  const supabase = createMediaAdminClient();
  const id = field(data, 'id', 40);
  if (!id) redirect('/admin/media?error=delete');
  // Remove the CMS reference first. Cloudinary assets are retained to avoid accidental permanent data loss.
  const { error } = await supabase.from('site_media').delete().eq('id', id);
  if (error) redirect('/admin/media?error=delete');
  for (const path of ['/admin','/admin/media','/','/projects','/services']) revalidatePath(path);
  redirect('/admin/media?notice=deleted');
}
