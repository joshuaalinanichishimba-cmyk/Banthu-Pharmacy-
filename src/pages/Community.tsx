import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';
import { NextStep, PageHero, SectionHead } from '../components/ui';

const initiatives = [
  ['Community outreach programmes', 'Bringing basic health information closer to residents.'],
  ['Health fairs', 'Supporting opportunities for the public to ask questions and receive practical guidance.'],
  ['Educational seminars', 'Helping people understand medicines, hygiene and everyday healthcare.'],
  ['Health awareness initiatives', 'Raising awareness of common health concerns and the importance of genuine products.'],
  ['Local collaboration', 'Working with organisations and institutions to reach more people.'],
];
export default function Community() {
  return <>
    <PageHero eyebrow="Community involvement" title="Better health begins with community." lead="Living better is about more than products. It is about people, access and understanding." />
    <section className="section" aria-labelledby="beyond">
      <div className="wrap">
        <SectionHead split eyebrow="Beyond the counter" id="beyond" title="Working towards healthier communities." intro="As described in our company profile, Bantu Pharmacy takes part in initiatives that help people understand and protect their health in Kitwe and beyond." />
        <ol className="initiatives">{initiatives.map(([n, d], i) => <li key={n}><b>{String(i + 1).padStart(2, '0')}</b><h3>{n}</h3><p>{d}</p></li>)}</ol>
        <div className="notice" style={{ marginTop: 36 }}><Info size={20} aria-hidden="true" /><p>Specific events and dates will be published here once verified information and approved photographs are available.</p></div>
      </div>
    </section>
    <NextStep title="Interested in working together?" text="We welcome conversations about healthcare supply and opportunities to support our community.">
      <Link className="btn" to="/contact">Get in touch</Link>
    </NextStep>
  </>;
}
