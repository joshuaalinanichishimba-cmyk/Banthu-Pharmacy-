import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock3, FileText, Mail, Phone, ShieldCheck } from 'lucide-react';
import { company, smartCare } from '../data/company';
import { Eyebrow, NextStep, PageHero, SectionHead } from '../components/ui';

export default function SmartCare() {
  return <>
    <PageHero eyebrow="Smart Care by Bantu Pharmacy" title="Good care starts with a conversation." lead={smartCare.summary} />
    <section className="section" aria-labelledby="reach">
      <div className="wrap two-col wide-right">
        <div className="stack">
          <Eyebrow>Contact Smart Care</Eyebrow>
          <h2 id="reach">Call or email the pharmacy team.</h2>
          <p className="muted">Smart Care is for questions about medicines, cosmetics, agro-veterinary products and our services. Tap a number to call from your phone.</p>
          <p className="sc-areas" style={{ color: 'var(--muted)' }}>{smartCare.areas.map((a) => <span key={a}>{a}</span>)}</p>
        </div>
        <div className="sc-card">
          {company.smartCarePhones.map((p, i) => <a key={p} href={`tel:${company.smartCarePhoneLinks[i]}`}><span className="sc-icon"><Phone size={20} aria-hidden="true" /></span><small>Call Smart Care, line {i + 1}</small><strong>{p}</strong><ArrowUpRight className="go" size={20} aria-hidden="true" /></a>)}
          <a href={`mailto:${company.smartCareEmail}?subject=${encodeURIComponent('Smart Care enquiry')}`}><span className="sc-icon"><Mail size={20} aria-hidden="true" /></span><small>Email Smart Care</small><strong>{company.smartCareEmail.split('@')[0]}<wbr />@{company.smartCareEmail.split('@')[1]}</strong><ArrowUpRight className="go" size={20} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
    <section className="section tone-cream" aria-labelledby="before">
      <div className="wrap">
        <SectionHead eyebrow="Before you contact us" id="before" title="A few things that help." />
        <ol className="steps">
          <li><h3>Have your prescription ready</h3><p>{smartCare.prescriptionNote}</p></li>
          <li><h3>Describe what you need</h3><p>Give the product name, strength or type, and the quantity you are asking about.</p></li>
          <li><h3>Choose a branch</h3><p>Let the team know which Kitwe branch is most convenient for collection.</p></li>
        </ol>
        <div className="two-col" style={{ marginTop: 40, gap: 16 }}>
          <div className="notice"><Clock3 size={20} aria-hidden="true" /><p>{smartCare.hoursNote}</p></div>
          <div className="notice warn"><ShieldCheck size={20} aria-hidden="true" /><p>Smart Care connects you with people at the pharmacy; it is not an automated or emergency service. For a medical emergency, go to the nearest hospital or clinic.</p></div>
        </div>
      </div>
    </section>
    <NextStep title="Prefer to write it down?" text="Prepare a product enquiry, or send a general message to our team.">
      <Link className="btn" to="/products"><FileText size={17} aria-hidden="true" />Ask about a product</Link><Link className="btn btn-outline" to="/contact">Contact page</Link>
    </NextStep>
  </>;
}
