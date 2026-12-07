#!/usr/bin/env node
/**
 * ReadyGearHub price FILL (first price for cards that have none). npm run prices:fill -- --candidates file.json --out results.json [--only id,id]
 * Read-only: fetches each candidate's official product page (Shopify product JSON, then JSON-LD / meta tags) or the joined Awin product
 * feed, and writes a results file. scripts/price-fill-apply.mjs then writes prices into the repo. Same honest-price rules as price-feed.mjs:
 *   - only a number the seller's page/feed shows today; never guessed
 *   - a much cheaper variant sold out while a pricier one is buyable -> flagged (variant unclear)
 *   - several variants at different prices -> "From $X" (cheapest available), unless the spread is over 2.5x (flagged, not applied)
 *   - out of stock / no price / blocked page -> flagged, not applied
 *   - Amazon links are never priced (Associates rules)
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { parseMoney } from './lib/price-sources.mjs';

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d; };
const cands = JSON.parse(readFileSync(opt('candidates'), 'utf8'));
const ONLY = opt('only') ? new Set(opt('only').split(',')) : undefined;
const UA = 'Mozilla/5.0 (compatible; ReadyGearHubPriceBot/1.0; +https://readygearhub.com/how-we-price/)';
const HOST_DELAY_MS = 1200;
const MAX_SPREAD = 2.5;
const hostOf = (u) => { try { return new URL(u).hostname.replace(/^www\./, '').toLowerCase(); } catch { return ''; } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const lastHit = new Map();
async function politeFetch(url, init = {}) {
  const h = hostOf(url); const wait = (lastHit.get(h) ?? 0) + HOST_DELAY_MS - Date.now();
  lastHit.set(h, Math.max(Date.now(), (lastHit.get(h) ?? 0) + HOST_DELAY_MS));
  if (wait > 0) await sleep(wait);
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 25000);
  try { return await fetch(url, { redirect: 'follow', ...init, signal: ctl.signal, headers: { 'user-agent': UA, accept: 'text/html,application/json;q=0.9,*/*;q=0.8', ...(init.headers ?? {}) } }); }
  finally { clearTimeout(t); }
}
function walkLd(node, out) {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) return node.forEach((n) => walkLd(n, out));
  const t = [].concat(node['@type'] ?? []);
  if (t.includes('Offer') || t.includes('AggregateOffer')) out.push(node);
  for (const k of Object.keys(node)) walkLd(node[k], out);
}
function fromHtml(html) {
  const offers = [];
  for (const m of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) { try { walkLd(JSON.parse(m[1].trim()), offers); } catch { /* ignore */ } }
  const variants = [];
  for (const o of offers) {
    const price = parseFloat(o.price ?? o.lowPrice ?? o.priceSpecification?.price); const cur = o.priceCurrency ?? o.priceSpecification?.priceCurrency ?? 'USD';
    if (!Number.isFinite(price) || cur !== 'USD') continue;
    variants.push({ price, avail: !/OutOfStock|SoldOut|Discontinued/i.test(String(o.availability ?? '')) });
  }
  if (variants.length) return variants;
  const meta = (names) => { for (const n of names) { const m = new RegExp(`<meta[^>]+(?:property|name|itemprop)=["']${n}["'][^>]*content=["']([^"']+)["']`, 'i').exec(html) ?? new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]*(?:property|name|itemprop)=["']${n}["']`, 'i').exec(html); if (m) return m[1]; } };
  const amt = parseFloat((meta(['product:price:amount', 'og:price:amount']) ?? '').replace(/[^\d.]/g, ''));
  if (Number.isFinite(amt) && (meta(['product:price:currency', 'og:price:currency']) ?? 'USD') === 'USD') return [{ price: amt, avail: !/out.?of.?stock|oos/i.test(meta(['product:availability', 'og:availability']) ?? '') }];
  return [];
}
function decide(variants, how, want) {
  let pool = variants;
  if (want) { const v = variants.filter((x) => String(x.id) === String(want)); if (v.length) pool = v; }
  const avail = pool.filter((x) => x.avail && x.price > 0);
  if (!avail.length) return { status: 'unavailable', how };
  const prices = [...new Set(avail.map((x) => x.price))].sort((a, b) => a - b);
  // the regular model is sold out and only a pricier special edition is buyable: the variant is unclear, so no price
  if (pool.some((x) => !x.avail && x.price > 0 && x.price < prices[0] * 0.6)) return { status: 'ambiguous', how, prices, note: 'a much cheaper variant is sold out; the buyable one may be a special edition' };
  const list = avail.map((x) => x.list).filter((x) => x && x > prices[0]);
  if (prices.length === 1) return { status: 'ok', price: prices[0], from: false, how, list: list[0] };
  if (prices[prices.length - 1] / prices[0] > MAX_SPREAD) return { status: 'ambiguous', how, prices };
  return { status: 'ok', price: prices[0], from: true, how, prices, list: list[0] };
}
async function read(url) {
  const u = new URL(url); const want = u.searchParams.get('variant');
  if (/^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?products\/[^/?#]+/i.test(u.pathname)) {
    try {
      const res = await politeFetch(`${u.origin}${u.pathname.replace(/\/$/, '')}.js`, { headers: { accept: 'application/json' } });
      const body = res.ok ? (await res.text()).trim() : '';
      if (body.startsWith('{')) { // Shopify serves product JSON as text/javascript
        const p = JSON.parse(body);
        if (/discontinued|clearance/i.test(p.title ?? '')) return { status: 'unavailable', how: 'shopify-js', note: 'title says discontinued/clearance' };
        if (Array.isArray(p.variants) && p.variants.length) return decide(p.variants.map((v) => ({ id: v.id, price: v.price / 100, list: v.compare_at_price ? v.compare_at_price / 100 : undefined, avail: !!v.available })), 'shopify-js', want);
      }
    } catch { /* fall through */ }
  }
  const res = await politeFetch(url);
  if (!res.ok) return { status: 'error', error: `HTTP ${res.status}` };
  const html = await res.text();
  if (/Verifying your connection|Just a moment\.\.\.|cf-chl-|Access Denied|px-captcha|Request unsuccessful/i.test(html.slice(0, 6000))) return { status: 'error', error: 'bot challenge page' };
  const v = fromHtml(html);
  if (!v.length) return { status: 'error', error: 'no price data on page' };
  return decide(v, 'json-ld/meta', undefined);
}

const byHost = new Map();
for (const c of cands) { if (ONLY && !ONLY.has(c.id)) continue; if (!c.url) continue; const h = hostOf(c.url); if (!byHost.has(h)) byHost.set(h, []); byHost.get(h).push(c); }
const results = {};
const cache = new Map();
await Promise.all([...byHost.entries()].map(async ([h, list]) => {
  for (const c of list) {
    if (/amazon\.|amzn\./.test(h)) { results[c.id] = { status: 'skipped-amazon' }; continue; }
    let r = cache.get(c.url);
    if (!r) { try { r = await read(c.url); } catch (e) { r = { status: 'error', error: e.message }; } cache.set(c.url, r); }
    results[c.id] = { ...r, url: c.url };
    console.log(c.id, JSON.stringify(r));
  }
}));
writeFileSync(opt('out', '/tmp/fill-results.json'), JSON.stringify(results, null, 2));
const tally = {}; for (const r of Object.values(results)) tally[r.status] = (tally[r.status] ?? 0) + 1;
console.log(tally);
