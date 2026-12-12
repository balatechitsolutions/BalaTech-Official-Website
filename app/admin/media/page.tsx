import type { Metadata } from 'next';
import Link from 'next/link';
import AdminHeader from '@/components/admin-header';
import { requireAdmin } from '@/lib/admin';
import { deleteMedia, saveMedia } from './actions';
import MediaUploader from './media-uploader';
import { projectMediaSlot } from '@/lib/project-media';

export const metadata: Metadata = { title: 'Media Library', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';
type Media = {id:string;title:string;slot:string;category:string;image_url:string;cloudinary_public_id:string;alt_text:string;is_active:boolean;sort_order:number};
export default async function AdminMedia({searchParams}:{searchParams:Promise<{notice?:string;error?:string}>}) {
 const {supabase,admin}=await requireAdmin();
 const [{data,error},{data:projects,error:projectError},params]=await Promise.all([supabase.from('site_media').select('*').order('category').order('sort_order').order('created_at',{ascending:false}),supabase.from('site_projects').select('id,title').order('title').order('id'),searchParams]);
 const items=(data??[]) as Media[];
 return <main className="wrap admin-wrap"><AdminHeader email={admin.email}/><section className="admin-page-heading"><span className="kicker">CLOUDINARY MEDIA LIBRARY</span><h1>Images & <span className="gradient">posters.</span></h1><p>Manage homepage and welcome visuals, offer posters, service photos, project images, logos and icon artwork from one place.</p></section>
 {params.notice&&<p className="admin-alert success" role="status">{params.notice==='deleted'?'Media reference removed. The Cloudinary file was kept safely.':'Media saved successfully.'}</p>}
 {params.error&&<p className="admin-alert error" role="alert">{params.error==='validation'?'Check the title, placement, category and image URL.':'Could not save media. Check whether this placement already exists or whether the database migration has been applied.'}</p>}
 {error&&<p className="admin-alert error">The media table is not available yet. Apply the site_media migration to the dedicated BalaTech Supabase project.</p>}
 <section className="admin-editor-grid media-editor-grid"><MediaUploader projectPlacements={(projects ?? []).map(project => ({
   slot: projectMediaSlot(project.id),
   title: project.title,
 }))}/><div className="admin-list">{projectError && <p className="admin-alert error" role="alert">Could not load project placements. Refresh the page to try again.</p>}<h2>Website images <span className="admin-count">{items.length}</span></h2>{items.length===0&&<div className="admin-empty">No images uploaded yet. Upload your first image to get started.</div>}
 <div className="media-grid">{items.map(item=><article className="media-card" key={item.id}><a href={item.image_url} target="_blank" rel="noreferrer"><img src={item.image_url} alt={item.alt_text||item.title}/></a><div className="media-card-copy"><div className="media-card-title"><strong>{item.title}</strong><span className={item.is_active?'media-status active':'media-status'}>{item.is_active?'Active':'Hidden'}</span></div><form action={saveMedia} className="admin-form media-edit-form"><input type="hidden" name="id" value={item.id}/><input type="hidden" name="image_url" value={item.image_url}/><input type="hidden" name="cloudinary_public_id" value={item.cloudinary_public_id}/><label>Title<input name="title" required minLength={2} maxLength={140} defaultValue={item.title}/></label><label>Website placement<input name="slot" required pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={100} defaultValue={item.slot}/></label><label>Alt text<input name="alt_text" maxLength={240} defaultValue={item.alt_text} placeholder="Describe this image"/></label><label>Sort order<input name="sort_order" type="number" min="-10000" max="10000" defaultValue={item.sort_order}/></label><label className="admin-checkbox"><input name="is_active" type="checkbox" defaultChecked={item.is_active}/> Active on website</label><button className="btn primary" type="submit">Save details</button></form><small>{item.category} · Cloudinary: {item.cloudinary_public_id}</small><form action={deleteMedia}><input type="hidden" name="id" value={item.id}/><button className="btn danger" type="submit">Remove placement</button></form></div></article>)}</div>
 </div></section><p className="admin-back"><Link href="/admin">← Back to dashboard</Link></p></main>;
}
