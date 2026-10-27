import type { Metadata } from 'next';
import Link from 'next/link';
import AdminHeader from '@/components/admin-header';
import { requireAdmin } from '@/lib/admin';
import { saveProject, deleteProject } from '@/app/admin/actions';

export const metadata: Metadata = { title: 'Manage Projects' };
export const dynamic = 'force-dynamic';

type Project = {
  id: string; title: string; slug: string; summary: string; description: string;
  tech_stack: string[]; project_url?: string | null; status: 'draft' | 'published'; featured: boolean; sort_order: number;
};

export default async function AdminProjects({ searchParams }: { searchParams: Promise<{ notice?: string; error?: string }> }) {
  const { supabase, admin } = await requireAdmin();
  const { data, error } = await supabase.from('site_projects').select('*').order('sort_order').order('created_at', { ascending: false });
  const { notice, error: errorCode } = await searchParams;
  const projects = (data ?? []) as Project[];

  return (
    <main className="wrap admin-wrap">
      <AdminHeader email={admin.email} />
      <section className="admin-page-heading">
        <span className="kicker">CONTENT MANAGEMENT</span>
        <h1>Projects <span className="gradient">portfolio.</span></h1>
        <p>Create, edit, publish or remove portfolio items. Published projects appear on the public Projects page.</p>
      </section>
      {notice && <p className="admin-alert success" role="status">{notice === 'deleted' ? 'Project deleted.' : 'Project saved.'}</p>}
      {errorCode && <p className="admin-alert error" role="alert">{errorCode === 'validation' ? 'Check the title, summary and URL slug. Slugs use lowercase letters, numbers and hyphens.' : errorCode === 'delete' ? 'Could not delete the project.' : 'Could not save. The slug may already be in use; check the form and try again.'}</p>}
      {error && <p className="admin-alert error">Could not load projects from Supabase. Check table migration and admin policies.</p>}
      <section className="admin-editor-grid">
        <article className="admin-panel">
          <h2>Add a project</h2>
          <p className="status">Required: title, unique slug and summary.</p>
          <form action={saveProject} className="admin-form">
            <ProjectFields />
            <button className="btn primary" type="submit">Create project</button>
          </form>
        </article>
        <div className="admin-list">
          <h2>Existing projects <span className="admin-count">{projects.length}</span></h2>
          {projects.length === 0 && <div className="admin-empty">No projects yet. Add your first project using the form.</div>}
          {projects.map(project => (
            <details className="admin-record" key={project.id}>
              <summary><span><strong>{project.title}</strong><small>/{project.slug} · {project.status}</small></span><span className="admin-edit-label">Edit ↓</span></summary>
              <form action={saveProject} className="admin-form">
                <input type="hidden" name="id" value={project.id} />
                <ProjectFields project={project} />
                <div className="admin-form-actions">
                  <button className="btn primary" type="submit">Save changes</button>
                  <button className="btn danger" type="submit" formAction={deleteProject} formNoValidate>Delete</button>
                </div>
              </form>
            </details>
          ))}
          <p className="status">Changes on this page affect the published Projects page when status is set to Published.</p>
        </div>
      </section>
      <p className="admin-back"><Link href="/admin">← Back to dashboard</Link></p>
    </main>
  );
}

function ProjectFields({ project }: { project?: Project }) {
  return (
    <>
      <label>Project title *<input name="title" required minLength={2} maxLength={120} defaultValue={project?.title ?? ''} placeholder="e.g. Hospital Website" /></label>
      <label>URL slug *<input name="slug" required pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={140} defaultValue={project?.slug ?? ''} placeholder="hospital-website" /></label>
      <label>Short summary *<textarea name="summary" required minLength={5} maxLength={240} defaultValue={project?.summary ?? ''} rows={2} placeholder="One or two sentences about the project" /></label>
      <label>Project URL (optional)<input name="project_url" type="url" maxLength={1000} defaultValue={project?.project_url ?? ''} placeholder="https://your-live-project.com" /></label>
      <label>Full description<textarea name="description" maxLength={6000} defaultValue={project?.description ?? ''} rows={4} placeholder="Project scope, outcomes and features" /></label>
      <label>Technology stack<input name="tech_stack" maxLength={500} defaultValue={project?.tech_stack?.join(', ') ?? ''} placeholder="Next.js, Django, PostgreSQL" /></label>
      <div className="admin-form-row">
        <label>Publication<select name="status" defaultValue={project?.status ?? 'draft'}><option value="draft">Draft (hidden publicly)</option><option value="published">Published</option></select></label>
        <label>Sort order<input name="sort_order" type="number" min="-10000" max="10000" defaultValue={project?.sort_order ?? 0} /></label>
      </div>
      <label className="admin-checkbox"><input name="featured" type="checkbox" defaultChecked={project?.featured ?? false} /> Feature this project</label>
    </>
  );
}
