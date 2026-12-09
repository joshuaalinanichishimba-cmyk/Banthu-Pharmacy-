import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Clock3, HeartPulse, Leaf, Mail, MapPin, Phone, Sparkles, Stethoscope } from 'lucide-react';
import { photo } from '../lib/asset';
import { branches, categories, company } from '../data/company';
import { CTA, SectionHead } from '../components/Layout';
import { GoogleFeedback } from '../components/GoogleFeedback';
import { directionsUrl, scheduledStatus } from '../utils/links';

const categoryIcons = [HeartPulse, Stethoscope, Sparkles, Leaf];

function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const t = window.setInterval(() => setNow(new Date()), 60000); return () => window.clearInterval(t); }, []);
  return now;
}

export default function Home() {
  const now = useNow();
  const shop5 = branches.find((b) => b.id === 'shop-5');
  const status = shop5 ? scheduledStatus(shop5, now) : null;

  return <>
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">Bantu Pharmacy Limited · Kitwe</span>
          <h1>Healthcare for everyday life, <span className="accent">here in Kitwe.</span></h1>
          <p className="hero-lead">Genuine pharmaceutical, cosmetic and agro-veterinary products, with professional pharmacy advice for individuals, families and institutions.</p>
          <div className="hero-actions">
            <Link className="button button-solid" to="/products">Explore our products <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <Link className="button button-line" to="/branches"><MapPin size={18} aria-hidden="true" /> Find a branch</Link>
          </div>
          <dl className="hero-facts">
            <div><dt>Established</dt><dd>{company.established}, Kitwe</dd></div>
            <div><dt>Locations</dt><dd>{branches.length} in Kitwe</dd></div>
            {status && <div><dt>Shop 5 today</dt><dd className={status.open ? 'is-open' : ''}><Clock3 size={15} aria-hidden="true" /> {status.open ? 'Open now' : 'Closed now'}</dd></div>}
          </dl>
        </div>
        <figure className="hero-figure">
          <img {...photo('storefront-fascia')} alt="Bantu Pharmacy storefront with its red and green sign in Kitwe" width="828" height="1262" fetchPriority="high" />
          <figcaption>Pharmaceutical · Cosmetics · Agro-veterinary</figcaption>
        </figure>
      </div>
    </section>

    <section className="section">
      <div className="wrap">
        <SectionHead label="What we offer" title="Four product areas, one trusted pharmacy." description="From everyday medicines to specialised supplies. Product availability varies, so please enquire about specific items before visiting." action={{ text: 'All product categories', to: '/products' }} />
        <ol className="category-list" data-reveal>
          {categories.map((category, index) => {
            const Icon = categoryIcons[index];
            return <li key={category.id}>
              <Link to={`/products?category=${category.id}`} className="category-item">
                <span className="category-num">{category.num}</span>
                <Icon size={30} strokeWidth={1.4} aria-hidden="true" />
                <h3>{category.name}</h3>
                <p>{category.short}</p>
                <span className="category-go" aria-hidden="true"><ArrowUpRight size={18} /></span>
              </Link>
            </li>;
          })}
        </ol>
      </div>
    </section>

    <section className="section tone-cream">
      <div className="wrap split split-media-left" data-reveal>
        <figure className="split-figure">
          <img {...photo('branch-wide')} alt="Bantu Pharmacy corner storefront with product displays" width="825" height="577" loading="lazy" />
        </figure>
        <div className="split-copy">
          <span className="eyebrow">Our story</span>
          <h2>Rooted in Kitwe. Committed to better health.</h2>
          <p className="lead">Bantu Pharmacy Limited was established in {company.established} with a clear purpose: to make reliable and affordable pharmaceutical care accessible to our community.</p>
          <p>Today we serve walk-in customers and institutions through retail pharmacy services, importing and healthcare product supply.</p>
          <Link className="text-link" to="/about">About Bantu Pharmacy <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="wrap split split-media-right" data-reveal>
        <div className="split-copy">
          <span className="eyebrow">Pharmacy services</span>
          <h2>Advice you can rely on.</h2>
          <ol className="numbered">
            <li><h3>Prescription dispensing</h3><p>Prescription medicines, with guidance from our pharmacy professionals on use according to your prescription.</p></li>
            <li><h3>Over-the-counter products</h3><p>Everyday healthcare products and the options available at our branches.</p></li>
            <li><h3>Professional guidance</h3><p>Practical help from our pharmacists and pharmacy technicians with the products we supply.</p></li>
          </ol>
          <Link className="text-link" to="/services">Pharmacy services <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
        <figure className="split-figure split-figure-tall">
          <img {...photo('entrance-green')} alt="Entrance to a Bantu Pharmacy branch with branded signage" width="828" height="1109" loading="lazy" />
        </figure>
      </div>
    </section>

    <section className="smartcare">
      <div className="wrap smartcare-grid" data-reveal>
        <div>
          <span className="eyebrow eyebrow-light">Smart Care by Bantu Pharmacy</span>
          <h2>Good care starts with a conversation.</h2>
          <p>Quick and convenient access to the pharmacy team. Call or email to ask about medicines, cosmetics or agro-veterinary products. For prescription medicines, please have your prescription ready.</p>
        </div>
        <ul className="smartcare-contacts">
          {company.smartCarePhones.map((phone, i) => <li key={phone}><a href={`tel:${company.smartCarePhoneLinks[i]}`}><Phone size={19} aria-hidden="true" /><span><small>Call Smart Care</small>{phone}</span></a></li>)}
          <li><a href={`mailto:${company.smartCareEmail}`}><Mail size={19} aria-hidden="true" /><span><small>Email Smart Care</small>{company.smartCareEmail}</span></a></li>
        </ul>
      </div>
    </section>

    <section className="section tone-cream">
      <div className="wrap split split-media-left" data-reveal>
        <figure className="split-figure">
          <img {...photo('store-signage')} alt="Bantu Pharmacy signage listing pharmaceutical, cosmetic and agro-veterinary products" width="828" height="611" loading="lazy" />
        </figure>
        <div className="split-copy">
          <span className="eyebrow">For organisations</span>
          <h2>Your partner in healthcare supply.</h2>
          <p>We welcome enquiries from hospitals, clinics, NGOs, businesses and public or private institutions seeking pharmaceutical and related products.</p>
          <div className="button-row">
            <Link className="button button-solid" to="/institutional-supply">Request a quotation <ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link className="text-link" to="/supplier-enquiries">Supplier enquiries <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="wrap">
        <SectionHead label="Find us" title="Three locations in Kitwe." action={{ text: 'Branch details and hours', to: '/branches' }} />
        <div className="branch-strip" data-reveal>
          {branches.map((b) => {
            const s = scheduledStatus(b, now);
            return <article key={b.id} className="branch-mini">
              <h3>{b.name}</h3>
              <p>{b.id === 'shop-20' ? 'Edinburgh Hotel, Obote Avenue' : 'Plot 19, Zambia Way, near the Post Office'}</p>
              <p className={`branch-mini-status ${s?.open ? 'is-open' : ''}`}>{s ? s.label : 'Contact us to confirm opening hours'}</p>
              <a className="text-link" href={directionsUrl(b)} target="_blank" rel="noopener noreferrer">Directions <ArrowUpRight size={16} aria-hidden="true" /></a>
            </article>;
          })}
        </div>
      </div>
    </section>

    <GoogleFeedback />

    <CTA title="Your wellbeing matters to us." description="Questions about pharmacy services, product availability or business supply? Our team is here to help." label="Contact Bantu Pharmacy" to="/contact" />
  </>;
}
