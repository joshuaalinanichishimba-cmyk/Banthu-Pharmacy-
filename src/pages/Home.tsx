import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ClipboardList, Droplet, HeartPulse, Info, Mail, MapPin, MessageCircle, Navigation, PawPrint, Phone, Search, Stethoscope } from 'lucide-react';
import { branches, categories, company, primaryBranch, services, smartCare } from '../data/company';
import { directionsUrl } from '../utils/links';
import { Eyebrow, Photo, SectionHead, Slogan, useReveal, BreakableEmail } from '../components/ui';
import { BranchStatus } from '../components/BranchStatus';
import { GoogleRating, Stars, useGoogleRating } from '../components/GoogleRating';
import { googleLinks } from '../data/google';
import { EnquiryComposer } from '../components/EnquiryComposer';

const categoryIcon = [HeartPulse, Stethoscope, Droplet, PawPrint];

export default function Home() {
  useReveal('home');
  const rating = useGoogleRating();
  const [enquiry, setEnquiry] = useState(false);
  return <>
    {/* Hero: the official slogan is the dominant heading; the company name opens the h1 for clarity and SEO. */}
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title"><span className="hero-company">Bantu Pharmacy Limited</span><span className="slogan"><span className="w">To</span> <span className="w">Live</span><br /><span className="w">Better<span className="slogan-stop" aria-hidden="true">.</span></span></span></h1>
          <p className="hero-sub">Quality healthcare, professional pharmaceutical services and trusted support for individuals, families and institutions.</p>
          <div className="btn-row">
            <Link className="btn" to="/branches"><MapPin size={18} aria-hidden="true" />Find a branch</Link>
            <a className="btn btn-outline" href={`tel:${company.smartCarePhoneLinks[0]}`}><Phone size={18} aria-hidden="true" />Call Smart Care</a>
          </div>
          <div className="hero-meta">
            <BranchStatus branch={primaryBranch} compact prefix={`${primaryBranch.name}, Zambia Way:`} />
            {rating && <a href={googleLinks.reviews} target="_blank" rel="noopener noreferrer"><Stars value={rating.rating} size={15} /><span>{rating.rating.toFixed(1)} on Google · {rating.count} reviews</span><span className="visually-hidden"> (opens Google reviews)</span></a>}
            <span>Kitwe, Zambia · since {company.established}</span>
          </div>
        </div>
        <div className="hero-visual">
          <Photo name="branch-wide" alt="Bantu Pharmacy storefront in Kitwe, with pharmaceutical, cosmetics and agro-veterinary signage" caption="Bantu Pharmacy, Kitwe" framed priority sizes="(min-width: 1000px) 50vw, 100vw" width={825} height={577} />
        </div>
      </div>
    </section>

    {/* Quick actions: the four most common visitor goals, one tap each. */}
    <section className="quick-actions" aria-label="Quick actions">
      <div className="wrap quick-grid">
        <Link className="quick" to="/branches"><span className="q-icon"><MapPin size={21} aria-hidden="true" /></span><strong>Find a branch</strong><span>Addresses, hours and directions</span><ArrowUpRight className="q-arrow" size={19} aria-hidden="true" /></Link>
        <Link className="quick" to="/smart-care"><span className="q-icon"><MessageCircle size={21} aria-hidden="true" /></span><strong>Smart Care</strong><span>Call or email the pharmacy team</span><ArrowUpRight className="q-arrow" size={19} aria-hidden="true" /></Link>
        <button type="button" className="quick quick-button" onClick={() => setEnquiry(true)}><span className="q-icon"><Search size={21} aria-hidden="true" /></span><strong>Ask about a product</strong><span>Prepare an enquiry in a minute</span><ArrowUpRight className="q-arrow" size={19} aria-hidden="true" /></button>
        <Link className="quick" to="/institutional-supply"><span className="q-icon"><ClipboardList size={21} aria-hidden="true" /></span><strong>Request a quotation</strong><span>For hospitals, clinics and institutions</span><ArrowUpRight className="q-arrow" size={19} aria-hidden="true" /></Link>
      </div>
    </section>

    {/* What the slogan means, demonstrated through existing services only. */}
    <section className="section" aria-labelledby="meaning-title">
      <div className="wrap meaning-grid">
        <div className="meaning-statement" data-reveal>
          <Eyebrow>Our promise</Eyebrow>
          <h2 id="meaning-title">What <em>To Live Better</em> means to us.</h2>
          <p className="lead">Since {company.established}, Bantu Pharmacy Limited has worked to make reliable and affordable pharmaceutical care accessible to our community, and to support the institutions that care for it.</p>
          <blockquote className="meaning-quote">{company.secondaryLine}<cite>Bantu Pharmacy Limited</cite></blockquote>
        </div>
        <ol className="pillars" data-reveal>
          <li className="pillar"><b>01</b><h3>Care <span>close to home.</span></h3><p>Three locations listed in Kitwe: on Zambia Way near the Post Office, and on Obote Avenue at the Edinburgh.</p><Link className="link-arrow" to="/branches">Our branches<ArrowUpRight size={16} aria-hidden="true" /></Link></li>
          <li className="pillar"><b>02</b><h3>Guidance <span>you can trust.</span></h3><p>Pharmacists and pharmacy technicians help customers understand their medicines and the products we supply.</p><Link className="link-arrow" to="/services">Pharmacy services<ArrowUpRight size={16} aria-hidden="true" /></Link></li>
          <li className="pillar"><b>03</b><h3>Help <span>a call away.</span></h3><p>Smart Care gives quick, convenient access to the pharmacy team by telephone and email.</p><Link className="link-arrow" to="/smart-care">Smart Care<ArrowUpRight size={16} aria-hidden="true" /></Link></li>
          <li className="pillar"><b>04</b><h3>Supply <span>for those who care for others.</span></h3><p>Importing and institutional supply for hospitals, clinics, NGOs, businesses and public institutions.</p><Link className="link-arrow" to="/institutional-supply">Institutional supply<ArrowUpRight size={16} aria-hidden="true" /></Link></li>
        </ol>
      </div>
    </section>

    {/* Product categories as an editorial directory */}
    <section className="section tone-warm" aria-labelledby="cat-title">
      <div className="wrap">
        <SectionHead split eyebrow="What we offer" id="cat-title" title="Products for every part of life." intro="Four product areas, from everyday pharmacy needs to specialised supplies. Ask our team to confirm specific items before you visit." action={{ text: 'Browse product categories', to: '/products' }} />
        <div className="category-list two" data-reveal>
          {categories.map((c, i) => { const Icon = categoryIcon[i] ?? HeartPulse; return <Link key={c.id} className="category-row" to={`/products?category=${c.id}`}><span className="num">{c.num}</span><h3>{c.name}</h3><p>{c.short}</p><span className="c-icon"><Icon size={22} strokeWidth={1.6} aria-hidden="true" /></span></Link>; })}
        </div>
        <p className="category-note"><Info size={16} aria-hidden="true" />This is a category directory, not a live stock list. Prices and availability are confirmed by our staff.</p>
      </div>
    </section>

    {/* Pharmacy services */}
    <section className="section" aria-labelledby="svc-title">
      <div className="wrap services-split">
        <Photo name="branch-detail" alt="Entrance to Bantu Pharmacy, with supplement displays and the To Live Better brand mark on the door" caption="Visit us in Kitwe" sizes="(min-width: 960px) 42vw, 100vw" width={827} height={655} />
        <div data-reveal>
          <SectionHead eyebrow="Pharmacy services" id="svc-title" title="People first, always." intro="Our pharmacy professionals help customers understand their medication and make informed decisions about healthcare products." />
          <ul className="service-list">
            {services.slice(0, 3).map((s, i) => <li key={s.id}><b>{String(i + 1).padStart(2, '0')}</b><h3>{s.name}</h3><p>{s.short}</p></li>)}
          </ul>
          <p className="after-list"><Link className="link-arrow" to="/services">All pharmacy services<ArrowUpRight size={17} aria-hidden="true" /></Link></p>
        </div>
      </div>
    </section>

    {/* Smart Care */}
    <section className="section tone-dark smartcare-band" aria-labelledby="sc-title">
      <div className="wrap smartcare-grid">
        <div data-reveal>
          <Eyebrow onDark>A more convenient way to connect</Eyebrow>
          <h2 id="sc-title" className="smartcare-title">Smart Care<small>by Bantu Pharmacy</small></h2>
          <p className="lead">{smartCare.summary} {smartCare.prescriptionNote}</p>
          <div className="sc-areas" aria-label="Smart Care areas">{smartCare.areas.map((a) => <span key={a}>{a}</span>)}</div>
        </div>
        <div className="smartcare-lines" data-reveal>
          {company.smartCarePhones.map((p, i) => <a key={p} className="sc-line" href={`tel:${company.smartCarePhoneLinks[i]}`}><span className="sc-icon"><Phone size={20} aria-hidden="true" /></span><span className="sc-label">Call Smart Care</span><strong>{p}</strong><ArrowUpRight className="sc-go" size={22} aria-hidden="true" /></a>)}
          <a className="sc-line" href={`mailto:${company.smartCareEmail}`}><span className="sc-icon"><Mail size={20} aria-hidden="true" /></span><span className="sc-label">Email Smart Care</span><strong className="sc-email"><BreakableEmail email={company.smartCareEmail} /></strong><ArrowUpRight className="sc-go" size={22} aria-hidden="true" /></a>
          <p className="after-list"><Link className="link-arrow" to="/smart-care">How Smart Care works<ArrowUpRight size={16} aria-hidden="true" /></Link></p>
        </div>
      </div>
    </section>

    {/* Institutional supply */}
    <section className="section tone-cream" aria-labelledby="inst-title">
      <div className="wrap inst-grid">
        <Photo name="store-exterior" alt="Bantu Pharmacy shopfront with pharmaceutical, cosmetics and agro-veterinary signage" caption="Retail · Importing · Institutional supply" sizes="(min-width: 960px) 46vw, 100vw" width={828} height={622} />
        <div data-reveal>
          <Eyebrow>For organisations</Eyebrow>
          <h2 id="inst-title">A dependable partner in healthcare supply.</h2>
          <p className="lead">We welcome quotation requests for pharmaceutical, surgical and related products from organisations that care for others.</p>
          <p className="inst-types" aria-label="Organisations we serve"><span>Hospitals</span><span>Clinics</span><span>NGOs</span><span>Businesses</span><span>Public and private institutions</span></p>
          <div className="btn-row">
            <Link className="btn btn-red" to="/institutional-supply">Request a quotation<ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link className="btn btn-outline" to="/supplier-enquiries">I am a supplier</Link>
          </div>
          <p className="small muted">Business enquiries: <a href={`tel:${company.institutionalPhoneLink}`}>{company.institutionalPhone}</a></p>
        </div>
      </div>
    </section>

    {/* Branches */}
    <section className="section" aria-labelledby="br-title">
      <div className="wrap">
        <SectionHead split eyebrow="Find us" id="br-title" title="Three locations in Kitwe." intro="Opening status is based on published hours in Kitwe time. Hours for Shop 1 and Shop 20 are being confirmed." action={{ text: 'All branch details', to: '/branches' }} />
        <div className="branch-strip">
          {branches.map((b) => <div key={b.id} className={`branch-col ${b.hours ? 'has-hours' : ''}`} data-reveal>
            <h3>{b.name}</h3>
            <address>{b.address.replace(', Copperbelt Province, Zambia', '')}</address>
            {b.hours ? <BranchStatus branch={b} /> : <p className="unconfirmed">Opening hours and telephone to be confirmed.</p>}
            <div className="btn-row">
              <a className="btn btn-sm btn-outline" href={directionsUrl(b)} target="_blank" rel="noopener noreferrer"><Navigation size={16} aria-hidden="true" />Directions<span className="visually-hidden"> to {b.name} (opens Google Maps)</span></a>
              {b.phoneLink && <a className="btn btn-sm btn-outline" href={`tel:${b.phoneLink}`}><Phone size={16} aria-hidden="true" />Call<span className="visually-hidden"> {b.name}</span></a>}
            </div>
          </div>)}
        </div>
      </div>
    </section>

    {/* Genuine Google feedback */}
    <section className="section tone-mist" aria-labelledby="rv-title">
      <div className="wrap">
        <SectionHead eyebrow="Customer feedback" id="rv-title" title="What customers say on Google." />
        <GoogleRating />
      </div>
    </section>

    {/* Closing brand statement */}
    <section className="closing" aria-labelledby="closing-title">
      <span className="brand-rule" aria-hidden="true" />
      <div className="wrap closing-inner">
        <p className="closing-slogan" id="closing-title" aria-label="To Live Better"><Slogan stacked /></p>
        <div className="closing-copy">
          <p>Have a question about a medicine, a product or a supply requirement? Our team in Kitwe is here to help.</p>
          <div className="btn-row">
            <Link className="btn btn-light" to="/contact">Contact us<ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link className="btn btn-ghost-light" to="/branches">Visit a branch</Link>
          </div>
        </div>
      </div>
    </section>
    <EnquiryComposer open={enquiry} onClose={() => setEnquiry(false)} />
  </>;
}
