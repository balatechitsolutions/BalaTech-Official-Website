import type { Metadata } from 'next';
import Link from 'next/link';
import AdminHeader from '@/components/admin-header';
import { requireAdmin } from '@/lib/admin';
import { saveAboutContent, saveContactContent } from './actions';

export const metadata: Metadata = { title: 'About & Contact Content', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

type Content = Record<string, string>;
const aboutDefaults: Content = {
 eyebrow:'ABOUT BALATECH', title:'Good technology starts with understanding people.',
 body:'BalaTech IT Solutions helps businesses establish a stronger digital presence through modern websites, e-commerce platforms, and tailored software solutions.',
 feature1_title:'Business-first thinking', feature1_body:'We start by understanding the real problem and the people who will use the solution.',
 feature2_title:'Clear, usable design', feature2_body:'We value accessible, responsive interfaces that feel straightforward on phones and desktops.',
 feature3_title:'Room to grow', feature3_body:'We aim for maintainable foundations so a useful first release can evolve over time.'
};
const contactDefaults: Content = {
 eyebrow:'CONTACT', title:'Let’s talk about what you want to build.',
 intro:'Tell us a little about your business and what you want to achieve. We’ll use that as a starting point for the conversation.',
 card_title:'Start with a conversation.', card_body:'Share your goals, essential features, expected timeline, and any requirements you already know.',
 email:'balatech1472@gmail.com', address:'Podalapalli, Rayachoty, Andhra Pradesh 516269, India',
 map_query:'Bala Tech IT Solutions, Podalapalli, Rayachoty, Andhra Pradesh 516269',
 instagram:'', whatsapp:'', facebook:'', linkedin:'',
 contact_image_heading:'LET’S BUILD TOGETHER', contact_image_caption:'Every good project starts with a clear conversation.',
 services:'Business and company websites\nE-commerce and online stores\nHospital and clinic websites\nCustom software and web applications'
};
const aboutFields: [string,string,number,boolean?,boolean?][] = [
 ['eyebrow','Section label',100],['title','Main heading',240],['body','About description',2000,true],
 ['feature1_title','Feature 1 heading',120],['feature1_body','Feature 1 description',500,true],
 ['feature2_title','Feature 2 heading',120],['feature2_body','Feature 2 description',500,true],
 ['feature3_title','Feature 3 heading',120],['feature3_body','Feature 3 description',500,true]
];
const contactFields: [string,string,number,boolean?,boolean?][] = [
 ['eyebrow','Section label',100],['title','Main heading',240],['intro','Introduction',1200,true],
 ['card_title','Contact card heading',160],['card_body','Contact card description',1200,true],
 ['email','Public contact email',200],['address','Display address',500],['map_query','Google Maps search/location query',500],
 ['instagram','Instagram profile URL (optional)',500,false,false],['whatsapp','WhatsApp chat URL or wa.me link (optional)',500,false,false],['facebook','Facebook page URL (optional)',500,false,false],['linkedin','LinkedIn company/profile URL (optional)',500,false,false],
 ['contact_image_heading','Contact image heading',160],['contact_image_caption','Contact image caption',500],
 ['services','Services list (one per line)',1200,true]
];
function Fields({ fields, content }: { fields: [string,string,number,boolean?,boolean?][]; content: Content }) {
 return (
  <>
   {fields.map(([name, label, max, multiline, required = true]) => {
    const placeholder =
     name === 'whatsapp' ? 'https://wa.me/91XXXXXXXXXX' :
     name === 'instagram' ? 'https://instagram.com/your-page' :
     name === 'facebook' ? 'https://facebook.com/your-page' :
     name === 'linkedin' ? 'https://linkedin.com/company/your-page' :
     undefined;
    return (
     <label key={name}>
      {label}
      {multiline ? (
       <textarea
        name={name}
        defaultValue={content[name] ?? ''}
        maxLength={max}
        rows={name === 'body' || name === 'intro' || name === 'services' ? 4 : 3}
        required={required}
       />
      ) : (
       <input
        name={name}
        defaultValue={content[name] ?? ''}
        maxLength={max}
        required={required}
        type={['instagram', 'whatsapp', 'facebook', 'linkedin'].includes(name) ? 'url' : 'text'}
        placeholder={placeholder}
       />
      )}
     </label>
    );
   })}
  </>
 );
}
export default async function AdminSiteContent({ searchParams }: { searchParams: Promise<{ notice?: string; error?: string }> }) {
 const { supabase, admin } = await requireAdmin();
 const [{data,error},params] = await Promise.all([
  supabase.from('site_content').select('content_key,content'),
  searchParams
 ]);
 const rows = (data ?? []) as {content_key:string;content:Content}[];
 const about = {...aboutDefaults, ...(rows.find(r=>r.content_key==='about')?.content ?? {})};
 const contact = {...contactDefaults, ...(rows.find(r=>r.content_key==='contact')?.content ?? {})};
 return <main className="wrap admin-wrap">
  <AdminHeader email={admin.email}/>
  <section className="admin-page-heading"><span className="kicker">CONTENT MANAGEMENT</span><h1>About & <span className="gradient">contact.</span></h1><p>Edit public section copy and business contact details. Section images are managed in the Cloudinary Media Library.</p></section>
  {params.notice && <p className="admin-alert success" role="status">{params.notice==='about'?'About section saved.': 'Contact section saved.'} Public pages have been refreshed.</p>}
  {params.error && <p className="admin-alert error" role="alert">{params.error==='email'?'Enter a valid contact email address.':params.error==='social'?'Use a valid URL for the matching social platform (Instagram, WhatsApp, Facebook or LinkedIn).':params.error==='validation'?'Check the map location text.':'Could not save content. Confirm the site_content database migration has been applied.'}</p>}
  {error && <p className="admin-alert error">Could not load content from Supabase. Apply the site-content migration to the BalaTech project.</p>}
  <section className="admin-editor-grid">
   <article className="admin-panel"><h2>About section</h2><p className="status">Controls the About section on the homepage. Feature cards are editable below.</p><form action={saveAboutContent} className="admin-form"><Fields fields={aboutFields} content={about}/><button className="btn primary" type="submit">Save About content</button></form></article>
   <article className="admin-panel"><h2>Contact section</h2><p className="status">Updates contact copy, business details, map location, services and social media links. Social links appear on the public contact section; leave a field empty to hide that icon.</p><form action={saveContactContent} className="admin-form"><Fields fields={contactFields} content={contact}/><button className="btn primary" type="submit">Save Contact content</button></form></article>
  </section>
  <section className="admin-panel" style={{marginTop:24}}><h2>Section images</h2><p>Use the media library placements <strong>about-section</strong> and <strong>contact-section</strong> to manage these images and their alt text.</p><Link className="btn" href="/admin/media">Open Cloudinary Media Library ↗</Link></section>
  <p className="admin-back"><Link href="/admin">← Back to dashboard</Link></p>
 </main>;
}
