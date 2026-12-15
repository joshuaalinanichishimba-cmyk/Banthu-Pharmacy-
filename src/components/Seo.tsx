import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import meta from '../data/routes.json';

const SITE = ((import.meta.env.VITE_SITE_URL as string | undefined) || meta.defaultSiteUrl).replace(/\/$/, '');
function setMeta(selector: string, attr: 'content' | 'href', value: string) { document.head.querySelector(selector)?.setAttribute(attr, value); }

/** Keeps title, description, canonical and social tags in sync on client-side navigation. The same values are written into static HTML at build time (scripts/prerender.mjs). */
export function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const route = meta.routes.find((r) => r.path === pathname);
    const title = route?.title ?? 'Page not found | Bantu Pharmacy Limited';
    const description = route?.description ?? 'The page you were looking for could not be found. Search the Bantu Pharmacy Limited website or return home.';
    document.title = title;
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', `${SITE}${pathname}`);
    setMeta('link[rel="canonical"]', 'href', `${SITE}${route ? pathname : '/'}`);
    let robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!route) { if (!robots) { robots = document.createElement('meta'); robots.name = 'robots'; document.head.appendChild(robots); } robots.content = 'noindex'; }
    else robots?.remove();
  }, [pathname]);
  return null;
}
