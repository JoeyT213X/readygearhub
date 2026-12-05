# Holiday 2026 / New Year 2027 removal

Seasonal chrome is temporary. It is gated by `HOLIDAY.enabled` and a
date window in `src/data/holiday.ts`.

- Last day on: **January 3, 2027** (America/Chicago).
- Automatically off from **January 4, 2027, 00:00 CT** (`HOLIDAY.endsOn`
  is `2027-01-04`, the first calendar date the dressing stays off).
- The About page giant home button uses the same `isHolidaySeason()`
  check, so it falls back to the plain branded button on that date
  with no extra edit.

`/xmas-deals/` and `/xmas-treats/` stay published as ordinary gift-list
pages so existing links do not break. After the window they simply lose
the seasonal dressing.

## Turn it off without deleting files

1. Set `HOLIDAY.enabled` to `false` in `src/data/holiday.ts`, or
2. Wait until January 4, 2027 00:00 America/Chicago.

Either one drops the `season-xmas` body class and every style in
`src/styles/holiday.css`, plus the header rail/drawer Xmas buttons, the
home “Xmas Deals” strip, festive primary-button styling, header/footer
string-light bars, and the About page’s Christmas-decorated home button.

## Pull the files after the season (optional cleanup)

Delete these holiday-only files:

- `src/data/holiday.ts`
- `src/styles/holiday.css`
- `src/styles/holiday-hero.css` (hero ad layer: pins, chips, ribbon ticker, snow, twinkle lights)
- `src/data/holiday-spots.ts` (which products sit on which spot of the hero art)
- `src/components/XmasHeroSpots.astro` (renders the pins / chips / ribbon)
- `src/components/XmasButtons.astro`
- `src/components/XmasHat.astro`
- `src/components/XmasHomeBanner.astro`
- `src/components/XmasPageHero.astro`
- `src/components/XmasSectionArt.astro`
- `src/components/XmasShopCard.astro`
- `src/components/XmasSnow.astro`
- `src/components/XmasSnowman.astro`
- `public/images/holiday/` (all files in that folder)
- This file, `HOLIDAY-REMOVAL.md`

Then remove the seasonal hooks from ordinary site files:

- `src/layouts/Base.astro` — `holiday.css` import, `isHolidaySeason`,
  `XmasButtons`, `XmasSnowman`, the `season-xmas` body class, rail and
  drawer holiday buttons, footer snowman, and the footer/menu Xmas links.
- `src/pages/index.astro` — `isHolidaySeason` import, `XmasHomeBanner`,
  and the `xmas-home-strip-slot` blocks under the hero. Leave the
  original home heroes in place.
- `src/pages/about.astro` — `isHolidaySeason` import and the holiday
  branch of the home button (Santa hat, lights, festive classes). Keep
  the About hero, SEO title, and the year-round plain home button.
- `src/pages/xmas-deals.astro` and `src/pages/xmas-treats.astro` — drop
  the `heroItems` line and the `items={heroItems}` prop on `XmasPageHero`,
  then either keep them as plain gift lists (swap the holiday hero/cards
  for the ordinary `PageHero` / listing cards) or retire the routes with
  redirects if those URLs should go away.
- `IMAGE_CREDITS.md` — the “Holiday 2026 workshop art” section.
- `src/components/ShopBoard.astro` — the named `actions` and
  `after-copy` slots can stay; they are generic.

`public/images/about/` is not holiday art. It is the year-round About
page background (a screenshot of the home page) and should be kept.

The hero ad layer needs nothing else: it is rendered only inside
`XmasPageHero`, which only renders while `isHolidaySeason()` is true, so it
disappears on Jan 4, 2027 with the rest. Its links are the same tracked
affiliate links as the page cards and carry `data-program` / `data-no-ppc`,
so the paid-session guard still hides no-PPC programs there.

Rebuild and deploy after the cleanup.
