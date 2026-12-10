/**
 * Page frame (Dec 2026): what the designed ending band, share bar and per-page social image use for a page.
 * Art always comes from the branch background map (src/data/branch-backgrounds.ts) or, for the already-designed
 * pages, from their own existing hero art. Only existing files are used; nothing here changes any page's hero
 * or background.
 */
import { lanes } from '../lib/data';
import { getItems, getGuides } from '../lib/data';
import { sourceCategories } from './source-directory';
import type { BranchBg } from './branch-backgrounds';

export type Frame = {
  /** Friendly branch name for the band kicker and the social image, e.g. "Winter Storm Prep". */
  label: string;
  /** Branch hub link for "More in ..." (null when the page is the hub itself). */
  href: string | null;
  /** Absolute public path of the existing art used for the social image (null = keep og-default.png). */
  ogArt: string | null;
};

const laneName = new Map(lanes.map((l) => [l.slug, l.name]));
const catBySlug = new Map(sourceCategories.map((c) => [c.slug, c.name]));

/** Already-designed pages: social image from their own existing hero art (on-page art untouched). */
const DESIGNED_OG: Record<string, { label: string; art: string | null }> = {
  '/': { label: 'ReadyGearHub', art: null },
  '/doomsday-prepper/': { label: 'Doomsday Prepper', art: '/images/photos/hero-bunker-hatch-1600.webp' },
  '/doomsday-prepper/projects/': { label: 'Doomsday Prepper', art: '/images/photos/hero-bunker-hatch-1600.webp' },
  '/directory/doomsday-prepper/': { label: 'Doomsday Prepper', art: '/images/photos/hero-bunker-hatch-1600.webp' },
  '/directory/drones-robotics/': { label: 'Drones & Robotics', art: '/images/photos/hero-drone-1600.webp' },
  '/about/': { label: 'About', art: '/images/photos/gear-flatlay-1600.webp' },
  '/xmas-deals/': { label: 'Xmas Deals', art: '/images/holiday/hero-wide-1280.webp' },
  '/xmas-treats/': { label: 'Xmas Treats', art: '/images/holiday/treats-hero-wide-1280.webp' },
};

const SECTION: Record<string, [string, string]> = {
  gear: ['Gear', '/gear/'],
  guides: ['Guides', '/guides/'],
  tools: ['Tools', '/tools/'],
  apps: ['Offline apps', '/apps/'],
  kits: ['Storm kits', '/kits/'],
  local: ['Local resources', '/local/'],
  brands: ['Brand spotlights', '/brands/'],
  coloring: ['Coloring', '/coloring/'],
  alerts: ['Live alerts', '/alerts/'],
  'storm-tracker': ['Storm tracker', '/storm-tracker/'],
  'prepper-picks': ["Prepper's Picks", '/prepper-picks/'],
  'winter-deals': ['Winter deals', '/winter-deals/'],
  'winter-storm-ready-checklist': ['Checklists', '/winter-storm-ready-checklist/'],
  updates: ['Community updates', '/updates/'],
  'new-year-reset': ['New Year reset', '/new-year-reset/'],
  resources: ['Resources', '/resources/'],
  directory: ['Source Directory', '/directory/'],
  opportunities: ['Opportunities', '/opportunities/'],
  widgets: ['Widgets', '/widgets/'],
};

let itemLane: Map<string, string> | null = null;
let guideLane: Map<string, string | undefined> | null = null;

export async function frameFor(pathname: string, branch: BranchBg | null): Promise<Frame> {
  let path = pathname.split('?')[0].split('#')[0];
  if (!path.startsWith('/')) path = '/' + path;
  if (!path.endsWith('/')) path += '/';
  const designed = DESIGNED_OG[path];
  if (designed) return { label: designed.label, href: null, ogArt: designed.art };
  const parts = path.split('/').filter(Boolean);
  const ogArt = branch ? '/images/photos/' + branch.art + '-1600.webp' : '/images/photos/gear-flatlay-1600.webp';
  const self = (href: string) => (href === path ? null : href);

  if (parts.length === 1 && laneName.has(parts[0])) return { label: laneName.get(parts[0])!, href: '/gear/', ogArt };
  if (parts[0] === 'gear' && parts.length === 2 && parts[1] !== 'tech') {
    if (!itemLane) itemLane = new Map((await getItems()).map((i) => [i.id, i.data.lane]));
    const lane = itemLane.get(parts[1]);
    if (lane && laneName.has(lane)) return { label: laneName.get(lane)!, href: '/' + lane + '/', ogArt };
  }
  if (parts[0] === 'guides' && parts.length === 2) {
    if (!guideLane) guideLane = new Map((await getGuides()).map((g) => [g.id, g.data.lane as string | undefined]));
    const lane = guideLane.get(parts[1]);
    if (lane && laneName.has(lane)) return { label: laneName.get(lane)! + ' guide', href: '/' + lane + '/', ogArt };
    return { label: 'Guides', href: '/guides/', ogArt };
  }
  if (parts[0] === 'directory' && parts.length === 2 && catBySlug.has(parts[1])) {
    return { label: catBySlug.get(parts[1])!, href: '/directory/', ogArt };
  }
  const sec = SECTION[parts[0]];
  if (sec) return { label: sec[0], href: self(sec[1]), ogArt };
  return { label: branch?.branch.startsWith('Site info') ? 'Site info' : 'ReadyGearHub', href: null, ogArt };
}
