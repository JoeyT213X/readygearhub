// Program-status guardrail (conversion upgrade, Dec 2026). Run after `astro build`: node scripts/check-programs.mjs
// Fails the build when a built page carries a tracked partner link for a program that is not approved/live,
// or any link through a network/program we were declined by. A declined or unapproved program must never
// carry live tracked links. Reads statuses straight from packages/catalog/affiliates.ts; never fetches a link
// (fetching tracked links inflates partner click counts).
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const src = readFileSync(new URL('../packages/catalog/affiliates.ts', import.meta.url), 'utf8');
const status = new Map();
for (const m of src.matchAll(/\{\s*id:\s*'([^']+)'[^{}]*?status:\s*'([^']+)'/gs)) status.set(m[1], m[2]);

// Networks / programs that declined us. Any href on these hosts is a failure.
const DECLINED_HOSTS = [
  'flexoffers.com', 'flexlinkspro.com', 'fxo.co', // FlexOffers account 1572451 declined Nov 19, 2026
  'avantlink.com', 'avantlink.net',              // AvantLink declined Nov 20, 2026
  'inflektion.ai',                               // AquaTru not approved Dec 2, 2026
];

const dist = new URL('../dist/', import.meta.url).pathname;
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (p.endsWith('.html')) files.push(p); } })(dist);

let problems = 0;
let tracked = 0;
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  for (const m of html.matchAll(/<a\b[^>]*>/g)) {
    const tag = m[0];
    const href = (tag.match(/href="([^"]+)"/) || [])[1] || '';
    if (!/^https?:/.test(href)) continue;
    let host = '';
    try { host = new URL(href.replace(/&amp;/g, '&')).hostname.replace(/^www\./, ''); } catch { continue; }
    if (DECLINED_HOSTS.some((d) => host === d || host.endsWith('.' + d))) {
      problems++; console.log(`DECLINED-NETWORK ${f.replace(dist, '/')} ${href}`);
    }
    const prog = (tag.match(/data-program="([^"]+)"/) || [])[1];
    if (!prog) continue;
    tracked++;
    const s = status.get(prog);
    if (s !== 'approved' && s !== 'live') { problems++; console.log(`UNAPPROVED ${prog} (${s ?? 'unknown'}) ${f.replace(dist, '/')} ${href}`); }
  }
}
console.log(`check-programs: ${files.length} pages, ${tracked} tracked links checked, ${problems} problem(s)`);
process.exit(problems ? 1 : 0);
