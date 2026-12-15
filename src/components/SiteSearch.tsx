import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { buildIndex, search, type Hit } from '../utils/search';
import { company } from '../data/company';

const SUGGESTIONS = ['Opening hours', 'Smart Care', 'Prescription', 'Request a quote', 'Veterinary', 'Directions'];

function Highlight({ text, query }: { text: string; query: string }) {
  const terms = query.trim().split(/\s+/).filter((t) => t.length > 2).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (!terms.length) return <>{text}</>;
  const parts = text.split(new RegExp(`(${terms.join('|')})`, 'ig'));
  return <>{parts.map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : p))}</>;
}

export function SiteSearch({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const index = useMemo(buildIndex, []);
  const hits = useMemo(() => search(index, query), [index, query]);

  useEffect(() => {
    const d = dialog.current; if (!d) return;
    if (open && !d.open) { d.showModal(); setQuery(''); setActive(0); requestAnimationFrame(() => input.current?.focus()); }
    if (!open && d.open) d.close();
  }, [open]);

  const go = (hit: Hit) => {
    onClose();
    if (hit.external) { window.location.href = hit.to; return; }
    navigate(hit.to);
  };
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, hits.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === 'Enter' && hits[active]) { e.preventDefault(); go(hits[active]); }
    else if (e.key === 'Escape') { e.preventDefault(); onClose(); }
  };
  useEffect(() => { document.getElementById(`sr-${active}`)?.scrollIntoView({ block: 'nearest' }); }, [active]);

  return <dialog ref={dialog} className="search-dialog" aria-label="Search the website" onClose={onClose} onClick={(e) => { if (e.target === dialog.current) onClose(); }}>
    <div className="search-box">
      <Search size={22} aria-hidden="true" />
      <input ref={input} type="search" value={query} onChange={(e) => { setQuery(e.target.value); setActive(0); }} onKeyDown={onKey}
        placeholder="Search products, services, branches, questions…" aria-label="Search the website" role="combobox" aria-expanded={hits.length > 0}
        aria-controls="search-listbox" aria-activedescendant={hits.length ? `sr-${active}` : undefined} aria-autocomplete="list" autoComplete="off" spellCheck={false} />
      <button type="button" className="icon-btn" onClick={onClose} aria-label="Close search"><X size={20} /></button>
    </div>
    <div className="search-results">
      <p className="visually-hidden" aria-live="polite">{query.trim() ? `${hits.length} result${hits.length === 1 ? '' : 's'}` : ''}</p>
      {!query.trim() && <div className="search-empty"><h3>Popular searches</h3><div className="suggestions">{SUGGESTIONS.map((s) => <button type="button" key={s} onClick={() => { setQuery(s); input.current?.focus(); }}>{s}</button>)}</div>
        <p className="small muted">This search covers information on this website. It does not show live stock: to check a specific product, contact the pharmacy.</p></div>}
      {query.trim() && !hits.length && <div className="search-empty" role="status"><h3>No results for “{query}”</h3>
        <p className="muted">Try a broader word such as “medicine”, “branch” or “quotation”. To ask about a specific product, contact our team on <a href={`tel:${company.institutionalPhoneLink}`}>{company.institutionalPhone}</a> or <a href={`mailto:${company.email}`}>{company.email}</a>.</p>
        <div className="suggestions">{SUGGESTIONS.slice(0, 4).map((s) => <button type="button" key={s} onClick={() => setQuery(s)}>{s}</button>)}</div></div>}
      <div id="search-listbox" role="listbox" aria-label="Search results">
        {hits.map((h, i) => {
          return <div key={h.id} role="presentation">
            <a id={`sr-${i}`} role="option" aria-selected={i === active} className="search-result" href={h.to}
              onMouseMove={() => setActive(i)} onClick={(e) => { e.preventDefault(); go(h); }}>
              <strong><Highlight text={h.title} query={query} /></strong>
              <span><b className="search-tag">{h.group}</b>{h.text.length > 110 ? `${h.text.slice(0, 108)}…` : h.text}</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>;
        })}
      </div>
    </div>
    <div className="search-hint" aria-hidden="true"><span>↑ ↓ to move</span><span>Enter to open</span><span>Esc to close</span></div>
  </dialog>;
}
