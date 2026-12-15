import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Menu, MessageCircle, Navigation, Phone, Search, X } from 'lucide-react';
import { branches, company, primaryBranch } from '../data/company';
import { directionsUrl } from '../utils/links';
import { SiteSearch } from './SiteSearch';
import { BranchStatus } from './BranchStatus';

const nav = [
  ['About', '/about'], ['Products', '/products'], ['Services', '/services'], ['Smart Care', '/smart-care'],
  ['Institutions', '/institutional-supply'], ['Branches', '/branches'], ['Contact', '/contact'],
] as const;
const LOGO = '/images/branding/bantu-logo-440.webp';

export function Layout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useLocation();
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    setMenuOpen(false);
    if (hash) { const t = window.setTimeout(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView(), 80); return () => window.clearTimeout(t); }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const typing = target.closest('input, textarea, select, [contenteditable="true"]');
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) { e.preventDefault(); setSearchOpen(true); }
      if (e.key === 'Escape' && menuOpen) { setMenuOpen(false); menuButton.current?.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => { if (menuOpen) closeButton.current?.focus(); }, [menuOpen]);
  useEffect(() => { document.body.style.overflow = menuOpen ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [menuOpen]);

  return <>
    <a className="skip-link" href="#main">Skip to main content</a>
    <aside className="utility-bar" aria-label="Slogan, opening status and Smart Care number">
      <div className="wrap utility-inner">
        <span className="utility-slogan">To Live Better<b aria-hidden="true">.</b><span className="utility-place utility-hide-sm">Kitwe, Zambia · since {company.established}</span></span>
        <div className="utility-links">
          <span className="utility-hide-sm"><BranchStatus branch={primaryBranch} compact prefix={`${primaryBranch.name}:`} /></span>
          <a href={`tel:${company.smartCarePhoneLinks[0]}`}><Phone size={14} aria-hidden="true" /><span className="utility-hide-sm">Smart Care</span> {company.smartCarePhones[0]}</a>
        </div>
      </div>
    </aside>
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="wrap header-inner">
        <Link className="brand" to="/" aria-label="Bantu Pharmacy Limited, home"><img src={LOGO} alt="Bantu Pharmacy" width={94} height={54} /></Link>
        <nav className="desktop-nav" aria-label="Main">
          {nav.map(([label, to]) => <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'active' : '')}>{label}</NavLink>)}
        </nav>
        <div className="header-tools">
          <button type="button" className="search-trigger" onClick={() => setSearchOpen(true)} aria-label="Search the website" aria-haspopup="dialog" aria-keyshortcuts="Control+K /">
            <Search size={18} aria-hidden="true" /><span className="label">Search</span><kbd className="utility-hide-sm" aria-hidden="true">/</kbd>
          </button>
          <Link className="btn btn-red btn-sm header-cta" to="/institutional-supply">Request a quote</Link>
          <button ref={menuButton} type="button" className="icon-btn menu-toggle" aria-label="Open menu" aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(true)}><Menu size={22} /></button>
        </div>
      </div>
      <span className="brand-rule" aria-hidden="true" />
    </header>

    <div id="mobile-menu" className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} role="dialog" aria-modal="true" aria-label="Menu" hidden={!menuOpen} >
      <div className="mobile-menu-top">
        <img src={LOGO} alt="" width={84} height={48} />
        <button ref={closeButton} type="button" className="icon-btn" aria-label="Close menu" onClick={() => { closeMenu(); menuButton.current?.focus(); }}><X size={22} /></button>
      </div>
      <nav aria-label="Mobile">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>Home <ArrowUpRight size={18} aria-hidden="true" /></NavLink>
        {nav.map(([label, to]) => <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'active' : '')}>{label} <ArrowUpRight size={18} aria-hidden="true" /></NavLink>)}
        <NavLink to="/faq">Questions <ArrowUpRight size={18} aria-hidden="true" /></NavLink>
      </nav>
      <div className="mobile-menu-contact">
        <span className="slogan">To Live Better<b aria-hidden="true">.</b></span>
        <BranchStatus branch={primaryBranch} compact prefix={`${primaryBranch.name}:`} />
        <a className="btn" href={`tel:${company.smartCarePhoneLinks[0]}`}><Phone size={18} aria-hidden="true" />Call Smart Care</a>
        <Link className="btn btn-outline" to="/institutional-supply" onClick={closeMenu}>Request a quotation</Link>
      </div>
    </div>

    <SiteSearch open={searchOpen} onClose={() => setSearchOpen(false)} />

    <main id="main" tabIndex={-1}>{children}</main>

    <footer className="footer">
      <div className="wrap footer-main">
        <div className="footer-brand">
          <Link to="/" className="footer-logo" aria-label="Bantu Pharmacy Limited, home"><img src={LOGO} alt="Bantu Pharmacy" width={98} height={56} loading="lazy" /></Link>
          {pathname !== '/' && <p className="footer-slogan">To Live Better<b aria-hidden="true">.</b></p>}
          <p>Retail pharmacy, importing and healthcare supply for individuals, families and institutions. Kitwe, Copperbelt Province, Zambia, since {company.established}.</p>
        </div>
        <nav aria-label="Footer: explore">
          <h2>Explore</h2>
          <Link to="/about">About us</Link><Link to="/products">Product categories</Link><Link to="/services">Pharmacy services</Link><Link to="/smart-care">Smart Care</Link><Link to="/community">Community</Link><Link to="/faq">Questions</Link>
        </nav>
        <nav aria-label="Footer: organisations and branches">
          <h2>Organisations</h2>
          <Link to="/institutional-supply">Institutional supply</Link><Link to="/supplier-enquiries">Supplier enquiries</Link>
          <h2 className="footer-subhead">Branches</h2>
          {branches.map((b) => <Link key={b.id} to={`/branches#${b.id}`}>{b.name}, {b.id === 'shop-20' ? 'Obote Avenue' : 'Zambia Way'}</Link>)}
        </nav>
        <div className="footer-contact">
          <h2>Contact</h2>
          <a href={`tel:${company.institutionalPhoneLink}`}><Phone size={16} aria-hidden="true" />{company.institutionalPhone}<span className="visually-hidden"> (business enquiries)</span></a>
          <a href={`tel:${company.smartCarePhoneLinks[0]}`}><MessageCircle size={16} aria-hidden="true" />Smart Care {company.smartCarePhones[0]}</a>
          <a href={`mailto:${company.email}`}><Mail size={16} aria-hidden="true" />{company.email}</a>
          <p><MapPin size={16} aria-hidden="true" />Zambia Way and Obote Avenue, Kitwe</p>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} {company.name}. All rights reserved.</span>
        <nav aria-label="Legal"><Link to="/privacy">Privacy</Link><Link to="/terms">Terms of use</Link></nav>
      </div>
    </footer>

    <nav className="action-bar" aria-label="Quick contact">
      {primaryBranch.phoneLink && <a href={`tel:${primaryBranch.phoneLink}`}><Phone size={20} aria-hidden="true" />Call pharmacy</a>}
      <a href={directionsUrl(primaryBranch)} target="_blank" rel="noopener noreferrer"><Navigation size={20} aria-hidden="true" />Directions<span className="visually-hidden"> (opens Google Maps)</span></a>
      <Link to="/smart-care"><MessageCircle size={20} aria-hidden="true" />Smart Care</Link>
    </nav>
  </>;
}
