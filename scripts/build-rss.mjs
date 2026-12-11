#!/usr/bin/env node
/**
 * RSS feed (Dec 10, 2026): writes dist/rss.xml after "astro build" and the OG-image step, so each item can point at the
 * page's final share image. Titles, descriptions and image links are read from the BUILT page (no copy kept here that can
 * drift); only the list of pages and the first-published dates live in this file. Guides take their date from front matter.
 * Calm copy only: nothing is added to a description. Affiliate offer pages (/opportunities/) are not listed.
 */
import { readdir, readFile, writeFile, stat } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const SITE = 'https://readygearhub.com';

/** Feature pages: path -> first published date (YYYY-MM-DD). Tools and guides are added below. */
const PAGES = {
  '/new-year-reset/': '2026-12-10',
  '/xmas-deals/': '2026-12-05',
  '/xmas-treats/': '2026-12-05',
  '/winter-deals/': '2026-11-23',
  '/winter-storm-ready-checklist/': '2026-11-15',
  '/doomsday-prepper/': '2026-11-25',
  '/prepper-picks/': '2026-11-21',
  '/storm-tracker/': '2026-11-15',
  '/cool-finds/': '2026-12-09',
  '/kits/': '2026-11-15',
  '/tools/': '2026-11-15',
  '/guides/': '2026-11-15',
};
const KITS = {
  '/kits/apartment-outage-kit/': '2026-11-15',
  '/kits/car-winter-kit/': '2026-11-15',
  '/kits/elderly-parent-kit/': '2026-11-15',
  '/kits/homestead-ice-storm-kit/': '2026-11-15',
};
const TOOLS = {
  '/tools/food-storage-calculator/': '2026-12-10',
  '/tools/kit-builder/': '2026-11-15',
  '/tools/outage-timer/': '2026-11-15',
  '/tools/power-sizer/': '2026-11-15',
  '/tools/solar-sizer/': '2026-11-15',
  '/tools/water-calculator/': '2026-11-15',
};

const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#34;/g, '"').replace(/&#39;/g, "'").replace(/&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const meta = (html, re) => { const m = html.match(re); return m ? decode(m[1]) : ''; };

const entries = { ...PAGES, ...KITS, ...TOOLS };
const guideDir = join(root, 'src', 'content', 'guides');
for (const f of await readdir(guideDir)) {
  if (!f.endsWith('.md')) continue;
  const src = await readFile(join(guideDir, f), 'utf8');
  const fm = src.match(/^---\n([\s\S]*?)\n---/);
  const pub = fm && fm[1].match(/^published:\s*['"]?(\d{4}-\d{2}-\d{2})/m);
  if (/^draft:\s*true/m.test(fm ? fm[1] : '')) continue;
  entries['/guides/' + f.replace(/\.md$/, '') + '/'] = pub ? pub[1] : '2026-11-15';
}

const items = [];
for (const [path, date] of Object.entries(entries)) {
  let html;
  try { html = await readFile(join(dist, path, 'index.html'), 'utf8'); } catch { throw new Error('build-rss: no built page for ' + path); }
  const title = meta(html, /<title>([^<]*)<\/title>/);
  const description = meta(html, /<meta name="description" content="([^"]*)"/);
  const og = meta(html, /<meta property="og:image" content="([^"]*)"/);
  if (!title || !description) throw new Error('build-rss: missing title or description on ' + path);
  let enclosure = '';
  if (og.startsWith(SITE + '/')) {
    try {
      const size = (await stat(join(dist, og.slice(SITE.length)))).size;
      const type = /\.png$/i.test(og) ? 'image/png' : 'image/jpeg';
      enclosure = '      <enclosure url="' + esc(og) + '" length="' + size + '" type="' + type + '" />\n';
    } catch { /* image file missing: leave the enclosure out */ }
  }
  items.push({ path, date, title, description, enclosure });
}
items.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.path < b.path ? -1 : 1));

const rfc = (d) => new Date(d + 'T12:00:00Z').toUTCString();
const newest = items[0].date;
const out = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
  '  <channel>',
  '    <title>ReadyGearHub guides, tools and seasonal pages</title>',
  '    <link>' + SITE + '/</link>',
  '    <description>Plain-language outage and storm guides, free planning tools and seasonal gear pages from ReadyGearHub, a gear directory based in Walnut Grove, MS.</description>',
  '    <language>en-us</language>',
  '    <lastBuildDate>' + rfc(newest) + '</lastBuildDate>',
  '    <atom:link href="' + SITE + '/rss.xml" rel="self" type="application/rss+xml" />',
  ...items.map((i) => [
    '    <item>',
    '      <title>' + esc(i.title) + '</title>',
    '      <link>' + SITE + i.path + '</link>',
    '      <guid isPermaLink="true">' + SITE + i.path + '</guid>',
    '      <pubDate>' + rfc(i.date) + '</pubDate>',
    '      <description>' + esc(i.description) + '</description>',
    i.enclosure.replace(/\n$/, ''),
    '    </item>',
  ].filter(Boolean).join('\n')),
  '  </channel>',
  '</rss>',
  '',
].join('\n');
await writeFile(join(dist, 'rss.xml'), out);
console.log('build-rss: wrote dist/rss.xml with ' + items.length + ' item(s), ' + items.filter((i) => i.enclosure).length + ' with an image enclosure');
