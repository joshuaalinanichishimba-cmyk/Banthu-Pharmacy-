import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Copy, Mail, ShieldCheck } from 'lucide-react';
import { categories, company } from '../data/company';
import { copyText, mailto } from '../utils/links';
import { Eyebrow, NextStep, PageHero } from '../components/ui';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ROLES = ['Manufacturer', 'Distributor or wholesaler', 'Importer', 'Authorised agent', 'Other'];
export default function Supplier() {
  const [v, setV] = useState({ company: '', role: '', country: '', contact: '', email: '', phone: '', products: '', terms: '' });
  const [cats, setCats] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState('');
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => { setV((o) => ({ ...o, [k]: e.target.value })); setReady(false); };
  const body = `SUPPLIER INTRODUCTION\n\nCompany: ${v.company.trim()}\nType: ${v.role || 'Not specified'}\nCountry / base: ${v.country.trim() || 'Not specified'}\nContact person: ${v.contact.trim()}\nEmail: ${v.email.trim()}\nTelephone: ${v.phone.trim() || 'Not provided'}\n\nProduct categories: ${cats.length ? cats.join(', ') : 'Not specified'}\nProducts offered:\n${v.products.trim()}\n\nCommercial terms (summary): ${v.terms.trim() || 'To be discussed'}\n\nI will attach our catalogue and any registration documents in my email application.`;
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (!v.company.trim()) err.company = 'Enter your company name.';
    if (!v.contact.trim()) err.contact = 'Enter a contact person.';
    if (!EMAIL.test(v.email.trim())) err.email = 'Enter a valid business email address.';
    if (v.products.trim().length < 10) err.products = 'Briefly describe the products you supply.';
    setErrors(err); setReady(!Object.keys(err).length); setStatus('');
  };
  const f = (k: string) => ({ id: `s-${k}`, 'aria-invalid': !!errors[k] || undefined, 'aria-describedby': errors[k] ? `s-${k}-e` : undefined });
  const E = ({ k }: { k: string }) => (errors[k] ? <span className="field-error" id={`s-${k}-e`}>{errors[k]}</span> : null);
  return <>
    <PageHero eyebrow="Work with us" title="Supplier enquiries." lead="Bantu Pharmacy Limited welcomes introductions from pharmaceutical manufacturers, distributors and authorised suppliers." />
    <section className="section"><div className="wrap two-col wide-right">
      <div className="stack">
        <Eyebrow>Business partnerships</Eyebrow>
        <h2>Introduce your company.</h2>
        <p className="lead">Tell us who you are and what you supply. Our team will review your introduction and respond if there is a fit.</p>
        <ul className="service-list" style={{ marginTop: 24 }}>
          <li><b>01</b><h3>Company and contact details</h3><p>Who you are and how we can reach you.</p></li>
          <li><b>02</b><h3>Products and categories</h3><p>What you supply, with your catalogue attached to the email.</p></li>
          <li><b>03</b><h3>Commercial terms</h3><p>A short summary is enough at this stage.</p></li>
        </ul>
        <div className="notice"><ShieldCheck size={20} aria-hidden="true" /><p>Please do not send bank details, contracts or other confidential documents at this stage.</p></div>
      </div>
      <div className="form-card">
        <h2>Prepare your introduction</h2>
        <form className="form" onSubmit={submit} noValidate>
          <div className="form-row">
            <label className="field" htmlFor="s-company">Company name <span className="req" aria-hidden="true">*</span><input {...f('company')} maxLength={150} autoComplete="organization" value={v.company} onChange={set('company')} /><E k="company" /></label>
            <label className="field" htmlFor="s-role">Company type<select id="s-role" value={v.role} onChange={set('role')}><option value="">Select (optional)</option>{ROLES.map((r) => <option key={r}>{r}</option>)}</select></label>
          </div>
          <div className="form-row">
            <label className="field" htmlFor="s-contact">Contact person <span className="req" aria-hidden="true">*</span><input {...f('contact')} maxLength={120} autoComplete="name" value={v.contact} onChange={set('contact')} /><E k="contact" /></label>
            <label className="field" htmlFor="s-country">Country or base <span className="hint">Optional</span><input id="s-country" maxLength={80} autoComplete="country-name" value={v.country} onChange={set('country')} /></label>
          </div>
          <div className="form-row">
            <label className="field" htmlFor="s-email">Business email <span className="req" aria-hidden="true">*</span><input {...f('email')} type="email" maxLength={150} autoComplete="email" value={v.email} onChange={set('email')} /><E k="email" /></label>
            <label className="field" htmlFor="s-phone">Telephone <span className="hint">Optional</span><input id="s-phone" type="tel" maxLength={30} autoComplete="tel" value={v.phone} onChange={set('phone')} /></label>
          </div>
          <fieldset className="checks"><legend>Product categories</legend>{categories.map((c) => <label key={c.id} className="check"><input type="checkbox" checked={cats.includes(c.name)} onChange={(e) => { setCats((o) => (e.target.checked ? [...o, c.name] : o.filter((x) => x !== c.name))); setReady(false); }} />{c.name}</label>)}</fieldset>
          <label className="field" htmlFor="s-products">Products you supply <span className="req" aria-hidden="true">*</span><textarea {...f('products')} rows={4} maxLength={3000} value={v.products} onChange={set('products')} /><E k="products" /></label>
          <label className="field" htmlFor="s-terms">Commercial terms summary <span className="hint">Optional: e.g. minimum order, lead times, delivery</span><textarea id="s-terms" rows={3} maxLength={2000} value={v.terms} onChange={set('terms')} /></label>
          {!ready && <button className="btn btn-block" type="submit">Preview introduction</button>}
        </form>
        {ready && <div className="form" role="region" aria-label="Prepared introduction">
          <div className="preview">{body}</div>
          <a className="btn btn-block" href={mailto(company.email, `Supplier introduction: ${v.company.trim()}`, body)}><Mail size={18} aria-hidden="true" />Open in my email app</a>
          <div className="btn-row"><button type="button" className="btn btn-outline" onClick={async () => setStatus((await copyText(body)) ? `Copied. Send it to ${company.email} with your catalogue attached.` : 'Copy failed.')}><Copy size={16} aria-hidden="true" />Copy text</button><button type="button" className="btn btn-outline" onClick={() => setReady(false)}>Edit</button></div>
          <p className="copy-status" role="status">{status}</p>
          <p className="form-help">Remember to attach your catalogue in your email app before sending.</p>
        </div>}
      </div>
    </div></section>
    <NextStep title="Purchasing for an organisation instead?" text="Use the institutional quotation request.">
      <Link className="btn btn-red" to="/institutional-supply">Request a quotation</Link>
    </NextStep>
  </>;
}
