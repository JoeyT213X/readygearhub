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

## Dec 9, 2026: original art for the plain pages
The stock backdrops on the plain landing pages (pliers on Tools, power banks on Tech, flat-lays on Footwear and Camo,
and so on) were replaced with original photoreal art, public/images/photos/art-*.webp (480/960/1600, no text or logos).
Directory: tech=art-tech, power=art-energy, home=art-home, water=art-water, outdoor=art-outdoor, audio/fun=art-entertainment,
tools=art-tools, auto=art-auto, safety=art-safety, backup-power-propane=art-backup, footwear and outdoor-camo-apparel=art-footwear,
crawl-space-basement=art-home, food=art-food. Lanes: winter-storm-prep=art-winter, power-outage-kits and home-heating-backup=art-home,
vehicle-emergency-kits=art-auto, cold-weather-gear=art-footwear, off-grid-power=art-energy, storm-hurricane-prep=art-storm,
homestead-multi-purpose=art-tools, home-backup-power-solar=art-backup, emergency-water=art-water, first-aid-medical-prep=art-safety.
Hubs: /gear/=art-safety, /tools/=art-tech, /guides/=art-home, /kits/=art-winter, /cool-finds/=art-coolfinds.
Unchanged: home, Doomsday, Drones & Robotics, Xmas, vehicles (hero-overland-truck) and security (hero-bunker-hatch).
These pages use PageHero "rich" (big headline, button row, tile and video window over full-bleed art).

