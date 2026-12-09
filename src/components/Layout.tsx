import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { branches, categories, company } from '../data/company';
import { srcSetFor } from '../lib/asset';

const nav = [
  ['Home', '/'], ['About us', '/about'], ['Products', '/products'], ['Services', '/services'],
  ['Institutional supply', '/institutional-supply'], ['Our branches', '/branches'], ['Contact', '/contact'],
] as const;

/** Adds a restrained fade-up to sections as they enter the viewport. Content is visible without JS. */
function useReveal(pathname: string) {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = [...document.querySelectorAll<HTMLElement>('#main [data-reveal]')];
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    targets.forEach((target) => {
      // Only animate what starts below the fold, so nothing visible on load is hidden.
      if (target.getBoundingClientRect().top > window.innerHeight) { target.classList.add('reveal'); observer.observe(target); }
    });
    return () => observer.disconnect();
  }, [pathname]);
}

export function Layout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    if (open) window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open]);
  useReveal(pathname);

  return <div className="site-shell">
    <a className="skip-link" href="#main">Skip to main content</a>
    <div className="utility-bar">
      <div className="wrap utility-inner">
        <span><MapPin size={13} aria-hidden="true" /> Kitwe, Copperbelt Province, Zambia</span>
        <span className="utility-right">
          <span className="utility-since">Serving Kitwe since {company.established}</span>
          <a href={`tel:${company.institutionalPhoneLink}`}><Phone size={13} aria-hidden="true" />{company.institutionalPhone}</a>
        </span>
      </div>
    </div>
    <header className="header">
      <div className="wrap header-inner">
        <Link className="brand" to="/" aria-label="Bantu Pharmacy Limited, home"><img src={company.logoSmall} alt="Bantu Pharmacy" width="360" height="210" /></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(([label, path]) => <NavLink end={path === '/'} to={path} key={path}>{label}</NavLink>)}
        </nav>
        <Link className="header-cta" to="/institutional-supply">Request a quote</Link>
        <button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      <nav className={`mobile-nav ${open ? 'is-open' : ''}`} id="mobile-navigation" aria-label="Mobile navigation" hidden={!open}>
        {nav.map(([label, path]) => <NavLink end={path === '/'} key={path} to={path} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={17} aria-hidden="true" /></NavLink>)}
        <div className="mobile-nav-foot">
          <Link className="button button-solid full" to="/institutional-supply" onClick={() => setOpen(false)}>Request a quotation</Link>
          <a className="button button-line full" href={`tel:${company.institutionalPhoneLink}`}><Phone size={17} aria-hidden="true" /> {company.institutionalPhone}</a>
        </div>
      </nav>
    </header>

    <main id="main" tabIndex={-1}>{children}</main>

    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <span className="footer-logo"><img src={company.logoSmall} alt="Bantu Pharmacy" width="360" height="210" loading="lazy" /></span>
          <p>Pharmaceutical, cosmetic and agro-veterinary products with professional pharmacy service, serving Kitwe and institutions across Zambia since {company.established}.</p>
          <p className="footer-tagline">To Live Better.</p>
        </div>
        <nav className="footer-col" aria-label="Company">
          <h2>Company</h2>
          <Link to="/about">About us</Link><Link to="/services">Pharmacy services</Link><Link to="/community">Community</Link><Link to="/faq">FAQ</Link><Link to="/branches">Our branches</Link>
        </nav>
        <nav className="footer-col" aria-label="Products and business">
          <h2>Products</h2>
          {categories.map((c) => <Link to={`/products?category=${c.id}`} key={c.id}>{c.name}</Link>)}
          <h2 className="footer-sub">Business</h2>
          <Link to="/institutional-supply">Institutional supply</Link><Link to="/supplier-enquiries">Supplier enquiries</Link>
        </nav>
        <div className="footer-col footer-contact">
          <h2>Contact</h2>
          <a href={`tel:${company.institutionalPhoneLink}`}><Phone size={16} aria-hidden="true" />{company.institutionalPhone}</a>
          <a href={`mailto:${company.email}`}><Mail size={16} aria-hidden="true" />{company.email}</a>
          <p><MapPin size={16} aria-hidden="true" /><span>{branches.map((b) => b.name).join(' · ')}<br />Kitwe, Zambia</span></p>
          <a className="footer-google" href={company.google.writeReviewUrl} target="_blank" rel="noopener noreferrer">Review us on Google <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} Bantu Pharmacy Limited. All rights reserved.</span>
        <span className="footer-legal"><Link to="/privacy">Privacy</Link><Link to="/terms">Terms of use</Link></span>
      </div>
    </footer>
  </div>;
}

export function PageHero({ eyebrow, title, description, image, imageAlt = '' }: { eyebrow: string; title: string; description: string; image?: string; imageAlt?: string }) {
  return <section className={`page-hero ${image ? 'has-image' : ''}`}>
    <div className="wrap page-hero-grid">
      <div className="page-hero-copy">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {image && <figure className="page-hero-figure"><img src={image} srcSet={srcSetFor(image)} sizes="(max-width: 860px) calc(100vw - 40px), 480px" alt={imageAlt} fetchPriority="high" /></figure>}
    </div>
  </section>;
}

export function SectionHead({ label, title, description, action }: { label: string; title: string; description?: string; action?: { text: string; to: string } }) {
  return <div className="section-head" data-reveal>
    <div>
      <span className="eyebrow">{label}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
    {action && <Link className="text-link" to={action.to}>{action.text}<ArrowUpRight size={17} aria-hidden="true" /></Link>}
  </div>;
}

export function CTA({ title, description, label, to }: { title: string; description: string; label: string; to: string }) {
  return <section className="cta-band">
    <div className="wrap cta-inner" data-reveal>
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <Link className="button button-light" to={to}>{label}<ArrowUpRight size={18} aria-hidden="true" /></Link>
    </div>
  </section>;
}

export function IconArrow() { return <ArrowUpRight size={19} aria-hidden="true" />; }
