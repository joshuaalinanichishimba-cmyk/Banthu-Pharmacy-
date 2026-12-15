import { useEffect, useState } from 'react';
import { ArrowUpRight, MapPin, PenLine, Star } from 'lucide-react';
import { RATING_ENDPOINT, SNAPSHOT, googleLinks, type Rating } from '../data/google';

const formatDate = (iso: string) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); };

/** Dated snapshot by default; replaced by a live server-side endpoint only when one is configured. Never blocks rendering. */
export function useGoogleRating() {
  const [data, setData] = useState<Rating | null>(SNAPSHOT);
  useEffect(() => {
    if (!RATING_ENDPOINT) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5000);
    fetch(RATING_ENDPOINT, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => { if (json && typeof json.rating === 'number' && typeof json.userRatingCount === 'number' && json.rating <= 5 && json.userRatingCount > 0) setData({ rating: json.rating, count: json.userRatingCount }); })
      .catch(() => undefined)
      .finally(() => window.clearTimeout(timer));
    return () => { controller.abort(); window.clearTimeout(timer); };
  }, []);
  return data;
}

export function Stars({ value, size = 20 }: { value: number; size?: number }) {
  return <span className="rating-stars" aria-hidden="true">{[1, 2, 3, 4, 5].map((n) => <Star key={n} size={size} strokeWidth={1.5} className={value >= n - 0.25 ? '' : 'empty'} fill={value >= n - 0.25 ? 'currentColor' : 'none'} />)}</span>;
}

export function GoogleRating() {
  const rating = useGoogleRating();
  return <div className="rating-band" id="reviews">
    <div className="rating-score">
      {rating ? <>
        <p className="visually-hidden">Rated {rating.rating.toFixed(1)} out of 5 on Google from {rating.count} reviews{rating.asOf ? `, as of ${formatDate(rating.asOf)}` : ''}.</p>
        <strong aria-hidden="true">{rating.rating.toFixed(1)}</strong>
        <div aria-hidden="true"><Stars value={rating.rating} /><span className="rating-count">{rating.count.toLocaleString('en-GB')} Google reviews</span>{rating.asOf && <span className="rating-asof">As of {formatDate(rating.asOf)}</span>}</div>
      </> : <p className="lead">Read what customers say about us on Google.</p>}
    </div>
    <div className="rating-body">
      <span className="eyebrow">Google Business Profile</span>
      <h3>Bantu Pharmacy, Shop 5</h3>
      <address><MapPin size={16} aria-hidden="true" />Zambia Way, near the Post Office, Kitwe</address>
      <div className="btn-row">
        <a className="btn" href={googleLinks.reviews} target="_blank" rel="noopener noreferrer">Read Google reviews<ArrowUpRight size={17} aria-hidden="true" /><span className="visually-hidden"> (opens Google)</span></a>
        <a className="btn btn-outline" href={googleLinks.write} target="_blank" rel="noopener noreferrer"><PenLine size={17} aria-hidden="true" />Write a review<span className="visually-hidden"> (opens Google)</span></a>
      </div>
      <p className="rating-attrib">Ratings and reviews are written by customers and published by Google. This rating is for the Shop 5 listing only.</p>
    </div>
  </div>;
}
