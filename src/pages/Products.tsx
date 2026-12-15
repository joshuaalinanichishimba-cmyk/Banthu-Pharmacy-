import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Info, MessageSquareText, Search, X } from 'lucide-react';
import { categories } from '../data/company';
import { NextStep, PageHero } from '../components/ui';
import { EnquiryComposer } from '../components/EnquiryComposer';
import { normalise } from '../utils/search';

const detail: Record<string, string> = {
  pharmaceuticals: 'Product information and medicine availability must be confirmed directly with pharmacy staff. Prescription medicines require appropriate professional handling.',
  surgical: 'Ask our team about surgical and medical supply requirements, including institutional quantities and product specifications.',
  cosmetics: 'Enquire about cosmetic, hygiene and personal-care product categories for everyday needs.',
  agro: 'Ask about agricultural and animal-care products, specific requirements and availability.',
};
const extraTerms: Record<string, string> = {
  pharmaceuticals: 'medicine medicines drugs tablets prescription otc over the counter pharmacy',
  surgical: 'medical supplies gloves bandages syringes clinic hospital equipment',
  cosmetics: 'beauty skin lotion soap hygiene personal care toiletries',
  agro: 'veterinary vet animal livestock farm agricultural poultry',
};

export default function Products() {
  const [params, setParams] = useSearchParams();
  const [term, setTerm] = useState('');
  const [composer, setComposer] = useState<{ open: boolean; category?: string }>({ open: false });
  const requested = params.get('category') || 'all';
  const active = categories.some((c) => c.id === requested) ? requested : 'all';
  const filtered = useMemo(() => {
    const q = normalise(term);
    return categories.filter((c) => (active === 'all' || c.id === active) && (!q || q.split(' ').every((t) => normalise(`${c.name} ${c.short} ${c.description} ${extraTerms[c.id]}`).includes(t))));
  }, [active, term]);
  const clear = () => { setTerm(''); setParams({}, { replace: true }); };

  return <>
    <PageHero eyebrow="Products" title="The things you need. The care you deserve." lead="Explore Bantu Pharmacy's product categories, then prepare an enquiry so our team can confirm specific items and availability.">
      <div className="btn-row"><button type="button" className="btn" onClick={() => setComposer({ open: true })}><MessageSquareText size={18} aria-hidden="true" />Ask about a product</button></div>
    </PageHero>
    <section className="section" aria-labelledby="dir">
      <div className="wrap">
        <h2 id="dir" className="visually-hidden">Product category directory</h2>
        <div className="filter-bar">
          <label className="search-field"><Search size={20} aria-hidden="true" /><span className="visually-hidden">Search product categories</span>
            <input type="search" value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Search, e.g. medicine, gloves, lotion, veterinary" />
            {term && <button type="button" className="clear" onClick={() => setTerm('')} aria-label="Clear search"><X size={18} /></button>}
          </label>
          <div className="segmented" role="group" aria-label="Filter by category">
            <button type="button" aria-pressed={active === 'all'} onClick={() => setParams({}, { replace: true })}>All</button>
            {categories.map((c) => <button type="button" key={c.id} aria-pressed={active === c.id} onClick={() => setParams({ category: c.id }, { replace: true })}>{c.name}</button>)}
          </div>
        </div>
        <p className="result-count" role="status">{filtered.length} {filtered.length === 1 ? 'category' : 'categories'}{term ? ` matching “${term}”` : ''}</p>
        {filtered.length === 0
          ? <div className="empty-state"><h3>No matching categories.</h3><p className="muted">Our directory lists categories rather than individual products, so a specific product name may not appear here. Ask our team directly instead.</p><div className="btn-row"><button type="button" className="btn" onClick={() => setComposer({ open: true })}>Ask about “{term}”</button><button type="button" className="btn btn-outline" onClick={clear}>Clear filters</button></div></div>
          : <div>{filtered.map((c) => <article key={c.id} id={c.id} className="product-block">
              <span className="num">{c.num} / 04</span>
              <div className="stack"><h2>{c.name}</h2><p>{c.description}</p><p>{detail[c.id]}</p></div>
              <div className="btn-row"><button type="button" className="btn btn-outline" onClick={() => setComposer({ open: true, category: c.id })}>Enquire about this category<ArrowUpRight size={17} aria-hidden="true" /></button></div>
            </article>)}</div>}
        <div className="notice" style={{ marginTop: 40 }}><Info size={20} aria-hidden="true" /><p>This is a category directory, not a live stock catalogue. No products, prices or stock levels are shown online, and medicines are not sold through this website. For medicine-related advice, consult our pharmacy team. <Link to="/services">Pharmacy services</Link>.</p></div>
      </div>
    </section>
    <NextStep title="Buying for an organisation?" text="Hospitals, clinics and institutions can prepare an itemised quotation request.">
      <Link className="btn btn-red" to="/institutional-supply">Request a quotation</Link>
    </NextStep>
    <EnquiryComposer open={composer.open} categoryId={composer.category} onClose={() => setComposer({ open: false })} />
  </>;
}
