import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { company, services } from '../data/company';
import { Eyebrow, NextStep, PageHero, Photo, SectionHead, Slogan, useReveal } from '../components/ui';

export default function About() {
  useReveal('about');
  return <>
    <PageHero eyebrow="About Bantu Pharmacy" title={<>Healthcare with the community at heart.</>} lead={company.about} photo={{ name: 'branch-front', alt: 'Bantu Pharmacy shopfront on Zambia Way, Kitwe, with green security gates and the To Live Better brand mark', caption: 'Zambia Way, Kitwe' }}>
      <div className="facts">
        <div className="fact"><strong>{company.established}</strong><span>Established in Kitwe</span></div>
        <div className="fact"><strong>03</strong><span>Locations listed in Kitwe</span></div>
      </div>
    </PageHero>

    <section className="section" aria-labelledby="meaning">
      <div className="wrap two-col center">
        <div data-reveal>
          <Eyebrow>Our slogan</Eyebrow>
          <p className="big-slogan" style={{ marginTop: 22 }} aria-hidden="true"><Slogan /></p>
        </div>
        <div className="prose" data-reveal>
          <h2 id="meaning" style={{ marginTop: 0 }}>The meaning behind our name and promise.</h2>
          <p className="lead">“To Live Better” is the reason Bantu Pharmacy exists: helping the people we serve get the genuine, quality-assured products and professional guidance that support healthier lives.</p>
          <p>We express it in practical ways: through accessible branches in Kitwe, pharmacy professionals who take time to explain, Smart Care for quick contact with the team, and a supply service for the hospitals, clinics and organisations that care for others. As our signage puts it: <em>{company.secondaryLine}</em></p>
        </div>
      </div>
    </section>

    <section className="section tone-dark" aria-labelledby="guide">
      <div className="wrap">
        <SectionHead eyebrow="What guides us" id="guide" title="Mission, vision and aim." />
        <div className="mv-grid">
          <article className="mv"><Eyebrow onDark>Mission</Eyebrow><h3>Care that reaches further.</h3><p>{company.mission}</p></article>
          <article className="mv"><Eyebrow onDark>Vision</Eyebrow><h3>Excellence in healthcare supply.</h3><p>{company.vision}</p></article>
          <article className="mv"><Eyebrow onDark>Aim</Eyebrow><h3>Reliable, affordable care.</h3><p>{company.aim}</p></article>
        </div>
      </div>
    </section>

    <section className="section" aria-labelledby="values">
      <div className="wrap">
        <SectionHead split eyebrow="Core values" id="values" title="The principles behind every interaction." intro="Five values shape how we serve customers, institutions and partners." />
        <ol className="values">{company.values.map((v, i) => <li key={v.name} data-reveal><b>{String(i + 1).padStart(2, '0')}</b><h3>{v.name}</h3><p>{v.detail}</p></li>)}</ol>
      </div>
    </section>

    <section className="section tone-cream" aria-labelledby="what">
      <div className="wrap two-col center">
        <Photo name="store-exterior" alt="Bantu Pharmacy premises in Kitwe with product category signage" sizes="(min-width: 960px) 46vw, 100vw" width={828} height={622} />
        <div data-reveal>
          <SectionHead eyebrow="What we do" id="what" title="Retail pharmacy, importing and supply." />
          <ul className="service-list">{services.map((s, i) => <li key={s.id}><b>{String(i + 1).padStart(2, '0')}</b><h3>{s.name}</h3><p>{s.short}</p></li>)}</ul>
        </div>
      </div>
    </section>

    <section className="section" aria-labelledby="people">
      <div className="wrap two-col">
        <div><Eyebrow>Our people</Eyebrow><h2 id="people" style={{ marginTop: 18 }}>Knowledge, care and a personal touch.</h2></div>
        <div className="prose">
          <p className="lead">Our team includes pharmacists, pharmacy technicians and dedicated support staff, working together to help individuals and families make informed choices about medicines and the products we supply.</p>
          <p>For specific medicine-related advice, please speak with a qualified pharmacy professional at the pharmacy.</p>
          <p><Link className="link-arrow" to="/community">Our community involvement<ArrowUpRight size={16} aria-hidden="true" /></Link></p>
        </div>
      </div>
    </section>

    <NextStep title="Come and get to know us." text="Visit a branch in Kitwe, or contact us about products, Smart Care or institutional supply.">
      <Link className="btn" to="/branches">Find a branch</Link><Link className="btn btn-outline" to="/contact">Contact us</Link>
    </NextStep>
  </>;
}
