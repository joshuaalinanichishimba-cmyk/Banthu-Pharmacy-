import { useEffect, useState } from 'react';
import { ArrowUpRight, MapPin, PenLine, Star } from 'lucide-react';
import { company } from '../data/company';

/**
 * Live Google rating.
 *
 * The rating and review count come live from Google through the secure proxy in
 * integrations/google-rating-worker.js (which holds the Places API key server-side).
 * If that endpoint is unavailable or not yet configured, no number is shown: the site
 * never displays a hard-coded or estimated rating. Set VITE_GOOGLE_RATING_ENDPOINT=""
 * to switch the request off entirely.
 */
type Rating = { rating: number; count: number; mapsUri?: string; asOf?: string };

/**
 * Optional dated snapshot, "rating|count|YYYY-MM-DD", for hosts that cannot reach the live endpoint.
 * It is always labelled with its date, and a live rating replaces it as soon as one arrives.
 */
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

/** Secure Cloudflare Worker that holds the Places API key (integrations/google-rating-worker.js). */
const ENDPOINT = (import.meta.env.VITE_GOOGLE_RATING_ENDPOINT as string | undefined)
  ?? 'https://bantu-google-rating.joshuaalinanichishimba.workers.dev/';

function useGoogleRating(): Rating | null {
  const [data, setData] = useState<Rating | null>(SNAPSHOT);
  useEffect(() => {
    if (!ENDPOINT) return;  // empty string disables the request
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5000);
    const run = () =>
      fetch(ENDPOINT, { signal: controller.signal })
        .then((response) => (response.ok ? response.json() : null))
        .then((json) => {
          if (json && typeof json.rating === 'number' && typeof json.userRatingCount === 'number') {
            setData({ rating: json.rating, count: json.userRatingCount, mapsUri: json.googleMapsUri });
          }
        })
        .catch(() => undefined)
        .finally(() => window.clearTimeout(timer));
    // Never compete with the first paint.
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    if (idle) idle(run);
    else window.setTimeout(run, 1200);
    return () => { controller.abort(); window.clearTimeout(timer); };
  }, []);
  return data;
}

function Stars({ value }: { value: number }) {
  return (
    <span className="stars" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={18} strokeWidth={1.5} className={value >= n - 0.25 ? 'is-full' : value >= n - 0.75 ? 'is-half' : ''} />
      ))}
    </span>
  );
}

export function GoogleRatingLine() {
  const rating = useGoogleRating();
  if (!rating) return null;
  return (
    <p className="rating-line">
      <span className="visually-hidden">Rated {rating.rating.toFixed(1)} out of 5 on Google from {rating.count} reviews{rating.asOf ? `, as of ${formatDate(rating.asOf)}` : ''}.</span>
      <strong className="rating-num" aria-hidden="true">{rating.rating.toFixed(1)}</strong>
      <span className="rating-meta" aria-hidden="true">
        <Stars value={rating.rating} />
        <span>{rating.count.toLocaleString('en-GB')} Google {rating.count === 1 ? 'review' : 'reviews'}</span>
        {rating.asOf && <small className="rating-date">As of {formatDate(rating.asOf)}</small>}
      </span>
    </p>
  );
}

/** Full customer-feedback block used on the homepage and contact page. */
export function GoogleFeedback({ compact = false }: { compact?: boolean }) {
  const { google } = company;
  return (
    <section className={`feedback ${compact ? 'feedback-compact' : ''}`} aria-labelledby="feedback-title">
      <div className="wrap feedback-grid">
        <div className="feedback-copy">
          <span className="eyebrow">Customer feedback</span>
          <h2 id="feedback-title">Your experience shapes our service.</h2>
          <p>
            Read what customers say about Bantu Pharmacy on Google, or share your own honest experience.
            Reviews are written and published on Google, not on this website.
          </p>
        </div>
        <div className="feedback-card">
          <div className="feedback-listing">
            <div>
              <small className="feedback-source">Google Business Profile</small>
              <strong>{google.listingName}</strong>
              <span><MapPin size={14} aria-hidden="true" /> Shop 5, Zambia Way, Kitwe</span>
            </div>
          </div>
          <GoogleRatingLine />
          <div className="feedback-actions">
            <a className="button button-solid" href={google.writeReviewUrl} target="_blank" rel="noopener noreferrer">
              <PenLine size={17} aria-hidden="true" /> Write a review on Google
            </a>
            <a className="button button-line" href={google.reviewsUrl} target="_blank" rel="noopener noreferrer">
              Read our Google reviews <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <p className="feedback-note">Opens Google in a new tab. Google may ask you to sign in before posting.</p>
        </div>
      </div>
    </section>
  );
}
