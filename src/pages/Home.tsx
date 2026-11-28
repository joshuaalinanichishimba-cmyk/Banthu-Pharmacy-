import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, HeartPulse, Mail, MapPin, MessageCircle, Phone, ShieldCheck, Stethoscope, Truck, UsersRound } from 'lucide-react';
import { branches, categories, company } from '../data/company';
import { CTA, IconArrow, SectionHead } from '../components/Layout';

export default function Home() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('.story-content, .story-images, .services-photo, .services-info, .smartcare-brand, .smartcare-contact, .institutional-copy, .institutional-image, .home-locations, .categories-section .section-head');
    document.body.classList.add('home-motion');
    targets.forEach(element => element.classList.add('motion-target'));
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach(element => element.classList.add('motion-visible'));
      return () => document.body.classList.remove('home-motion');
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('motion-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px 60px 0px' });
    targets.forEach(element => observer.observe(element));
    return () => { observer.disconnect(); document.body.classList.remove('home-motion'); };
  }, []);
  return <>
    <section className="hero canva-hero">
      <div className="canva-hero-layout">
        <div className="canva-hero-copy">
          <span className="hero-kicker"><span className="kicker-dash" /> BANTU PHARMACY LIMITED · KITWE</span>
          <h1>Your health.<br /><em>Our everyday</em><br /> commitment.</h1>
          <p>Genuine healthcare products, professional pharmacy services and practical support for individuals, families and institutions.</p>
          <div className="hero-actions">
            <Link className="button button-cream" to="/products">Explore our services <ArrowUpRight size={18} /></Link>
            <Link className="button button-ghost" to="/branches"><MapPin size={18} />Find a branch</Link>
          </div>
          <div className="hero-footnote"><span className="hero-footnote-line" /> Trying Our Best to Make Your Lives Better.</div>
          <div className="canva-home-identifier"><i /> ESTABLISHED IN KITWE · 2021</div>
        </div>
        <div className="canva-hero-visual">
          <img src="/images/branch-wide.webp" alt="Authentic Bantu Pharmacy storefront photographed in Kitwe, Zambia" fetchPriority="high" />
          <div className="hero-photo-inset" aria-hidden="true"><img src="/images/branch-detail.webp" alt="" loading="eager" /></div>
          <span className="hero-corner-label">HERE FOR YOUR HEALTH</span>
          <div className="canva-image-stamp">BANTU PHARMACY<strong>Care where you are.</strong></div>
          <span className="canva-photo-caption">Our pharmacy · Kitwe</span>
        </div>
      </div>
    </section>

    <div className="highlights"><div className="wrap highlights-inner">
      <div className="highlight"><HeartPulse size={23} /><span><b>Quality healthcare</b><small>For individuals and families</small></span></div>
      <div className="highlight"><ShieldCheck size={23} /><span><b>Professional pharmacy team</b><small>Practical advice and support</small></span></div>
      <div className="highlight"><Truck size={23} /><span><b>Institutional supply</b><small>Supporting organisations</small></span></div>
    </div></div>

    <section className="section categories-section"><div className="wrap">
      <SectionHead label="WHAT WE OFFER" title="Care for every part of life." description="From everyday pharmacy needs to specialised supplies, explore the areas in which we serve our community." action={{ text: 'View all products', to: '/products' }} />
      <div className="category-grid">{categories.map((category, index) => <Link to={`/products?category=${category.id}`} className={`category-tile category-${index + 1}`} key={category.id}>
        <span className="category-index">{category.num} / PRODUCTS</span>
        <div className="category-icon">{index === 0 ? <HeartPulse size={33} strokeWidth={1.4} /> : index === 1 ? <Stethoscope size={33} strokeWidth={1.4} /> : index === 2 ? <UsersRound size={33} strokeWidth={1.4} /> : <Truck size={33} strokeWidth={1.4} />}</div>
        <div className="category-bottom"><h3>{category.name}</h3><p>{category.short}</p></div>
        <span className="category-arrow"><IconArrow /></span>
      </Link>)}</div>
      <p className="under-note">Product availability varies. Please enquire about specific items before visiting.</p>
    </div></section>

    <section className="section story-section"><div className="wrap story-grid">
      <div className="story-images"><img className="story-primary" src="/images/branch-wide.webp" alt="Bantu Pharmacy storefront in Kitwe" loading="lazy" /><div className="story-image-caption">A familiar place for healthcare in Kitwe.</div><div className="story-outline">EST. <strong>2021</strong></div></div>
      <div className="story-content"><span className="eyebrow">OUR STORY</span><h2>Rooted in Kitwe.<br /><em>Committed to better health.</em></h2><p className="lead">Bantu Pharmacy Limited was established in 2021 with a clear purpose: make reliable and affordable pharmaceutical care accessible to our community.</p><p>Today, we serve walk-in customers and institutions through pharmacy services, healthcare products, importing and supply.</p><div className="story-stats"><div><strong>2021</strong><span>Established in Kitwe</span></div><div><strong>03</strong><span>Locations listed in our company profile</span></div></div><Link className="button button-green" to="/about">Discover our story<ArrowUpRight size={17} /></Link></div>
    </div></section>

    <section className="section services-showcase"><div className="wrap">
      <SectionHead label="PHARMACY SERVICES" title="People first. Always." description="Our pharmacy professionals help customers understand their medication and make informed decisions about healthcare products." />
      <div className="services-split"><div className="services-photo"><img src="/images/branch-entry.webp" alt="Entrance to Bantu Pharmacy with product and pharmacy signage" loading="lazy" /><span>Visit us in Kitwe</span></div><div className="services-info">
        <div className="service-item"><span>01</span><div><h3>Prescription dispensing</h3><p>Prescription medicines and support from our pharmacy professionals on medicine use according to a prescription.</p></div></div>
        <div className="service-item"><span>02</span><div><h3>Over-the-counter products</h3><p>Enquire about everyday healthcare needs and the product options available at our branches.</p></div></div>
        <div className="service-item"><span>03</span><div><h3>Professional guidance</h3><p>Our pharmacists and pharmacy technicians offer practical assistance with the products we supply.</p></div></div>
        <Link className="text-link" to="/services">Explore pharmacy services<ArrowUpRight size={18} /></Link>
      </div></div>
    </div></section>

    <section className="smartcare-feature"><div className="smartcare-backdrop" aria-hidden="true" /><div className="wrap smartcare-layout">
      <div className="smartcare-brand"><span className="smartcare-overline"><MessageCircle size={15} /> A MORE CONVENIENT WAY TO CONNECT</span><h2>Smart Care<br /><em>by Bantu Pharmacy.</em></h2><p>Quick, efficient and convenient access to the pharmacy team. Call or email to ask about products or services.</p><div className="smartcare-specialties"><span>MEDICINES</span><i /><span>COSMETICS</span><i /><span>AGRO-VETERINARY</span></div></div>
      <div className="smartcare-contact"><span className="eyebrow">SMART CARE SERVICE</span><h3>Good care starts with a conversation.</h3><p>For prescription medicines, please have your prescription ready when you contact the team.</p><div className="smartcare-actions">
        {company.smartCarePhones.map((phone, index) => <a className="smartcare-phone" key={phone} href={`tel:${company.smartCarePhoneLinks[index]}`}><Phone size={19} /><span><small>CALL SMART CARE</small><strong>{phone}</strong></span><ArrowUpRight size={17} /></a>)}
        <a className="smartcare-email" href={`mailto:${company.smartCareEmail}`}><Mail size={18} />Email Smart Care<ArrowUpRight size={16} /></a>
      </div></div>
    </div></section>

    <section className="institutional-feature"><div className="wrap institutional-inner"><div className="institutional-copy"><span className="eyebrow light">FOR ORGANISATIONS</span><h2>Your partner in<br /><em>healthcare supply.</em></h2><p>We welcome enquiries from hospitals, clinics, NGOs, businesses and public or private institutions seeking pharmaceutical and related products.</p><div className="institutional-actions"><Link className="button button-cream" to="/institutional-supply">Request a quotation<ArrowUpRight size={17} /></Link><Link to="/supplier-enquiries" className="institutional-secondary">Supplier enquiries<ArrowRight size={17} /></Link></div></div><div className="institutional-image"><img src="/images/store-exterior.webp" alt="Bantu Pharmacy shopfront and product signage in Kitwe" loading="lazy" /><div className="institutional-image-label">RETAIL · IMPORTING · INSTITUTIONAL SUPPLY</div></div></div></section>

    <section className="section locations-section"><div className="wrap"><SectionHead label="FIND US" title="We're part of your community." description="Visit Bantu Pharmacy in Kitwe. Explore addresses and available opening information before setting off." action={{ text: 'All branch information', to: '/branches' }} /><div className="home-locations"><img src="/images/branch-front.webp" alt="Bantu Pharmacy storefront on Zambia Way in Kitwe" loading="lazy" /><div className="location-panel"><span className="eyebrow">OUR LOCATIONS</span><h3>Find a branch near you.</h3>{branches.map(branch => <Link key={branch.id} to={`/branches#${branch.id}`} className="location-row"><span><strong>{branch.name}</strong><small>{branch.id === 'shop-20' ? 'Edinburgh, Obote Avenue' : 'Zambia Way, near the Post Office'}</small></span><ArrowUpRight size={18} /></Link>)}<Link className="text-link" to="/branches">View directions and hours<ArrowRight size={17} /></Link></div></div></div></section>
    <CTA title="Your wellbeing matters to us." description="Have a question about pharmacy services, product availability or business supply? Our team is here to help." label="Contact Bantu Pharmacy" to="/contact" />
  </>;
}
