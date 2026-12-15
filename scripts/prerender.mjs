// Post-build step: writes one static HTML file per route with the correct title, description,
// canonical URL, Open Graph tags and structured data, plus sitemap.xml and robots.txt.
// Search engines and social previews therefore see route-specific metadata without running JavaScript.
// Files are written as /about.html etc. so that Cloudflare (html_handling: auto-trailing-slash),
// Vercel (cleanUrls) and GitHub Pages all serve them at /about without a redirect.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const meta = JSON.parse(readFileSync(join(root, 'src/data/routes.json'), 'utf8'));
const site = (process.env.SITE_URL || process.env.VITE_SITE_URL || meta.defaultSiteUrl).replace(/\/$/, '');
const template = readFileSync(join(dist, 'index.html'), 'utf8');
const manifest = JSON.parse(readFileSync(join(dist, '.vite/manifest.json'), 'utf8'));
const pageFile = { '/about': 'About', '/products': 'Products', '/services': 'Services', '/smart-care': 'SmartCare', '/institutional-supply': 'Institutional', '/supplier-enquiries': 'Supplier', '/branches': 'Branches', '/community': 'Community', '/faq': 'Faq', '/contact': 'Contact', '/privacy': 'Legal', '/terms': 'Legal' };
/** modulepreload tags for a route's own chunk and its imports, fetched in parallel with the main bundle. */
function preloadsFor(path) {
  const entry = pageFile[path] && manifest[`src/pages/${pageFile[path]}.tsx`];
  if (!entry) return '';
  const files = new Set([entry.file]);
  const walk = (key) => (manifest[key]?.imports || []).forEach((k) => { if (!manifest[k].isEntry && !files.has(manifest[k].file)) { files.add(manifest[k].file); walk(k); } });
  walk(`src/pages/${pageFile[path]}.tsx`);
  return [...files].filter((f) => !template.includes(f)).map((f) => `<link rel="modulepreload" crossorigin href="/${f}" />`).join('\n    ');
}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const pharmacy = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': `${site}/#organization`, name: 'Bantu Pharmacy Limited', slogan: 'To Live Better', url: `${site}/`, logo: `${site}/images/branding/bantu-official-logo.png`, foundingDate: '2021', email: 'bantupharmacy@gmail.com',
      contactPoint: [
        { '@type': 'ContactPoint', contactType: 'customer service', name: 'Smart Care', telephone: '+260975447770', email: 'bantupharmacy.smartcare@gmail.com', areaServed: 'ZM', availableLanguage: 'en' },
        { '@type': 'ContactPoint', contactType: 'sales', telephone: '+260969295766', email: 'bantupharmacy@gmail.com', areaServed: 'ZM' },
      ] },
    { '@type': 'Pharmacy', '@id': `${site}/branches#shop-5`, name: 'Bantu Pharmacy (Shop 5)', parentOrganization: { '@id': `${site}/#organization` }, url: `${site}/branches#shop-5`, image: `${site}/images/branch-front.webp`, telephone: '+260779096020',
      address: { '@type': 'PostalAddress', streetAddress: 'Shop 5, Plot 19, Zambia Way, near the Post Office', addressLocality: 'Kitwe', postalCode: '50100', addressRegion: 'Copperbelt Province', addressCountry: 'ZM' },
      openingHoursSpecification: [
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '18:00' },
        { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:00', closes: '16:00' },
        { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '09:00', closes: '12:00' },
      ] },
    { '@type': 'Pharmacy', '@id': `${site}/branches#shop-1`, name: 'Bantu Pharmacy (Shop 1)', parentOrganization: { '@id': `${site}/#organization` }, address: { '@type': 'PostalAddress', streetAddress: 'Plot 19, Zambia Way, near the Post Office', addressLocality: 'Kitwe', addressRegion: 'Copperbelt Province', addressCountry: 'ZM' } },
    { '@type': 'Pharmacy', '@id': `${site}/branches#shop-20`, name: 'Bantu Pharmacy (Shop 20)', parentOrganization: { '@id': `${site}/#organization` }, address: { '@type': 'PostalAddress', streetAddress: 'Shop 20, Edinburgh Hotel, Obote Avenue', addressLocality: 'Kitwe', addressRegion: 'Copperbelt Province', addressCountry: 'ZM' } },
    { '@type': 'WebSite', '@id': `${site}/#website`, url: `${site}/`, name: 'Bantu Pharmacy Limited', publisher: { '@id': `${site}/#organization` }, inLanguage: 'en-ZM' },
  ],
};

const links = meta.routes.map((r) => `<a href="${r.path}">${esc(r.title.split(' | ')[0])}</a>`).join(' · ');
function render(route) {
  const url = `${site}${route.path === '/' ? '/' : route.path}`;
  let html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(route.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*"/, `$1${esc(route.description)}"`)
    .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${esc(route.title)}"`)
    .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${esc(route.description)}"`)
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:image" content=")[^"]*"/, `$1${site}${meta.ogImage}"`)
    .replace(/<noscript>[\s\S]*?<\/noscript>/, `<noscript><div style="padding:24px;font-family:Arial,sans-serif;line-height:1.5"><h1>${esc(route.title.split(' | ')[0])}</h1><p>${esc(route.description)}</p><p>Bantu Pharmacy Limited, To Live Better. Shop 5, Plot 19, Zambia Way, near the Post Office, Kitwe, Zambia. Telephone +260 77 909 6020 · Smart Care +260 975 447 770 · bantupharmacy@gmail.com</p><nav>${links}</nav></div></noscript>`);
  if (route.path === '/') {
    html = html.replace('<!--route-preload-->', '<link rel="preload" as="image" href="/images/branch-wide.webp" imagesrcset="/images/branch-wide-480.webp 480w, /images/branch-wide.webp 828w" imagesizes="(min-width: 1000px) 50vw, 100vw" fetchpriority="high" />\n    <script type="application/ld+json">' + JSON.stringify(pharmacy) + '</script>');
  }
  return html.replace('<!--route-preload-->', preloadsFor(route.path));
}

for (const route of meta.routes) {
  writeFileSync(join(dist, route.path === '/' ? 'index.html' : `${route.path.slice(1)}.html`), render(route));
}
const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${meta.routes.map((r) => `  <url><loc>${site}${r.path}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
rmSync(join(dist, '.vite'), { recursive: true, force: true }); // build manifest is not needed in production
console.log(`prerender: ${meta.routes.length} routes written for ${site}`);
