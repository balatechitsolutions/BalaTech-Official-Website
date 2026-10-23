# BalaTech IT Solutions — Official Website

Company website built with Next.js 15, React 19, and TypeScript. This repository and its dedicated Vercel project are separate from Bala Fashion Rayachoty.

## Local development

```bash
npm install
npm run dev
```

## Environment variables

Copy `.env.example` to `.env.local` for local development.

- `NEXT_PUBLIC_SITE_URL`: canonical website URL.
- `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`: public Web3Forms access key for the contact form.
- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`: optional; the current website does not use a Supabase database.
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`: optional until server-side media management is implemented. Never expose the API secret to client-side code.

Never commit real credentials or `.env.local`.

## Website routes

- `/` — company overview and service highlights
- `/services` — service overview
- `/projects` — portfolio overview (some entries are illustrative and need client-approved case studies)
- `/about` — company profile
- `/contact` — enquiry form powered by Web3Forms
- `/privacy` — privacy information
- `/admin/login` and `/admin` — placeholders only; secure admin authentication and content management are not implemented

## Production

Production domain: https://balatech.tech  
Repository: https://github.com/balatechitsolutions/BalaTech-Official-Website

The public marketing website and contact form are separate from the unfinished admin/CMS. Do not enter credentials on the placeholder admin pages.
