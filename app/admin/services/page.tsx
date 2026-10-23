import type { Metadata } from 'next';
import Link from 'next/link';
import AdminHeader from '@/components/admin-header';
import { requireAdmin } from '@/lib/admin';
import { saveService, deleteService } from '@/app/admin/actions';

export const metadata: Metadata = { title: 'Manage Services' };
export const dynamic = 'force-dynamic';

type Service = { id: string; title: string; slug: string; summary: string; description: string; icon: string; status: 'draft' | 'published'; sort_order: number };

export default async function AdminServices({ searchParams }: { searchParams: Promise<{ notice?: string; error?: string }> }) {
  const { supabase, admin } = await requireAdmin();
  const { data, error } = await supabase.from('site_services').select('*').order('sort_order').order('created_at', { ascending: false });
  const { notice, error: errorCode } = await searchParams;
  const services = (data ?? []) as Service[];

  return (
    <main className="wrap admin-wrap">
      <AdminHeader email={admin.email} />
      <section className="admin-page-heading">
        <span className="kicker">CONTENT MANAGEMENT</span>
        <h1>Manage <span className="gradient">services.</span></h1>
        <p>Edit the services your business offers. Published items appear on the public Services page.</p>
      </section>
      {notice && <p className="admin-alert success" role="status">{notice === 'deleted' ? 'Service deleted.' : 'Service saved.'}</p>}
      {errorCode && <p className="admin-alert error" role="alert">{errorCode === 'validation' ? 'Check the title, summary and URL slug.' : errorCode === 'delete' ? 'Could not delete the service.' : 'Could not save. The slug may already be in use; check the form and try again.'}</p>}
      {error && <p className="admin-alert error">Could not load services from Supabase. Check table migration and admin policies.</p>}
      <section className="admin-editor-grid">
        <article className="admin-panel">
          <h2>Add a service</h2>
          <p className="status">Use a unique lowercase URL slug, such as website-development.</p>
          <form action={saveService} className="admin-form">
            <ServiceFields />
            <button className="btn primary" type="submit">Create service</button>
          </form>
        </article>
        <div className="admin-list">
          <h2>Existing services <span className="admin-count">{services.length}</span></h2>
          {services.length === 0 && <div className="admin-empty">No services yet. Add your first service using the form.</div>}
          {services.map(service => (
            <details className="admin-record" key={service.id}>
              <summary><span><strong>{service.icon} {service.title}</strong><small>/{service.slug} · {service.status}</small></span><span className="admin-edit-label">Edit ↓</span></summary>
              <form action={saveService} className="admin-form">
                <input type="hidden" name="id" value={service.id} />
                <ServiceFields service={service} />
                <div className="admin-form-actions">
                  <button className="btn primary" type="submit">Save changes</button>
                  <form action={deleteService}><input type="hidden" name="id" value={service.id} /><button className="btn danger" type="submit">Delete</button></form>
                </div>
              </form>
            </details>
          ))}
        </div>
      </section>
      <p className="admin-back"><Link href="/admin">← Back to dashboard</Link></p>
    </main>
  );
}

function ServiceFields({ service }: { service?: Service }) {
  return (
    <>
      <label>Service title *<input name="title" required minLength={2} maxLength={100} defaultValue={service?.title ?? ''} placeholder="Website Design & Development" /></label>
      <label>URL slug *<input name="slug" required pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={120} defaultValue={service?.slug ?? ''} placeholder="website-development" /></label>
      <label>Short summary *<textarea name="summary" required minLength={5} maxLength={240} defaultValue={service?.summary ?? ''} rows={2} placeholder="Briefly describe this service" /></label>
      <label>Full description<textarea name="description" maxLength={4000} defaultValue={service?.description ?? ''} rows={3} placeholder="More details about what is included" /></label>
      <div className="admin-form-row">
        <label>Icon / symbol<input name="icon" maxLength={12} defaultValue={service?.icon ?? '✦'} placeholder="✦" /></label>
        <label>Publication<select name="status" defaultValue={service?.status ?? 'draft'}><option value="draft">Draft (hidden publicly)</option><option value="published">Published</option></select></label>
      </div>
      <label>Sort order<input name="sort_order" type="number" min="-10000" max="10000" defaultValue={service?.sort_order ?? 0} /></label>
    </>
  );
}
