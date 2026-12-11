// Cool Finds (/cool-finds/): a curated grab-bag of gadgets, gifts and memberships (Dec 2026).
//
// HOW IT WORKS (same idea as src/data/opportunities.ts)
//  - A card shows only when it has a real tracked link:
//      itemId  -> an existing listing (src/content/items) that already resolves to a tracked partner or Amazon link
//      amazon  -> an amazon.com page; amazonLink() adds the readygearhub-20 tag
//      tracked -> an approved program in packages/catalog/affiliates.ts (shows only while that program is live)
//      url     -> a pasted tracked link. '' keeps the card hidden until the program approves us.
//  - Photos: the listing's official product photo, or an existing scene photo from /public/images/photos.
//  - Calm copy only: one short factual line per card, no urgency, no rankings or invented stats.
//  - Application list for the hidden cards: /workspace/research/misc-page-affiliates-to-apply.md
//  - Never click affiliate links or use this page as an ad landing page for no-PPC programs.

export type FindTag = 'tinkerers' | 'outdoors' | 'home' | 'big-kids' | 'on-the-road' | 'trials';

export interface FindGroup { id: string; title: string; kicker: string }

export const groups: FindGroup[] = [
  { id: 'edc', title: 'Pocket & everyday carry', kicker: 'Small things you use daily' },
  { id: 'hobby', title: 'Hobby, RC & radio', kicker: 'For the tinkerers and big kids' },
  { id: 'home-tech', title: 'Home tech', kicker: 'Around the house' },
  { id: 'outdoor', title: 'Outdoor & road', kicker: 'Camp, trail and truck' },
  { id: 'kitchen', title: 'Kitchen & backyard', kicker: 'Cook something good' },
  { id: 'maker', title: 'Maker & 3D printing', kicker: 'Build your own' },
  { id: 'trials', title: 'Trials & memberships', kicker: 'Easy to try' },
];

export interface Find {
  id: string;
  group: string;
  tags: FindTag[];
  /** Display name (listing cards fall back to the listing's own name). */
  name?: string;
  brand?: string;
  /** One short "why it's cool" line. Facts only, from the brand's own listing. */
  line: string;
  cta?: string;
  itemId?: string;
  amazon?: string;
  tracked?: { program: string; dest: string };
  url?: string;
  /** Scene photo file key in /public/images/photos (480/960/1600 webp). */
  scene?: string;
  sceneAlt?: string;
  /** Spotlight card at the top (first visible one wins). */
  spotlight?: boolean;
  /** Not shown on the page: what a hidden card is waiting for. */
  waiting?: string;
  /** A source-directory card marked coolFindsOnly (src/data/source-directory.ts): link, price and photo come from it. */
  sourceId?: string;
}

