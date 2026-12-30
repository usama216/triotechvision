/**
 * Cache-busting version for everything under /public/media.
 * Bump it (and `search` in next.config.ts → images.localPatterns) whenever files are
 * replaced under the same names, so browsers and CDNs never show an old copy.
 */
export const MEDIA_VERSION = "2";

export function media<T extends string | undefined>(path: T): T {
  if (!path || !path.startsWith("/media/") || path.includes("?")) return path;
  return `${path}?v=${MEDIA_VERSION}` as T;
}
