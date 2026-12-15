import { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Plus, Search, X } from 'lucide-react';
import { faqGroups, faqs } from '../data/company';
import { NextStep, PageHero } from '../components/ui';
import { normalise } from '../utils/search';

const ORDER = ['Branches & hours', 'Products & medicines', 'Smart Care', 'Organisations & suppliers'];
export default function Faq() {
  const { hash } = useLocation();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<Set<number>>(() => new Set(hash.startsWith('#q-') ? [Number(hash.slice(3))] : []));
  const results = useMemo(() => { const t = normalise(q); return faqs.map((f, i) => ({ ...f, i })).filter((f) => !t || t.split(' ').every((w) => normalise(`${f.q} ${f.a}`).includes(w))); }, [q]);
  const toggle = (i: number) => setOpen((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  const groups = ORDER.map((g) => ({ g, items: results.filter((f) => (faqGroups[f.q] ?? 'Products & medicines') === g) })).filter((x) => x.items.length);

  return <>
    <PageHero eyebrow="Here to help" title="Frequently asked questions." lead="Practical answers about our branches, products, Smart Care and business enquiries." />
    <section className="section"><div className="wrap faq-layout">
      <div className="faq-aside stack">
        <label className="search-field"><Search size={20} aria-hidden="true" /><span className="visually-hidden">Search questions</span>
          <input type="search" value={q} onChange={(e) => { setQ(e.target.value); if (e.target.value) setOpen(new Set(faqs.map((_, i) => i))); }} placeholder="Search questions" />
          {q && <button type="button" className="clear" onClick={() => { setQ(''); setOpen(new Set()); }} aria-label="Clear search"><X size={18} /></button>}
        </label>
        <p className="muted small" role="status">{q ? `${results.length} matching question${results.length === 1 ? '' : 's'}` : `${faqs.length} questions in ${ORDER.length} topics`}</p>
        <p className="muted">Still need help? <Link to="/contact">Contact our team</Link> or call Smart Care.</p>
      </div>
      <div>
        {groups.length === 0 && <div className="empty-state"><h3>No questions match “{q}”.</h3><p className="muted">Try a different word, or ask us directly.</p><div className="btn-row"><Link className="btn" to="/contact">Ask our team</Link><button type="button" className="btn btn-outline" onClick={() => setQ('')}>Clear search</button></div></div>}
        {groups.map(({ g, items }) => <section key={g} className="faq-group" aria-labelledby={`g-${normalise(g).replace(/\s/g, '-')}`}>
          <h2 id={`g-${normalise(g).replace(/\s/g, '-')}`}>{g}</h2>
          {items.map((f) => <div key={f.i} className="faq-item" id={`q-${f.i}`}>
            <h3><button type="button" aria-expanded={open.has(f.i)} aria-controls={`a-${f.i}`} onClick={() => toggle(f.i)}>{f.q}<Plus size={20} aria-hidden="true" /></button></h3>
            <div id={`a-${f.i}`} className="faq-panel" role="region" aria-label={f.q} hidden={!open.has(f.i)}><p>{f.a}</p></div>
          </div>)}
        </section>)}
      </div>
    </div></section>
    <NextStep title="Have another question?" text="We are ready to help with pharmacy, product and institutional supply enquiries.">
      <Link className="btn" to="/contact">Contact our team</Link>
    </NextStep>
    <script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) })}</script>
  </>;
}
