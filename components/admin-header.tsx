import Link from 'next/link';

export default function AdminHeader({ email }: { email: string }) {
  return (
    <header className="admin-header">
      <Link className="brand" href="/admin" aria-label="BalaTech admin dashboard">
        <span className="brand-mark">B</span><span>BalaTech<small>ADMIN CONSOLE</small></span>
      </Link>
      <nav className="admin-nav" aria-label="Admin navigation">
        <Link href="/admin">Overview</Link>
        <Link href="/admin/projects">Projects</Link>
        <Link href="/admin/services">Services</Link>
      </nav>
      <span className="admin-email" title={email}>{email}</span>
    </header>
  );
}
