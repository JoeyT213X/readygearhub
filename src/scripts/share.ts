/** Share bar behaviour (src/components/ShareBar.astro): native Web Share + copy link + GA share events. */
const canShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';
const track = (method: string) => {
  const g = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
  if (typeof g === 'function') g('event', 'share', { method, content_type: 'page', item_id: location.pathname });
};
document.querySelectorAll<HTMLElement>('[data-share-native]').forEach((b) => {
  if (canShare) b.hidden = false;
  b.addEventListener('click', (e) => {
    if (!canShare) return;
    e.preventDefault();
    navigator.share({ title: b.dataset.title, text: b.dataset.text, url: b.dataset.url }).then(() => track('native')).catch(() => {});
  });
});
document.querySelectorAll<HTMLElement>('[data-share]').forEach((bar) => {
  bar.querySelectorAll<HTMLElement>('[data-share-method]').forEach((a) => a.addEventListener('click', () => track(a.dataset.shareMethod || 'link')));
  const copy = bar.querySelector<HTMLElement>('[data-share-copy]');
  const label = bar.querySelector<HTMLElement>('[data-share-copy-label]');
  copy?.addEventListener('click', async () => {
    const url = bar.dataset.url || location.href;
    let ok = false;
    try { await navigator.clipboard.writeText(url); ok = true; } catch {
      const t = document.createElement('textarea'); t.value = url; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select(); try { ok = document.execCommand('copy'); } catch { ok = false; } t.remove();
    }
    if (label) { label.textContent = ok ? 'Link copied' : 'Copy failed'; setTimeout(() => { label.textContent = 'Copy link'; }, 2200); }
    if (ok) track('copy');
  });
});
