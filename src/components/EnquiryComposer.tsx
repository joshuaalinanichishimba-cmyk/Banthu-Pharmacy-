import { useEffect, useId, useRef, useState } from 'react';
import { Copy, Mail, MessageCircle, Phone, ShieldCheck, X } from 'lucide-react';
import { branches, categories, company, primaryBranch } from '../data/company';
import { copyText, mailto, whatsappUrl } from '../utils/links';

type Props = { open: boolean; onClose: () => void; categoryId?: string };
const blank = { product: '', category: '', quantity: '', branch: '', name: '', reply: '' };

/**
 * Prepares a structured product enquiry. Nothing is sent by the website: the customer reviews the
 * message and sends it from their own email (or WhatsApp, once a verified number is configured).
 */
export function EnquiryComposer({ open, onClose, categoryId }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const uid = useId();
  const [v, setV] = useState(blank);
  const [touched, setTouched] = useState(false);
  const [copied, setCopied] = useState('');

  useEffect(() => {
    const d = ref.current; if (!d) return;
    if (open && !d.open) { d.showModal(); setV({ ...blank, category: categories.find((c) => c.id === categoryId)?.name ?? '' }); setTouched(false); setCopied(''); }
    if (!open && d.open) d.close();
  }, [open, categoryId]);

  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV((o) => ({ ...o, [k]: e.target.value }));
  const errors = { product: !v.product.trim() ? 'Describe the product you are looking for.' : '', name: !v.name.trim() ? 'Enter your name.' : '', reply: !v.reply.trim() ? 'Enter an email address or phone number for our reply.' : '' };
  const valid = !errors.product && !errors.name && !errors.reply;
  const body = `Product enquiry\n\nProduct: ${v.product.trim()}\nCategory: ${v.category || 'Not specified'}\nQuantity: ${v.quantity.trim() || 'Not specified'}\nPreferred branch: ${v.branch || 'Any'}\n\nName: ${v.name.trim()}\nReply to: ${v.reply.trim()}\n\nPlease let me know whether this product is available and the next steps.`;
  const subject = `Product enquiry: ${v.product.trim() || 'product'}`;
  const wa = whatsappUrl(body);
  const guard = (e: React.MouseEvent) => { if (!valid) { e.preventDefault(); setTouched(true); } };
  const err = (k: keyof typeof errors) => touched && errors[k] ? <span className="field-error" id={`${uid}-${k}-e`}>{errors[k]}</span> : null;

  return <dialog ref={ref} className="dialog" aria-labelledby={`${uid}-t`} onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose(); }}>
    <div className="dialog-head">
      <div className="stack"><span className="eyebrow">Product enquiry</span><h2 id={`${uid}-t`}>Ask about a product</h2></div>
      <button type="button" className="icon-btn" onClick={onClose} aria-label="Close"><X size={20} /></button>
    </div>
    <form className="dialog-body" onSubmit={(e) => e.preventDefault()} noValidate>
      <p className="muted">Prepare a message for our pharmacy team. You will review it and send it yourself; nothing is sent from this website, and availability is confirmed only by our staff.</p>
      <label className="field">Product name or description <span className="hint">For example: the medicine name and strength, or the type of item</span>
        <input value={v.product} onChange={set('product')} maxLength={200} required aria-invalid={touched && !!errors.product} aria-describedby={errors.product ? `${uid}-product-e` : undefined} />{err('product')}</label>
      <div className="form-row">
        <label className="field">Category<select value={v.category} onChange={set('category')}><option value="">Not sure</option>{categories.map((c) => <option key={c.id}>{c.name}</option>)}</select></label>
        <label className="field">Quantity <span className="hint">Optional</span><input value={v.quantity} onChange={set('quantity')} maxLength={60} inputMode="text" /></label>
      </div>
      <label className="field">Preferred branch<select value={v.branch} onChange={set('branch')}><option value="">Any branch</option>{branches.map((b) => <option key={b.id}>{b.name}</option>)}</select></label>
      <div className="form-row">
        <label className="field">Your name<input value={v.name} onChange={set('name')} maxLength={100} autoComplete="name" required aria-invalid={touched && !!errors.name} aria-describedby={errors.name ? `${uid}-name-e` : undefined} />{err('name')}</label>
        <label className="field">Email or phone for our reply<input value={v.reply} onChange={set('reply')} maxLength={120} autoComplete="email" required aria-invalid={touched && !!errors.reply} aria-describedby={errors.reply ? `${uid}-reply-e` : undefined} />{err('reply')}</label>
      </div>
      <p className="form-help"><ShieldCheck size={16} aria-hidden="true" />Please do not include medical records, diagnoses or a photo of your prescription. Bring prescriptions to the pharmacy.</p>
      <div>
        <p className="field" style={{ marginBottom: 8 }}>Message preview</p>
        <div className="preview" aria-live="polite">{body}</div>
      </div>
      <div className="btn-row">
        <a className="btn" href={mailto(company.email, subject, body)} onClick={guard}><Mail size={18} aria-hidden="true" />Open in email</a>
        {wa && <a className="btn btn-outline" href={wa} target="_blank" rel="noopener noreferrer" onClick={guard}><MessageCircle size={18} aria-hidden="true" />Open in WhatsApp</a>}
        <button type="button" className="btn btn-outline" onClick={async () => { if (!valid) { setTouched(true); return; } setCopied((await copyText(body)) ? 'Message copied. Paste it into your preferred app.' : 'Copy failed. Please select the preview text instead.'); }}><Copy size={17} aria-hidden="true" />Copy message</button>
        {primaryBranch.phoneLink && <a className="btn btn-outline" href={`tel:${primaryBranch.phoneLink}`}><Phone size={17} aria-hidden="true" />Call {primaryBranch.name}</a>}
      </div>
      <p className="copy-status" role="status">{copied}</p>
    </form>
  </dialog>;
}
