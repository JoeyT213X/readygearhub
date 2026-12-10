/**
 * Per-page social image names (shared by Base.astro and scripts/og-images.mjs).
 * The file name carries a short hash of the title + art + label, so a changed title gets a fresh URL
 * (Facebook and X cache share images by URL).
 */
export const OG_VERSION = 'v1';

export function fnv1a(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, '0');
}

/** "/gear/foo/" -> "gear-foo"; "/" -> "home". */
export function ogSlug(pathname) {
  const p = String(pathname || '/').split('?')[0].split('#')[0].replace(/^\/+|\/+$/g, '').replace(/\.html$/, '');
  return p ? p.replace(/[^a-z0-9]+/gi, '-').toLowerCase().slice(0, 80) : 'home';
}

/** Public path of the generated image, e.g. "/og/gear-foo-1a2b3c4d.jpg". */
export function ogPathFor(pathname, title, art, label) {
  return '/og/' + ogSlug(pathname) + '-' + fnv1a([OG_VERSION, title, art, label].join('|')) + '.jpg';
}

/** Page title without the site suffix, for share text and the image headline. */
export function shareTitle(title) {
  return String(title || '').replace(/\s*[|–—-]\s*ReadyGearHub\s*$/i, '').replace(/:\s*Uses & Where to Buy$/i, '').trim() || 'ReadyGearHub';
}
