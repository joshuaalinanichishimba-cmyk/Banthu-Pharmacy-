import { branches, categories, company, faqs, services, smartCare } from '../data/company';

export type SearchItem = { id: string; group: 'Pages' | 'Products' | 'Services' | 'Branches' | 'Questions' | 'Contact'; title: string; text: string; to: string; keywords?: string; external?: boolean };

/** Everyday words people use, mapped to the vocabulary on the website. */
const SYNONYMS: Record<string, string[]> = {
  medicine: ['pharmaceuticals', 'medicines', 'prescription', 'tablets', 'drugs'],
  medicines: ['pharmaceuticals', 'prescription'],
  drug: ['pharmaceuticals', 'medicines'],
  drugs: ['pharmaceuticals', 'medicines'],
  tablets: ['pharmaceuticals', 'medicines'],
  pills: ['pharmaceuticals', 'medicines'],
  chemist: ['pharmacy', 'branches'],
  pharmacist: ['pharmacy', 'guidance', 'services'],
  script: ['prescription'],
  vet: ['agro-veterinary', 'veterinary', 'animal'],
  veterinary: ['agro-veterinary', 'animal'],
  animal: ['agro-veterinary', 'veterinary'],
  livestock: ['agro-veterinary', 'animal'],
  farm: ['agro-veterinary', 'agricultural'],
  beauty: ['cosmetics', 'personal care'],
  skin: ['cosmetics', 'personal care'],
  lotion: ['cosmetics', 'personal care'],
  soap: ['cosmetics', 'personal care', 'hygiene'],
  gloves: ['surgical', 'medical supplies'],
  bandage: ['surgical', 'medical supplies'],
  bandages: ['surgical', 'medical supplies'],
  syringe: ['surgical', 'medical supplies'],
  hospital: ['institutional', 'quotation'],
  clinic: ['institutional', 'quotation'],
  quote: ['quotation', 'institutional'],
  tender: ['quotation', 'institutional'],
  bulk: ['institutional', 'quotation'],
  supplier: ['supplier', 'distributor', 'manufacturer'],
  distributor: ['supplier'],
  location: ['branches', 'address', 'directions'],
  address: ['branches', 'directions'],
  directions: ['branches', 'map'],
  map: ['branches', 'directions'],
  hours: ['opening hours', 'branches'],
  open: ['opening hours', 'branches'],
  phone: ['contact', 'call', 'telephone'],
  call: ['contact', 'telephone', 'smart care'],
  number: ['contact', 'telephone'],
  email: ['contact', 'email'],
  whatsapp: ['contact', 'smart care'],
  review: ['google', 'reviews', 'rating'],
  reviews: ['google', 'rating'],
  rating: ['google', 'reviews'],
  job: ['contact'],
  smartcare: ['smart care'],
};

