# BalaTech IT Solutions — Official Website

Next.js 15 / React 19 company website. This repository is for the BalaTech IT Solutions company website; Bala Mart is a showcased project.

## Local development

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and set the variables.

## Environment variables

- `NEXT_PUBLIC_SITE_URL`: canonical public site URL.
- `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`: Web3Forms access key for contact submissions.
- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`: dedicated BalaTech Supabase project for admin authentication and CMS.
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`: required for signed uploads in the protected media library. Keep the API secret server-side.

Never commit real credentials or `.env.local`. The admin CMS does not use a Supabase service-role key.

## Admin CMS setup (one-time)

The admin routes use Supabase Auth password sign-in, server-side session cookies and a database allowlist. There is no public sign-up.

1. Open the dedicated BalaTech Supabase project: `ravwdbgxhheqxxzpdsmc`. Confirm the `admin_users`, `site_projects`, and `site_services` tables and RLS policies exist.
2. In Supabase Dashboard → Authentication → Users, create an administrator account with the intended email and a strong password. Confirm the email/user as required by your Auth settings.
3. Copy that user's **Auth user UUID**. In Supabase SQL Editor, run the following with the actual UUID and email:
   ```sql
   insert into public.admin_users (user_id, email)
   values ('REPLACE_WITH_AUTH_USER_UUID', 'admin@yourcompany.com')
   on conflict (user_id) do update set email = excluded.email;
   ```
4. In Vercel, make sure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` point to this same dedicated project, then redeploy after environment changes.
5. Sign in at `https://balatech.tech/admin/login`. Only accounts present in `public.admin_users` can access the dashboard.

Do not add users to `admin_users` unless they should have full content-management access. The SQL editor is the trusted admin provisioning path; the website has no public admin registration.

## Admin capabilities

- `/admin`: protected overview and counts.
- `/admin/projects`: create, edit, publish/unpublish, and delete portfolio projects.
- `/admin/services`: create, edit, publish/unpublish, and delete service entries.
- `/admin/media`: upload and manage website images, welcome/hero visuals, promotional posters, service/project photos, logo and service icon artwork. Uploads go directly to Cloudinary using a server-generated signature; media placement and metadata are stored in the `site_media` table.
- The `site_media` migration is `supabase/migrations/202610230002_site_media.sql`; apply it to the dedicated BalaTech Supabase project before using the media manager.
- Public homepage, Projects and Services pages read published CMS content. Initial portfolio/service entries are seeded into the database.
- Contact form sends submissions to the business inbox through Web3Forms. It does not store enquiries in the CMS database.

## Other routes

- `/` — company overview
- `/services` — published service catalogue
- `/projects` — published portfolio
- `/about` — company profile
- `/contact` — Web3Forms contact form
- `/privacy` — privacy information

Production: https://balatech.tech  
Repository: https://github.com/balatechitsolutions/BalaTech-Official-Website
