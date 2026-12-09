/**
 * Resolves a file in /public against the deployment base path.
 * Vercel and local dev use '/', GitHub Pages uses '/Banthu-Pharmacy-/'.
 */
export const asset = (path: string): string => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

/** Responsive image attributes for a photo in /public/images that has a matching -480.webp variant. */
export const srcSetFor = (url: string): string | undefined =>
  url.endsWith('.webp') ? `${url.replace(/\.webp$/, '-480.webp')} 480w, ${url} 828w` : undefined;

export const photo = (name: string, sizes = '(max-width: 860px) calc(100vw - 40px), 560px') => {
  const src = asset(`/images/${name}.webp`);
  return { src, srcSet: srcSetFor(src), sizes };
};
