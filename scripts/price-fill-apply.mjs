#!/usr/bin/env node
/**
 * Applies a price-fill results file (scripts/price-fill.mjs) to the repo: gear frontmatter (price + priceDate), Source Directory cards
 * (price: '$X as of Mon D, YYYY'), and src/data/prices.json records. Only status "ok" results are applied. Existing prices are never
 * overwritten here (use scripts/price-feed.mjs for refreshes). Usage: node scripts/price-fill-apply.mjs results.json [--skip id,id]
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, isoToLabel } from './lib/price-sources.mjs';

const results = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const skipIdx = process.argv.indexOf('--skip');
const skip = new Set(skipIdx > 0 ? process.argv[skipIdx + 1].split(',') : []);
const DATE = '2026-12-07';
const money = (n) => '$' + (Number.isInteger(n) ? n.toLocaleString('en-US') : n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
const cardFile = join(ROOT, 'src/data/source-directory.ts');
let card = readFileSync(cardFile, 'utf8');
const pricesFile = join(ROOT, 'src/data/prices.json');
const pj = JSON.parse(readFileSync(pricesFile, 'utf8'));
const rec = new Map(pj.items.map((r) => [r.id, r]));
const applied = [];

for (const [id, r] of Object.entries(results)) {
  if (r.status !== 'ok' || skip.has(id)) continue;
  const label = (r.from ? 'From ' : '') + money(r.price);
  let touched = false;
  const md = join(ROOT, `src/content/items/${id}.md`);
  if (existsSync(md)) {
    let t = readFileSync(md, 'utf8');
    const fm = /^---\n([\s\S]*?)\n---/.exec(t)[1];
    if (!/^price:/m.test(fm)) {
      t = t.replace(/^(verified:.*)$/m, (m0) => `price: "${label}"\npriceDate: "${DATE}"\n${m0}`);
      if (!/^price:/m.test(t)) t = t.replace(/^---\n([\s\S]*?)\n---/, (m0, f) => `---\n${f}\nprice: "${label}"\npriceDate: "${DATE}"\n---`);
      writeFileSync(md, t); touched = true;
    }
  }
  // card block: "\n  {\n    id: 'x', ... \n  },"
  const re = new RegExp(`(\\n  \\{\\n    id: '${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}',\\n[\\s\\S]*?)(\\n  \\},)`);
  const m = re.exec(card);
  if (m && !/\n    price: '[^']*\$/.test(m[1])) {
    let blk = m[1];
    const line = `    price: '${label} as of ${isoToLabel(DATE)}',`;
    blk = /\n    price: '[^']*',/.test(blk) ? blk.replace(/\n    price: '[^']*',/, () => `\n${line}`) : blk.replace(/(\n    offerLabel: [^\n]*)/, (m0) => `${m0}\n${line}`);
    if (!blk.includes(line)) blk += `\n${line}`;
    card = card.replace(m[1], () => blk); touched = true;
  }
  if (touched) {
    rec.set(id, { id, price: r.price, currency: 'USD', source: 'page', checked: DATE, url: r.url });
    applied.push(id);
  }
}
writeFileSync(cardFile, card);
pj.updated = DATE;
pj.items = [...rec.values()].sort((a, b) => a.id.localeCompare(b.id));
writeFileSync(pricesFile, JSON.stringify(pj, null, 2) + '\n');
console.log(`applied ${applied.length}`);
writeFileSync(process.argv[2].replace(/\.json$/, '-applied.txt'), applied.join('\n') + '\n');
