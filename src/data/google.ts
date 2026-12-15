/**
 * Google Business Profile for "Bantu Pharmacy" (Shop 5, Zambia Way, Kitwe).
 * Place ID verified against the listing's address, phone and hours.
 *
 * SNAPSHOT is the rating as checked on the listing on the stated date. It is always shown with that
 * date. VITE_GOOGLE_RATING_SNAPSHOT ("rating|count|YYYY-MM-DD") overrides it at build time, and a
 * live endpoint (VITE_GOOGLE_RATING_ENDPOINT, e.g. a Cloudflare Worker that calls the Places API
 * server-side) replaces it at runtime when configured. Separate branch listings are never combined.
 */
export const GOOGLE_PLACE_ID = 'ChIJZ52I8JnpbBkR4B8R6xrOvzc';
export const googleLinks = {
  reviews: `https://search.google.com/local/reviews?placeid=${GOOGLE_PLACE_ID}`,
  write: `https://search.google.com/local/writereview?placeid=${GOOGLE_PLACE_ID}`,
  maps: `https://www.google.com/maps/place/?q=place_id:${GOOGLE_PLACE_ID}`,
};
export type Rating = { rating: number; count: number; asOf?: string };
const DEFAULT_SNAPSHOT = '5.0|99|2026-12-09';
export function parseSnapshot(raw: string | undefined): Rating | null {
  const [r, c, d] = (raw || '').split('|');
  const rating = Number(r), count = Number(c);
  return raw && rating > 0 && rating <= 5 && count > 0 && /^\d{4}-\d{2}-\d{2}$/.test(d || '') ? { rating, count, asOf: d } : null;
}
export const SNAPSHOT: Rating | null = parseSnapshot((import.meta.env.VITE_GOOGLE_RATING_SNAPSHOT as string | undefined) || DEFAULT_SNAPSHOT);
export const RATING_ENDPOINT = (import.meta.env.VITE_GOOGLE_RATING_ENDPOINT as string | undefined) || '';
