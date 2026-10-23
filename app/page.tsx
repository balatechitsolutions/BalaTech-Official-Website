import Link from 'next/link';

const services = [
  { icon: '✳', title: 'Website Design & Development', body: 'Fast, responsive websites that make your business credible and help customers take action.' },
  { icon: '▧', title: 'E-commerce Solutions', body: 'Online storefronts, product catalogs, order workflows, and practical retail tools.' },
  { icon: '⌘', title: 'Custom Business Software', body: 'Purpose-built dashboards and business applications for everyday operations.' },
  { icon: '↗', title: 'Web Applications & APIs', body: 'Maintainable applications and integrations shaped around your workflows.' },
  { icon: '▤', title: 'Hospital & Service Websites', body: 'Clear service pages, team profiles, enquiries, and appointment-ready experiences.' },
  { icon: '◈', title: 'Maintenance & Support', body: 'Ongoing improvements, issue resolution, and deployment support.' },
];

const steps = [
  { number: '01', title: 'Understand', body: 'We start with your goals, audience, and current workflow.' },
  { number: '02', title: 'Design & build', body: 'We shape a clear experience and develop it in practical milestones.' },
  { number: '03', title: 'Launch & improve', body: 'We test, deploy, and help you keep improving after launch.' },
];

export default function Home() {
  return (
    <>
      <header className="wrap">
        <nav className="nav">
          <Link className="brand" href="/">
            <span className="brand-mark">B</span>
            <span>BalaTech<small>IT SOLUTIONS</small></span>
          </Link>
          <div className="navlinks">
            <Link href="/services">Services</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/about">About</Link>
          </div>
          <Link className="btn nav-cta" href="/contact">Let’s talk ↗</Link>
        </nav>
      </header>
      <main>
        <section className="hero">
          <div className="wrap">
            <span className="eyebrow"><i className="dot" /> DIGITAL SOLUTIONS FOR GROWING BUSINESSES</span>
            <h1>Turn your next idea into <span className="gradient">something real.</span></h1>
            <p>BalaTech IT Solutions designs and builds modern websites, e-commerce experiences, and business software that help businesses work smarter and grow with confidence.</p>
            <div className="actions">
              <Link className="btn primary" href="/contact">Discuss your project ↗</Link>
              <Link className="btn" href="/services">Explore our services →</Link>
            </div>
            <div className="hero-meta">
              <span>Built around your business</span>
              <span>Responsive by design</span>
              <span>Support beyond launch</span>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="kicker">WHAT WE DO</span>
                <h2>Technology that works<br />as hard as you do.</h2>
              </div>
              <p className="section-intro">From your first business website to custom digital systems, we focus on useful solutions, thoughtful design, and a dependable foundation.</p>
            </div>
            <div className="grid">
              {services.map((service) => (
                <article className="tile" key={service.title}>
                  <div className="tile-icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.body}</p>
                  <Link className="arrow" href="/services">Explore service ↗</Link>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="kicker">A CLEAR PROCESS</span>
                <h2>From first conversation<br />to a confident launch.</h2>
              </div>
            </div>
            <div className="grid">
              {steps.map((step) => (
                <article className="tile" key={step.number}>
                  <span className="kicker">STEP {step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            <div className="band">
              <div>
                <span className="kicker">HAVE A PROJECT IN MIND?</span>
                <h2>Let’s build something valuable for your business.</h2>
                <p>Tell us what you are trying to achieve. We’ll help you identify a practical next step.</p>
              </div>
              <Link className="btn primary" href="/contact">Start a conversation ↗</Link>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap footer-inner">
          <span>© {new Date().getFullYear()} BalaTech IT Solutions.</span>
          <div className="footer-links">
            <Link href="/services">Services</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy">Privacy</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
