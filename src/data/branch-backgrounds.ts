/**
 * Branch backgrounds (dark-background pass, Dec 2026). Every inner page inherits the background art of its branch,
 * like a tree from its parent category. Only existing photo files in public/images/photos are used (no new art).
 *
 * Pages that already carry their own designed look are left exactly as they are (UNCHANGED_PAGES):
 * Dec 9, 2026: plain stock backdrops on category, lane and hub pages were replaced with original photoreal art (art-*).
 * the home page, the Doomsday Prepper pages, the Drones & Robotics directory page, About, and the Xmas pages.
 * Embeddable widgets are left alone too.
 */
import { lanePhoto, photoForGuide, photos } from './images';
import { sourceCategories } from './source-directory';
import { getItems, getGuides } from '../lib/data';
import lanesRaw from './lanes.json';

export type BranchBg = { branch: string; art: string };

const laneSlugs = new Set((lanesRaw as { slug: string }[]).map((l) => l.slug));
const dirPhoto = new Map(sourceCategories.map((c) => [c.slug, c.photo as string | undefined]));

/** Pages that keep their current look. */
export const UNCHANGED_PAGES = new Set([
  '/',
  '/doomsday-prepper/',
  '/doomsday-prepper/projects/',
  '/directory/doomsday-prepper/',
  '/directory/drones-robotics/',
  '/about/',
  '/xmas-deals/',
  '/xmas-treats/',
]);

/** Branch for sections that are not a gear lane, using existing art only. */
const SECTION_BRANCH: Record<string, BranchBg> = {
  tools: { branch: 'Tools (original tech art)', art: 'art-tech' },
  'deals-now': { branch: 'Deals now (Power Outage Kits art)', art: lanePhoto['power-outage-kits'] },
  shop: { branch: 'Shop (Winter Storm Prep art)', art: lanePhoto['winter-storm-prep'] },
  'tools/kit-builder': { branch: 'Tools → kit builder (Winter Storm Prep art)', art: lanePhoto['winter-storm-prep'] },
  'tools/outage-timer': { branch: 'Tools → outage timer (Power Outage Kits art)', art: lanePhoto['power-outage-kits'] },
  'tools/power-sizer': { branch: 'Tools → power sizer (Home Backup Power & Solar art)', art: lanePhoto['home-backup-power-solar'] },
  'tools/solar-sizer': { branch: 'Tools → solar sizer (Off-Grid Power art)', art: lanePhoto['off-grid-power'] },
  'tools/food-storage-calculator': { branch: 'Tools → food storage calculator (original food art)', art: 'art-food' },
  'tools/water-calculator': { branch: 'Tools → water calculator (Water & Food Storage art)', art: lanePhoto['emergency-water'] },
  apps: { branch: 'Offline apps (Power Outage Kits art)', art: lanePhoto['power-outage-kits'] },
  'apps/cold-hold': { branch: 'Apps → Cold Hold (Power Outage Kits art)', art: lanePhoto['power-outage-kits'] },
  'apps/all-accounted': { branch: 'Apps → All Accounted (Winter Storm Prep art)', art: lanePhoto['winter-storm-prep'] },
  'apps/runtime-reserve': { branch: 'Apps → Runtime Reserve (Home Backup Power & Solar art)', art: lanePhoto['home-backup-power-solar'] },
  'apps/aid-dates': { branch: 'Apps → Aid Dates (First Aid & Medical Prep art)', art: lanePhoto['first-aid-medical-prep'] },
  'apps/collar-card': { branch: 'Apps → Collar Card (Homestead & Multi-Purpose art)', art: lanePhoto['homestead-multi-purpose'] },
  kits: { branch: 'Storm kits (Winter Storm Prep art)', art: lanePhoto['winter-storm-prep'] },
  'kits/car-winter-kit': { branch: 'Kits → car winter kit (Vehicle Emergency Kits art)', art: lanePhoto['vehicle-emergency-kits'] },
  'kits/apartment-outage-kit': { branch: 'Kits → apartment outage kit (Power Outage Kits art)', art: lanePhoto['power-outage-kits'] },
  'kits/elderly-parent-kit': { branch: 'Kits → elderly parent kit (Winter Storm Prep art)', art: lanePhoto['winter-storm-prep'] },
  'kits/homestead-ice-storm-kit': { branch: 'Kits → homestead ice storm kit (Homestead & Multi-Purpose art)', art: lanePhoto['homestead-multi-purpose'] },
  'new-year-reset': { branch: 'New Year reset (original Home art)', art: 'art-home' },
  guides: { branch: 'Guides hub (original home art)', art: 'art-home' },
  gear: { branch: 'Gear hub (original readiness art)', art: 'art-safety' },
  'gear/tech': { branch: 'Gear → tech (directory Tech & Gadgets art)', art: 'art-tech' },
  'winter-storm-ready-checklist': { branch: 'Winter Storm Ready Checklist (Winter Storm Prep art)', art: lanePhoto['winter-storm-prep'] },
  'storm-tracker': { branch: 'Storm Tracker (Storm & Hurricane Prep art)', art: lanePhoto['storm-hurricane-prep'] },
  alerts: { branch: 'Live alerts (Storm & Hurricane Prep art)', art: lanePhoto['storm-hurricane-prep'] },
  local: { branch: 'Local resources (Storm & Hurricane Prep art)', art: lanePhoto['storm-hurricane-prep'] },
  resources: { branch: 'Resources (gear flat-lay)', art: 'gear-flatlay' },
  directory: { branch: 'Directory hub (Home Backup Power & Solar art)', art: lanePhoto['home-backup-power-solar'] },
  'directory/audio': { branch: 'Directory → audio (original entertainment art)', art: 'art-entertainment' },
  'directory/fun': { branch: 'Directory → fun & gifts (original entertainment art)', art: 'art-entertainment' },
  brands: { branch: 'Brand pages (Home Backup Power & Solar art)', art: lanePhoto['home-backup-power-solar'] },
  'prepper-picks': { branch: "Prepper's Picks (existing prepper collage)", art: 'hero-prepper-collage' },
  'winter-deals': { branch: 'Winter deals (Winter Storm Prep art)', art: lanePhoto['winter-storm-prep'] },
  updates: { branch: 'Community updates (existing lineworker art)', art: 'lineworker-repair' },
  'cool-finds': { branch: 'Cool Finds (original gadget art)', art: 'art-coolfinds' },
  coloring: { branch: 'Coloring (Homestead & Multi-Purpose art)', art: lanePhoto['homestead-multi-purpose'] },
};

