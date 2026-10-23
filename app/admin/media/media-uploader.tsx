'use client';

import { useState } from 'react';
import { saveMedia } from './actions';

const slots = [
  ['hero','Homepage hero image','hero','Main homepage hero visual'],
  ['welcome','Welcome / introduction image','welcome','Welcome section image'],
  ['poster-business','Business offer poster','poster','Promotional poster for local businesses'],
  ['poster-hospital','Hospital offer poster','poster','Promotional poster for hospitals and clinics'],
  ['poster-ecommerce','E-commerce offer poster','poster','Promotional poster for online stores'],
  ['service-website','Website service image','service','Website design and development'],
  ['service-ecommerce','E-commerce service image','service','E-commerce and online shopping'],
  ['service-software','Business software service image','service','Business software and dashboards'],
  ['service-webapp','Web application service image','service','Developers and web applications'],
  ['service-hospital','Hospital website service image','service','Hospital and clinic digital services'],
  ['service-support','Support service image','service','Technical support and maintenance'],
  ['icon-website','Website service icon image','icon','Icon artwork for website service'],
  ['icon-ecommerce','E-commerce service icon image','icon','Icon artwork for e-commerce service'],
  ['icon-software','Business software icon image','icon','Icon artwork for business software'],
  ['icon-webapp','Web application icon image','icon','Icon artwork for web applications'],
  ['icon-hospital','Hospital service icon image','icon','Icon artwork for hospital websites'],
  ['icon-support','Support service icon image','icon','Icon artwork for support services'],
  ['project-marketplace','Marketplace project image','project','Marketplace project showcase'],
  ['project-hospital','Hospital project image','project','Hospital website project showcase'],
  ['project-business','Business software project image','project','Business software project showcase'],
  ['icon-brand','Brand / icon image','icon','Logo, brand mark or icon artwork'],
  ['icon-website','Website service icon','icon','Globe icon for website development'],
  ['icon-ecommerce','E-commerce service icon','icon','Shopping bag icon for e-commerce'],
  ['icon-software','Business software icon','icon','Dashboard icon for business software'],
  ['icon-webapp','Web application service icon','icon','Code icon for web applications'],
  ['icon-hospital','Hospital service icon','icon','Healthcare icon for hospital websites'],
  ['icon-support','Support service icon','icon','Support icon for maintenance services']
] as const;

export default function MediaUploader() {
  const [busy,setBusy] = useState(false);
  const [message,setMessage] = useState('');
  const [preview,setPreview] = useState('');
  async function upload(formData: FormData) {
    setBusy(true); setMessage(''); setPreview('');
    try {
      const file = formData.get('file');
      if (!(file instanceof File) || !file.size) throw new Error('Choose an image file first.');
      if (!file.type.startsWith('image/')) throw new Error('Only image files are supported.');
      if (file.size > 10 * 1024 * 1024) throw new Error('Maximum image size is 10 MB.');
      const sign = await fetch('/api/admin/cloudinary-sign',{method:'POST'});
      const signed = await sign.json();
      if (!sign.ok) throw new Error(signed.error || 'Could not sign Cloudinary upload.');
      const body = new FormData();
      body.append('file',file);
      body.append('api_key',signed.apiKey);
      body.append('timestamp',String(signed.timestamp));
      body.append('folder',signed.folder);
      body.append('public_id',signed.publicId);
      body.append('signature',signed.signature);
      const response = await fetch(`https://api.cloudinary.com/v1_1/${signed.cloudName}/image/upload`,{method:'POST',body});
      const result = await response.json();
      if (!response.ok) throw new Error(result.error?.message || 'Cloudinary upload failed.');
      const slot = String(formData.get('slot') || '');
      const title = String(formData.get('title') || '').trim();
      const altText = String(formData.get('alt_text') || '').trim();
      const sortOrder = String(formData.get('sort_order') || '0');
      const category = String(formData.get('category') || 'general');
      const isActive = formData.get('is_active') === 'on';
      const payload = new FormData();
      payload.set('title',title); payload.set('slot',slot); payload.set('category',category);
      payload.set('image_url',result.secure_url); payload.set('cloudinary_public_id',result.public_id);
      payload.set('alt_text',altText); payload.set('sort_order',sortOrder); if(isActive) payload.set('is_active','on');
      setPreview(result.secure_url);
      setMessage('Image uploaded to Cloudinary. Saving its website slot…');
      await saveMedia(payload);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Upload failed.');
    } finally { setBusy(false); }
  }
  return <section className="admin-panel media-upload-panel"><h2>Upload a new image</h2><p className="status">Images are uploaded directly to Cloudinary using a short-lived server signature. The API secret never reaches the browser.</p>
    <form action={upload} className="admin-form">
      <label>Image file *<input name="file" type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif,image/svg+xml" required disabled={busy}/><small>JPG, PNG, WebP, AVIF, GIF or SVG · up to 10 MB</small></label>
      <label>Image title *<input name="title" required minLength={2} maxLength={140} placeholder="e.g. Homepage hero workspace"/></label>
      <label>Website placement *<select name="slot" required defaultValue="hero">{slots.map(s=><option key={s[0]} value={s[0]}>{s[1]}</option>)}</select><small>Use the same placement to replace an existing image.</small></label>
      <label>Category<select name="category" defaultValue="hero">{['hero','welcome','poster','service','project','icon','general'].map(c=><option key={c} value={c}>{c}</option>)}</select></label>
      <label>Alt text<input name="alt_text" maxLength={240} placeholder="Describe the image for accessibility"/></label>
      <label>Sort order<input name="sort_order" type="number" defaultValue="0" min="-10000" max="10000"/></label>
      <label className="admin-checkbox"><input name="is_active" type="checkbox" defaultChecked/> Active on website</label>
      <button className="btn primary" type="submit" disabled={busy}>{busy?'Uploading…':'Upload to Cloudinary ↗'}</button>
      {message && <p className="admin-alert" role="status">{message}</p>}{preview && <img className="media-upload-preview" src={preview} alt="Uploaded image preview"/>}
    </form>
  </section>;
}
