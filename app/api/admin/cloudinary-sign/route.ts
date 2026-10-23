import { createHash, randomBytes } from 'node:crypto';
import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST() {
  try {
    await requireAdmin();
    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;
    if (!cloudName || !apiKey || !apiSecret) {
      return NextResponse.json({ error: 'Cloudinary is not configured. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET to Vercel.' }, { status: 503 });
    }
    const timestamp = Math.floor(Date.now() / 1000);
    const folder = (process.env.CLOUDINARY_FOLDER || 'BalaTech-Official-Website').replace(/^\/+|\/+$/g, '');
    if (!folder || folder.split('/').some((part) => !/^[A-Za-z0-9_-]+$/.test(part))) {
      return NextResponse.json({ error: 'CLOUDINARY_FOLDER must be a valid Cloudinary folder path.' }, { status: 500 });
    }
    const publicId = `site_${timestamp}_${randomBytes(5).toString('hex')}`;
    const params = `folder=${folder}&public_id=${publicId}&timestamp=${timestamp}`;
    const signature = createHash('sha1').update(`${params}${apiSecret}`).digest('hex');
    return NextResponse.json({ cloudName, apiKey, timestamp, folder, publicId, signature });
  } catch {
    return NextResponse.json({ error: 'Administrator authentication required.' }, { status: 401 });
  }
}
