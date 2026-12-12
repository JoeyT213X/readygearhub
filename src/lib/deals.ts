/**
 * Sales pass (Dec 11, 2026): "Today's deals" picks.
 * Rules: only tracked partner links (affiliate), only programs that allow paid search (so every block is safe on an
 * ad landing page), a real dated price from the data, an official product photo, never Amazon and never a
 * store-front card. % off only from the merchant's own was-price (wasDeal); codes only from partner-codes.ts.
 */
import type { CatalogItem } from '../data/full-catalog';
import { isPpcAllowed, programs } from '../data/affiliates';
import { priceParts, wasDeal, type PriceParts } from './price';
import { productPhotoFor } from '../data/product-photos';
import { couponCodeFor, couponTermsFor } from '../data/listing-actions';

export type DealPick = {
  item: CatalogItem;
  pp: PriceParts;
  deal?: { was: string; pct: number };
  code?: string;
  terms?: string;
  photo: NonNullable<ReturnType<typeof productPhotoFor>>;
};

/**
 * Ad-safe partner allowlist: the programs already audited for paid-search landing pages in the Dec 7, 2026
 * conversion upgrade (src/data/conversion-picks.ts). All are ppcAllowed (not in noPpcProgramIds). Add a partner here
 * only after its terms are confirmed to allow paid-search traffic to our own pages.
 */
export const AD_SAFE_PROGRAMS = new Set(['anker-solix', 'bluetti', 'epic-water-filters', 'ispring', 'litime', 'nitecore', 'oupes', 'wuben']);

const liveProgram = new Set(programs.filter((p) => p.status === 'live' || p.status === 'approved').map((p) => p.id));

export function isDealEligible(item: CatalogItem): boolean {
  if (!item.affiliate || item.hideOnPaid || !item.programId) return false;
  if (!AD_SAFE_PROGRAMS.has(item.programId) || !isPpcAllowed(item.programId) || !liveProgram.has(item.programId)) return false;
  if (item.programId === 'amazon' || /amazon\.com|amzn\.to/i.test(item.href || '')) return false;
  if (item.storeLevel || (item.kind !== 'partner' && item.kind !== 'gear')) return false;
  return true;
}

export function toDealPick(item: CatalogItem): DealPick | undefined {
  if (!isDealEligible(item)) return undefined;
  const pp = priceParts(item.priceLabel);
  if (!pp) return undefined;
  const photo = productPhotoFor({ id: item.id });
  if (!photo || photo.concept) return undefined;
  const deal = wasDeal(item.id, pp.amount);
  const code = couponCodeFor(item);
  return { item, pp, deal, code, terms: code ? couponTermsFor(item) : undefined, photo };
}

/** Best verified deals: % off first, then a checkout code, at most `perProgram` per partner for variety. */
export function dealPicks(catalog: CatalogItem[], opts: { limit?: number; perProgram?: number; filter?: (i: CatalogItem) => boolean; exclude?: Set<string> } = {}): DealPick[] {
  const { limit = 8, perProgram = 2, filter, exclude } = opts;
  const seen = new Set<string>();
  const cands: DealPick[] = [];
  for (const item of catalog) {
    if (seen.has(item.id) || exclude?.has(item.id)) continue;
    seen.add(item.id);
    if (filter && !filter(item)) continue;
    const p = toDealPick(item);
    if (p) cands.push(p);
  }
  const score = (p: DealPick) => (p.deal?.pct ?? 0) + (p.code ? 12 : 0);
  cands.sort((a, b) => score(b) - score(a) || a.pp.amount - b.pp.amount);
  const per = new Map<string, number>();
  const out: DealPick[] = [];
  for (const p of cands) {
    if (out.length >= limit) break;
    const n = per.get(p.item.programId) ?? 0;
    if (n >= perProgram) continue;
    per.set(p.item.programId, n + 1);
    out.push(p);
  }
  return out;
}
