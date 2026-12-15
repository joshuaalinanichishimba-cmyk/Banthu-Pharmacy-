import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { services } from '../data/company';
import { NextStep, PageHero, SectionHead } from '../components/ui';

export default function Services() {
  return <>
    <PageHero eyebrow="Pharmacy services" title="Pharmacy services, with people at the centre." lead="Everyday healthcare access, combined with practical guidance from pharmacy professionals." photo={{ name: 'branch-detail', alt: 'Entrance to Bantu Pharmacy with supplement displays above the door', caption: 'Bantu Pharmacy, Kitwe' }} />
    <section className="section" aria-labelledby="care">
      <div className="wrap">
        <SectionHead split eyebrow="What we offer" id="care" title="Support for everyday health needs." intro="Our services centre on helping customers obtain appropriate products and understand how to use them." />
        <div className="svc-grid">
          {services.map((s, i) => <article key={s.id} className="svc"><span className="num">{String(i + 1).padStart(2, '0')} / Service</span><h3>{s.name}</h3><p>{s.detail}</p>
            {s.id === 'dispensing' && <p className="form-help"><ShieldCheck size={16} aria-hidden="true" />Please speak directly to a qualified pharmacy professional about medicine use and prescriptions.</p>}
            {s.id === 'institutional' && <Link className="link-arrow" to="/institutional-supply">Request a quotation<ArrowUpRight size={16} aria-hidden="true" /></Link>}
          </article>)}
        </div>
      </div>
    </section>
    <section className="section tone-cream" aria-labelledby="how">
      <div className="wrap">
        <SectionHead eyebrow="How to get help" id="how" title="A straightforward way to access our services." />
        <ol className="steps">
          <li><h3>Find your branch</h3><p>Choose the most convenient Bantu Pharmacy location in Kitwe.</p></li>
          <li><h3>Enquire or visit</h3><p>Call, email Smart Care or visit to discuss the product or service you need.</p></li>
          <li><h3>Speak with our team</h3><p>A suitable pharmacy professional will help with medicine-related questions.</p></li>
        </ol>
        <div className="notice" style={{ marginTop: 36 }}><ShieldCheck size={20} aria-hidden="true" /><p>Information on this website is general and is not a substitute for advice, diagnosis or treatment by a qualified healthcare professional.</p></div>
      </div>
    </section>
    <NextStep title="Need pharmacy assistance?" text="Contact Smart Care, or visit a branch to speak to the team.">
      <Link className="btn" to="/smart-care">Smart Care</Link><Link className="btn btn-outline" to="/branches">Our branches</Link>
    </NextStep>
  </>;
}
