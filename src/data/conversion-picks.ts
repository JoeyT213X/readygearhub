/**
 * Conversion upgrade (Dec 2026): product picks for tool, app and landing pages.
 *
 * Rules (enforced again at render time in src/lib/picks.ts):
 *  - Only items with a live tracked partner link (affiliate === true).
 *  - Only programs that allow paid search (no NO_PPC programs), so a pick block is safe on any ad landing page.
 *  - Only items with an official product photo (no stock or concept images, nothing hotlinked).
 *  - No prices in pick blocks (Amazon cards never show one; the gear page carries dated prices).
 * Each set lists more ids than a block shows, so a pick that later drops out (program paused, link removed)
 * is replaced by the next one instead of leaving a gap.
 */
export type ShopLink = { label: string; href: string };
export type PickSet = {
  /** Short heading for the rail in the page hero. */
  railTitle: string;
  /** Heading and intro for the full pick grid lower on the page. */
  title: string;
  intro: string;
  ids: string[];
  /** Primary "shop the gear" path for this page. */
  shop: ShopLink;
};

export const PICK_SETS = {
  kit: {
    railTitle: 'Gear that fills out a kit',
    title: 'Kit gear from our partners',
    intro: 'Everyday-useful pieces that cover the light, power and water lines on most kit lists.',
    ids: ['wuben-e7', 'nitecore-nb20000-gen3', 'epic-og-ultimate-travel-bottle', 'nitecore-lr70', 'anker-solix-c1000x-gen2', 'wuben-c3', 'oupes-exodus-350', 'nitecore-nu33'],
    shop: { label: 'Shop kit gear', href: '/power-outage-kits/' },
  },
  outage: {
    railTitle: 'Keep the fridge running',
    title: 'Power for the fridge and freezer',
    intro: 'Energy reserves and backup batteries sized for a refrigerator, plus a light for the kitchen.',
    ids: ['oupes-mega-1', 'anker-solix-c2000-gen2', 'bluetti-ac180', 'oupes-ups-1200', 'anker-solix-c1000x', 'oupes-exodus-700', 'litime-2000w-12v-inverter-ats', 'nitecore-lr70'],
    shop: { label: 'Shop backup power', href: '/home-backup-power-solar/' },
  },
  power: {
    railTitle: 'Energy reserves to compare',
    title: 'Energy reserves and backup batteries',
    intro: 'Run your numbers above, then compare these by capacity (Wh) and output (W) on the maker\u2019s page.',
    ids: ['anker-solix-f3800-plus', 'oupes-mega-2-v2', 'anker-solix-c2000-gen2', 'bluetti-ac180', 'oupes-mega-1', 'oupes-ups-1200', 'anker-solix-bp2000-gen2', 'oupes-exodus-700'],
    shop: { label: 'Shop energy reserves', href: '/home-backup-power-solar/' },
  },
  solar: {
    railTitle: 'Panels and solar kits',
    title: 'Solar panels, kits and parts',
    intro: 'Matched kits are the simplest start; separate panels, controllers and batteries suit a custom build.',
    ids: ['oupes-mega-1-240w-solar-kit', 'oupes-exodus-700-100w-solar-kit', 'oupes-240w-portable-solar-panel', 'oupes-100w-portable-solar-panel', 'litime-diy-solar-generator-kit', 'litime-30a-mppt', 'litime-12v-100ah-group24', 'anker-solix-c300-dc-60w-kit'],
    shop: { label: 'Shop solar', href: '/off-grid-power/' },
  },
  water: {
    railTitle: 'Filters for stored and tap water',
    title: 'Water filters from our partners',
    intro: 'Pitchers and bottles for everyday use, plus under-sink and whole-house systems.',
    ids: ['epic-pure-xp-pitcher', 'epic-og-ultimate-travel-bottle', 'ispring-rcc7', 'epic-smart-shield', 'ispring-df1', 'ispring-wgb21b', 'epic-nano-xp-pitcher', 'ispring-rcd100'],
    shop: { label: 'Shop water gear', href: '/emergency-water/' },
  },
  checklist: {
    railTitle: 'Checklist gear, ready to order',
    title: 'Gear for the checklist',
    intro: 'Light, power and water pieces that cover several checklist lines at once.',
    ids: ['wuben-h1', 'nitecore-lr70', 'nitecore-summit-10', 'epic-og-ultimate-travel-bottle', 'anker-solix-c300-dc-60w-kit', 'wuben-e12r', 'oupes-exodus-350', 'wuben-f5'],
    shop: { label: 'Shop the gear', href: '/gear/' },
  },
  lights: {
    railTitle: 'Lights and power banks',
    title: 'Lights, headlamps and power banks',
    intro: 'Rechargeable lights and USB-C power that earn their place every day, not only in an outage.',
    ids: ['wuben-e7', 'nitecore-edc25', 'wuben-c2', 'nitecore-nb20000-gen3', 'nitecore-hc65-uhe', 'wuben-f5', 'nitecore-sc4', 'wuben-a22'],
    shop: { label: 'Shop lights', href: '/power-outage-kits/' },
  },
  tools: {
    railTitle: 'Popular picks',
    title: 'Popular partner picks',
    intro: 'A mix of power, light and water gear from brands we are partnered with.',
    ids: ['anker-solix-c1000x-gen2', 'wuben-e7', 'epic-pure-xp-pitcher', 'oupes-mega-1', 'nitecore-nb20000-gen3', 'oupes-240w-portable-solar-panel', 'ispring-rcc7', 'nitecore-lr70'],
    shop: { label: 'Shop all gear', href: '/gear/' },
  },
} satisfies Record<string, PickSet>;

export type PickSetId = keyof typeof PICK_SETS;

/** The button path every pick block ends with: one primary button plus category buttons. */
export const SHOP_PATHS: ShopLink[] = [
  { label: 'Backup power', href: '/home-backup-power-solar/' },
  { label: 'Solar', href: '/off-grid-power/' },
  { label: 'Lights & kits', href: '/power-outage-kits/' },
  { label: 'Water', href: '/emergency-water/' },
  { label: 'Everyday carry', href: '/homestead-multi-purpose/' },
  { label: 'Holiday deals', href: '/xmas-deals/' },
  { label: 'Full directory', href: '/directory/' },
];
