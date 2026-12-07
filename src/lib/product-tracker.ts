/**
 * Directory tracker: how many listings are live on ReadyGearHub, counted at build time
 * from the same full catalog the Full Source Directory shows, with a milestone that steps
 * every 50 (945 listed -> milestone 900, next 950). Restored Dec 6, 2026 after the
 * Nov 27 full-screen video heroes pushed the old "900+ All listings" board tile far down
 * the home page. No prices or money figures here; it is a plain count.
 */
import { getItems } from './data';
import { buildFullCatalog } from '../data/full-catalog';

export const TRACKER_STEP = 50;

export type TrackerInfo = {
  count: number;
  milestone: number;
  next: number;
  /** 0–100, progress from the last milestone to the next one. */
  pct: number;
  countText: string;
  nextText: string;
};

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
  return { count: n, milestone, next, pct, countText: fmt(n), nextText: fmt(next) };
}

export async function getTracker(): Promise<TrackerInfo> {
  return trackerInfo(await liveListingCount());
}