/** Site-info pages (contact, legal, disclosure, signup thanks) share the general gear flat-lay. */
const SITE_INFO = new Set(['contact', 'privacy', 'terms', 'refund-policy', 'affiliate-disclosure', 'accessibility', 'image-credits', 'how-we-price', 'get-featured', 'updates', 'thank-you', 'thanks', 'nourish-interest', 'card-styles-preview', 'shorts-preview', 'opportunities']);

let gearLane: Map<string, string> | null = null;
let guideLane: Map<string, string | undefined> | null = null;

export async function branchBackgroundFor(pathname: string): Promise<BranchBg | null> {
  let path = pathname.split('?')[0].split('#')[0];
  if (!path.startsWith('/')) path = '/' + path;
  if (!path.endsWith('/')) path += '/';
  if (UNCHANGED_PAGES.has(path) || path.startsWith('/widgets/')) return null;
  const parts = path.split('/').filter(Boolean);
  const key = parts.join('/');

  if (parts[0] === 'gear' && parts.length === 2 && parts[1] !== 'tech') {
    if (!gearLane) gearLane = new Map((await getItems()).map((i) => [i.id, i.data.lane]));
    const lane = gearLane.get(parts[1]);
    if (lane && lanePhoto[lane]) return { branch: `Gear → ${lane}`, art: lanePhoto[lane] };
  }
  if (parts[0] === 'guides' && parts.length === 2) {
    if (!guideLane) guideLane = new Map((await getGuides()).map((g) => [g.id, g.data.lane as string | undefined]));
    const art = photoForGuide(parts[1], guideLane.get(parts[1]));
    return { branch: `Guides → ${guideLane.get(parts[1]) ?? 'guides'}`, art };
  }
  if (parts.length === 1 && laneSlugs.has(parts[0])) return { branch: `Category → ${parts[0]}`, art: lanePhoto[parts[0]] ?? 'gear-flatlay' };
  if (parts[0] === 'directory' && parts.length === 2) {
    const p = dirPhoto.get(parts[1]);
    if (p) return { branch: `Directory → ${parts[1]}`, art: p };
  }
  if (SECTION_BRANCH[key]) return SECTION_BRANCH[key];
  if (parts[0] === 'local') return SECTION_BRANCH.local;
  if (parts[0] === 'brands') return SECTION_BRANCH.brands;
  if (parts[0] === 'coloring') return SECTION_BRANCH.coloring;
  if (parts.length === 1 && SITE_INFO.has(parts[0])) return { branch: 'Site info (gear flat-lay)', art: 'gear-flatlay' };
  return { branch: 'Fallback (gear flat-lay)', art: 'gear-flatlay' };
}

export const artFiles = (art: string) => {
  if (!photos[art]) throw new Error(`Branch background "${art}" is not an existing photo`);
  return { w960: `/images/photos/${art}-960.webp`, w1600: `/images/photos/${art}-1600.webp` };
};
