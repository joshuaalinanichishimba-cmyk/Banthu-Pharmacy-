import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, Info, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { branches, company } from '../data/company';
import { copyText, directionsUrl, hoursRows, lusakaNow } from '../utils/links';
import { PageHero, Photo, SectionHead } from '../components/ui';
import { BranchStatus } from '../components/BranchStatus';
import { GoogleRating } from '../components/GoogleRating';

export default function Branches() {
  const [copied, setCopied] = useState('');
  const today = lusakaNow().day;
  return <>
    <PageHero eyebrow="Our branches" title="Your pharmacy, here in Kitwe." lead="Addresses, published opening hours, telephone and directions. Opening status uses Kitwe time and the hours the company has published.">
      <nav className="branch-jump" aria-label="Jump to a branch">{branches.map((b) => <a key={b.id} className="btn btn-sm btn-outline" href={`#${b.id}`}>{b.name}</a>)}</nav>
    </PageHero>
    <section className="section" aria-label="Branch details">
      <div className="wrap">
        {branches.map((b, i) => {
          const rows = hoursRows(b);
          return <article key={b.id} id={b.id} className="branch-card" aria-labelledby={`${b.id}-t`}>
            {b.photo ? <Photo name={b.photo.replace('/images/', '').replace('.webp', '')} alt={`Bantu Pharmacy ${b.name} storefront in Kitwe`} sizes="(min-width: 960px) 45vw, 100vw" width={828} height={625} />
              : <div className="branch-placeholder" aria-hidden="true"><span>Location {String(i + 1).padStart(2, '0')}</span><strong>{b.name}</strong><span>Kitwe · Zambia</span></div>}
            <div className="branch-body">
              <span className="eyebrow">Location {String(i + 1).padStart(2, '0')}</span>
              <h2 id={`${b.id}-t`}>{b.name}</h2>
              <address><MapPin size={18} aria-hidden="true" />{b.address}</address>
              <BranchStatus branch={b} />
              {rows.length > 0 && <table className="hours"><caption>Published opening hours</caption><tbody>
                {rows.map((r) => <tr key={r.label} className={r.days.includes(today) ? 'today' : ''}><th scope="row">{r.label}</th><td>{r.text}</td></tr>)}
              </tbody></table>}
              {b.hours && <p className="small muted">Public holidays and unexpected closures may affect hours. Please call ahead on public holidays.</p>}
              {b.note && <div className="notice"><Info size={18} aria-hidden="true" /><p>Telephone number and opening hours for {b.name} are awaiting confirmation. For now, use the business line <a href={`tel:${company.institutionalPhoneLink}`}>{company.institutionalPhone}</a> or Smart Care.</p></div>}
              <div className="btn-row">
                <a className="btn" href={directionsUrl(b)} target="_blank" rel="noopener noreferrer"><Navigation size={17} aria-hidden="true" />Get directions<span className="visually-hidden"> (opens Google Maps)</span></a>
                {b.phoneLink && <a className="btn btn-outline" href={`tel:${b.phoneLink}`}><Phone size={17} aria-hidden="true" />Call {b.phone}</a>}
                <button type="button" className="btn btn-outline" onClick={async () => setCopied((await copyText(`Bantu Pharmacy ${b.name}, ${b.address}`)) ? `${b.name} address copied.` : 'Copy failed.')}><Copy size={16} aria-hidden="true" />Copy address</button>
              </div>
            </div>
          </article>;
        })}
        <p className="copy-status" role="status" style={{ marginTop: 12 }}>{copied}</p>
        <div className="two-col" style={{ marginTop: 40, gap: 16 }}>
          <div className="notice"><Phone size={20} aria-hidden="true" /><p><strong>Business and institutional enquiries:</strong> <a href={`tel:${company.institutionalPhoneLink}`}>{company.institutionalPhone}</a> · <a href={`mailto:${company.email}`}><Mail size={14} aria-hidden="true" style={{ display: 'inline', verticalAlign: '-2px' }} /> {company.email}</a></p></div>
          <div className="notice"><MapPin size={20} aria-hidden="true" /><p>Directions open a Google Maps search for the published address, so the website does not rely on unverified map coordinates. <Link to="/smart-care">Smart Care</Link> can help if you cannot find us.</p></div>
        </div>
      </div>
    </section>
    <section className="section tone-mist" aria-labelledby="rv">
      <div className="wrap"><SectionHead eyebrow="Customer feedback" id="rv" title="Read or write a Google review." /><GoogleRating /></div>
    </section>
  </>;
}