export const finds: Find[] = [
  // ---------------- Visible now: listings that already have tracked links ----------------
  { id: 'x-maxx', group: 'hobby', tags: ['big-kids'], itemId: 'traxxas-x-maxx', spotlight: true,
    line: 'A 31-inch, 8s-class 4WD monster truck. Traxxas lists 50+ mph on two 4s LiPo packs with the optional speed gear.' },
  { id: 'trx4-defender', group: 'hobby', tags: ['big-kids', 'tinkerers'], itemId: 'traxxas-trx4-land-rover-defender',
    line: 'A 1/10-scale trail truck with portal axles and locking diffs you switch from the transmitter.' },
  { id: 'slash-4x4', group: 'hobby', tags: ['big-kids'], itemId: 'traxxas-slash-4x4-brushless',
    line: 'A brushless short-course truck. Traxxas lists 35+ mph on a 2s LiPo and 50+ mph on a 3s.' },
  { id: 'meshtac', group: 'hobby', tags: ['tinkerers'], itemId: 'rokland-meshtac-gooseneck',
    line: 'A bendable 915 MHz antenna for Meshtastic and LoRa handhelds. Antenna only; check the SMA fit.' },
  { id: 'alfa-6e', group: 'home-tech', tags: ['tinkerers', 'home'], itemId: 'alfa-awus036axml',
    line: 'A USB Wi-Fi 6E adapter with external antennas, for a laptop with a weak built-in card.' },
  { id: 'colabox', group: 'home-tech', tags: ['home'], itemId: 'colabox-l2-plus',
    line: 'An Android 14 media player that plugs into a TV over HDMI. Apps may need their own accounts.' },
  { id: 'edc29', group: 'edc', tags: ['tinkerers', 'on-the-road'], itemId: 'nitecore-edc29',
    line: 'A flat, pocket-size flashlight NITECORE lists at 6,500 lumens, charged over USB-C.' },
  { id: 'lightok-x1', group: 'edc', tags: ['tinkerers'], itemId: 'wuben-lightok-x1',
    line: 'A pocket flashlight Wuben lists at 12,000 lumens.' },
  { id: 'nb20000', group: 'edc', tags: ['on-the-road'], itemId: 'nitecore-nb20000-gen3',
    line: 'A slim 20,000mAh carbon-fiber power bank with two USB-C ports.' },
  { id: 'anker-prime', group: 'edc', tags: ['on-the-road'], itemId: 'anker-prime-power-bank-20k-220w',
    line: 'A 20,100mAh power bank. Anker lists 220W total and up to 140W over USB-C, enough for many laptops.' },
  { id: 'micra', group: 'edc', tags: ['tinkerers'], itemId: 'leatherman-micra',
    line: 'A keychain-size Leatherman multi-tool.' },
  { id: 'heatbank', group: 'edc', tags: ['outdoors'], itemId: 'zippo-heatbank-9s',
    line: 'A rechargeable hand warmer that also works as a small power bank.' },
  { id: 'bougerv-fridge', group: 'outdoor', tags: ['outdoors', 'on-the-road'], itemId: 'bougerv-crd2-43qt-dual-zone',
    line: 'A 43-quart 12V fridge that cools and freezes in two zones at once, with app temperature control.' },
  { id: 'inreach', group: 'outdoor', tags: ['outdoors', 'on-the-road'], itemId: 'garmin-inreach-mini-2',
    line: "A pocket satellite messenger with SOS for places with no cell signal. A subscription is required." },
  { id: 'alpenglow', group: 'outdoor', tags: ['outdoors', 'home'], itemId: 'biolite-alpenglow-500',
    line: 'A rechargeable lantern, 500 lumens on high, that can top up a phone.' },
  { id: 'lr70', group: 'outdoor', tags: ['outdoors'], itemId: 'nitecore-lr70',
    line: 'A lantern that turns into a flashlight and can top off a phone.' },
  { id: 'wuben-a1', group: 'outdoor', tags: ['outdoors'], itemId: 'wuben-a1',
    line: 'A portable spotlight Wuben lists at 20,000 lumens, for long-throw outdoor lighting.' },
  { id: 'geopress', group: 'outdoor', tags: ['outdoors', 'on-the-road'], itemId: 'grayl-geopress-24oz',
    line: 'A press-style purifier bottle. GRAYL says it purifies 24 ounces in about 8 to 10 seconds.' },
  { id: 'gb40', group: 'outdoor', tags: ['on-the-road'], itemId: 'noco-boost-gb40',
    line: 'A compact lithium jump starter, so a dead battery does not need a second car.' },
  { id: 'lodge', group: 'kitchen', tags: ['home', 'outdoors'], itemId: 'lodge-classic-cast-iron-skillet',
    line: 'Made in South Pittsburg, Tennessee. Works on a stove, in an oven, on a grill or over a campfire.' },

  // ---------------- Visible now: Amazon Associates memberships (bounties) ----------------
  { id: 'audible', group: 'trials', tags: ['trials', 'home', 'on-the-road'], name: 'Audible free trial', brand: 'Audible (Amazon)',
    amazon: 'https://www.amazon.com/hz/audible/arya/mlp', cta: 'See the trial', scene: 'stock-headphones', sceneAlt: 'Headphones resting on a desk',
    line: "Audiobooks, podcasts and Audible Originals. Trial terms are on Amazon's page." },
  { id: 'kindle-unlimited', group: 'trials', tags: ['trials', 'home'], name: 'Kindle Unlimited free trial', brand: 'Amazon',
    amazon: 'https://www.amazon.com/kindleunlimited', cta: 'See the trial', scene: 'stock-books', sceneAlt: 'A stack of books',
    line: 'A reading membership for Kindle books and magazines, on any Kindle or the Kindle app.' },
  { id: 'prime', group: 'trials', tags: ['trials', 'home'], name: 'Amazon Prime free trial', brand: 'Amazon',
    amazon: 'https://www.amazon.com/prime', cta: 'See the trial', scene: 'stock-grocery-phone', sceneAlt: 'A shopper checking a phone',
    line: "Prime shipping, Prime Video and more. Amazon lists what's included and the trial terms." },
  { id: 'music-unlimited', group: 'trials', tags: ['trials', 'on-the-road'], name: 'Amazon Music Unlimited trial', brand: 'Amazon',
    amazon: 'https://www.amazon.com/music/unlimited', cta: 'See the trial', scene: 'stock-speaker', sceneAlt: 'A small speaker on a table',
    line: 'Streaming music and podcasts. Plans and trial terms are on Amazon.' },
  { id: 'nordpass', group: 'trials', tags: ['trials', 'home'], name: 'NordPass password manager', brand: 'NordPass',
    tracked: { program: 'nordpass', dest: 'https://nordpass.com/' }, cta: 'See NordPass', scene: 'stock-laptop', sceneAlt: 'A laptop on a desk',
    line: 'Keeps passwords, passkeys and cards in one encrypted vault across devices.' },

  // ---------------- Visible now: source-directory cards marked coolFindsOnly (new Awin partners, Dec 10, 2026) ----------------
  { id: 'tb-original', group: 'home-tech', tags: ['home', 'on-the-road'], sourceId: 'triple-bristle-original',
    line: 'A rechargeable sonic toothbrush with a 3-sided head that brushes the front, back and top of the teeth at once.' },
  { id: 'tb-duo', group: 'home-tech', tags: ['home'], sourceId: 'triple-bristle-duo',
    line: 'A two-person set of the 3-sided sonic toothbrush with four brush heads and a dual charging base.' },
  { id: 'tb-max', group: 'home-tech', tags: ['home', 'on-the-road'], sourceId: 'triple-bristle-max',
    line: 'The upgraded 3-sided sonic toothbrush, with a compact head and charcoal-infused bristles.' },
  { id: 'simpletics-salt', group: 'edc', tags: ['home'], sourceId: 'simpletics-sea-salt-spray',
    line: "A five-ingredient sea salt spray for men that adds grip, body and loose texture. A small gift size." },
  { id: 'simpletics-powder', group: 'edc', tags: ['home'], sourceId: 'simpletics-texture-powder',
    line: 'A four-ingredient texture powder for root lift and volume on fine or flat hair.' },
  { id: 'simpletics-clay', group: 'edc', tags: ['home'], sourceId: 'simpletics-hair-clay',
    line: 'A hair clay with bentonite clay and beeswax for strong, flexible hold and a matte finish.' },

  // ---------------- Sunsy / eSIM For U travel eSIMs (Awin 131739, joined Dec 11, 2026) ----------------
  { id: 'sunsy-us', group: 'outdoor', tags: ['on-the-road'], sourceId: 'sunsy-us-esim',
    line: 'A prepaid USA travel data eSIM. Sunsy lists plans from 1 GB for 7 days, installed in minutes with no roaming bill.' },
  { id: 'sunsy-europe', group: 'outdoor', tags: ['on-the-road'], sourceId: 'sunsy-europe-esim',
    line: 'One prepaid travel data eSIM for 41 European countries, including the UK, Spain and Italy.' },
  { id: 'sunsy-global', group: 'outdoor', tags: ['on-the-road'], sourceId: 'sunsy-global-esim',
    line: 'One prepaid travel data eSIM that Sunsy lists for 117 countries, for trips across several regions.' },

  // ---------------- Hidden until approved (paste the tracked link into url) ----------------
  { id: 'switchbot', group: 'home-tech', tags: ['home', 'tinkerers'], name: 'SwitchBot smart home', brand: 'SwitchBot', url: '', scene: 'stock-smart-cam',
    line: 'Small add-on buttons, locks and sensors that make an ordinary home smarter.', waiting: 'Awin 74978 (6–15%, 60-day).' },
  { id: 'ugreen', group: 'edc', tags: ['on-the-road', 'home'], name: 'UGREEN chargers & power banks', brand: 'UGREEN', url: '', scene: 'power-banks',
    line: 'Chargers, hubs and power banks for phones and laptops.', waiting: 'Awin 90851 (8–15%).' },
  { id: 'baseus', group: 'edc', tags: ['on-the-road'], name: 'Baseus charging gear', brand: 'Baseus', url: '', scene: 'power-banks',
    line: 'Chargers, power banks and car mounts.', waiting: 'Awin 38962 (8–15%, 30-day).' },
  { id: 'keysmart', group: 'edc', tags: ['tinkerers'], name: 'KeySmart key organizers', brand: 'KeySmart', url: '', scene: 'multitools',
    line: 'Compact key organizers and everyday-carry tools.', waiting: 'Direct form, 10%.' },
  { id: 'chipolo', group: 'edc', tags: ['on-the-road', 'home'], name: 'Chipolo trackers', brand: 'Chipolo', url: '', scene: 'stock-phone-street',
    line: 'Bluetooth trackers for keys, bags and wallets.', waiting: 'Rakuten (~5%).' },
  { id: 'ooni', group: 'kitchen', tags: ['outdoors', 'home'], name: 'Ooni pizza ovens', brand: 'Ooni', url: '', scene: 'cast-iron-fire',
    line: 'Backyard pizza ovens fired by wood, charcoal, gas or electric.', waiting: 'Awin 77074 (from 10%, content-only).' },
  { id: 'meater', group: 'kitchen', tags: ['home', 'outdoors'], name: 'MEATER wireless thermometer', brand: 'MEATER', url: '', scene: 'cast-iron-fire',
    line: 'A wire-free meat thermometer that reports to your phone.', waiting: 'CJ (verify).' },
  { id: 'solo-stove', group: 'kitchen', tags: ['outdoors', 'home'], name: 'Solo Stove fire pits', brand: 'Solo Stove', url: '', scene: 'hero-campsite',
    line: 'Low-smoke backyard fire pits.', waiting: 'Impact brand link (5%).' },
  { id: 'furbo', group: 'home-tech', tags: ['home'], name: 'Furbo pet camera', brand: 'Furbo', url: '', scene: 'stock-smart-cam',
    line: 'See, talk to and toss treats to your pet from your phone.', waiting: 'Awin 59049.' },
  { id: 'govee', group: 'home-tech', tags: ['home'], name: 'Govee smart lights', brand: 'Govee', url: '', scene: 'stock-laptop-home',
    line: 'App-controlled LED strips and lamps.', waiting: 'Awin US program (find the ID).' },
  { id: 'nanoleaf', group: 'home-tech', tags: ['home'], name: 'Nanoleaf light panels', brand: 'Nanoleaf', url: '', scene: 'stock-laptop-home',
    line: 'Modular smart light panels for a wall.', waiting: 'Impact brand link (10%).' },
  { id: 'segway', group: 'outdoor', tags: ['big-kids', 'on-the-road'], name: 'Segway scooters & go-karts', brand: 'Segway', url: '', scene: 'stock-road-trip',
    line: 'Electric scooters, e-bikes and go-karts.', waiting: 'Awin 93539 (60-day).' },
  { id: 'lego', group: 'hobby', tags: ['big-kids', 'home'], name: 'LEGO sets', brand: 'LEGO', url: '', scene: 'gear-flatlay',
    line: 'Building sets for kids and adults.', waiting: 'Rakuten (3%, adults-only program rules).' },
  { id: 'brookstone', group: 'home-tech', tags: ['home'], name: 'Brookstone gadgets', brand: 'Brookstone', url: '', scene: 'stock-laptop-home',
    line: 'Gadgets and gifts.', waiting: 'CJ 5428867.' },
  { id: 'bambu', group: 'maker', tags: ['tinkerers'], name: 'Bambu Lab 3D printers', brand: 'Bambu Lab', url: '', scene: 'stock-workshop-laptop',
    line: 'Fast desktop 3D printers and filament.', waiting: 'Awin 46345 (15-day).' },
  { id: 'creality', group: 'maker', tags: ['tinkerers'], name: 'Creality 3D printers', brand: 'Creality', url: '', scene: 'stock-workshop-laptop',
    line: '3D printers, scanners and laser engravers.', waiting: 'Awin 97013 (3–8%, 30-day).' },
  { id: 'elegoo', group: 'maker', tags: ['tinkerers', 'big-kids'], name: 'ELEGOO printers & STEM kits', brand: 'ELEGOO', url: '', scene: 'stock-workshop-laptop',
    line: '3D printers, laser engravers and electronics kits.', waiting: 'Awin 61127 (from 5%).' },
  { id: 'anycubic', group: 'maker', tags: ['tinkerers'], name: 'Anycubic 3D printers', brand: 'Anycubic', url: '', scene: 'stock-workshop-laptop',
    line: 'Resin and filament 3D printers.', waiting: 'Awin 69360 (5%).' },
  { id: 'xtool', group: 'maker', tags: ['tinkerers'], name: 'xTool laser engravers', brand: 'xTool', url: '', scene: 'stock-drill',
    line: 'Desktop laser cutters and engravers.', waiting: 'Direct partner page (4–6%).' },
  { id: 'masterclass', group: 'trials', tags: ['trials', 'home'], name: 'MasterClass', brand: 'MasterClass', url: '', scene: 'stock-laptop-home',
    line: 'Video classes taught by well-known experts.', waiting: 'Impact brand link.' },
  { id: 'cratejoy', group: 'trials', tags: ['trials', 'home'], name: 'Cratejoy subscription boxes', brand: 'Cratejoy', url: '', scene: 'gear-flatlay',
    line: 'A marketplace of monthly subscription boxes.', waiting: 'Rakuten.' },
  { id: 'uncommon-goods', group: 'home-tech', tags: ['home'], name: 'Uncommon Goods', brand: 'Uncommon Goods', url: '', scene: 'gear-flatlay',
    line: 'Unusual, often handmade gifts.', waiting: 'Impact brand link.' },
  { id: 'rocketbook', group: 'edc', tags: ['home'], name: 'Rocketbook notebooks', brand: 'Rocketbook', url: '', scene: 'checklist-writing',
    line: 'Reusable notebooks that scan to the cloud.', waiting: 'Refersion (direct).' },
];

export const chips: { id: string; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'tinkerers', label: 'Tinkerers' },
  { id: 'outdoors', label: 'Outdoors' },
  { id: 'home', label: 'Around the house' },
  { id: 'big-kids', label: 'Big kids' },
  { id: 'on-the-road', label: 'On the road' },
  { id: 'trials', label: 'Trials & memberships' },
  { id: 'under-100', label: 'Budget picks' },
  { id: 'splurge', label: 'Big splurge' },
];

export const UPDATED = 'December 9, 2026';
