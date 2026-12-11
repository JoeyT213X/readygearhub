// Finance & Other Opportunities (/opportunities/): every offer on the page lives here.
//
// HOW IT WORKS
//  - An offer shows only when it has a real link. Personal referral offers show when `url` is non-empty;
//    offers with `tracked` use RGH's existing approved tracked program link and show only when that program is live.
//  - To turn a hidden offer on, paste the link into its `url` (one-line change). Sections with no visible offers stay hidden.
//  - Pictures are scene photos from the site's photo set (src/data/images.ts), never card art or brand logos.
//    The Starlink kit picture is Starlink's own official product image.
//  - Never use this page or any link on it in ads or as an ad landing page. Never click referral or affiliate links.
//  - Excluded on purpose (see /workspace/research/opportunities-compliance.md): Upside, NordVPN, US Mobile, T-Mobile,
//    Verizon (and Visible), eBay, ClickBank, Upwork, firearms, Unitree, DJI, Autel, Hikvision, Dahua, Baofeng.
//  - No personal-referral slot for BLUETTI, Anker SOLIX, LiTime or Surfshark: RGH already has network affiliate links for them
//    and their program terms don't clearly allow a second referral/discount channel on the same site.

// ---- Starlink referral link (Joseph chose to include it on Dec 9, 2026; one-line change, '' hides the card) ----
export const STARLINK_REFERRAL_URL = 'https://starlink.com/?referral=RC-DF-10977420-44510-90&app_source=share';

export interface Offer {
  id: string;
  section: string;
  name: string;
  badge: string;
  /** One short line for the compact tile */
  short: string;
  /** Show a small "Member FDIC" line on the tile (bank deposit accounts) */
  fdic?: boolean;
  /** Scene photo key from src/data/images.ts */
  photo?: string;
  /** Official brand image instead of a scene photo */
  image?: { src: string; alt: string; width: number; height: number };
  bullets: string[];
  note?: string;
  cta: string;
  /** Personal referral link. '' = hidden until Joseph sends it. */
  url?: string;
  /** Existing approved tracked program (packages/catalog/affiliates.ts). Shows only when the program is live. */
  tracked?: { program: string; dest: string; entryId?: string };
  /** Why a hidden card is waiting (not shown on the page). */
  waiting?: string;
}

export interface Section { id: string; title: string; kicker: string; intro: string }

export const sections: Section[] = [
  { id: 'cards-credit', title: 'Cards & credit', kicker: 'Everyday spending', intro: 'Card options, with the perks each issuer lists on its own site.' },
  { id: 'internet', title: 'Internet & connectivity', kicker: 'Home and on the go', intro: 'Internet and online privacy options.' },
  { id: 'cash-back', title: 'Cash back & shopping apps', kicker: 'Save on what you already buy', intro: 'Apps and tools that return a little on everyday purchases.' },
  { id: 'power', title: 'Power & backup', kicker: 'Keep the lights on', intro: 'Backup power brands, each linked to its own site.' },
  { id: 'health', title: 'Health & preparedness', kicker: 'Be ready', intro: 'Preparedness services worth knowing about.' },
  { id: 'home', title: 'Home & protection', kicker: 'Around the house', intro: 'Plans that help protect a home.' },
  { id: 'phone', title: 'Phone & services', kicker: 'Stay connected', intro: 'Mobile service options.' },
  { id: 'business', title: 'Business & side income', kicker: 'Build something of your own', intro: 'Tools for starting or growing a small business, and learning new skills.' },
];

