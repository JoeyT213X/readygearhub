// One place that words every price the site shows (BOTS.md: prices may show only when honest).
// Honest = a real number from the data, a real date it was checked, and a plain "may change".
// Anything without both falls back to where the price lives. Never invent a price or a date.
import priceData from '../data/prices.json';
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** 'YYYY-MM-DD' -> 'Nov 24, 2026'; undefined when it is not a real calendar date. */
export function fmtDate(iso: string | undefined): string | undefined {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso ?? '');
  if (!m) return undefined;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d ? `${MONTHS[mo - 1]} ${d}, ${y}` : undefined;
}

/** "$220" + "2025-11-25" -> "About $220 · checked Nov 25, 2026 · may change". "From $9" and worded labels keep their own wording. */
export function honestPrice(text: string, iso: string | undefined): string | undefined {
  const date = fmtDate(iso);
  if (!date || !/\$\s?\d/.test(text)) return undefined;
  return `${text.startsWith('$') ? 'About ' : ''}${text} · checked ${date} · may change`;
}

/** Existing card labels look like "$367.00 as of Nov 23, 2026" (or "(as of …)"). Re-word them; undefined when undated or not a price. */
export function honestPriceFromLabel(label: string): string | undefined {
  const m = /\s*\(?\bas of (\w{3}) (\d{1,2}), (\d{4})\)?/.exec(label);
  const mo = m ? MONTHS.indexOf(m[1]) + 1 : 0;
  if (!m || !mo) return undefined;
  return honestPrice(label.replace(m[0], '').trim(), `${m[3]}-${String(mo).padStart(2, '0')}-${m[2].padStart(2, '0')}`);
}

/**
 * A marked-down pair, only for items whose data records that the brand's own page showed BOTH a list and a sale price:
 * "Marked down on Wuben’s own product page: list $49.99, now $24.22 · checked Nov 23, 2026 · may change".
 */
export function honestSalePair(list: string, sale: string, source: string, iso: string | undefined): string | undefined {
  const date = fmtDate(iso);
  if (!date || !/\$\s?\d/.test(list) || !/\$\s?\d/.test(sale) || !source) return undefined;
  return `Marked down on ${source}: list ${list}, now ${sale} · checked ${date} · may change`;
}


export type PriceParts = { prefix: string; now: string; amount: number; rest: string; checked: string };

/** "From $99.00 as of Dec 10, 2026" -> { prefix: 'From', now: '$99.00', checked: 'Dec 10, 2026' }. Undefined when undated or not a dollar price. */
export function priceParts(label: string): PriceParts | undefined {
  const m = /^(.*?)(\$[\d,]+(?:\.\d+)?)(.*?)\s*\(?\bas of (\w{3}) (\d{1,2}), (\d{4})\)?\s*$/.exec(label ?? '');
  const mo = m ? MONTHS.indexOf(m[4]) + 1 : 0;
  if (!m || !mo) return undefined;
  const amount = Number(m[2].replace(/[$,]/g, ''));
  return { prefix: m[1].trim(), now: m[2], amount, rest: m[3].replace(/^[\s,;·-]+|[\s,;·-]+$/g, ''), checked: m[4] + ' ' + m[5] + ', ' + m[6] };
}

/** Last refresh date of the price data ("Dec 10, 2026"), written by scripts/price-feed.mjs. */
export const pricesAsOf: string = fmtDate((priceData as { updated?: string }).updated) ?? '';

const byId = new Map(((priceData as { items: { id: string; price: number | null; was?: number; pctOff?: number; checked?: string | null }[] }).items).map((r) => [r.id, r]));

function money(n: number): string { return '$' + n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }); }

/** The merchant's own was-price and percent off for an item, only when the stored current price still matches the shown price. */
export function wasDeal(id: string, shownAmount: number): { was: string; pct: number } | undefined {
  const r = byId.get(id);
  if (!r || !r.was || !r.pctOff || r.price == null || Math.abs(r.price - shownAmount) > 0.005 || r.was <= r.price) return undefined;
  return { was: money(r.was), pct: r.pctOff };
}
