import Link from 'next/link';
import { signOutAdmin } from '@/app/admin/actions';

export default function AdminHeader({ email }: { email: string }) {
  return (
    <header className="admin-header">
      <Link className="brand admin-brand" href="/admin" aria-label="BalaTech admin dashboard">
        <span className="brand-mark">B</span>
        <span>BalaTech<small>ADMIN CONSOLE</small></span>
      </Link>
      <nav className="admin-nav" aria-label="Admin navigation">
        <Link href="/admin">Overview</Link>
        <Link href="/admin/projects">Projects</Link>
        <Link href="/admin/services">Services</Link>
        <Link href="/admin/media">Media library</Link>
      </nav>
      <div className="admin-account">
        <span className="admin-email" title={email}>{email}</span>
        <form action={signOutAdmin}>
          <button className="admin-signout" type="submit">Sign out</button>
        </form>
      </div>
    </header>
  );
}