export function buildIndex(): SearchItem[] {
  const items: SearchItem[] = [
    { id: 'home', group: 'Pages', title: 'Home', text: `${company.name}: ${company.tagline}`, to: '/' },
    { id: 'about', group: 'Pages', title: 'About Bantu Pharmacy', text: 'Our story since 2021, mission, vision, values and what To Live Better means.', to: '/about', keywords: 'history company mission vision values established 2021 team' },
    { id: 'products', group: 'Pages', title: 'Product categories', text: 'Pharmaceuticals, surgical, cosmetics and personal care, agro-veterinary.', to: '/products', keywords: 'catalogue products stock availability enquire' },
    { id: 'services', group: 'Pages', title: 'Pharmacy services', text: 'Prescription dispensing, over-the-counter products and professional guidance.', to: '/services' },
    { id: 'smart-care', group: 'Services', title: 'Smart Care', text: smartCare.summary, to: '/smart-care', keywords: 'smart care call email phone remote convenient prescription' },
    { id: 'institutional', group: 'Pages', title: 'Institutional supply and quotations', text: 'Hospitals, clinics, NGOs, businesses and institutions: request a quotation.', to: '/institutional-supply', keywords: 'quotation quote hospital clinic ngo government bulk tender order supply' },
    { id: 'supplier', group: 'Pages', title: 'Supplier enquiries', text: 'Manufacturers, distributors and authorised suppliers.', to: '/supplier-enquiries', keywords: 'supplier distributor manufacturer catalogue partnership sell to us' },
    { id: 'branches', group: 'Pages', title: 'Our branches', text: 'Addresses, published opening hours, directions and telephone.', to: '/branches', keywords: 'where located location address directions map hours opening near me find us visit' },
    { id: 'reviews', group: 'Pages', title: 'Google reviews', text: 'Read or write a review of Bantu Pharmacy on Google.', to: '/branches#reviews', keywords: 'google review reviews rating stars feedback' },
    { id: 'community', group: 'Pages', title: 'Community involvement', text: 'Outreach, health fairs, seminars and awareness.', to: '/community', keywords: 'outreach community health fair seminar awareness' },
    { id: 'faq', group: 'Pages', title: 'Frequently asked questions', text: 'Answers about branches, products, quotations and Smart Care.', to: '/faq', keywords: 'help questions answers' },
    { id: 'contact', group: 'Contact', title: 'Contact us', text: `${company.institutionalPhone} · ${company.email}`, to: '/contact', keywords: 'contact phone telephone email call enquiry message' },
    { id: 'call-business', group: 'Contact', title: `Call ${company.institutionalPhone}`, text: 'Business and institutional enquiries', to: `tel:${company.institutionalPhoneLink}`, external: true, keywords: 'phone call telephone number business' },
    { id: 'email', group: 'Contact', title: `Email ${company.email}`, text: 'General and business enquiries', to: `mailto:${company.email}`, external: true, keywords: 'email mail' },
    { id: 'privacy', group: 'Pages', title: 'Privacy information', text: 'How this website handles information.', to: '/privacy', keywords: 'privacy data' },
    { id: 'terms', group: 'Pages', title: 'Terms of use', text: 'Website terms.', to: '/terms', keywords: 'terms conditions legal' },
  ];
  categories.forEach((c) => items.push({ id: `cat-${c.id}`, group: 'Products', title: c.name, text: c.short, to: `/products?category=${c.id}`, keywords: `${c.description} products category` }));
  services.forEach((s) => items.push({ id: `svc-${s.id}`, group: 'Services', title: s.name, text: s.short, to: s.id === 'institutional' ? '/institutional-supply' : '/services', keywords: s.detail }));
  branches.forEach((b) => items.push({ id: `br-${b.id}`, group: 'Branches', title: `${b.name}, Kitwe`, text: b.address, to: `/branches#${b.id}`, keywords: `branch location address directions ${b.phone ?? ''} hours` }));
  faqs.forEach((f, i) => items.push({ id: `faq-${i}`, group: 'Questions', title: f.q, text: f.a, to: `/faq#q-${i}` }));
  return items;
}

export const normalise = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9+\s-]/g, ' ').replace(/\s+/g, ' ').trim();
const tokens = (s: string) => normalise(s).split(/[\s-]+/).filter(Boolean);

/** Optimal string alignment distance with an early exit. */
function distance(a: string, b: string, max: number) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    let rowMin = Infinity;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      rowMin = Math.min(rowMin, d[i][j]);
    }
    if (rowMin > max) return max + 1;
  }
  return d[a.length][b.length];
}

function termScore(term: string, words: string[], hay: string): number {
  if (hay.includes(term)) return term.length > 2 ? 3 : 1.5;
  if (term.length < 4) return 0;
  const tol = term.length >= 7 ? 2 : 1;
  for (const w of words) {
    if (w.startsWith(term.slice(0, Math.max(3, term.length - 1)))) return 2;
    if (distance(term, w.slice(0, term.length + 1), tol) <= tol || distance(term, w, tol) <= tol) return 1.5;
  }
  return 0;
}

export type Hit = SearchItem & { score: number };
export function search(index: SearchItem[], query: string): Hit[] {
  const STOP = new Set(['a', 'an', 'the', 'is', 'are', 'you', 'your', 'do', 'i', 'can', 'how', 'what', 'to', 'of', 'for', 'in', 'my', 'me', 'we']);
  const q = tokens(query).filter((t) => !STOP.has(t));
  if (!q.length) return [];
  const hits: Hit[] = [];
  for (const item of index) {
    const title = normalise(item.title);
    const hay = `${title} ${normalise(item.text)} ${normalise(item.keywords ?? '')}`;
    const words = hay.split(/[\s-]+/);
    let score = 0; let matched = 0;
    for (const t of q) {
      let s = termScore(t, words, hay);
      if (!s && SYNONYMS[t]) s = Math.max(0, ...SYNONYMS[t].map((syn) => (hay.includes(normalise(syn)) ? 2 : 0)));
      if (!s) { const fixed = Object.keys(SYNONYMS).find((k) => k.length >= 4 && distance(t, k, 1) <= 1); if (fixed) s = Math.max(0, ...SYNONYMS[fixed].map((syn) => (hay.includes(normalise(syn)) ? 1.5 : 0))); }
      if (s) { matched++; score += s; const ts = termScore(t, title.split(/[\s-]+/), title); if (ts) score += ts; }
    }
    if (matched === q.length || (q.length > 2 && matched >= q.length - 1)) {
      if (item.group === 'Questions') score -= 0.5;
      hits.push({ ...item, score });
    }
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, 12);
}
