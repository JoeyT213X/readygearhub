/**
 * Christmas 2026 dressing for ReadyGearHub.
 *
 * To take it down after the season:
 *   1. Set HOLIDAY.enabled to false, or
 *   2. Wait until HOLIDAY.endsOn (America/Chicago calendar date).
 *
 * Either one removes the body class `season-xmas`, the header buttons,
 * the logo hat, snow, and snowmen. The /xmas-deals/ and /xmas-treats/
 * pages stay up as ordinary gift lists so existing links do not break;
 * they just lose the seasonal chrome.
 */
import pricesJson from './prices.json';
import { winterDeals } from './winter-deals';
import { fmtDate } from '../lib/price';
import type { CatalogItem } from './full-catalog';
import { amazonCatalogItems } from './amazon-picks';

export const HOLIDAY = {
  /** Master switch. Flip to false to remove holiday dressing immediately. */
  enabled: true,
  /** First America/Chicago calendar date the dressing may appear. */
  startsOn: '2026-11-20',
  /** First America/Chicago calendar date the dressing is off. */
  endsOn: '2027-01-07',
} as const;

export function chicagoDate(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Chicago',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

export function isHolidaySeason(now = new Date()): boolean {
  if (!HOLIDAY.enabled) return false;
  const today = chicagoDate(now);
  return today >= HOLIDAY.startsOn && today < HOLIDAY.endsOn;
}

export const holidayShippingNote =
  'Sellers set their own order-by dates for holiday arrival. We do not publish a cutoff, because it depends on the store and the shipping method. Check the product page before you buy, especially later in December.';

export type HolidayArtId = 'elf-gifts' | 'snowman' | 'reindeer' | 'elves-power' | 'stocking' | 'treats';

export const holidayArt: Record<HolidayArtId, { alt: string }> = {
  'elf-gifts': {
    alt: 'A cheerful Christmas elf sitting in the snow with wrapped gift boxes, holly, a flashlight and a lantern.',
  },
  snowman: {
    alt: 'A cheerful snowman in a Santa hat and plaid scarf, standing in the snow with winter boots, gift boxes, holly and string lights.',
  },
  reindeer: {
    alt: "One of Santa's reindeer in a red ribbon harness, standing in the snow by a hanging lantern, holly, gift boxes and a lit cabin.",
  },
  'elves-power': {
    alt: 'Two cheerful Christmas elves in a snowy workshop presenting a plain unbranded power station and a lantern, with gift boxes and holly.',
  },
  stocking: {
    alt: 'A cheerful Christmas elf hanging knit stockings under string lights, holding hats and a flashlight, with wrapped gifts and holly.',
  },
  treats: {
    alt: 'A cozy holiday table with cocoa, cookies, a jar of honey, a Santa hat, gift boxes and holly, and a snowman outside the window.',
  },
};

export type HolidaySection = { id: string; title: string; intro: string; ids: string[]; art: HolidayArtId };

/**
 * Gift-worthy picks for /xmas-deals/, grouped the way large gift guides
 * do it: by price, then a couple of interest jumps. Every id must be a
 * live tracked listing with a real product photo already on the site.
 */
export const xmasDealSections: HolidaySection[] = [
  {
    id: 'under-50',
    art: 'elf-gifts',
    title: 'Smaller gifts',
    intro:
      'Compact lights from Wuben, an approved partner. Each card shows the official-store price and the date we checked it.',
    ids: ['wuben-f5', 'wuben-e12r'],
  },
  {
    id: 'under-100',
    art: 'snowman',
    title: 'Mid-size gifts',
    intro:
      'A winter boot, a rechargeable EDC light, and a heated vest from partner stores.',
    ids: ['bogs-snow-shell-cosmic-forest', 'nitecore-edc25', 'tidewe-thermcore-heated-vest'],
  },
  {
    id: 'under-250',
    art: 'reindeer',
    title: 'Larger gifts',
    intro:
      'Heated jackets, winter boots — including a kids’ pair — and an under-sink water system.',
    ids: [
      'tidewe-inferno-heated-jacket',
      'tidewe-silentrace-heated-jacket',
      'tidewe-thermshift-heated-vest',
      'bogs-arcata-ii-dash-kids',
      'bogs-arcata-urban-ii-leather',
      'bogs-bozeman-ii-tall',
      'ispring-rcc7',
    ],
  },
  {
    id: 'bigger',
    art: 'elves-power',
    title: 'Bigger gifts',
    intro:
      'Home backup power, a mid-size Energy Reserve, a Traxxas RC truck, and a home freeze dryer. These cost more, so the dated price on each card matters.',
    ids: [
      'bluetti-ac180',
      'oupes-mega-1-lite',
      'anker-solix-c2000-gen2',
      'traxxas-slash-2wd-xl5',
      'harvest-right-countertop-360',
    ],
  },
];

/**
 * Stocking stuffers, food gifts, cozy items, and small gadgets for
 * /xmas-treats/. Amazon cards stay on "Price on the store page" unless
 * we already have a dated price on file.
 */
export const xmasTreatSections: HolidaySection[] = [
  {
    id: 'stocking',
    art: 'stocking',
    title: 'Stocking stuffers',
    intro:
      'Small, useful items: a beanie, a compact light, a travel bottle, a shower filter, and a pack of hand warmers.',
    ids: [
      'kings-camo-blaze-beanie',
      'kings-camo-leather-patch-beanie',
      'wuben-c3',
      'wuben-h4',
      'nitecore-nu33',
      'epic-og-ultimate-travel-bottle',
      'ispring-sf2s',
      'ispring-df1',
      'amz-b00d7h9lia',
      'amz-b00jhksn5i',
    ],
  },
  {
    id: 'food',
    art: 'treats',
    title: 'Food gifts and treats',
    intro:
      'Shelf-stable foods that make easy gifts: honey, trail bars, a granola pack, mac and cheese, tuna, and a classic canned-meat case. These are ordinary grocery and camp meals, not a diet plan.',
    ids: [
      'amz-b006m14uc0',
      'amz-b0dnty55km',
      'amz-b0djtzwjry',
      'amz-b084bs1r8k',
      'amz-b004ahdv5a',
      'amz-b001eq5nhe',
    ],
  },
  {
    id: 'cozy',
    art: 'snowman',
    title: 'Cozy and close-at-hand',
    intro:
      'A heated throw, wool socks, a camp mug, a food jar, a compact lantern, and a wool blanket.',
    ids: [
      'amz-b07fl4wvvs',
      'amz-b09lzvc6t8',
      'amz-b0943kn3h3',
      'amz-b0f7kfdlhd',
      'amz-b0f63v4c2n',
      'amz-b01iqxdtgy',
      'amz-b00oj8n8ik',
    ],
  },
];

type PriceRow = { id: string; price: number; checked?: string };

function dollarFromNumber(n: number): string {
  return Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`;
}

/** "$24.22" + "2026-11-27" -> "$24.22 as of Nov 27, 2026" so SourceCard can reword it honestly. */
export function datedPriceLabel(amount: string, iso: string | undefined): string | undefined {
  const date = fmtDate(iso);
  if (!date || !/\$\s?\d/.test(amount)) return undefined;
  return `${amount} as of ${date}`;
}

/**
 * Prefer a dated official-page price already on the site. Never invent a
 * figure or a date. An undated dollar amount is stripped.
 */
export function overlayHolidayPrice(item: CatalogItem): CatalogItem {
  const deal = winterDeals.find((d) => d.itemId === item.id);
  if (deal?.checked && /\$\s?\d/.test(deal.priceLabel)) {
    const label = datedPriceLabel(deal.priceLabel, deal.checked);
    if (label) return { ...item, priceLabel: label };
  }

  const rec = (pricesJson.items as PriceRow[]).find((p) => p.id === item.id);
  if (rec && rec.price != null && rec.checked) {
    const label = datedPriceLabel(dollarFromNumber(rec.price), rec.checked);
    if (label) return { ...item, priceLabel: label };
  }

  // Leave existing "as of" labels and non-dollar copy alone.
  if (/\bas of\b/.test(item.priceLabel) || !/\$\s?\d/.test(item.priceLabel)) return item;
  return item;
}

export function resolveHolidayPicks(catalog: CatalogItem[], ids: string[]): CatalogItem[] {
  const byId = new Map(catalog.map((i) => [i.id, i]));
  // Amazon picks can be folded into a partner/gear twin in the full catalog.
  // Look them up directly so a holiday page can still use the tracked Amazon card.
  for (const item of amazonCatalogItems()) {
    if (!byId.has(item.id)) byId.set(item.id, item);
  }
  return ids.map((id) => {
    const item = byId.get(id);
    if (!item) throw new Error(`Holiday pick is missing from the catalog: ${id}`);
    if (!item.affiliate) throw new Error(`Holiday pick is not a live affiliate listing: ${id}`);
    return overlayHolidayPrice(item);
  });
}

export function allHolidayIds(sections: HolidaySection[]): string[] {
  return sections.flatMap((s) => s.ids);
}
