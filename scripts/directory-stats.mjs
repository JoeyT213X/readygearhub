// Export the directory tracker numbers from the built site so the Shorts end card uses the same
// figures as the site. Run after `npm run build`:  node scripts/directory-stats.mjs [outfile]
// Default outfile: /workspace/rgh-videos/directory-stats.json (box only; not part of the Netlify build).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
const out = process.argv[2] || '/workspace/rgh-videos/directory-stats.json';
const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
const tag = html.match(/<div[^>]*data-rgh-stats[^>]*>/);
if (!tag) { console.error('directory-stats: no data-rgh-stats footer found in dist/index.html'); process.exit(1); }
const attr = (n) => (tag[0].match(new RegExp(`data-${n}="([^"]*)"`)) || [])[1];
const now = new Date();
const checked = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
const stats = {
  products: Number(attr('products')),
  products_rounded: Number(attr('products-rounded')),
  brand_partners: Number(String(attr('partners-rounded')).replace('+', '')),
  checked,
  products_label: `${Number(attr('products-rounded')).toLocaleString('en-US')}+ products listed`,
  brand_partners_label: `${attr('partners-rounded')} brand partners`,
  brand_partners_exact: Number(attr('partners')),
  note: 'products = live directory listings at build time; products_rounded and brand_partners are rounded down (50 and 5 steps). Amazon counts as one partner.',
};
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify(stats, null, 2) + '\n');
console.log(`directory-stats: wrote ${out}`, stats);
