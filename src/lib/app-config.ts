/**
 * Feature flags and shared catalog for ReadyGearHub interactive tools and PWAs.
 *
 * Supporter price, link, and on/off copy live in SUPPORTER_UNLOCK below.
 * No payments or entitlements are implemented.
 */
export const APP_FEATURES = {
  proEnabled: false,
  multiLocation: false,
  alertHistory: false,
  customThresholds: false,
  extraGenerators: false,
  extraAppliances: false,
  extraHousehold: false,
  extraPets: false,
  extraKits: false,
} as const;

export const ALERTS_REFRESH_MS = 5 * 60 * 1000;
export const DEFAULT_STATE = 'MS';
export const STORAGE_KEYS = {
  alerts: 'rgh-tools.alerts',
  outageTimer: 'rgh-tools.outage-timer',
  kitBuilder: 'rgh-tools.kit-builder',
  stormTracker: 'rgh-tools.storm-tracker',
  runtimeReserve: 'rgh-apps.runtime-reserve',
  coldHold: 'rgh-apps.cold-hold',
  allAccounted: 'rgh-apps.all-accounted',
  collarCard: 'rgh-apps.collar-card',
  aidDates: 'rgh-apps.aid-dates',
} as const;

/**
 * Payhip checkout for the $5 supporter unlock. Paste the live product link here once the
 * Payhip product exists (Product: "ReadyGearHub Supporter Unlock", $5.00, one-time digital
 * download). Until then it stays empty and every app shows calm "coming soon" copy.
 * PUBLIC_SUPPORTER_PREVIEW_URL is only for local preview builds; never set it on Netlify.
 */
export const PAYHIP_SUPPORTER_URL = 'https://payhip.com/b/JgL6n';
const SUPPORTER_PREVIEW_URL = String(import.meta.env.PUBLIC_SUPPORTER_PREVIEW_URL ?? '').trim();

/**
 * Optional supporter unlock — the one place to change its price, link, and
 * on/off state across all six offline apps, /apps/, and the app pages.
 * It switches on only when a checkout URL exists (PAYHIP_SUPPORTER_URL, or the
 * local preview variable). Flip `available` to false to hide it again.
 * This does not turn any extras on; APP_FEATURES still controls those, and the
 * copy below never promises extras while APP_FEATURES.proEnabled is false.
 */
const SUPPORTER_CHECKOUT_URL = PAYHIP_SUPPORTER_URL || SUPPORTER_PREVIEW_URL;
export const SUPPORTER_UNLOCK = {
  available: SUPPORTER_CHECKOUT_URL !== '',
  price: '$5',
  priceNote: 'one-time',
  url: SUPPORTER_CHECKOUT_URL,
  linkLabel: 'Support ReadyGearHub',
} as const;

/** Free-tier limits used by the offline app scripts. */
export const FREE_LIMITS = {
  coldHoldAppliances: 2,
  allAccountedPeople: 6,
  collarCardPets: 1,
  aidDatesKits: 1,
} as const;

/** Optional supporter unlock. Display only; no payments are taken yet. */
export const PRICES = {
  supporter: `${SUPPORTER_UNLOCK.price} ${SUPPORTER_UNLOCK.priceNote}`,
} as const;

const SUPPORTER_LIVE = SUPPORTER_UNLOCK.available && SUPPORTER_UNLOCK.url.trim() !== '';

const EXTRAS_ON = APP_FEATURES.proEnabled;

/** Shared, calm copy for the optional supporter unlock. */
export const SUPPORTER_COPY = {
  live: SUPPORTER_LIVE,
  extrasOn: EXTRAS_ON,
  url: SUPPORTER_LIVE ? SUPPORTER_UNLOCK.url.trim() : '',
  linkLabel: SUPPORTER_UNLOCK.linkLabel,
  short: SUPPORTER_LIVE ? `Optional ${PRICES.supporter} supporter unlock` : `Optional ${PRICES.supporter} supporter unlock coming soon`,
  intro: SUPPORTER_LIVE
    ? (EXTRAS_ON
        ? `The core app is free, works offline on this device, and does not need an account. An optional ${PRICES.supporter} supporter unlock is available — a simple way to support ReadyGearHub and turn on a few extra local conveniences.`
        : `The core app is free, works offline on this device, and does not need an account. If it helped you, an optional ${PRICES.supporter} supporter unlock helps keep ReadyGearHub's free tools going. The app stays fully usable either way. Supporter extras are planned but not switched on yet.`)
    : `The core app is free, works offline on this device, and does not need an account. An optional ${PRICES.supporter} supporter unlock is coming soon — a simple way to support ReadyGearHub and turn on a few extra local conveniences.`,
  noPayments: SUPPORTER_LIVE ? '' : 'No payments are taken yet.',
  noServer:
    'Live multi-device sync or push alerts would need a server, and are not part of this unlock.',
} as const;

