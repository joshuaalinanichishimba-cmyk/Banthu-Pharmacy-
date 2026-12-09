/**
 * Bantu Pharmacy, live Google rating endpoint (Cloudflare Worker).
 *
 * Deploy as the Worker "bantu-google-rating" so it is served at
 * https://bantu-google-rating.joshuaalinanichishimba.workers.dev/ (the address the website and
 * vercel.json's Content-Security-Policy already expect). Needs a Google Cloud project with billing
 * enabled (Places API (New) requires a billing account).
 *
 * What it does
 *   GET /  ->  { rating, userRatingCount, googleMapsUri }  for the verified listing
 *   Place ID ChIJZ52I8JnpbBkR4B8R6xrOvzc ("Bantu Pharmacy", Shop 5, Zambia Way, Kitwe).
 *
 * Why a Worker: the Places API key must never appear in the website's JavaScript or in GitHub.
 * The key lives only in this Worker as an encrypted secret, and the website calls this endpoint.
 *
 * Cost control
 *   - Field mask asks for rating, userRatingCount and googleMapsUri only (Place Details Enterprise SKU,
 *     1,000 free requests per month at the time of writing).
 *   - Responses are cached at the edge for CACHE_SECONDS, so traffic does not multiply API calls.
 *     At 1 hour that is at most ~744 calls a month, inside the free tier. Confirm the cache period
 *     against the current Google Maps Platform Terms before enabling.
 *   - Only GET from the allowed website origins is answered (CORS).
 *   - In Google Cloud, restrict the key to "Places API (New)" and set a daily quota cap.
 *
 * Setup (once approved)
 *   1. Google Cloud: create project, enable billing, enable "Places API (New)", create an API key,
 *      restrict it to Places API (New), set a quota (e.g. 100 requests/day).
 *   2. Cloudflare: create a Worker from this file, then add the secret:
 *        Settings -> Variables and Secrets -> Add -> Secret -> GOOGLE_PLACES_API_KEY
 *   3. Nothing to change on the website: it already requests that address. Until the Worker and
 *      its secret exist, the request fails and the site simply shows no rating.
 */
const PLACE_ID = 'ChIJZ52I8JnpbBkR4B8R6xrOvzc';
const CACHE_SECONDS = 3600;
const ALLOWED_ORIGINS = [
  'https://banthu-pharmacy-website.vercel.app',
  'https://bantu-pharmacy.joshuaalinanichishimba.workers.dev',
  'https://bantu-pharmacy-preview.pages.dev',
  'https://joshuaalinanichishimba-cmyk.github.io',
];

function cors(origin) {
  const allow = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return { 'Access-Control-Allow-Origin': allow, 'Access-Control-Allow-Methods': 'GET', Vary: 'Origin' };
}

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get('Origin') || '';
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors(origin) });
    if (request.method !== 'GET') return new Response('Method not allowed', { status: 405 });
    if (!env.GOOGLE_PLACES_API_KEY) return Response.json({ error: 'not_configured' }, { status: 503, headers: cors(origin) });

    const cache = caches.default;
    const cacheKey = new Request(`https://cache.internal/google-rating/${PLACE_ID}`);
    let cached = await cache.match(cacheKey);
    if (!cached) {
      const upstream = await fetch(`https://places.googleapis.com/v1/places/${PLACE_ID}`, {
        headers: { 'X-Goog-Api-Key': env.GOOGLE_PLACES_API_KEY, 'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri' },
      });
      if (!upstream.ok) return Response.json({ error: 'upstream_unavailable' }, { status: 502, headers: cors(origin) });
      const data = await upstream.json();
      const body = { rating: data.rating ?? null, userRatingCount: data.userRatingCount ?? null, googleMapsUri: data.googleMapsUri ?? null };
      cached = Response.json(body, { headers: { 'Cache-Control': `public, max-age=${CACHE_SECONDS}` } });
      ctx.waitUntil(cache.put(cacheKey, cached.clone()));
    }
    const out = new Response(cached.body, cached);
    Object.entries(cors(origin)).forEach(([k, v]) => out.headers.set(k, v));
    return out;
  },
};
