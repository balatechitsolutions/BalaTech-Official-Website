import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How BalaTech IT Solutions handles information submitted through this website.',
};

export default function Privacy() {
  return (
    <>
      <header className="wrap">
        <nav className="nav" aria-label="Main navigation">
          <Link className="brand" href="/"><span className="brand-mark">B</span><span>BalaTech<small>IT SOLUTIONS</small></span></Link>
          <div className="navlinks"><Link href="/services">Services</Link><Link href="/projects">Projects</Link><Link href="/about">About</Link></div>
          <Link className="btn" href="/contact">Contact</Link>
        </nav>
      </header>
      <main className="wrap">
        <section className="page-top">
          <span className="kicker">LEGAL</span>
          <h1>Privacy <span className="gradient">policy.</span></h1>
          <p>Last updated: 23 October 2026</p>
        </section>
        <section className="section">
          <article className="tile policy-copy">
            <h2>Information you provide</h2>
            <p>If you submit the contact form, we receive the information you choose to provide, such as your name, email address, business name, service interest, budget range, and project message. You can also contact us directly by email.</p>
            <h2>How we use it</h2>
            <p>We use enquiry information to respond to your request, discuss a potential project, and provide relevant follow-up. Please do not submit passwords, payment card details, medical information, or other sensitive personal information through this website.</p>
            <h2>Contact form provider</h2>
            <p>The online contact form is processed by Web3Forms, which forwards submissions to our contact email and may process or retain submission data under its own terms and privacy policy. Please review the <a href="https://web3forms.com/privacy" target="_blank" rel="noreferrer">Web3Forms privacy information</a> for details about its handling of data.</p>
            <h2>Hosting and technical data</h2>
            <p>This website is hosted using Vercel. The hosting provider may process technical request information as needed to deliver, secure, and maintain the website, subject to its own policies.</p>
            <h2>Sharing and retention</h2>
            <p>We do not sell the personal information you submit through the contact form. Information may be handled by service providers involved in delivering this website and contact service. Retention may depend on the service provider and the time needed to respond to and manage an enquiry.</p>
            <h2>Your questions or requests</h2>
            <p>For questions about an enquiry you submitted or a privacy request, contact <a href="mailto:balatech1472@gmail.com">balatech1472@gmail.com</a>.</p>
          </article>
        </section>
      </main>
      <footer className="footer"><div className="wrap footer-inner"><span>© {new Date().getFullYear()} BalaTech IT Solutions.</span><Link href="/">Back to home ↑</Link></div></footer>
    </>
  );
}
