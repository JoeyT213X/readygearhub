/**
 * Directory tracker: how many listings are live on ReadyGearHub, counted at build time
 * from the same full catalog the Full Source Directory shows, with a milestone that steps
 * every 50 (945 listed -> milestone 900, next 950). Restored Dec 6, 2026 after the
 * Nov 27 full-screen video heroes pushed the old "900+ All listings" board tile far down
 * the home page. No prices or money figures here; it is a plain count.
 */
import { getItems } from './data';
import { buildFullCatalog } from '../data/full-catalog';
import { programs, isProgramLive } from '../data/affiliates';

export const TRACKER_STEP = 50;

export type TrackerInfo = {
  count: number;
  milestone: number;
  next: number;
  /** 0–100, progress from the last milestone to the next one. */
  pct: number;
  countText: string;
  nextText: string;
  /** Count rounded down to the 50 step, e.g. "950+". */
  roundedText: string;
  /** Live affiliate brand partners (Amazon counts once), exact. */
  partners: number;
  /** Partners rounded down to the nearest 5, e.g. "35+". */
  partnersText: string;
};

/**
 * Distinct affiliate product brands (kind 'product'; lead and software programs are left out) with live tracked links in packages/catalog/affiliates.ts
 * (status approved/live with a tracking URL). Amazon Associates counts as one. Pending
 * programs never count. Shown rounded down to the nearest 5 so the claim stays conservative.
 */
/** Same brand on two programs (AlorAir crawl-space shop and The Dry Air) counts once. */
const PARTNER_BRAND: Record<string, string> = {
  'alorair-the-dry-air': 'alorair',
};

export function livePartnerCount(): number {
  return new Set(
    programs
      .filter((p) => p.kind === 'product' && isProgramLive(p.id))
      .map((p) => PARTNER_BRAND[p.id] || p.id),
  ).size;
}

let cached: Promise<number> | undefined;

/** Build-time count of live directory listings (memoized per build). */
export function liveListingCount(): Promise<number> {
  cached ??= getItems().then((items) => buildFullCatalog(items).length);
  return cached;
}

export function trackerInfo(count: number): TrackerInfo {
  const n = Math.max(0, Math.floor(Number(count) || 0));
  const milestone = Math.floor(n / TRACKER_STEP) * TRACKER_STEP;
  const next = milestone + TRACKER_STEP;
  const pct = Math.round(((n - milestone) / TRACKER_STEP) * 100);
  const fmt = (v: number) => v.toLocaleString('en-US');
  const partners = livePartnerCount();
  const pr = Math.floor(partners / 5) * 5;
  return {
    count: n, milestone, next, pct, countText: fmt(n), nextText: fmt(next),
    roundedText: milestone > 0 ? `${fmt(milestone)}+` : fmt(n),
    partners, partnersText: pr > 0 ? `${pr}+` : String(partners),
  };
}

export async function getTracker(): Promise<TrackerInfo> {
  return trackerInfo(await liveListingCount());
}
