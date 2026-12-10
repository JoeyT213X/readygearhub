# Page frame + sharing (Dec 2026, branch sitewide-frame)

One frame for every inner page, built from the existing design language (dark #12261f canvas, framed photo
windows, warm amber/orange bar, amber kickers, white card islands, pill buttons). Existing art only.

## What it is
- `src/layouts/Base.astro` (one edit point): every page now ends with
  - **FrameEnd** (`src/components/frame/FrameEnd.astro`) on branch pages: the page's branch art in a framed
    window further down the page, a calm "Pass this page along" line, the full share bar, and "More in <branch>".
  - **ShareQuiet** (`src/components/frame/ShareQuiet.astro`) on the already-designed pages (home, Doomsday,
    Drones & Robotics, About, Xmas Deals, Xmas Treats, widgets hub): share buttons only, no art touched.
  - Per-page **og:image / twitter:image** (1200x630) built after `astro build` by `scripts/og-images.mjs` from the
    page's existing branch art + title (Archivo Black, vendored in `scripts/og-fonts`). Cached in
    `node_modules/.cache/rgh-og` so Netlify only renders new/retitled pages (~10 s for all 370 cold).
    Home keeps og-default.png. Pages that pass their own `image` keep it.
- `src/components/ShareBar.astro` + `src/scripts/share.ts`: native Web Share (phones) + Copy link, Facebook, X,
  Email, Text. No third-party scripts. Shared URLs are the canonical URL + `utm_source=<network>&utm_medium=share`
  (gclid and other paid params are never passed on). GA `share` event when gtag is present.
- `PageHero.astro` and the gear product hero get a small "Share" pill (native sheet on phones, jumps to the bar elsewhere).
- `src/layouts/Framed.astro` + `FrameHero.astro`: designed hero + white reading card for plain pages. Used by
  privacy, terms, accessibility, affiliate-disclosure, refund-policy, contact.
- `docs/email-snippets/`: MailerLite share/forward block (template + ready home copy);
  `node scripts/email-share-snippet.mjs /path/ "Title"` fills it for any page.

## Category -> existing art
Gear lanes: winter-storm-prep=winter-storm-street, power-outage-kits=lantern-dusk, vehicle-emergency-kits=car-in-snow,
home-heating-backup=fireplace-living-room, cold-weather-gear=wool-socks-snow, off-grid-power=solar-rooftops,
storm-hurricane-prep=storm-surf-coast, homestead-multi-purpose=multitools, home-backup-power-solar=portable-generator,
emergency-water=water-bottles, first-aid-medical-prep=first-aid-kit-open.

Directory: tech=power-banks, power=solar-rooftops, home=fireplace-living-room, water=water-bottles, outdoor=lantern-dusk,
tools=multitools, auto=car-in-snow, safety=first-aid-kit-open, vehicles=hero-overland-truck, security=hero-bunker-hatch,
backup-power-propane=portable-generator, food=hero-pantry-cans. Designed (untouched): doomsday-prepper, drones-robotics.

## Categories with no art of their own (no new art made)
- audio: only an SVG cover; band/social image borrow hero-radios.
- fun: only an SVG cover; uses the generic gear-flatlay.
- footwear: generic gear-flatlay.
- outdoor-camo-apparel: generic gear-flatlay.
- crawl-space-basement: borrows home's fireplace-living-room.
- Site-info pages (privacy, terms, contact...) and the guides/resources hubs share gear-flatlay.
