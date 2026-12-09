/**
 * Resolves a file in /public against the deployment base path.
 * Vercel and local dev use '/', GitHub Pages uses '/Banthu-Pharmacy-/'.
 */
export const asset = (path: string): string => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
