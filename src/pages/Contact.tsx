import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Building2, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { branches, company, primaryBranch } from '../data/company';
import { mailto, whatsappUrl } from '../utils/links';
import { Eyebrow, PageHero, Photo } from '../components/ui';
import { BranchStatus } from '../components/BranchStatus';

const TOPICS = ['General enquiry', 'Product availability', 'Pharmacy services', 'Smart Care', 'Institutional supply', 'Supplier enquiry', 'Branch information', 'Website feedback'];
export default function Contact() {
  const [params] = useSearchParams();
  const [v, setV] = useState({ topic: TOPICS.includes(params.get('topic') ?? '') ? params.get('topic')! : 'General enquiry', name: '', reply: '', branch: '', message: params.get('message') ?? '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV((o) => ({ ...o, [k]: e.target.value }));
  const body = `Enquiry type: ${v.topic}\nName: ${v.name.trim()}\nReply to: ${v.reply.trim()}\nPreferred branch: ${v.branch || 'Not specified'}\n\n${v.message.trim()}`;
  const wa = whatsappUrl(body);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (!v.name.trim()) err.name = 'Enter your name.';
    if (v.reply.trim().length < 6) err.reply = 'Enter an email address or phone number so we can reply.';
    if (v.message.trim().length < 5) err.message = 'Write a short message.';
    setErrors(err);
    if (!Object.keys(err).length) window.location.href = mailto(company.email, `${v.topic}: Bantu Pharmacy website`, body);
  };
  const f = (k: string) => ({ id: `c-${k}`, 'aria-invalid': !!errors[k] || undefined, 'aria-describedby': errors[k] ? `c-${k}-e` : undefined });
  const E = ({ k }: { k: string }) => (errors[k] ? <span className="field-error" id={`c-${k}-e`}>{errors[k]}</span> : null);
  return <>
    <PageHero eyebrow="Contact" title="We’re here to help." lead="Choose the quickest route below, or prepare a message for our team." />
    <section className="section"><div className="wrap two-col">
      <div className="stack">
        <Eyebrow>Direct contact</Eyebrow>
        <h2 className="visually-hidden">Ways to contact us</h2>
        <div className="contact-methods">
          <div className="contact-method"><MessageCircle size={22} aria-hidden="true" /><h3>Smart Care · medicines and products</h3>{company.smartCarePhones.map((p, i) => <a key={p} href={`tel:${company.smartCarePhoneLinks[i]}`}>{p}</a>)}<a href={`mailto:${company.smartCareEmail}`}>{company.smartCareEmail}</a></div>
          <div className="contact-method"><Phone size={22} aria-hidden="true" /><h3>{primaryBranch.name} pharmacy, Zambia Way</h3>{primaryBranch.phoneLink && <a href={`tel:${primaryBranch.phoneLink}`}>{primaryBranch.phone}</a>}<BranchStatus branch={primaryBranch} compact /></div>
          <div className="contact-method"><Building2 size={22} aria-hidden="true" /><h3>Business and institutional enquiries</h3><a href={`tel:${company.institutionalPhoneLink}`}>{company.institutionalPhone}</a><a href={`mailto:${company.email}`}>{company.email}</a></div>
          <div className="contact-method"><MapPin size={22} aria-hidden="true" /><h3>Visit us</h3><p>Zambia Way, near the Post Office, and Obote Avenue (Edinburgh), Kitwe</p><Link to="/branches">Branch details and directions</Link></div>
        </div>
        <Photo name="branch-front" alt="Bantu Pharmacy shopfront on Zambia Way, Kitwe" sizes="(min-width: 960px) 40vw, 100vw" width={828} height={625} />
      </div>
      <div className="form-card">
        <h2>Prepare a message</h2>
        <p className="muted">Your message opens in your own email app for you to review and send. The website does not send or store it.</p>
        <form className="form" onSubmit={submit} noValidate>
          <label className="field" htmlFor="c-topic">What is it about?<select id="c-topic" value={v.topic} onChange={set('topic')}>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select></label>
          {v.topic === 'Institutional supply' && <p className="notice"><span>For itemised orders, the <Link to="/institutional-supply">quotation request</Link> is quicker.</span></p>}
          {v.topic === 'Supplier enquiry' && <p className="notice"><span>Suppliers can use the dedicated <Link to="/supplier-enquiries">supplier introduction</Link>.</span></p>}
          <div className="form-row">
            <label className="field" htmlFor="c-name">Your name <span className="req" aria-hidden="true">*</span><input {...f('name')} maxLength={100} autoComplete="name" value={v.name} onChange={set('name')} /><E k="name" /></label>
            <label className="field" htmlFor="c-reply">Email or phone <span className="req" aria-hidden="true">*</span><input {...f('reply')} maxLength={120} autoComplete="email" value={v.reply} onChange={set('reply')} /><E k="reply" /></label>
          </div>
          <label className="field" htmlFor="c-branch">Preferred branch<select id="c-branch" value={v.branch} onChange={set('branch')}><option value="">Not specified</option>{branches.map((b) => <option key={b.id}>{b.name}</option>)}</select></label>
          <label className="field" htmlFor="c-message">Your message <span className="req" aria-hidden="true">*</span><textarea {...f('message')} rows={6} maxLength={4000} value={v.message} onChange={set('message')} /><E k="message" /></label>
          <p className="form-help"><ShieldCheck size={16} aria-hidden="true" />Please do not include medical records, diagnoses or prescription images.</p>
          <button type="submit" className="btn btn-block"><Mail size={18} aria-hidden="true" />Open in my email app</button>
          {wa && <a className="btn btn-outline btn-block" href={wa} target="_blank" rel="noopener noreferrer">Send with WhatsApp</a>}
        </form>
      </div>
    </div></section>
  </>;
}
