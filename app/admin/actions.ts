'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireAdmin } from '@/lib/admin';

function textField(formData: FormData, name: string, max: number) {
  return String(formData.get(name) ?? '').trim().slice(0, max);
}
function validSlug(slug: string) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
}

export async function signOutAdmin() {
  const { supabase } = await requireAdmin();
  await supabase.auth.signOut();
  redirect('/admin/login?notice=signed-out');
}

export async function saveProject(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = textField(formData, 'id', 40);
  const title = textField(formData, 'title', 120);
  const slug = textField(formData, 'slug', 140).toLowerCase();
  const summary = textField(formData, 'summary', 240);
  const projectUrl = textField(formData, 'project_url', 1000);
  const description = textField(formData, 'description', 6000);
  const techStack = textField(formData, 'tech_stack', 500).split(',').map(v => v.trim()).filter(Boolean).slice(0, 20);
  const status = formData.get('status') === 'published' ? 'published' : 'draft';
  const featured = formData.get('featured') === 'on';
  const sortOrderRaw = Number(formData.get('sort_order') ?? 0);
  const sortOrder = Number.isFinite(sortOrderRaw) ? Math.max(-10000, Math.min(10000, Math.trunc(sortOrderRaw))) : 0;

  const validProjectUrl = !projectUrl || (() => { try { const parsed = new URL(projectUrl); return parsed.protocol === 'https:' || parsed.protocol === 'http:'; } catch { return false; } })();
  if (title.length < 2 || !validSlug(slug) || summary.length < 5 || !validProjectUrl) {
    redirect('/admin/projects?error=validation');
  }

  const values = { title, slug, summary, project_url: projectUrl || null, description, tech_stack: techStack, status, featured, sort_order: sortOrder };
  const result = id
    ? await supabase.from('site_projects').update(values).eq('id', id)
    : await supabase.from('site_projects').insert(values);

  if (result.error) redirect('/admin/projects?error=save');
  revalidatePath('/admin');
  revalidatePath('/admin/projects');
  revalidatePath('/admin/media');
  revalidatePath('/projects');
  revalidatePath('/');
  redirect('/admin/projects?notice=saved');
}

export async function deleteProject(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = textField(formData, 'id', 40);
  if (!id) redirect('/admin/projects?error=delete');
  const { error } = await supabase.from('site_projects').delete().eq('id', id);
  if (error) redirect('/admin/projects?error=delete');
  revalidatePath('/admin');
  revalidatePath('/admin/projects');
  revalidatePath('/admin/media');
  revalidatePath('/projects');
  revalidatePath('/');
  redirect('/admin/projects?notice=deleted');
}

export async function saveService(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = textField(formData, 'id', 40);
  const title = textField(formData, 'title', 100);
  const slug = textField(formData, 'slug', 120).toLowerCase();
  const summary = textField(formData, 'summary', 240);
  const description = textField(formData, 'description', 4000);
  const icon = textField(formData, 'icon', 12) || '✦';
  const status = formData.get('status') === 'published' ? 'published' : 'draft';
  const sortOrderRaw = Number(formData.get('sort_order') ?? 0);
  const sortOrder = Number.isFinite(sortOrderRaw) ? Math.max(-10000, Math.min(10000, Math.trunc(sortOrderRaw))) : 0;

  if (title.length < 2 || !validSlug(slug) || summary.length < 5) {
    redirect('/admin/services?error=validation');
  }

  const values = { title, slug, summary, description, icon, status, sort_order: sortOrder };
  const result = id
    ? await supabase.from('site_services').update(values).eq('id', id)
    : await supabase.from('site_services').insert(values);

  if (result.error) redirect('/admin/services?error=save');
  revalidatePath('/admin');
  revalidatePath('/admin/services');
  revalidatePath('/services');
  revalidatePath('/');
  redirect('/admin/services?notice=saved');
}

export async function deleteService(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = textField(formData, 'id', 40);
  if (!id) redirect('/admin/services?error=delete');
  const { error } = await supabase.from('site_services').delete().eq('id', id);
  if (error) redirect('/admin/services?error=delete');
  revalidatePath('/admin');
  revalidatePath('/admin/services');
  revalidatePath('/services');
  revalidatePath('/');
  redirect('/admin/services?notice=deleted');
}
