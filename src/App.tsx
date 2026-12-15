import { Component, lazy, Suspense, type ReactNode } from 'react';
import { Route, Routes, Link } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Seo } from './components/Seo';
import Home from './pages/Home';
import { company } from './data/company';

type RouteModule = { default: React.ComponentType };
/**
 * Lazy route with two extras:
 * - preload(): main.tsx awaits the current route's chunk before the first render, so the page
 *   never flashes a loading state on first visit (no layout shift).
 * - After a new deployment, an open tab can request a chunk that no longer exists: reload once.
 */
function lazyRoute(load: () => Promise<RouteModule>) {
  let Loaded: React.ComponentType | null = null;
  let pending: Promise<RouteModule> | null = null;
  const preload = () => (pending ??= load().then((m) => { sessionStorage.removeItem('chunk-reload'); Loaded = m.default; return m; }).catch((error) => {
    pending = null;
    if (!sessionStorage.getItem('chunk-reload')) { sessionStorage.setItem('chunk-reload', '1'); window.location.reload(); return new Promise<RouteModule>(() => undefined); }
    throw error;
  }));
  const Lazy = lazy(preload);
  const Route = () => (Loaded ? <Loaded /> : <Lazy />);
  Route.preload = preload;
  return Route;
}
const About = lazyRoute(() => import('./pages/About'));
const Products = lazyRoute(() => import('./pages/Products'));
const Services = lazyRoute(() => import('./pages/Services'));
const SmartCare = lazyRoute(() => import('./pages/SmartCare'));
const Institutional = lazyRoute(() => import('./pages/Institutional'));
const Supplier = lazyRoute(() => import('./pages/Supplier'));
const Branches = lazyRoute(() => import('./pages/Branches'));
const Community = lazyRoute(() => import('./pages/Community'));
const Faq = lazyRoute(() => import('./pages/Faq'));
const Contact = lazyRoute(() => import('./pages/Contact'));
const Privacy = lazyRoute(() => import('./pages/Legal').then((m) => ({ default: m.Privacy })));
const Terms = lazyRoute(() => import('./pages/Legal').then((m) => ({ default: m.Terms })));
const NotFound = lazyRoute(() => import('./pages/NotFound'));

export const routePreloads: Record<string, () => Promise<unknown>> = {
  '/about': About.preload, '/products': Products.preload, '/services': Services.preload, '/smart-care': SmartCare.preload,
  '/institutional-supply': Institutional.preload, '/supplier-enquiries': Supplier.preload, '/branches': Branches.preload,
  '/community': Community.preload, '/faq': Faq.preload, '/contact': Contact.preload, '/privacy': Privacy.preload, '/terms': Terms.preload,
};
export const preloadNotFound = NotFound.preload;

class RouteBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return <section className="section"><div className="wrap narrow stack">
      <span className="eyebrow">Something went wrong</span>
      <h1>This page could not load.</h1>
      <p className="lead">Please check your connection and try again. You can still reach us on <a href={`tel:${company.institutionalPhoneLink}`}>{company.institutionalPhone}</a> or <a href={`mailto:${company.email}`}>{company.email}</a>.</p>
      <div className="btn-row"><button type="button" className="btn" onClick={() => window.location.reload()}>Try again</button><Link className="btn btn-outline" to="/" onClick={() => this.setState({ failed: false })}>Go to the home page</Link></div>
    </div></section>;
  }
}

export default function App() {
  return <Layout>
    <Seo />
    <RouteBoundary>
      <Suspense fallback={<div className="route-loading" role="status" aria-label="Loading page"><span /></div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/services" element={<Services />} />
          <Route path="/smart-care" element={<SmartCare />} />
          <Route path="/institutional-supply" element={<Institutional />} />
          <Route path="/supplier-enquiries" element={<Supplier />} />
          <Route path="/branches" element={<Branches />} />
          <Route path="/community" element={<Community />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </RouteBoundary>
  </Layout>;
}
