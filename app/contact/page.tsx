import type { Metadata } from 'next';
import Link from 'next/link';
import ContactForm from './contact-form';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact BalaTech IT Solutions about websites, e-commerce, hospital websites, and custom business software.',
};

export default function Contact() {
  return (
    <>
      <header className="wrap">
        <nav className="nav" aria-label="Main navigation">
          <Link className="brand" href="/" aria-label="BalaTech IT Solutions home">
            <span className="brand-mark">B</span><span>BalaTech<small>IT SOLUTIONS</small></span>
          </Link>
          <div className="navlinks">
            <Link href="/services">Services</Link><Link href="/projects">Projects</Link><Link href="/about">About</Link>
          </div>
          <Link className="btn" href="/contact">Let’s talk ↗</Link>
        </nav>
      </header>
      <main className="wrap">
        <section className="page-top">
          <span className="kicker">CONTACT</span>
          <h1>Let’s talk about<br /><span className="gradient">what you want to build.</span></h1>
          <p>Tell us a little about your business and what you want to achieve. We’ll use that as a starting point for the conversation.</p>
        </section>
        <section className="contact-image-section" aria-label="Let’s build something together">
          <div className="contact-image-frame"><img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=85" alt="A team working together on a project" loading="lazy"/><div className="contact-image-overlay"><span className="kicker">LET’S BUILD TOGETHER</span><p>Every good project starts with a clear conversation.</p></div></div>
        </section>
        <section className="section">
          <div className="contact-layout">
            <aside className="contact-card">
              <span className="kicker">GET IN TOUCH</span>
              <h2>Start with a conversation.</h2>
              <p className="section-intro">Share your goals, essential features, expected timeline, and any requirements you already know.</p>
              <p><strong>Email</strong><br /><a className="gradient" href="mailto:balatech1472@gmail.com">balatech1472@gmail.com</a></p>
              <div className="contact-divider" />
              <h3>How we can help</h3>
              <p>• Business and company websites</p>
              <p>• E-commerce and online stores</p>
              <p>• Hospital and clinic websites</p>
              <p>• Custom software and web applications</p>
              <p className="status">Submitting this form sends your enquiry through Web3Forms to our contact email. Please avoid including sensitive information.</p>
            </aside>
            <div className="contact-card">
              <span className="kicker">PROJECT BRIEF</span>
              <h2>Tell us about your project.</h2>
              <p className="section-intro">Fields marked * are required. We’ll use the information to respond to your enquiry.</p>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap footer-inner">
          <span>© {new Date().getFullYear()} BalaTech IT Solutions.</span>
          <div className="footer-links"><Link href="/privacy">Privacy</Link><Link href="/">Back to home ↑</Link></div>
        </div>
      </footer>
    </>
  );
}
