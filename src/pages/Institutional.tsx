import { useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Copy, Download, Mail, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import { company } from '../data/company';
import { copyText, mailto } from '../utils/links';
import { Eyebrow, NextStep, PageHero } from '../components/ui';

type Item = { id: number; description: string; pack: string; quantity: string };
type Info = { organisation: string; type: string; contact: string; role: string; telephone: string; email: string; destination: string; date: string; notes: string };
const newItem = (id: number): Item => ({ id, description: '', pack: '', quantity: '' });
const TYPES = ['Hospital', 'Clinic', 'NGO', 'Business', 'Government institution', 'Other institution'];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\d\s-]{7,20}$/;
const todayLusaka = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Lusaka' });

export default function Institutional() {
  const [items, setItems] = useState<Item[]>([newItem(1)]);
  const nextId = useRef(2);
  const [step, setStep] = useState<'form' | 'review'>('form');
  const [info, setInfo] = useState<Info>({ organisation: '', type: '', contact: '', role: '', telephone: '', email: '', destination: '', date: '', notes: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState('');
  const card = useRef<HTMLDivElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  const update = (k: keyof Info) => (e: { target: { value: string } }) => setInfo((o) => ({ ...o, [k]: e.target.value }));
  const updateItem = (id: number, k: keyof Item, value: string) => setItems((o) => o.map((it) => (it.id === id ? { ...it, [k]: value } : it)));

  function validate() {
    const e: Record<string, string> = {};
    if (!info.organisation.trim()) e.organisation = 'Enter the organisation name.';
    if (!info.contact.trim()) e.contact = 'Enter a contact person.';
    if (!PHONE.test(info.telephone.trim())) e.telephone = 'Enter a valid telephone number, e.g. +260 97 000 0000.';
    if (!EMAIL.test(info.email.trim())) e.email = 'Enter a valid email address.';
    if (!info.destination.trim()) e.destination = 'Enter the delivery town or location.';
    if (info.date && info.date < todayLusaka()) e.date = 'The required date cannot be in the past.';
    items.forEach((it, i) => {
      if (!it.description.trim()) e[`item-${it.id}-description`] = `Item ${i + 1}: describe the product.`;
      const q = Number(it.quantity);
      if (!Number.isInteger(q) || q < 1 || q > 1_000_000) e[`item-${it.id}-quantity`] = `Item ${i + 1}: enter a whole-number quantity of at least 1.`;
    });
    return e;
  }
  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate(); setErrors(e);
    if (Object.keys(e).length) { requestAnimationFrame(() => summaryRef.current?.focus()); return; }
    setStep('review'); setStatus('');
    requestAnimationFrame(() => { card.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); card.current?.querySelector<HTMLElement>('h3')?.focus(); });
  };

  const body = [
    'INSTITUTIONAL QUOTATION REQUEST', '',
    `Organisation: ${info.organisation.trim()}`, `Organisation type: ${info.type || 'Not specified'}`,
    `Contact person: ${info.contact.trim()}${info.role.trim() ? ` (${info.role.trim()})` : ''}`, `Telephone: ${info.telephone.trim()}`, `Email: ${info.email.trim()}`, '',
    `Delivery location: ${info.destination.trim()}`, `Required by: ${info.date || 'Not specified'}`, '',
    `REQUESTED ITEMS (${items.length})`,
    ...items.map((it, i) => `${i + 1}. ${it.description.trim()} | Pack size: ${it.pack.trim() || 'Not specified'} | Quantity: ${it.quantity}`), '',
    `Additional information: ${info.notes.trim() || 'None'}`, '',
    'Please confirm availability, pricing and delivery terms for this request.',
  ].join('\n');
  const subject = `Quotation request: ${info.organisation.trim()}`;
  const field = (k: string) => ({ 'aria-invalid': !!errors[k] || undefined, 'aria-describedby': errors[k] ? `${k}-e` : undefined, id: k });
  const Err = ({ k }: { k: string }) => (errors[k] ? <span className="field-error" id={`${k}-e`}>{errors[k]}</span> : null);
  const download = () => {
    const url = URL.createObjectURL(new Blob([body], { type: 'text/plain;charset=utf-8' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: `quotation-request-${(info.organisation.trim() || 'organisation').replace(/[^a-z0-9]+/gi, '-').toLowerCase()}.txt` });
    a.click(); URL.revokeObjectURL(url); setStatus('Request downloaded as a text file.');
  };

  return <>
    <PageHero eyebrow="Institutional supply" title="Healthcare supply for organisations." lead="Hospitals, clinics, NGOs, businesses and public or private institutions can prepare an itemised quotation request for pharmaceutical, surgical and related products." photo={{ name: 'store-exterior', alt: 'Bantu Pharmacy premises in Kitwe with pharmaceutical, cosmetics and agro-veterinary signage', caption: 'Retail · Importing · Supply' }}>
      <div className="btn-row"><a className="btn btn-red" href="#quote">Start a quotation request<ArrowRight size={17} aria-hidden="true" /></a><a className="btn btn-outline" href={`tel:${company.institutionalPhoneLink}`}>Call {company.institutionalPhone}</a></div>
    </PageHero>

    <section className="section tone-warm" id="quote" aria-labelledby="quote-title">
      <div className="wrap quote-layout">
        <aside className="quote-aside stack">
          <Eyebrow>Request a quotation</Eyebrow>
          <h2 id="quote-title">Tell us what your organisation needs.</h2>
          <ol className="steps" style={{ display: 'grid', gridTemplateColumns: '1fr', marginTop: 24 }}>
            <li><h3>Enter details and items</h3><p>Organisation, contact and a line for each product.</p></li>
            <li><h3>Review the request</h3><p>Check every item before continuing.</p></li>
            <li><h3>Send it yourself</h3><p>Open it in your email app, copy it, or download it to attach to your procurement records.</p></li>
          </ol>
          <div className="notice"><ShieldCheck size={20} aria-hidden="true" /><p>Nothing is transmitted or stored by this website. A quotation is issued only when Bantu Pharmacy replies to your request.</p></div>
        </aside>

        <div className="quote-card" ref={card}>
          <ol className="progress" aria-label="Progress"><li aria-current={step === 'form' ? 'step' : undefined} className={step === 'review' ? 'done' : ''}>1. Details and items</li><li aria-current={step === 'review' ? 'step' : undefined}>2. Review and send</li></ol>
          {step === 'form' ? <form className="form" onSubmit={submit} noValidate>
            {Object.keys(errors).length > 0 && <div className="error-summary" tabIndex={-1} ref={summaryRef} role="alert"><h3>Please correct {Object.keys(errors).length === 1 ? 'this' : `these ${Object.keys(errors).length}`} before reviewing:</h3><ul>{Object.entries(errors).map(([k, m]) => <li key={k}><a href={`#${k}`}>{m}</a></li>)}</ul></div>}
            <fieldset className="fieldset"><legend>Organisation</legend>
              <div className="form-row">
                <label className="field" htmlFor="organisation">Organisation name <span className="req" aria-hidden="true">*</span><input {...field('organisation')} required maxLength={150} autoComplete="organization" value={info.organisation} onChange={update('organisation')} /><Err k="organisation" /></label>
                <label className="field" htmlFor="type">Organisation type<select id="type" value={info.type} onChange={update('type')}><option value="">Select (optional)</option>{TYPES.map((t) => <option key={t}>{t}</option>)}</select></label>
              </div>
              <div className="form-row">
                <label className="field" htmlFor="contact">Contact person <span className="req" aria-hidden="true">*</span><input {...field('contact')} required maxLength={120} autoComplete="name" value={info.contact} onChange={update('contact')} /><Err k="contact" /></label>
                <label className="field" htmlFor="role">Position <span className="hint">Optional</span><input id="role" maxLength={100} autoComplete="organization-title" value={info.role} onChange={update('role')} /></label>
              </div>
              <div className="form-row">
                <label className="field" htmlFor="telephone">Telephone <span className="req" aria-hidden="true">*</span><input {...field('telephone')} required type="tel" maxLength={20} autoComplete="tel" value={info.telephone} onChange={update('telephone')} /><Err k="telephone" /></label>
                <label className="field" htmlFor="email">Email <span className="req" aria-hidden="true">*</span><input {...field('email')} required type="email" maxLength={150} autoComplete="email" value={info.email} onChange={update('email')} /><Err k="email" /></label>
              </div>
            </fieldset>

            <fieldset className="fieldset"><legend>Requested items</legend>
              <p className="form-help">List each product with its strength or specification. Pack size helps us quote accurately.</p>
              <div className="items-table">
                {items.map((it, i) => <div className="item-row" key={it.id}>
                  <div className="item-row-head"><span>Item {String(i + 1).padStart(2, '0')}</span>{items.length > 1 && <button type="button" className="remove" onClick={() => setItems((c) => c.filter((x) => x.id !== it.id))}><Trash2 size={15} aria-hidden="true" />Remove<span className="visually-hidden"> item {i + 1}</span></button>}</div>
                  <div className="item-fields">
                    <label className="field" htmlFor={`item-${it.id}-description`}>Description <span className="req" aria-hidden="true">*</span><input {...field(`item-${it.id}-description`)} required maxLength={300} value={it.description} onChange={(e) => updateItem(it.id, 'description', e.target.value)} placeholder="Product, strength, specification" /><Err k={`item-${it.id}-description`} /></label>
                    <label className="field" htmlFor={`item-${it.id}-pack`}>Pack size<input id={`item-${it.id}-pack`} maxLength={80} value={it.pack} onChange={(e) => updateItem(it.id, 'pack', e.target.value)} placeholder="e.g. box of 100" /></label>
                    <label className="field" htmlFor={`item-${it.id}-quantity`}>Quantity <span className="req" aria-hidden="true">*</span><input {...field(`item-${it.id}-quantity`)} required inputMode="numeric" pattern="[0-9]*" maxLength={7} value={it.quantity} onChange={(e) => updateItem(it.id, 'quantity', e.target.value.replace(/[^\d]/g, ''))} /><Err k={`item-${it.id}-quantity`} /></label>
                  </div>
                </div>)}
                {items.length < 50 && <button type="button" className="add-item" onClick={() => { const id = nextId.current++; setItems((c) => [...c, newItem(id)]); requestAnimationFrame(() => document.getElementById(`item-${id}-description`)?.focus()); }}><Plus size={18} aria-hidden="true" />Add another item</button>}
              </div>
            </fieldset>

            <fieldset className="fieldset"><legend>Delivery and timing</legend>
              <div className="form-row">
                <label className="field" htmlFor="destination">Delivery town or location <span className="req" aria-hidden="true">*</span><input {...field('destination')} required maxLength={180} value={info.destination} onChange={update('destination')} /><Err k="destination" /></label>
                <label className="field" htmlFor="date">Required by <span className="hint">Optional</span><input {...field('date')} type="date" min={todayLusaka()} value={info.date} onChange={update('date')} /><Err k="date" /></label>
              </div>
              <label className="field" htmlFor="notes">Additional information <span className="hint">Optional. Please do not include patient information.</span><textarea id="notes" rows={4} maxLength={2000} value={info.notes} onChange={update('notes')} /></label>
            </fieldset>
            <button className="btn btn-block" type="submit">Review quotation request<ArrowRight size={17} aria-hidden="true" /></button>
            <p className="form-help"><span className="req" aria-hidden="true">*</span> Required fields</p>
          </form> : <div className="form">
            <h3 tabIndex={-1} style={{ fontSize: 'var(--step-3)' }}>Review your request</h3>
            <dl className="summary">
              <div><dt>Organisation</dt><dd><strong>{info.organisation}</strong>{info.type && ` · ${info.type}`}</dd></div>
              <div><dt>Contact</dt><dd>{info.contact}{info.role && `, ${info.role}`} · {info.telephone} · {info.email}</dd></div>
              <div><dt>Delivery</dt><dd>{info.destination}{info.date && ` · required by ${info.date}`}</dd></div>
              <div><dt>Items ({items.length})</dt><dd><table><thead><tr><th scope="col">#</th><th scope="col">Description</th><th scope="col">Pack</th><th scope="col">Qty</th></tr></thead><tbody>{items.map((it, i) => <tr key={it.id}><td>{i + 1}</td><td>{it.description}</td><td>{it.pack || '—'}</td><td>{it.quantity}</td></tr>)}</tbody></table></dd></div>
              {info.notes && <div><dt>Additional information</dt><dd>{info.notes}</dd></div>}
            </dl>
            <div className="notice warn"><ShieldCheck size={20} aria-hidden="true" /><p>This is a request only. No quotation has been issued and nothing has been sent yet. Your request reaches Bantu Pharmacy only when you send it from your own email.</p></div>
            <a className="btn btn-block" href={mailto(company.email, subject, body)}><Mail size={18} aria-hidden="true" />Open in my email app to send</a>
            <div className="btn-row">
              <button type="button" className="btn btn-outline" onClick={async () => setStatus((await copyText(`${subject}\n\n${body}`)) ? `Request copied. Paste it into an email to ${company.email}.` : 'Copy failed.')}><Copy size={16} aria-hidden="true" />Copy request</button>
              <button type="button" className="btn btn-outline" onClick={download}><Download size={16} aria-hidden="true" />Download .txt</button>
              <button type="button" className="btn btn-outline" onClick={() => { setStep('form'); setStatus(''); }}><ArrowLeft size={16} aria-hidden="true" />Edit details</button>
            </div>
            <p className="copy-status" role="status">{status}</p>
            <p className="small muted">If your email app does not open, copy the request and send it to <a href={`mailto:${company.email}`}>{company.email}</a>, or call {company.institutionalPhone}.</p>
          </div>}
        </div>
      </div>
    </section>
    <NextStep title="Would you rather talk it through?" text={`Call our business line on ${company.institutionalPhone}, or introduce your company if you are a supplier.`}>
      <a className="btn" href={`tel:${company.institutionalPhoneLink}`}>Call the business line</a><Link className="btn btn-outline" to="/supplier-enquiries">Supplier enquiries</Link>
    </NextStep>
  </>;
}
