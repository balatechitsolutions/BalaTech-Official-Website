import type { Metadata } from 'next';
import Link from 'next/link';
import { loginAdmin } from './actions';
export const metadata: Metadata = { title: 'Admin Login', robots: { index: false, follow: false } };
const messages: Record<string,string> = { invalid:'Email or password is incorrect.', login:'Please sign in to continue.', 'not-admin':'This account is not approved for website administration.', 'signed-out':'You have signed out.' };
export default async function AdminLogin({searchParams}:{searchParams:Promise<{error?:string;notice?:string}>}) {
 const {error,notice}=await searchParams; const message=error?messages[error]:notice?messages[notice]:'';
 return <main className="wrap admin-wrap admin-login-wrap"><header className="nav"><Link className="brand" href="/"><span className="brand-mark">B</span><span>BalaTech<small>IT SOLUTIONS</small></span></Link><Link className="btn" href="/">Back to website</Link></header><section className="admin-login-card"><span className="kicker">RESTRICTED ACCESS</span><h1>Welcome <span className="gradient">back.</span></h1><p className="section-intro">Sign in with your authorized BalaTech administrator account.</p>{message&&<p className={`admin-alert ${error?'error':'success'}`} role="alert">{message}</p>}<form action={loginAdmin} className="admin-form"><label>Email address<input name="email" type="email" autoComplete="username" required maxLength={254} placeholder="admin@yourcompany.com"/></label><label>Password<input name="password" type="password" autoComplete="current-password" required maxLength={256}/></label><button className="btn primary" type="submit">Sign in to admin ↗</button></form><p className="status">No public sign-up is available. Only users explicitly added to the admin allowlist can sign in.</p></section></main>;
}
