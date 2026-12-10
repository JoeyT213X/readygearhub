#!/usr/bin/env node
/**
 * Per-page social images (Dec 2026). Runs after "astro build": finds every page's <meta name="rgh-og"> (written by
 * Base.astro), and renders a 1200x630 JPEG from the page's EXISTING branch art + its title into dist/og/.
 * No new art: the photo is cropped, darkened, and the title is set on it in Archivo Black (fonts vendored in
 * scripts/og-fonts so Netlify renders the same as local).
 *
 * Cache: node_modules/.cache/rgh-og (Netlify keeps node_modules between builds), keyed by the hashed file name,
 * so only new or retitled pages are rendered on a deploy.
 */
import { readdir, readFile, mkdir, copyFile, access, writeFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const dist = join(root, 'dist');
const cacheDir = join(root, 'node_modules', '.cache', 'rgh-og');
const fontDir = join(here, 'og-fonts');
const fcCache = join(root, 'node_modules', '.cache', 'rgh-og-fontconfig');
await mkdir(fcCache, { recursive: true });
const conf = '<?xml version="1.0"?><!DOCTYPE fontconfig SYSTEM "fonts.dtd"><fontconfig><dir>' + fontDir + '</dir><cachedir>' + fcCache + '</cachedir></fontconfig>';
const confPath = join(fcCache, 'fonts.conf');
await writeFile(confPath, conf);
process.env.FONTCONFIG_FILE = confPath;
const sharp = (await import('sharp')).default;

const W = 1200, H = 630, PAD = 72;
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#34;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const clean = (s) => s.replace(/\p{Extended_Pictographic}\uFE0F?/gu, '').replace(/\s+/g, ' ').trim();

async function walk(dir, out = []) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== '_astro' && e.name !== 'og') await walk(p, out); }
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

/** Greedy wrap by an average glyph width for Archivo Black (~0.62em, caps a bit wider). */
function wrap(text, size, maxW, maxLines) {
  const per = Math.floor(maxW / (size * 0.62));
  const words = text.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? cur + ' ' + w : w;
    if (next.length <= per) cur = next;
    else { if (cur) lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    let last = kept[maxLines - 1];
    while (last.length > per - 1) last = last.slice(0, -1);
    kept[maxLines - 1] = last.replace(/[\s,:;–—-]+$/, '') + '…';
    return kept;
  }
  return lines;
}

function overlay(title, kicker) {
  const t = clean(title);
  const size = t.length <= 34 ? 74 : t.length <= 60 ? 62 : 52;
  const lines = wrap(t, size, W - PAD * 2 - 60, 3);
  const lh = Math.round(size * 1.12);
  const k = clean(kicker).toUpperCase();
  const kw = Math.round(k.length * 17.2 + 40);
  const blockH = lines.length * lh;
  const top = Math.max(200, Math.round((H - blockH) / 2 + 10));
  const tl = lines.map((l, i) => '<text x="' + PAD + '" y="' + (top + i * lh + size * 0.8) + '" font-family="Archivo Black" font-size="' + size + '" fill="#ffffff">' + esc(l) + '</text>').join('');
  return Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '">' +
    '<defs>' +
    '<linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0a1612" stop-opacity=".94"/><stop offset=".55" stop-color="#0a1612" stop-opacity=".78"/><stop offset="1" stop-color="#0a1612" stop-opacity=".30"/></linearGradient>' +
    '<linearGradient id="sb" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#0a1612" stop-opacity=".7"/><stop offset=".45" stop-color="#0a1612" stop-opacity="0"/></linearGradient>' +
    '<linearGradient id="bar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f59e0b"/><stop offset=".45" stop-color="#c2410c"/><stop offset="1" stop-color="#7cc8f2"/></linearGradient>' +
    '</defs>' +
    '<rect width="100%" height="100%" fill="url(#sh)"/><rect width="100%" height="100%" fill="url(#sb)"/>' +
    '<rect x="0" y="0" width="' + W + '" height="10" fill="url(#bar)"/>' +
    '<rect x="' + PAD + '" y="' + (top - 82) + '" rx="22" ry="22" width="' + kw + '" height="44" fill="#071520" fill-opacity=".6" stroke="#f59e0b" stroke-opacity=".55" stroke-width="2"/>' +
    '<text x="' + (PAD + 18) + '" y="' + (top - 52) + '" font-family="Archivo Black" font-size="20" letter-spacing="2.5" fill="#fbbf5a">' + esc(k) + '</text>' +
    tl +
    '<text x="' + PAD + '" y="' + (H - 54) + '" font-family="Archivo Black" font-size="34" fill="#ffffff">Ready<tspan fill="#fbbf5a">Gear</tspan>Hub</text>' +
    '<text x="' + (W - PAD) + '" y="' + (H - 58) + '" text-anchor="end" font-family="Archivo Black" font-size="20" letter-spacing="1" fill="#b9cbd8">readygearhub.com</text>' +
    '</svg>');
}

async function exists(p) { try { await access(p); return true; } catch { return false; } }

const t0 = Date.now();
const specs = new Map();
for (const file of await walk(dist)) {
  const html = await readFile(file, 'utf8');
  const m = html.match(/<meta name="rgh-og" content="([^"]+)"/);
  if (!m) continue;
  const spec = JSON.parse(decode(m[1]));
  specs.set(spec.f, spec);
}
await mkdir(cacheDir, { recursive: true });
await mkdir(join(dist, 'og'), { recursive: true });
let rendered = 0, cached = 0, failed = 0;
const list = [...specs.values()];
const work = async (spec) => {
  const name = spec.f.replace(/^\/og\//, '');
  const out = join(dist, 'og', name);
  const hit = join(cacheDir, name);
  if (await exists(hit)) { await copyFile(hit, out); cached++; return; }
  try {
    const art = join(root, 'public', spec.a.replace(/^\//, ''));
    const buf = await sharp(art).resize(W, H, { fit: 'cover', position: 'centre' }).composite([{ input: overlay(spec.t, spec.k) }]).jpeg({ quality: 76, mozjpeg: true }).toBuffer();
    await writeFile(hit, buf);
    await writeFile(out, buf);
    rendered++;
  } catch (e) {
    failed++;
    console.warn('[og] could not render', spec.f, e.message);
    await copyFile(join(root, 'public', 'og-default.png'), out).catch(() => {});
  }
};
for (let i = 0; i < list.length; i += 6) await Promise.all(list.slice(i, i + 6).map(work));
console.log('[og] ' + specs.size + ' page image(s): ' + rendered + ' rendered, ' + cached + ' from cache, ' + failed + ' failed, ' + ((Date.now() - t0) / 1000).toFixed(1) + 's');
if (failed) process.exitCode = 0;
