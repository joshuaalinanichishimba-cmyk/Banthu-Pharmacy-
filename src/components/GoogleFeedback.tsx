import { useEffect, useState } from 'react';
import { ArrowUpRight, MapPin, PenLine, Star } from 'lucide-react';
import { company } from '../data/company';

/**
 * Live Google rating.
 *
 * The rating is only shown when VITE_GOOGLE_RATING_ENDPOINT points to the secure proxy in
 * integrations/google-rating-worker.js (which holds the Places API key server-side).
 * Without it, or if the request fails, no number is shown: the site never displays a
 * hard-coded or estimated rating.
 */
type Rating = { rating: number; count: number; mapsUri?: string };

const ENDPOINT = import.meta.env.VITE_GOOGLE_RATING_ENDPOINT as string | undefined;

function useGoogleRating(): Rating | null {
  const [data, setData] = useState<Rating | null>(null);
  useEffect(() => {
    if (!ENDPOINT) return;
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
      <Stars value={rating.rating} />
      <span className="visually-hidden">Rated {rating.rating.toFixed(1)} out of 5 on Google from {rating.count} reviews.</span>
      <span aria-hidden="true"><strong>{rating.rating.toFixed(1)}</strong> on Google · {rating.count.toLocaleString('en-GB')} reviews</span>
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
