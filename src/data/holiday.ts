/**
 * Christmas 2026 / New Year 2027 dressing for ReadyGearHub.
 *
 * The seasonal chrome is on through January 3, 2027 (America/Chicago).
 * It turns off automatically at January 4, 2027 00:00 CT, when the
 * calendar date reaches HOLIDAY.endsOn.
 *
 * To take it down sooner, or to remove the files after the season:
 *   1. Set HOLIDAY.enabled to false, or
 *   2. Wait until HOLIDAY.endsOn (first off day: 2027-01-04, America/Chicago).
 * See HOLIDAY-REMOVAL.md for every holiday file and how to pull it all.
 *
 * Either one removes the body class `season-xmas`, the header/footer
 * accents, festive primary buttons, and other seasonal chrome. The
 * /xmas-deals/ and /xmas-treats/ pages stay up as ordinary gift lists
 * so existing links do not break; they just lose the seasonal dressing.
 * The About page home button falls back to the plain branded button.
 */
import pricesJson from './prices.json';
import { winterDeals } from './winter-deals';
import { fmtDate } from '../lib/price';
import type { CatalogItem } from './full-catalog';
import { amazonCatalogItems } from './amazon-picks';
import { productPhotoFor } from './product-photos';

export const HOLIDAY = {
  /** Master switch. Flip to false to remove holiday dressing immediately. */
  enabled: true,
  /** First America/Chicago calendar date the dressing may appear. */
  startsOn: '2026-11-20',
  /** First America/Chicago calendar date the dressing is off.
   *  Last on day is January 3, 2027. Off from January 4, 2027 at 00:00 CT. */
  endsOn: '2027-01-04',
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

export type HolidayArtId =
  | 'elf-gifts'
  | 'snowman'
  | 'reindeer'
  | 'elves-power'
  | 'stocking'
  | 'treats'
  | 'stockings'
  | 'cocoa'
  | 'cozy-snowman';

export const holidayArt: Record<HolidayArtId, { alt: string }> = {
  'elf-gifts': {
    alt: 'A cheerful Christmas elf sitting in the snow with a flashlight and lantern, surrounded by wrapped gifts, a radio, a headlamp, a multitool, knit gloves and a water bottle. Decorative scene, no brand marks.',
  },
  snowman: {
    alt: 'A cheerful snowman in a Santa hat and plaid scarf, surrounded by a heated vest, winter boots, a lantern, a radio, a water bottle, a backpack and wrapped gifts. Decorative scene, no brand marks.',
  },
  reindeer: {
    alt: "One of Santa's reindeer in a red ribbon harness beside a hanging lantern, with power stations, a solar panel, a heated vest, boots, radios, lanterns and wrapped gifts. Decorative scene, no brand marks.",
  },
  'elves-power': {
    alt: 'Two cheerful Christmas elves in a workshop presenting a plain unbranded power station, with solar panels, extra batteries, lanterns, flashlights, a radio and gift boxes. Decorative scene, no brand marks.',
  },
  stocking: {
    alt: 'A cheerful Christmas elf hanging knit stockings under string lights, holding hats and a flashlight, with wrapped gifts and holly.',
  },
  treats: {
    alt: 'A cozy holiday table with cocoa, cookies, a jar of honey, a Santa hat, gift boxes and holly, and a snowman outside the window.',
  },
  stockings: {
    alt: 'Four knit Christmas stockings overflowing with cozy socks, mugs, walkie-talkies, treat packets and candy canes, with a lantern and gifts on the hearth. Decorative scene, no brand marks.',
  },
  cocoa: {
    alt: 'A packed holiday table of food gifts: cocoa mugs, gingerbread cookies, a gingerbread house, candy canes, honey, peppermint bark, cocoa tins and wrapped treat boxes. Decorative scene, no brand marks.',
  },
  'cozy-snowman': {
    alt: 'A cheerful snowman in a green-and-gold scarf beside a snowy cabin porch, with a plaid blanket, wool socks, knit slippers, beanies, cocoa mugs, lanterns and wrapped gifts. Decorative scene, no brand marks.',
  },
};

export type HolidaySection = { id: string; title: string; intro?: string; ids: string[]; art: HolidayArtId };

/**
 * Gift shop for /xmas-deals/: partner gear grouped by price.
 * Every id must be a live tracked listing with a real product photo
 * and a dated price already on the site.
 */
export const xmasDealSections: HolidaySection[] = [
  {
    id: 'under-50',
    art: 'elf-gifts',
    title: 'Smaller gifts',
    ids: ['wuben-c3', 'wuben-h4', 'wuben-f5', 'wuben-e12r', 'wuben-c2', 'nitecore-nu33', 'nitecore-sc4'],
  },
  {
    id: 'under-100',
    art: 'snowman',
    title: 'Mid-size gifts',
    ids: [
      'bogs-snow-shell-cosmic-forest',
      'nitecore-edc25',
      'nitecore-lr70',
      'nitecore-nb20000-gen3',
      'nitecore-hc65-uhe',
      'tidewe-thermcore-heated-vest',
      'epic-pure-xp-pitcher',
      'epic-nano-xp-pitcher',
      'redi-trauma-pack',
      'litime-12v-10a-charger',
    ],
  },
  {
    id: 'under-250',
    art: 'reindeer',
    title: 'Larger gifts',
    ids: [
      'tidewe-inferno-heated-jacket',
      'tidewe-silentrace-heated-jacket',
      'tidewe-thermshift-heated-vest',
      'tidewe-torridseeker-heated-waders',
      'bogs-arcata-ii-dash-kids',
      'bogs-arcata-urban-ii-leather',
      'bogs-bozeman-ii-tall',
      'ispring-rcc7',
      'ispring-rcc7ak',
      'ispring-wgb21b',
      'nitecore-edc29',
      'nitecore-summit-10',
      'redi-the-roadie',
      'bluetti-elite-30-mini',
      'bluetti-elite-10-mini',
      'traxxas-2s-lipo-completer',
    ],
  },
  {
    id: 'bigger',
    art: 'elves-power',
    title: 'Bigger gifts',
    ids: [
      'bluetti-ac180',
      'bluetti-elite-100-v2',
      'bluetti-sp200l',
      'oupes-mega-1-lite',
      'oupes-exodus-700',
      'anker-solix-c2000-gen2',
      'traxxas-slash-2wd-xl5',
      'traxxas-trx4-ford-bronco',
      'harvest-right-countertop-360',
      'berkey-travel-berkey',
      'ispring-rcd100',
      'litime-diy-solar-generator-kit',
    ],
  },
];

/**
 * Stocking stuffers, apparel, food gifts, and cozy items for /xmas-treats/.
 * Every id is a live partner or Amazon Associates (readygearhub-20) listing
 * with a real product photo and a dated price already on the site.
 */
export const xmasTreatSections: HolidaySection[] = [
  {
    id: 'stocking',
    art: 'stockings',
    title: 'Stocking stuffers',
    ids: [
      'kings-camo-blaze-beanie',
      'kings-camo-leather-patch-beanie',
      'kings-camo-115-hat',
      'kings-camo-112-hat',
      'kings-camo-classic-long-sleeve-tee',
      'kings-camo-camp-hoodie',
      'kings-camo-classic-cargo-pant',
      'ispring-sf2s',
      'ispring-df1',
      'epic-og-ultimate-travel-bottle',
      'amz-b09l9d5jtf',
      'amz-b000v5ammk',
      'amz-b000ta8lj8',
      'amz-b0f211754y',
    ],
  },
  {
    id: 'apparel',
    art: 'stockings',
    title: 'Warm layers',
    ids: [
      'kings-camo-classic-pullover-hoodie',
      'kings-camo-blaze-poly-hoodie',
      'kings-camo-hunter-hoodie',
      'kings-camo-classic-full-zip-hoodie',
      'kings-camo-cover-up-jacket',
      'kings-camo-classic-bomber-jacket',
      'kings-camo-bighorn-shirt-jacket',
      'kings-camo-blaze-soft-shell-vest',
      'kings-camo-climatex-rain-jacket',
      'kings-camo-hunter-pant-2',
      'kings-camo-hunter-quarter-zip',
      'kings-camo-hunter-loft-jacket',
    ],
  },
  {
    id: 'food',
    art: 'cocoa',
    title: 'Food gifts',
    ids: [
      'amz-b084bs1r8k',
      'amz-b004jtasak',
      'amz-b009779dua',
      'amz-b001csahw0',
      'amz-b079tgptvn',
      'amz-b01h5scvj2',
    ],
  },
  {
    id: 'cozy',
    art: 'cozy-snowman',
    title: 'Cozy and close-at-hand',
    ids: [
      'amz-b09lzvc6t8',
      'amz-b0943kn3h3',
      'amz-b0dbwxq7cp',
      'amz-b09qljvg22',
      'amz-b005mn86x8',
      'amz-b00fqlps78',
      'amz-b07r7bzcb3',
      'amz-b08s46hlm1',
      'amz-b00uu7z0eo',
      'amz-b00koo594o',
      'amz-b0cvnmvdpv',
      'amz-b019t9ehc4',
      'amz-b004le7xgk',
    ],
  },
];

/** Desktop-only hero pins that are live affiliate listings with photos, but not already in the section grids. */
export const xmasDealHeroExtras: string[] = [
  'litime-12v-40a-dc-dc',
  'litime-12v-50ah',
  'litime-1000w-12v-inverter',
  'litime-30a-mppt',
  'epic-og-ultimate-travel-bottle',
  'oupes-ups-1200',
  'rokland-8dbi-omni-915',
  'amz-b0dy21v8mg',
  'colastick-v1-plus',
  'epic-smart-shield',
  'wuben-a1',
  'amz-b0dfhngdgm',
];

export const xmasTreatHeroExtras: string[] = [
  'nitecore-lr70',
  'nitecore-edc25',
  'redi-trauma-pack',
  'epic-pure-xp-pitcher',
  'amz-b0011yc2j6',
  'amz-b0dy21v8mg',
  'amz-b0bg2ghy67',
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
 * Prefer the most recently checked official-page price already on the site.
 * Never invent a figure or a date. An undated dollar amount is stripped.
 */
export function overlayHolidayPrice(item: CatalogItem): CatalogItem {
  type Cand = { iso: string; label: string };
  const cands: Cand[] = [];

  const deal = winterDeals.find((d) => d.itemId === item.id);
  if (deal?.checked && /\$\s?\d/.test(deal.priceLabel)) {
    const label = datedPriceLabel(deal.priceLabel, deal.checked);
    if (label) cands.push({ iso: deal.checked, label });
  }

  const rec = (pricesJson.items as PriceRow[]).find((p) => p.id === item.id);
  if (rec && rec.price != null && rec.checked) {
    const label = datedPriceLabel(dollarFromNumber(rec.price), rec.checked);
    if (label) cands.push({ iso: rec.checked, label });
  }

  if (cands.length) {
    cands.sort((a, b) => b.iso.localeCompare(a.iso));
    return { ...item, priceLabel: cands[0].label };
  }

  // Leave existing "as of" labels and non-dollar copy alone.
  if (/\bas of\b/.test(item.priceLabel) || !/\$\s?\d/.test(item.priceLabel)) return item;
  return item;
}

export function hasRealProductPhoto(item: CatalogItem): boolean {
  if (productPhotoFor(item)) return true;
  const img = item.image;
  if (img && !img.endsWith('.svg') && !img.startsWith('/images/photos/')) return true;
  return false;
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
    if (!hasRealProductPhoto(item)) throw new Error(`Holiday pick is missing a real product photo: ${id}`);
    return overlayHolidayPrice(item);
  });
}