export const offers: Offer[] = [
  // ---------------- Cards & credit ----------------
  {
    id: 'union-plus', section: 'cards-credit', name: 'Union Plus Credit Card from Capital One', badge: 'Union members', short: 'For union members and their families',
    photo: 'lineworker-repair',
    bullets: [
      'Built for union members, retired members and their families',
      'No foreign transaction fee, and a choice of payment due date',
      'Exclusive discounts and rebates, plus automatic credit line reviews',
    ],
    note: "Membership in a participating union (or a family member's) is required. Credit approval required.",
    cta: 'See the Union Plus card',
    url: 'https://theunioncard.com/referral/?referralCode=V9U6TQDP&programCode=8001&pId=749015&oC=COFR58RSsw',
  },
  {
    id: 'ventureone', section: 'cards-credit', name: 'Capital One VentureOne', badge: 'Travel miles', short: 'Travel miles, no annual fee',
    photo: 'stock-road-trip',
    bullets: [
      'No annual fee and no foreign transaction fees',
      'Unlimited 1.25 miles per dollar on every purchase',
      "Rewards don't expire for the life of the account",
    ],
    note: 'Rates, fees and offers are on the card page.',
    cta: 'See the VentureOne card',
    url: 'https://i.capitalone.com/JFvDfJrnc',
  },
  {
    id: 'chase-freedom', section: 'cards-credit', name: 'Chase Freedom Unlimited & Freedom Flex', badge: 'Cash back', short: 'Cash back, no annual fee',
    photo: 'stock-grocery-phone',
    bullets: [
      'Cash back on every purchase, every day',
      'No annual fee',
      "Cash back rewards don't expire while the account is open, and there is no minimum to redeem",
    ],
    note: 'Rewards, rates and fees differ by card; see the card pages on Chase.',
    cta: 'See the Chase cash back cards',
    url: 'https://www.referyourchasecard.com/18n/3TJSYV7PIN',
  },
  {
    id: 'capital-one-360-checking', section: 'cards-credit', name: 'Capital One 360 Checking', badge: 'Online checking', short: 'No monthly fees or minimums',
    fdic: true,
    photo: 'stock-budget-table',
    bullets: [
      'No monthly fees, no minimum balance requirements and no overdraft fees',
      'Free debit card and 70,000+ fee-free Capital One, MoneyPass and Allpoint ATMs',
      'A referral link for a new 360 Checking account may earn a bonus for both sides; see terms',
    ],
    note: 'Member FDIC. Deposit insurance applies up to the FDIC allowable limits. Any referral bonus and its terms are set by Capital One; see terms.',
    cta: 'See Capital One 360 Checking',
    url: 'https://i.capitalone.com/JeWYO2dG2',
  },
  {
    id: 'discover', section: 'cards-credit', name: 'Discover Refer a Friend', badge: 'Cash back card', short: 'Referral statement credit',
    photo: 'stock-budget-table',
    bullets: [
      'A refer-a-friend program from Discover for cardmembers',
      'You and your friend can each earn a statement credit',
      'Terms and eligibility are set out on Discover\'s page',
    ],
    cta: 'See the Discover offer', url: '',
    waiting: 'Joseph\'s Discover referral link (needs a Discover cardmember account).',
  },

  // ---------------- Internet & connectivity ----------------
  {
    id: 'starlink', section: 'internet', name: 'Starlink internet', badge: 'Home & on the go', short: 'Home and on-the-go internet',
    image: { src: '/images/personal-finance/starlink-kit.webp', alt: 'Starlink kit: the flat satellite dish on its stand beside the router', width: 1400, height: 800 },
    bullets: [
      'Home and on-the-go internet from Starlink',
      'The referral offer may give new customers a credit when they sign up through a referral link',
      "Terms apply; details are on Starlink's site",
    ],
    cta: 'See Starlink', url: STARLINK_REFERRAL_URL,
  },
  {
    id: 'surfshark', section: 'internet', name: 'Surfshark VPN', badge: 'Online privacy', short: 'VPN with a 30-day money-back guarantee',
    photo: 'stock-phone-street',
    bullets: [
      'Masks your IP address and encrypts your traffic',
      'Unlimited device connections on one subscription',
      '30-day money-back guarantee',
    ],
    cta: 'See Surfshark',
    tracked: { program: 'surfshark', dest: 'https://surfshark.com/' },
  },

  // ---------------- Cash back & shopping apps (all waiting for Joseph's links) ----------------
  {
    id: 'rakuten', section: 'cash-back', name: 'Rakuten cash back', badge: 'Shopping cash back', short: 'Cash back on online shopping',
    photo: 'stock-grocery-phone',
    bullets: [
      'Earn cash back when you shop online through Rakuten',
      'Rakuten\'s refer-a-friend program lets you both earn a reward',
      'Terms and eligibility are on Rakuten\'s referral page',
    ],
    cta: 'See Rakuten', url: '',
    waiting: "Joseph's Rakuten member referral link (personal member link, not the RGH publisher account). Rakuten bans paid ads to the link and bidding on Rakuten terms.",
  },
  {
    id: 'fetch', section: 'cash-back', name: 'Fetch receipt rewards', badge: 'Receipt app', short: 'Points for scanning receipts',
    photo: 'stock-phone-street',
    bullets: [
      'Earn points by scanning your shopping receipts in the Fetch app',
      'Fetch with Friends: you and a friend can both earn points',
      "Terms and eligibility are on Fetch's referral page",
    ],
    cta: 'See Fetch', url: '',
    waiting: "Joseph's Fetch referral link (needs the Fetch app account).",
  },
  {
    id: 'topcashback', section: 'cash-back', name: 'TopCashback', badge: 'Shopping cash back', short: 'Cash back on online shopping',
    photo: 'stock-grocery-phone',
    bullets: [
      'Cash back when you shop through TopCashback',
      "A refer-a-friend reward once a new member has earned cash back",
      "Terms and eligibility are on TopCashback's referral page",
    ],
    cta: 'See TopCashback', url: '',
    waiting: "Joseph's TopCashback referral link. Its terms need a cookie notice, a Privacy Policy and a reward disclosure on the page; no paid ads without permission.",
  },
  {
    id: 'capital-one-shopping', section: 'cash-back', name: 'Capital One Shopping', badge: 'Browser extension', short: 'Free shopping extension',
    photo: 'stock-laptop-home',
    bullets: [
      'A free browser extension for online shopping',
      'Earn Shopping Rewards you can redeem for e-gift cards',
      "A refer-a-friend program with rewards for both sides; terms are on Capital One Shopping's pages",
    ],
    cta: 'See Capital One Shopping', url: '',
    waiting: "Joseph's Capital One Shopping referral link (needs a selected Capital One Shopping account).",
  },

  // ---------------- Power & backup ----------------
  {
    id: 'bluetti', section: 'power', name: 'BLUETTI', badge: 'Portable & home backup', short: 'Portable and home backup power',
    photo: 'hero-bluetti-official',
    bullets: [
      'Portable energy reserves from compact units to home backup',
      'Matching solar panels and expansion batteries',
      "Specs and current pricing are on BLUETTI's own site",
    ],
    cta: 'See BLUETTI',
    tracked: { program: 'bluetti', dest: 'https://www.bluettipower.com/', entryId: 'bluetti-power-stations' },
  },
  {
    id: 'anker-solix', section: 'power', name: 'Anker SOLIX', badge: 'Solar & backup', short: 'Solar kits and backup power',
    photo: 'hero-anker-solix',
    bullets: [
      'Portable solar panels and solar-generator kits',
      'Portable energy reserves and home backup options',
      "Specs and current pricing are on Anker SOLIX's own site",
    ],
    cta: 'See Anker SOLIX',
    tracked: { program: 'anker-solix', dest: 'https://www.ankersolix.com/collections/power-stations', entryId: 'anker-solix' },
  },
  {
    id: 'litime', section: 'power', name: 'LiTime', badge: 'Lithium batteries', short: 'LiFePO4 batteries and solar kits',
    photo: 'hero-litime',
    bullets: [
      'LiFePO4 lithium batteries for RV, boat and off-grid systems',
      'DIY solar generator kits',
      'Batteries are components you install in a 12V or 24V system',
    ],
    cta: 'See LiTime',
    tracked: { program: 'litime', dest: 'https://www.litime.com/collections/all', entryId: 'litime' },
  },
  {
    id: 'ecoflow', section: 'power', name: 'EcoFlow', badge: 'Portable power', short: 'Portable power stations',
    photo: 'stock-power-station',
    bullets: [
      'Portable power stations and home backup',
      'A referral program where a referred friend gets a coupon',
      "Terms and eligibility are on EcoFlow's referral page",
    ],
    cta: 'See EcoFlow', url: '',
    waiting: "Joseph's EcoFlow referral link. RGH's EcoFlow affiliate application is still pending; if that is approved, pick one channel so the two don't overlap.",
  },
  {
    id: 'jackery', section: 'power', name: 'Jackery', badge: 'Solar generators', short: 'Solar generators',
    photo: 'stock-solar-camp',
    bullets: [
      'Solar generators and portable power stations',
      'Anyone can join the referral program with an email',
      "Friends get a new-customer coupon; terms are on Jackery's referral page",
    ],
    cta: 'See Jackery', url: '',
    waiting: "Joseph's Jackery referral link. RGH's Jackery affiliate application is still pending; pick one channel if it is approved.",
  },

  // ---------------- Health & preparedness ----------------
  {
    id: 'jase', section: 'health', name: 'Jase Medical', badge: 'Emergency medication', short: 'Emergency medication kits',
    photo: 'first-aid-kit-open',
    bullets: [
      'Emergency medication kits for situations where a pharmacy is out of reach',
      'A refer-a-friend program with a credit on both sides',
      "Terms and eligibility are on Jase's referral page",
    ],
    cta: 'See Jase Medical', url: '',
    waiting: "Joseph's Jase referral link (an email is enough to generate one).",
  },

  // ---------------- Home & protection ----------------
  {
    id: 'choice-home-warranty', section: 'home', name: 'Choice Home Warranty', badge: 'Home plans', short: 'Plans for home systems and appliances',
    photo: 'fireplace-living-room',
    bullets: [
      'A paid monthly or yearly plan that can cover repair or replacement of major systems and appliances',
      'Compare plan prices and coverage terms before you sign up',
      'Plans and prices are shown on the Choice Home Warranty site',
    ],
    cta: 'See home warranty plans',
    tracked: { program: 'choice-home-warranty', dest: 'https://www.choicehomewarranty.com/' },
  },

  // ---------------- Phone & services ----------------
  {
    id: 'google-fi', section: 'phone', name: 'Google Fi Wireless', badge: 'Mobile service', short: 'Mobile plans from Google',
    photo: 'stock-phone-street',
    bullets: [
      'Mobile plans from Google',
      'A referral program that gives both sides a bill credit',
      "The friend must keep service for a set period; terms are on Google Fi's referral page",
    ],
    cta: 'See Google Fi', url: '',
    waiting: "Joseph's Google Fi referral link (needs a Fi account).",
  },

  // ---------------- Business & side income ----------------
  {
    id: 'bizee', section: 'business', name: 'Bizee', badge: 'Start a business', short: 'Business formation services',
    photo: 'stock-entrepreneur',
    bullets: [
      'Business formation services, including LLC filing',
      'Optional add-ons such as registered agent and EIN',
      "Packages and pricing are on Bizee's own site",
    ],
    cta: 'See Bizee', url: '',
    waiting: 'Bizee tracked link (Awin, publisher 3160581, approved for the UCO side). Confirm the RGH site can carry it before filling.',
  },
  {
    id: 'tailor-brands', section: 'business', name: 'Tailor Brands', badge: 'Brand & LLC tools', short: 'Branding and LLC tools',
    photo: 'stock-workshop-laptop',
    bullets: [
      'Branding tools for new businesses',
      'LLC formation plans in tiers',
      "Plans and pricing are on Tailor Brands' own site",
    ],
    cta: 'See Tailor Brands', url: '',
    waiting: 'Tailor Brands tracked link (HasOffers 10266, approved for the UCO side). Confirm the RGH site is allowed before filling.',
  },
  {
    id: 'alison', section: 'business', name: 'Alison', badge: 'Learn new skills', short: 'Free online courses',
    photo: 'stock-laptop-home',
    bullets: [
      'Free online courses across many subjects',
      'Optional paid certificates and diplomas',
      'Learn at your own pace',
    ],
    cta: 'See Alison', url: '',
    waiting: 'Alison Awin link (advertiser 120101): still needs to be joined through publisher 3160581.',
  },
];
