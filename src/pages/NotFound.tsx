import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
const links = [['Find a branch', '/branches'], ['Product categories', '/products'], ['Smart Care', '/smart-care'], ['Request a quotation', '/institutional-supply'], ['Contact us', '/contact']];
export default function NotFound() {
  return <section className="not-found"><div className="wrap">
    <p className="big" aria-hidden="true" data-code="404" />
    <span className="eyebrow">Page not found</span>
    <h1 style={{ marginTop: 16 }}>We couldn’t find that page.</h1>
    <p className="lead" style={{ marginTop: 16, maxWidth: '52ch' }}>The link may have changed, or the page may no longer exist. Press <kbd>/</kbd> to search the website, or choose one of these:</p>
    <nav className="nf-links" aria-label="Helpful links">{links.map(([l, to]) => <Link key={to} to={to}>{l}<ArrowUpRight size={18} aria-hidden="true" /></Link>)}</nav>
    <p style={{ marginTop: 28 }}><Link className="btn" to="/">Back to the home page</Link></p>
  </div></section>;
}
