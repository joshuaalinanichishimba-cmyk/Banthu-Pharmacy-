import { useEffect, useState } from 'react';
import { ArrowUpRight, MapPin, PenLine, Star } from 'lucide-react';
import { SectionHead } from './Layout';

/**
 * Google rating for the verified listing "Bantu Pharmacy" (Shop 5, Zambia Way, Kitwe),
 * Place ID ChIJZ52I8JnpbBkR4B8R6xrOvzc: address, phone and hours match the website.
 *
 * The rating comes live from the secure endpoint in integrations/google-rating-worker.js when it is
 * configured. Until then a verified snapshot (VITE_GOOGLE_RATING_SNAPSHOT="rating|count|YYYY-MM-DD")
 * is shown, always with its date. Nothing is shown if neither is available.
 */
const PLACE_ID = 'ChIJZ52I8JnpbBkR4B8R6xrOvzc';
const links = {
  reviews: `https://search.google.com/local/reviews?placeid=${PLACE_ID}`,
  write: `https://search.google.com/local/writereview?placeid=${PLACE_ID}`,
};
const ENDPOINT = (import.meta.env.VITE_GOOGLE_RATING_ENDPOINT as string | undefined)
  ?? 'https://bantu-google-rating.joshuaalinanichishimba.workers.dev/';

type Rating = { rating: number; count: number; asOf?: string };

const SNAPSHOT: Rating | null = (() => {
  const raw = import.meta.env.VITE_GOOGLE_RATING_SNAPSHOT as string | undefined;
  const [r, c, d] = (raw || '').split('|');
  const rating = Number(r), count = Number(c);
  return raw && rating > 0 && rating <= 5 && count > 0 && /^\d{4}-\d{2}-\d{2}$/.test(d || '') ? { rating, count, asOf: d } : null;
})();

const formatDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};

function useGoogleRating() {
  const [data, setData] = useState<Rating | null>(SNAPSHOT);
  useEffect(() => {
    if (!ENDPOINT) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5000);
    fetch(ENDPOINT, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((json) => {
        if (json && typeof json.rating === 'number' && typeof json.userRatingCount === 'number') setData({ rating: json.rating, count: json.userRatingCount });
      })
      .catch(() => undefined)
      .finally(() => window.clearTimeout(timer));
    return () => { controller.abort(); window.clearTimeout(timer); };
  }, []);
  return data;
}

export function GoogleRating() {
  const rating = useGoogleRating();
  return <section className="section google-rating-section"><div className="wrap">
    <SectionHead label="CUSTOMER FEEDBACK" title="Rated by our customers on Google." description="Read what customers say about Bantu Pharmacy, or share your own honest experience. Reviews are written and published on Google." />
    <div className="google-rating-card">
      <div className="google-rating-score">
        {rating ? <>
          <span className="visually-hidden">Rated {rating.rating.toFixed(1)} out of 5 on Google from {rating.count} reviews{rating.asOf ? `, as of ${formatDate(rating.asOf)}` : ''}.</span>
          <strong aria-hidden="true">{rating.rating.toFixed(1)}</strong>
          <div aria-hidden="true">
            <span className="google-stars">{[1, 2, 3, 4, 5].map((n) => <Star key={n} size={22} strokeWidth={1.5} className={rating.rating >= n - 0.25 ? 'full' : rating.rating >= n - 0.75 ? 'half' : ''} />)}</span>
            <span className="google-count">{rating.count.toLocaleString('en-GB')} Google reviews</span>
            {rating.asOf && <small>As of {formatDate(rating.asOf)}</small>}
          </div>
        </> : <p className="google-fallback">See our reviews on Google.</p>}
      </div>
      <div className="google-rating-listing">
        <span className="eyebrow">GOOGLE BUSINESS PROFILE</span>
        <h3>Bantu Pharmacy</h3>
        <p><MapPin size={16} aria-hidden="true" /> Shop 5, Zambia Way, near the Post Office, Kitwe</p>
        <div className="google-rating-actions">
          <a className="button button-green" href={links.write} target="_blank" rel="noopener noreferrer"><PenLine size={17} aria-hidden="true" />Write a review on Google</a>
          <a className="button button-outline" href={links.reviews} target="_blank" rel="noopener noreferrer">Read our Google reviews<ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
    </div>
  </div></section>;
}
