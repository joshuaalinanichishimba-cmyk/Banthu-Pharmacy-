import { useEffect, useState } from 'react';
import { ArrowUpRight, Clock3, MapPin, PenLine, Phone } from 'lucide-react';
import { asset, srcSetFor } from '../lib/asset';
import { branches, company } from '../data/company';
import { PageHero } from '../components/Layout';
import { GoogleRatingLine } from '../components/GoogleFeedback';
import { directionsUrl, scheduledStatus } from '../utils/links';

const days = [['Monday – Friday', 1], ['Saturday', 6], ['Sunday', 0]] as const;

export default function Branches() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const t = window.setInterval(() => setNow(new Date()), 60000); return () => window.clearInterval(t); }, []);
  useEffect(() => { if (location.hash) window.setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView(), 100); }, []);

  return <>
    <PageHero eyebrow="Visit Bantu Pharmacy" title="Your pharmacy, here in Kitwe." description="Branch addresses, directions and opening information where it has been confirmed." image={asset('/images/storefront-fascia.webp')} imageAlt="Bantu Pharmacy storefront sign in Kitwe" />
    <section className="section">
      <div className="wrap">
        <div className="branch-intro">
          <h2>Find your nearest location.</h2>
          <p>We have three locations in Kitwe. If you need to confirm opening times, please contact the pharmacy before travelling.</p>
        </div>
        <div className="branch-list">
          {branches.map((b, i) => {
            const status = scheduledStatus(b, now);
            const isGoogle = b.id === company.google.branchId;
            return <article className="branch-card" id={b.id} key={b.id} data-reveal>
              <div className="branch-media">
                {b.photo
                  ? <img loading="lazy" src={b.photo} srcSet={srcSetFor(b.photo)} sizes="(max-width: 860px) calc(100vw - 40px), 500px" alt={`${b.name} storefront, Bantu Pharmacy, Kitwe`} width="828" height="625" />
                  : <div className="branch-placeholder"><MapPin size={34} strokeWidth={1.3} aria-hidden="true" /><span>{b.id === 'shop-20' ? 'Obote Avenue' : 'Zambia Way'}</span></div>}
              </div>
              <div className="branch-body">
                <span className="eyebrow">Location {String(i + 1).padStart(2, '0')}</span>
                <h3>{b.name}</h3>
                <p className="branch-address"><MapPin size={18} aria-hidden="true" />{b.address}</p>
                {status && <p className={`branch-status ${status.open ? 'is-open' : ''}`}><Clock3 size={16} aria-hidden="true" />{status.label}</p>}
                {b.hours
                  ? <table className="hours"><caption>Opening hours</caption><tbody>{days.map(([label, d]) => { const h = b.hours?.[d]; return <tr key={label}><th scope="row">{label}</th><td>{h ? `${h.open} – ${h.close}` : 'Closed'}</td></tr>; })}</tbody></table>
                  : <p className="branch-note">{b.note}</p>}
                {isGoogle && <GoogleRatingLine />}
                <div className="button-row">
                  <a className="button button-solid" href={directionsUrl(b)} target="_blank" rel="noopener noreferrer">Get directions <ArrowUpRight size={16} aria-hidden="true" /></a>
                  {b.phoneLink && <a className="button button-line" href={`tel:${b.phoneLink}`}><Phone size={16} aria-hidden="true" /> {b.phone}</a>}
                </div>
                {isGoogle && <p className="branch-google">
                  <a href={company.google.reviewsUrl} target="_blank" rel="noopener noreferrer">Read Google reviews <ArrowUpRight size={15} aria-hidden="true" /></a>
                  <a href={company.google.writeReviewUrl} target="_blank" rel="noopener noreferrer"><PenLine size={15} aria-hidden="true" /> Write a review</a>
                </p>}
                {b.hours && <small className="branch-small">Public holidays and unexpected closures may affect hours.</small>}
              </div>
            </article>;
          })}
        </div>
        <div className="branch-general">
          <strong>Institutional and general business enquiries</strong>
          <a href={`tel:${company.institutionalPhoneLink}`}>{company.institutionalPhone}</a>
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </div>
      </div>
    </section>
  </>;
}
