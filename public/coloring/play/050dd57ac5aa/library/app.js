/* ReadyGearHub coloring engine: tap-to-fill SVG regions, marker, eraser, HSL slider, undo/redo, pinch zoom, autosave, PNG, print. */
(() => {
const $ = (id) => document.getElementById(id), NS = 'http://www.w3.org/2000/svg';
const PAL = [
  { g: 'Skin', c: ['#f3d1b0','#e0b184','#c48a5a','#8d5a3b'] },
  { g: 'Earth', c: ['#e8d5a8','#8b5e3c','#5a3a22'] },
  { g: 'Nature', c: ['#5b8c3e','#3d5c34'] },
  { g: 'Sky', c: ['#7eb6d4','#1f3a5f'] },
  { g: 'Warm', c: ['#a63d2a','#d5752a','#e2b14a'] },
  { g: 'Basics', c: ['#ffffff','#8a8a82','#1a1a1a'] },
];
const COLORS = PAL.flatMap((g) => g.c);
let pack, page, svg, fills, ink, st, hist = [], fut = [], tool = 'fill', color = '#a63d2a', z = 1, tx = 0, ty = 0;
const key = () => `rgh-color:${pack.id}:${page.slug}`;
const toast = (t) => { const e = $('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('on'), 1600); };
const save = () => { try { localStorage.setItem(key(), JSON.stringify(st)); } catch (e) { toast('Storage full: progress not saved'); } };
const snap = () => { hist.push(JSON.stringify(st)); if (hist.length > 60) hist.shift(); fut = []; btns(); };
const btns = () => { $('undo').disabled = !hist.length; $('redo').disabled = !fut.length; };

function selectedCats() {
  const all = pack.categories && pack.categories.length
    ? pack.categories
    : [{ slug: pack.id, title: pack.title, audience: pack.audience || '', blurb: '', pages: pack.pages || [] }];
  const q = new URLSearchParams(location.search).get('cats');
  if (!q) return all;
  const want = new Set(q.split(',').map((s) => s.trim()).filter(Boolean));
  const hit = all.filter((c) => want.has(c.slug));
  return hit.length ? hit : all;
}
function thumbSrc(pg) {
  if (pg.file) return pg.file;
  if (pg.svg) return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(pg.svg);
  return '';
}
async function pageSvg(pg) {
  if (pg.svg) return pg.svg;
  const res = await fetch(pg.file);
  if (!res.ok) throw new Error('Could not load ' + pg.file);
  return res.text();
}
let who = 'all'; // library filter: all | kids | adults
Promise.resolve(window.PACK).then(async (p) => {
  pack = p; document.title = p.title; $('ttl').textContent = p.title; $('intro').textContent = p.intro || '';
  if (p.upsell) $('upsell').innerHTML = `<div class="upsell">${p.upsell}</div>`;
  const pal = $('pal'); pal.innerHTML = '';
  PAL.forEach((g) => {
    const wrap = document.createElement('span'); wrap.className = 'pg';
    const lab = document.createElement('b'); lab.textContent = g.g; wrap.append(lab);
    const row = document.createElement('span'); row.className = 'sws';
    g.c.forEach((c) => { const b = document.createElement('button'); b.className = 'sw'; b.style.background = c; b.setAttribute('aria-label', g.g + ' ' + c); b.onclick = () => pick(c); row.append(b); });
    wrap.append(row); pal.append(wrap);
  });
  pick(color);
  home();
  const hp = new URLSearchParams(location.hash.slice(1));
  const slug = hp.get('p'), cat = hp.get('c');
  if (slug) {
    const cats = selectedCats();
    const c = cats.find((x) => x.slug === cat) || cats.find((x) => x.pages.some((pg) => pg.slug === slug)) || cats[0];
    const pg = c && c.pages.find((x) => x.slug === slug || x.slug === decodeURIComponent(slug));
    if (pg) open(pg, c.slug);
  }
});
function home() {
  const cats = selectedCats();
  const fil = $('filters');
  const mixed = cats.some((c) => c.audience === 'kids') && cats.some((c) => c.audience === 'adults');
  if (mixed) {
    fil.classList.remove('hide'); fil.innerHTML = '';
    [['all', 'All pages'], ['kids', 'Kids'], ['adults', 'Adults']].forEach(([id, lab]) => {
      const b = document.createElement('button'); b.textContent = lab; b.setAttribute('aria-pressed', who === id);
      b.onclick = () => { who = id; home(); }; fil.append(b);
    });
  } else fil.classList.add('hide');
  const lib = $('lib'); lib.innerHTML = '';
  const show = cats.filter((c) => who === 'all' || !c.audience || c.audience === who);
  show.forEach((c) => {
    const sec = document.createElement('section'); sec.className = 'cat'; sec.id = 'cat-' + c.slug;
    const whoLab = c.audience === 'kids' ? 'Kids' : c.audience === 'adults' ? 'Adults' : '';
    sec.innerHTML = `<h2>${whoLab ? `<span class="who">${whoLab}</span> ` : ''}${c.title}</h2>` + (c.blurb ? `<p class="blurb">${c.blurb}</p>` : '');
    const g = document.createElement('div'); g.className = 'grid';
    c.pages.forEach((pg) => {
      const b = document.createElement('button');
      const done = localStorage.getItem(`rgh-color:${pack.id}:${pg.slug}`);
      b.innerHTML = `<img class="thumb" src="${thumbSrc(pg)}" alt="" loading="lazy"><span>${pg.title}</span>` + (done ? '<span class="dot">in progress</span>' : '');
      b.onclick = () => open(pg, c.slug); g.append(b);
    });
    sec.append(g); lib.append(sec);
  });
}
async function open(pg, cat) {
  page = pg; location.hash = 'c=' + encodeURIComponent(cat || '') + '&p=' + encodeURIComponent(pg.slug);
  let txt;
  try { txt = await pageSvg(pg); }
  catch (e) { toast('Could not load this page'); return; }
  const doc = new DOMParser().parseFromString(txt, 'image/svg+xml').documentElement;
  svg = document.createElementNS(NS, 'svg'); [...doc.attributes].forEach((a) => svg.setAttribute(a.name, a.value));
  fills = document.createElementNS(NS, 'g'); fills.setAttribute('class', 'fills'); [...doc.childNodes].forEach((n) => fills.append(n.cloneNode(true)));
  const lines = document.createElementNS(NS, 'g'); lines.setAttribute('class', 'lines'); [...doc.childNodes].forEach((n) => { if (n.nodeName !== 'style') lines.append(n.cloneNode(true)); });
  lines.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id'));
  ink = document.createElementNS(NS, 'g'); ink.id = 'ink'; svg.append(fills, ink, lines);
  $('stage').innerHTML = ''; $('stage').append(svg);
  st = JSON.parse(localStorage.getItem(key()) || '{"f":{},"s":[]}'); hist = []; fut = []; btns(); paint();
  document.body.classList.add('edit'); $('back').classList.remove('hide'); $('edbtns').classList.remove('hide'); $('ttl').textContent = page.title;
  requestAnimationFrame(fit);
}
function paint() {
  fills.querySelectorAll('.r').forEach((e) => { e.style.fill = st.f[e.id] || ''; });
  ink.innerHTML = ''; st.s.forEach(addPath);
}
function addPath(s) { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', s.d); p.style.stroke = s.c; p.style.strokeWidth = s.w; ink.append(p); return p; }
function fit() {
  const r = $('stage').getBoundingClientRect(), vb = svg.viewBox.baseVal, k = Math.min((r.width - 16) / vb.width, (r.height - 16) / vb.height);
  svg.setAttribute('width', vb.width * k); svg.setAttribute('height', vb.height * k);
  z = 1; tx = (r.width - vb.width * k) / 2; ty = (r.height - vb.height * k) / 2; xf();
}
const xf = () => { svg.style.transform = `translate(${tx}px,${ty}px) scale(${z})`; };
function zoomAt(px, py, nz) { nz = Math.max(1, Math.min(8, nz)); tx = px - (px - tx) * nz / z; ty = py - (py - ty) * nz / z; z = nz; xf(); }
function toSvg(x, y) { const pt = svg.createSVGPoint(); pt.x = x; pt.y = y; return pt.matrixTransform(svg.getScreenCTM().inverse()); }

// ---- input: tap fills, one finger draws (marker/eraser) or pans (fill, zoomed), two fingers pinch ----
const ptrs = new Map(); let g0 = null, path = null, moved = false, pinched = false;
const stage = $('stage');
stage.addEventListener('pointerdown', (e) => {
  stage.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, [e.clientX, e.clientY]);
  if (ptrs.size === 2) { pinched = true; if (path) { path.el.remove(); path = null; hist.pop(); btns(); } g0 = gest(); return; }
  moved = false; pinched = false; g0 = { x: e.clientX, y: e.clientY, tx, ty };
  if (tool === 'pen') { snap(); const p = toSvg(e.clientX, e.clientY); path = { s: { d: `M${p.x.toFixed(1)},${p.y.toFixed(1)}`, c: color, w: +$('size').value }, }; path.el = addPath(path.s); }
  if (tool === 'erase') { erased = false; eraseAt(e.clientX, e.clientY); }
});
let erased = false;
stage.addEventListener('pointermove', (e) => {
  if (!ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, [e.clientX, e.clientY]);
  if (ptrs.size === 2 && g0) { const g = gest(), r = stage.getBoundingClientRect(); zoomAt(g.x - r.left, g.y - r.top, g0.z * g.d / g0.d); tx += g.x - g0.x; ty += g.y - g0.y; g0 = { ...g, z }; xf(); return; }
  if (Math.hypot(e.clientX - g0.x, e.clientY - g0.y) > 8) moved = true;
  if (path) { const p = toSvg(e.clientX, e.clientY); path.s.d += ` L${p.x.toFixed(1)},${p.y.toFixed(1)}`; path.el.setAttribute('d', path.s.d); }
  else if (tool === 'erase') eraseAt(e.clientX, e.clientY);
  else if (moved && z > 1) { tx = g0.tx + e.clientX - g0.x; ty = g0.ty + e.clientY - g0.y; xf(); }
});
const up = (e) => {
  ptrs.delete(e.pointerId); if (ptrs.size) return;
  if (path) { if (!moved) path.s.d += ' l0.1,0'; st.s.push(path.s); path = null; paint(); save(); }
  else if (!moved && !pinched && tool !== 'pen') fillAt(e.clientX, e.clientY);
  g0 = null;
};
stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
stage.addEventListener('wheel', (e) => { e.preventDefault(); const r = stage.getBoundingClientRect(); zoomAt(e.clientX - r.left, e.clientY - r.top, z * (e.deltaY < 0 ? 1.15 : 1 / 1.15)); }, { passive: false });
function gest() { const [a, b] = [...ptrs.values()]; return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, z }; }
function fillAt(x, y) {
  const el = document.elementsFromPoint(x, y).find((n) => n.classList && n.classList.contains('r') && fills.contains(n)); if (!el) return;
  const c = tool === 'erase' ? undefined : color; if ((st.f[el.id] || undefined) === c) return;
  if (!erased) snap(); if (c) st.f[el.id] = c; else delete st.f[el.id]; el.style.fill = c || ''; save();
}
function eraseAt(x, y) {
  const p = toSvg(x, y), rad = 12 / svg.getScreenCTM().a;
  const hit = st.s.findIndex((s) => { const n = s.d.match(/-?\d+\.?\d*/g); for (let i = 0; i < n.length; i += 2) if (Math.hypot(n[i] - p.x, n[i + 1] - p.y) < s.w / 2 + rad) return true; return false; });
  if (hit < 0) return; if (!erased) { snap(); erased = true; } st.s.splice(hit, 1); paint(); save();
}
function setTool(t) { tool = t; ['fill', 'pen', 'erase'].forEach((n) => $('t-' + n).setAttribute('aria-pressed', n === t)); $('size').classList.toggle('hide', t !== 'pen'); }
$('t-fill').onclick = () => setTool('fill'); $('t-pen').onclick = () => setTool('pen'); $('t-erase').onclick = () => setTool('erase');
$('t-mix').onclick = () => { const h = $('mix').classList.toggle('hide'); $('t-mix').setAttribute('aria-pressed', !h); requestAnimationFrame(fit); };

// ---- color: palette + HSL sliders ----
function hsl2hex(h, s, l) { s /= 100; l /= 100; const f = (n) => { const k = (n + h / 30) % 12, a = s * Math.min(l, 1 - l); return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }; return '#' + f(0) + f(8) + f(4); }
function hex2hsl(hex) { let [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn; let h = 0, s = 0;
  if (d) { s = d / (1 - Math.abs(2 * l - 1)); h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360; } return [Math.round(h), Math.round(s * 100), Math.round(l * 100)]; }
function grads() { const h = +$('h').value, s = +$('s').value, l = +$('l').value;
  $('h').style.setProperty('--g', `linear-gradient(90deg${[0, 60, 120, 180, 240, 300, 360].map((x) => ',' + hsl2hex(x, s, l)).join('')})`);
  $('s').style.setProperty('--g', `linear-gradient(90deg,${hsl2hex(h, 0, l)},${hsl2hex(h, 100, l)})`);
  $('l').style.setProperty('--g', `linear-gradient(90deg,#000,${hsl2hex(h, s, 50)},#fff)`); }
function pick(c, fromSlider) { color = c; $('cur').style.background = c; document.querySelectorAll('.sw').forEach((b) => b.setAttribute('aria-pressed', b.getAttribute('aria-label').toLowerCase().includes(c)));
  if (!fromSlider) { const [h, s, l] = hex2hsl(c); $('h').value = h; $('s').value = s; $('l').value = Math.max(5, Math.min(95, l)); } grads(); if (tool === 'erase') setTool('fill'); }
['h', 's', 'l'].forEach((id) => { $(id).oninput = () => pick(hsl2hex(+$('h').value, +$('s').value, +$('l').value), true); });

// ---- undo / redo / clear / fit ----
$('undo').onclick = () => { if (!hist.length) return; fut.push(JSON.stringify(st)); st = JSON.parse(hist.pop()); paint(); save(); btns(); };
$('redo').onclick = () => { if (!fut.length) return; hist.push(JSON.stringify(st)); st = JSON.parse(fut.pop()); paint(); save(); btns(); };
$('clear').onclick = () => { if (!confirm('Clear this page and start over?')) return; snap(); st = { f: {}, s: [] }; paint(); save(); };
$('zreset').onclick = fit; addEventListener('resize', () => svg && document.body.classList.contains('edit') && fit());
$('back').onclick = () => { document.body.classList.remove('edit'); $('back').classList.add('hide'); $('edbtns').classList.add('hide'); $('ttl').textContent = pack.title; history.replaceState(null, '', location.pathname + location.search); home(); };
addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); (e.shiftKey ? $('redo') : $('undo')).click(); } });

// ---- save PNG / print ----
$('save').onclick = () => {
  const vb = svg.viewBox.baseVal, c = svg.cloneNode(true), W = 1600, H = Math.round(W * vb.height / vb.width);
  c.removeAttribute('style'); c.setAttribute('width', W); c.setAttribute('height', H);
  const css = document.createElementNS(NS, 'style'); css.textContent = '.fills .r{stroke:none}.fills .k,.fills .ln{display:none}.lines .r{fill:none!important}#ink path{fill:none;stroke-linecap:round;stroke-linejoin:round}'; c.prepend(css);
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(c)], { type: 'image/svg+xml' })), img = new Image();
  img.onload = () => { const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.drawImage(img, 0, 0, W, H); URL.revokeObjectURL(url);
    cv.toBlob((b) => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `${page.title.replace(/\W+/g, '-').toLowerCase()}.png`; document.body.append(a); a.click(); a.remove(); toast('Picture saved'); }, 'image/png'); };
  img.src = url;
};
$('print').onclick = () => print();
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js');
})();