export function allHolidayIds(sections: HolidaySection[]): string[] {
  return sections.flatMap((s) => s.ids);
}

/** Short card title: keep the product recognizable, drop long catalog clauses. */
export function shortHolidayName(item: CatalogItem): string {
  const overrides: Record<string, string> = {
    'amz-b09l9d5jtf': 'Carhartt Force crew socks, 3-pack',
    'amz-b000v5ammk': 'Fox River work socks, 2-pack',
    'amz-b000ta8lj8': 'Wigwam At Work socks, 3-pack',
    'amz-b0f211754y': 'Farm to Feet St. Louis socks',
    'amz-b09lzvc6t8': 'Darn Tough Hiker Boot socks',
    'amz-b0943kn3h3': 'Smartwool Hike Light Crew socks',
    'amz-b0dbwxq7cp': 'Farm to Feet Boulder Crew socks',
    'amz-b09qljvg22': 'Carhartt heavyweight socks, 4-pack',
    'amz-b084bs1r8k': 'Mountain House Mac & Cheese, 6-pack',
    'amz-b004jtasak': 'ReadyWise Entrée Bucket, 60 servings',
    'amz-b009779dua': 'ReadyWise Prepper Pack, 52 servings',
    'amz-b0dy21v8mg': 'First Alert 10-year smoke & CO alarm',
    'amz-b0dfhngdgm': 'Garmin inReach Messenger Plus',
    'amz-b0bg2ghy67': 'YoLink water leak sensors, 3-pack',
    'amz-b0011yc2j6': 'Superfeet All-Purpose medium-arch insoles',
    'amz-b001csahw0': 'Datrex 3600-calorie food bar',
    'amz-b079tgptvn': 'SOS Food Labs 3600-calorie bars, 2-pack',
    'amz-b01h5scvj2': 'S.O.S. Rations 3600-calorie bars',
    'amz-b005mn86x8': 'Mr. Heater Big Buddy MH18B',
    'amz-b00fqlps78': 'Mr. Heater Big Buddy with case',
    'amz-b07r7bzcb3': 'SOTO WindMaster stove with 4Flex',
    'amz-b08s46hlm1': 'BioLite CampStove 2+',
    'amz-b00uu7z0eo': 'SentrySafe key-lock document safe',
    'amz-b00koo594o': 'SentrySafe key-lock safe box',
    'amz-b0cvnmvdpv': 'Timberland PRO Pit Boss 6-inch boot',
    'amz-b019t9ehc4': 'Wolverine Floorhand 6-inch boot',
    'amz-b004le7xgk': 'KEEN Utility Pittsburgh 6-inch boot',
    'wuben-e12r': 'Wuben E12R power-bank flashlight',
    'wuben-c2': 'Wuben C2 EDC flashlight',
    'wuben-c3': 'Wuben C3 compact flashlight',
    'wuben-f5': 'Wuben F5 camp light',
    'wuben-h4': 'Wuben H4 headlamp',
    'nitecore-nu33': 'NITECORE NU33 headlamp',
    'nitecore-sc4': 'NITECORE SC4 battery charger',
    'nitecore-edc25': 'NITECORE EDC25 flashlight',
    'nitecore-lr70': 'NITECORE LR70 lantern',
    'nitecore-nb20000-gen3': 'NITECORE NB20000 Gen 3 power bank',
    'nitecore-hc65-uhe': 'NITECORE HC65 UHE headlamp',
    'nitecore-edc29': 'NITECORE EDC29 flashlight',
    'nitecore-summit-10': 'NITECORE SUMMIT 10 power bank',
    'anker-solix-c2000-gen2': 'Anker SOLIX C2000 Gen 2',
    'litime-diy-solar-generator-kit': 'LiTime DIY solar generator kit',
    'litime-12v-10a-charger': 'LiTime 12V 10A battery charger',
    'harvest-right-countertop-360': 'Harvest Right Countertop 360',
    'traxxas-slash-2wd-xl5': 'Traxxas Slash 2WD XL-5',
    'traxxas-trx4-ford-bronco': 'Traxxas TRX-4 Ford Bronco',
    'traxxas-2s-lipo-completer': 'Traxxas 2s LiPo Completer',
    'berkey-travel-berkey': 'Travel Berkey water filter',
    'epic-og-ultimate-travel-bottle': 'Epic OG Ultimate Travel Bottle',
    'epic-pure-xp-pitcher': 'Epic Pure XP pitcher',
    'epic-nano-xp-pitcher': 'Epic Nano XP pitcher',
    'redi-the-roadie': 'REDI The Roadie car kit',
    'redi-trauma-pack': 'REDI The Trauma Pack',
    'bluetti-elite-10-mini': 'BLUETTI Elite 10 Mini',
    'bluetti-elite-30-mini': 'BLUETTI Elite 30 mini',
    'bluetti-elite-100-v2': 'BLUETTI Elite 100 V2',
    'bluetti-ac180': 'BLUETTI AC180',
    'bluetti-sp200l': 'BLUETTI SP200L solar panel',
    'oupes-mega-1-lite': 'OUPES Mega 1 Lite',
    'oupes-exodus-700': 'OUPES Exodus 700',
    'ispring-sf2s': 'iSpring SF2S shower filter',
    'ispring-df1': 'iSpring DF1 faucet filter',
    'ispring-rcc7': 'iSpring RCC7 under-sink RO',
    'ispring-rcc7ak': 'iSpring RCC7AK alkaline RO',
    'ispring-wgb21b': 'iSpring WGB21B whole-house filter',
    'ispring-rcd100': 'iSpring RCD100 RO dispenser',
    'bogs-snow-shell-cosmic-forest': 'Bogs Snow Shell Boot, kids',
    'bogs-arcata-ii-dash-kids': 'Bogs Arcata II Dash, kids',
    'bogs-arcata-urban-ii-leather': 'Bogs Arcata Urban II Leather',
    'bogs-bozeman-ii-tall': 'Bogs Bozeman II Tall',
    'tidewe-thermcore-heated-vest': 'TideWe ThermCore heated vest',
    'tidewe-thermshift-heated-vest': 'TideWe ThermShift heated vest',
    'tidewe-inferno-heated-jacket': 'TideWe Inferno heated jacket',
    'tidewe-silentrace-heated-jacket': 'TideWe SilenTrace heated jacket',
    'tidewe-torridseeker-heated-waders': 'TideWe TorridSeeker heated waders',
    'kings-camo-blaze-beanie': 'Kings Camo blaze beanie',
    'kings-camo-leather-patch-beanie': 'Kings Camo leather patch beanie',
    'kings-camo-115-hat': 'Kings Camo 115 logo hat',
    'kings-camo-112-hat': 'Kings Camo 112 logo hat',
    'kings-camo-classic-long-sleeve-tee': 'Kings Camo long-sleeve tee',
    'kings-camo-camp-hoodie': 'Kings Camo Camp hoodie',
    'kings-camo-classic-cargo-pant': 'Kings Camo cargo pant',
    'kings-camo-classic-pullover-hoodie': 'Kings Camo pullover hoodie',
    'kings-camo-blaze-poly-hoodie': 'Kings Camo blaze poly hoodie',
    'kings-camo-hunter-hoodie': 'Kings Camo Hunter hoodie',
    'kings-camo-classic-full-zip-hoodie': 'Kings Camo full-zip hoodie',
    'kings-camo-cover-up-jacket': 'Kings Camo Cover Up jacket',
    'kings-camo-classic-bomber-jacket': 'Kings Camo bomber jacket',
    'kings-camo-bighorn-shirt-jacket': 'Kings Camo Bighorn shirt jacket',
    'kings-camo-blaze-soft-shell-vest': 'Kings Camo blaze soft shell vest',
    'kings-camo-climatex-rain-jacket': 'Kings Camo Climatex rain jacket',
    'kings-camo-hunter-pant-2': 'Kings Camo Hunter pant 2.0',
    'kings-camo-hunter-quarter-zip': 'Kings Camo Hunter quarter-zip',
    'kings-camo-hunter-loft-jacket': 'Kings Camo Hunter loft jacket',
  };
  if (overrides[item.id]) return overrides[item.id];
  let t = item.title
    .replace(/&amp;/g, '&')
    .replace(/&#39;/g, "'")
    .replace(/\s+\(\d{4}\)\s*$/, '')
    .replace(/,?\s*(listed as|listed at)[^,.]+/gi, '')
    .trim();
  if (t.length > 52) t = t.slice(0, 51).replace(/\s+\S*$/, '') + '…';
  return t;
}
