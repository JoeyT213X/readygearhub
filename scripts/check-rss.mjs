#!/usr/bin/env node
/** Checks dist/rss.xml: well-formed, absolute https URLs on readygearhub.com, every link is a built page, every enclosure file exists, no street address, no excluded brands. */
import { readFile, stat } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const SITE = 'https://readygearhub.com';
const xml = await readFile(join(dist, 'rss.xml'), 'utf8');
const problems = [];

// Well-formed: balanced tags, only the five XML entities, no stray ampersands or control characters.
const stack = [];
for (const m of xml.matchAll(/<(\/?)([A-Za-z:][\w:.-]*)([^>]*?)(\/?)>/g)) {
  if (m[2] === 'xml' || m[0].startsWith('<?')) continue;
  if (m[4] === '/') continue;
  if (m[1] === '/') { const top = stack.pop(); if (top !== m[2]) problems.push('tag mismatch: </' + m[2] + '> closes <' + top + '>'); }
  else stack.push(m[2]);
}
if (stack.length) problems.push('unclosed tags: ' + stack.join(','));
if (/&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);)/i.test(xml)) problems.push('bare ampersand');
if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(xml)) problems.push('control character');

const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]);
if (items.length < 20) problems.push('only ' + items.length + ' items');
const seen = new Set();
for (const it of items) {
  const get = (t) => (it.match(new RegExp('<' + t + '(?: [^>]*)?>([^<]*)</' + t + '>')) || [])[1];
  for (const t of ['title', 'link', 'guid', 'pubDate', 'description']) if (!get(t)) problems.push('item missing ' + t + ': ' + (get('link') || it.slice(0, 60)));
  const link = get('link') || '';
  if (!link.startsWith(SITE + '/')) problems.push('not absolute: ' + link);
  if (seen.has(link)) problems.push('duplicate: ' + link); seen.add(link);
  try { await stat(join(dist, link.slice(SITE.length), 'index.html')); } catch { problems.push('no built page for ' + link); }
  if (Number.isNaN(Date.parse(get('pubDate') || ''))) problems.push('bad pubDate on ' + link);
  const enc = it.match(/<enclosure url="([^"]+)" length="(\d+)" type="([^"]+)"/);
  if (enc) {
    if (!enc[1].startsWith(SITE + '/')) problems.push('enclosure not absolute: ' + enc[1]);
    try { const s = await stat(join(dist, enc[1].slice(SITE.length))); if (String(s.size) !== enc[2]) problems.push('enclosure length differs: ' + enc[1]); } catch { problems.push('enclosure file missing: ' + enc[1]); }
  } else problems.push('no image enclosure: ' + link);
}
const bad = xml.match(/\b(DJI|Unitree|Autel|Hikvision|Dahua|Baofeng|Starlink)\b/i);
if (bad) problems.push('excluded brand in feed: ' + bad[0]);
if (/\d+\s+[A-Z][a-z]+\s+(Rd|Road|St|Street|Ave|Avenue|Dr|Drive|Ln|Lane)\b/.test(xml)) problems.push('street address pattern in feed');
console.log('check-rss: ' + items.length + ' item(s), ' + problems.length + ' problem(s)');
if (problems.length) { for (const p of problems) console.log('  - ' + p); process.exit(1); }
console.log('check-rss: OK');