export const OFFLINE_APPS = [
  {
    href: '/apps/cold-hold/',
    name: 'Cold Hold',
    icon: '🌡️',
    blurb: 'Log fridge and freezer temperatures during a power outage, with official FDA guidance on the same screen.',
    extras: 'On Cold Hold, that could include more than two appliances and CSV or print exports.',
  },
  {
    href: '/apps/all-accounted/',
    name: 'All Accounted',
    icon: '✅',
    blurb: 'A household check-in board for storms and outages. Share a text snapshot. This is not an emergency service.',
    extras: 'On All Accounted, that could include more than six people and print or CSV extras.',
  },
  {
    href: '/storm-tracker/',
    name: 'Storm Tracker',
    icon: '⛈️',
    blurb: 'Official National Weather Service alerts for a saved county, plus an outage timer and a short Ready.gov checklist.',
    extras: 'On Storm Tracker, that could include extra saved counties, alert history, and custom thresholds on this device.',
  },
  {
    href: '/apps/runtime-reserve/',
    name: 'Runtime Reserve',
    icon: '⛽',
    blurb: 'Log generator fuel and runtime, and see estimated hours remaining from the numbers you enter. Works offline.',
    extras: 'On Runtime Reserve, that could include extra generators and CSV export.',
  },
  {
    href: '/apps/collar-card/',
    name: 'Collar Card',
    icon: '🐾',
    blurb: 'A pet emergency profile and kit tracker with expiry dates. Not veterinary advice.',
    extras: 'On Collar Card, that could include more than one pet and a printable emergency card.',
  },
  {
    href: '/apps/aid-dates/',
    name: 'Aid Dates',
    icon: '🩹',
    blurb: 'Track first-aid and supply expiry dates, soonest first. Not medical advice, and no dosing guidance.',
    extras: 'On Aid Dates, that could include more than one kit or location, plus CSV and print exports.',
  },
] as const;

export const CALCULATORS = [
  {
    href: '/tools/outage-timer/',
    name: 'Fridge & freezer outage timer',
    icon: '❄️',
    blurb: 'A live countdown based on FoodSafety.gov guidance for food kept in an unopened fridge or freezer.',
    cta: 'Open timer →',
  },
  {
    href: '/tools/kit-builder/',
    name: 'Emergency kit builder',
    icon: '📋',
    blurb: 'A printable checklist from Ready.gov guidance, sized to your household, with links to existing listings.',
    cta: 'Open kit builder →',
  },
  {
    href: '/tools/power-sizer/',
    name: 'Generator & energy-reserve sizer',
    icon: '🔋',
    blurb: 'Add typical appliance watts, see running and starting totals, and estimate battery hours.',
    cta: 'Open sizer →',
  },
  {
    href: '/tools/solar-sizer/',
    name: 'Solar & energy-reserve sizer',
    icon: '☀️',
    blurb: 'Estimate panel watts and battery watt-hours from your daily load and peak sun hours you look up at NREL.',
    cta: 'Open solar sizer →',
  },
  {
    href: '/tools/water-calculator/',
    name: 'Water storage calculator',
    icon: '💧',
    blurb: 'Ready.gov’s one gallon per person per day, sized to your household and the number of days you plan for.',
    cta: 'Open water calculator →',
  },
  {
    href: '/tools/food-storage-calculator/',
    name: 'Food storage calculator',
    icon: '🥫',
    blurb: 'Ready.gov’s several-day food guidance turned into total calories for your household, with ready-made kits to compare.',
    cta: 'Open food calculator →',
  },
] as const;

/** The per-app "what the supporter unlock could add" sentence, from OFFLINE_APPS. */
export function appExtras(href: string): string {
  return OFFLINE_APPS.find((app) => app.href === href)?.extras ?? '';
}
