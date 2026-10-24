'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireAdmin } from '@/lib/admin';

async function save(key: 'about' | 'contact', data: FormData, limits: Record<string, number>) {
  const { supabase } = await requireAdmin();
  const content: Record<string, string> = {};
  for (const [field, max] of Object.entries(limits)) content[field] = String(data.get(field) ?? '').trim().slice(0, max);
  if (key === 'contact' && content.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(content.email)) redirect('/admin/site-content?error=email');
  if (key === 'contact') {
    const hosts: Record<string, RegExp> = { instagram: /(^|\.)instagram\.com$/i, whatsapp: /(^|\.)(wa\.me|whatsapp\.com)$/i, facebook: /(^|\.)facebook\.com$/i, linkedin: /(^|\.)linkedin\.com$/i };
    for (const [field, hostPattern] of Object.entries(hosts)) {
      const value = content[field];
      if (!value) continue;
      try { const url = new URL(value); if (url.protocol !== 'https:' && url.protocol !== 'http:') throw new Error('protocol'); if (!hostPattern.test(url.hostname)) throw new Error('host'); }
      catch { redirect('/admin/site-content?error=social'); }
    }
  }
  const { error } = await supabase.from('site_content').upsert({ content_key: key, content, updated_at: new Date().toISOString() }, { onConflict: 'content_key' });
  if (error) redirect('/admin/site-content?error=save');
  for (const path of ['/', '/about', '/contact', '/admin', '/admin/site-content']) revalidatePath(path);
  redirect('/admin/site-content?notice=' + key);
}
export async function saveAboutContent(data: FormData) {
  await save('about', data, { eyebrow:100, title:240, body:2000, feature1_title:120, feature1_body:500, feature2_title:120, feature2_body:500, feature3_title:120, feature3_body:500 });
}
export async function saveContactContent(data: FormData) {
  await save('contact', data, { eyebrow:100, title:240, intro:1200, card_title:160, card_body:1200, email:200, address:500, map_query:500, instagram:500, whatsapp:500, facebook:500, linkedin:500, contact_image_heading:160, contact_image_caption:500, services:1200 });
}
