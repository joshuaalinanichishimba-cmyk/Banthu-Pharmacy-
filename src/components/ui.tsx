import { useEffect, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import routes from '../data/routes.json';

const RESPONSIVE = new Set(['branch-wide', 'branch-detail', 'branch-front', 'store-exterior']);
type PhotoProps = { name: string; alt: string; caption?: string; framed?: boolean; priority?: boolean; sizes?: string; className?: string; width?: number; height?: number };
/** Approved Bantu Pharmacy photographs only, served as responsive WebP. */
export function Photo({ name, alt, caption, framed, priority, sizes = '(min-width: 1000px) 50vw, 100vw', className = '', width = 828, height = 620 }: PhotoProps) {
  const src = `/images/${name}.webp`;
  const srcSet = RESPONSIVE.has(name) ? `/images/${name}-480.webp 480w, ${src} 828w` : undefined;
  return <figure className={`photo ${framed ? 'framed' : ''} ${className}`}>
    <img src={src} srcSet={srcSet} sizes={srcSet ? sizes : undefined} alt={alt} width={width} height={height}
      loading={priority ? 'eager' : 'lazy'} decoding={priority ? 'sync' : 'async'} fetchPriority={priority ? 'high' : 'auto'} />
    {caption && <figcaption>{caption}</figcaption>}
  </figure>;
}

export function Eyebrow({ children, onDark }: { children: ReactNode; onDark?: boolean }) {
  return <span className={`eyebrow ${onDark ? 'on-dark' : ''}`}>{children}</span>;
}

export function SectionHead({ eyebrow, title, intro, action, split = false, as: H = 'h2', id }: { eyebrow: string; title: ReactNode; intro?: ReactNode; action?: { text: string; to: string }; split?: boolean; as?: 'h1' | 'h2'; id?: string }) {
  return <div className={`section-head ${split ? 'split' : ''}`}>
    <div className="stack"><Eyebrow>{eyebrow}</Eyebrow><H id={id}>{title}</H></div>
    {(intro || action) && <div className="stack">{intro && <p>{intro}</p>}{action && <Link className="link-arrow head-action" to={action.to}>{action.text}<ArrowUpRight size={17} aria-hidden="true" /></Link>}</div>}
  </div>;
}

const titles: Record<string, string> = { '/about': 'About us', '/products': 'Products', '/services': 'Pharmacy services', '/smart-care': 'Smart Care', '/institutional-supply': 'Institutional supply', '/supplier-enquiries': 'Supplier enquiries', '/branches': 'Our branches', '/community': 'Community', '/faq': 'FAQ', '/contact': 'Contact', '/privacy': 'Privacy', '/terms': 'Terms of use' };
export function Breadcrumb() {
  const { pathname } = useLocation();
  const label = titles[pathname];
  if (!label) return null;
  const site = routes.defaultSiteUrl;
  return <nav className="breadcrumb" aria-label="Breadcrumb">
    <ol><li><Link to="/">Home</Link></li><li aria-current="page">{label}</li></ol>
    <script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${site}/` }, { '@type': 'ListItem', position: 2, name: label, item: `${site}${pathname}` }] })}</script>
  </nav>;
}

export function PageHero({ eyebrow, title, lead, photo, children }: { eyebrow: string; title: ReactNode; lead: ReactNode; photo?: { name: string; alt: string; caption?: string }; children?: ReactNode }) {
  return <section className="page-hero">
    <span className="brand-rule" aria-hidden="true" />
    <div className={`wrap page-hero-grid ${photo ? 'with-photo' : ''}`}>
      <div className="page-hero-copy">
        <Breadcrumb />
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {children}
      </div>
      {photo && <Photo name={photo.name} alt={photo.alt} caption={photo.caption} framed priority sizes="(min-width: 1000px) 40vw, 100vw" />}
    </div>
  </section>;
}

export function NextStep({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return <section className="next-step"><div className="wrap next-step-inner"><div><h2>{title}</h2><p>{text}</p></div><div className="btn-row">{children}</div></div></section>;
}

export function Slogan({ stop = true, stacked = false }: { stop?: boolean; stacked?: boolean }) {
  return <>To Live{stacked ? <br /> : ' '}Better{stop && <span className="slogan-stop" aria-hidden="true">.</span>}</>;
}

/** Adds a subtle entrance transition to sections; content is visible without JS or with reduced motion. */
export function useReveal(dep: unknown) {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = [...document.querySelectorAll<HTMLElement>('[data-reveal]')].filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    els.forEach((el) => el.classList.add('reveal'));
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    els.forEach((el) => io.observe(el));
    return () => { io.disconnect(); els.forEach((el) => el.classList.remove('reveal', 'is-visible')); };
  }, [dep]);
}

/** Lets long email addresses wrap at sensible points (after dots and before @) on narrow screens. */
export function BreakableEmail({ email }: { email: string }) {
  const parts = email.split(/(?=@)|(?<=\.)/);
  return <>{parts.map((p, i) => <span key={i}>{i > 0 && <wbr />}{p}</span>)}</>;
}
