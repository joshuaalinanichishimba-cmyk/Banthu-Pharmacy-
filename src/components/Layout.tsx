import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Clock3, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { branches, categories, company } from '../data/company';
const nav = [
  ['Home','/'], ['About us','/about'], ['Products','/products'], ['Services','/services'], ['Institutional supply','/institutional-supply'], ['Our branches','/branches'], ['Contact','/contact']
] as const;
export function Layout({ children }: { children: React.ReactNode }) {
  const [open,setOpen]=useState(false);
  const loc=useLocation();
  useEffect(()=>{setOpen(false); window.scrollTo({top:0,behavior:'instant'});},[loc.pathname]);
  useEffect(()=>{
    if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const targets=[...document.querySelectorAll<HTMLElement>('#main > .page-hero, #main > .section, #main > .highlights, #main > .institutional-feature')];
    targets.forEach((target)=>target.classList.add('reveal-on-scroll'));
    const observer=new IntersectionObserver((entries)=>entries.forEach((entry)=>{
      if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}
    }),{threshold:.08,rootMargin:'0px 0px -36px 0px'});
    targets.forEach((target)=>observer.observe(target));
    return()=>observer.disconnect();
  },[loc.pathname]);
  useEffect(()=>{document.body.style.overflow=open?'hidden':'';return()=>{document.body.style.overflow=''};},[open]);
  return <div className="site-shell">
    <a className="skip-link" href="#main">Skip to main content</a>
    <div className="utility-bar" role="region" aria-label="Location and contact information"><div className="wrap utility-inner"><span className="utility-location"><MapPin size={13}/> Kitwe, Copperbelt Province, Zambia</span><div className="utility-details"><span><Clock3 size={13}/> Serving the community since 2021</span><a href={`tel:${company.institutionalPhoneLink}`}><Phone size={13}/>{company.institutionalPhone}</a></div></div></div>
    <header className="header"><div className="wrap header-inner"><Link className="brand" to="/" aria-label="Bantu Pharmacy Limited home"><img src={company.logo} alt="Bantu Pharmacy Limited"/></Link>
      <nav className="desktop-nav" aria-label="Main navigation">{nav.map(([label,path])=><NavLink className={({isActive})=>isActive?'active':''} to={path} key={path}>{label}</NavLink>)}</nav>
      <Link className="header-cta" to="/institutional-supply">Request a quote <ArrowUpRight size={16}/></Link>
      <button className="mobile-toggle" type="button" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(!open)}>{open?<X size={25}/>:<Menu size={25}/>}</button>
    </div></header>
    <nav className={`mobile-nav ${open?'is-open':''}`} id="mobile-navigation" aria-label="Mobile navigation" aria-hidden={!open}>{nav.map(([label,path])=><NavLink tabIndex={open?0:-1} key={path} to={path} onClick={()=>setOpen(false)}>{label}<ArrowUpRight size={16}/></NavLink>)}<Link tabIndex={open?0:-1} className="mobile-request" to="/institutional-supply" onClick={()=>setOpen(false)}>Request a quotation <ArrowRight size={17}/></Link></nav>
    <main id="main">{children}</main>
    <footer className="footer">
      <div className="wrap">
        <div className="footer-prelude">
          <div className="footer-prelude-copy">
            <span className="footer-eyebrow"><span aria-hidden="true" className="footer-eyebrow-dot"/> HERE FOR YOUR HEALTH</span>
            <h2>Let us help you <em>live better.</em></h2>
            <p>Have a question about our products or services? Our team is here to help.</p>
          </div>
          <Link className="footer-prelude-action" to="/contact">Get in touch <ArrowUpRight size={19} aria-hidden="true"/></Link>
        </div>
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-brand-lockup"><img src={company.logo} alt="Bantu Pharmacy Limited"/></div>
            <p>Healthcare products and professional pharmacy services, serving the people of Kitwe and institutions across Zambia.</p>
            <div className="footer-tagline">To Live Better<span aria-hidden="true">.</span></div>
          </div>
          <nav className="footer-links" aria-label="Footer explore">
            <h3>Explore</h3>
            <Link to="/about">About Bantu Pharmacy</Link><Link to="/products">Product categories</Link><Link to="/services">Pharmacy services</Link><Link to="/community">Community involvement</Link><Link to="/faq">Frequently asked questions</Link>
          </nav>
          <nav className="footer-links" aria-label="Footer business links">
            <h3>For organisations</h3>
            <Link to="/institutional-supply">Institutional supply</Link><Link to="/supplier-enquiries">Supplier enquiries</Link><Link to="/branches">Our branches</Link>
            <h3 className="footer-subhead">Our products</h3>
            {categories.map(category=><Link to={`/products?category=${category.id}`} key={category.id}>{category.name}</Link>)}
          </nav>
          <div className="footer-contact">
            <h3>Get in touch</h3>
            <div className="footer-contact-location"><MapPin size={18} aria-hidden="true"/><span>Kitwe, Copperbelt Province<br/>Zambia</span></div>
            <a href={`tel:${company.institutionalPhoneLink}`}><Phone size={18} aria-hidden="true"/><span>{company.institutionalPhone}</span></a>
            <a href={`mailto:${company.email}`}><Mail size={18} aria-hidden="true"/><span>{company.email}</span></a>
            <a href={`mailto:${company.smartCareEmail}`}><Mail size={18} aria-hidden="true"/><span>Smart Care<br/><small>{company.smartCareEmail}</small></span></a>
            <a href={company.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="footer-review-link">Find us on Google Maps <ArrowUpRight size={16}/></a><Link to="/contact" className="footer-contact-link">Contact our team <ArrowUpRight size={16} aria-hidden="true"/></Link>
          </div>
        </div>
        <div className="footer-locations">
          <span className="footer-locations-heading">OUR KITWE LOCATIONS</span>
          <div className="footer-locations-list">{branches.map(branch=><span key={branch.id}><span aria-hidden="true" className="footer-location-dot"/>{branch.name}</span>)}</div>
          <Link to="/branches" className="footer-locations-link">View branches <ArrowUpRight size={16} aria-hidden="true"/></Link>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Bantu Pharmacy Limited. All rights reserved.</span>
          <span><Link to="/privacy">Privacy information</Link><Link to="/terms">Terms of use</Link></span>
        </div>
      </div>
    </footer>
  </div>;
}
export function PageHero({eyebrow,title,description,image}: {eyebrow:string;title:string;description:string;image?:string}) {return <section className={`page-hero ${image?'page-hero-photo':''}`}><div className="wrap page-hero-content"><span className="eyebrow light">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>{image&&<div className="page-hero-image" style={{backgroundImage:`linear-gradient(90deg, #053e33 0%, rgba(5,62,51,.58) 58%, rgba(5,62,51,.16) 100%),url(${image})`}}/>}</section>}
export function SectionHead({label,title,description,action}: {label:string;title:string;description?:string;action?:{text:string;to:string}}) {return <div className="section-head"><div><span className="eyebrow">{label}</span><h2>{title}</h2>{description&&<p>{description}</p>}</div>{action&&<Link className="text-link" to={action.to}>{action.text}<ArrowUpRight size={18}/></Link>}</div>}
export function CTA({title,description,label,to}: {title:string;description:string;label:string;to:string}) {return <section className="section cta-section"><div className="wrap"><div className="cta-panel"><div><span className="eyebrow light">Here when you need us</span><h2>{title}</h2><p>{description}</p></div><Link className="button button-cream" to={to}>{label}<ArrowUpRight size={18}/></Link></div></div></section>}
export function IconArrow(){return <ArrowUpRight size={19} aria-hidden="true"/>}
