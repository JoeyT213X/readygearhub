# ReadyGearHub site refinements

## Done

- Advertise flow finished: apply, review in a couple of business days, Payhip checkout link by email, listing goes live after payment (Dec 4, 2026). Staff checkout links and approval-email templates live in PAID-LISTING-LINKS.md (not deployed, not committed).
- Paid listing sign-up is live on ReadyGearHub /get-featured/ (founding partner prices: Standard $12, Featured $19, Spotlight $39 a month, set by Joseph Dec 6, 2026 at 7:58 PM CT, replacing $12/$29/$79; founding partners keep their rate locked for as long as they keep the listing)
- UCO paid partner listings are live at /advertise/ (Partner $19, Featured $49, Studio Spotlight $119; prices lowered Dec 4, 2026)
- Address shows only Walnut Grove (done Dec 2, 2026)

## Pending from Joseph's screenshots: missing items in certain categories


- Dec 4, 2026: category balance pass. /gear/ Emergency kits 1→7 (REDI Roadie, Roadie PLUS, Roadie PRO, Trauma Pack + ReadyWise and Augason go-bags), /gear/tech/ home backup 4→10 and NOAA radios 3→5, Home Heating Backup lane 6→11, Prepper Picks lighting/power/comms/first aid/shelter 2–3→6 each. Fixed 12 broken BLUETTI prices ("}199.00") and COLASTICK now $219. Still thin: satellite messengers (4) and smart sensors (4) – no paying program and Amazon pages can't be verified from the box; COLABOX sells only 2 products.

- Dec 4, 2026 (round 2): added verified Amazon cards (and one FireKing official safe) to fill thin groups to 8–10+. /gear/tech/ satellite messengers 4→10, smart sensors 4→14, NOAA radios 5→10; /gear/ Emergency kits 7→10; Prepper Picks food 4→11, sanitation 2→10, documents 3→10, tools 3→10, fire & cooking 5→6; backup-power propane tanks 4→6. Skipped duplicates already on the site (inReach Messenger, Mini 2 Black, ZOLEO, ReadyWise protein bucket as a new directory card, Big Buddy PRO, Luggable Loo). Still short after this pass, with no further Shell-verifiable products today: propane tanks 6/10; Prepper Picks fire & cooking 6/10; /gear/ Insurance 7/10 (resources and comparison links only); footwear Socks 1/10, high-top boots 7/10, insoles 7/10.

- Dec 4, 2026 (round 3): filled remaining short sections with verified Amazon cards. Propane tanks 6→11; Prepper Picks fire & cooking 6→9 (skipped the Classic 2-burner and Jetboil Flash 1.0L already on the site or a close variant; added Soto WindMaster, BioLite CampStove 2+, and the existing Jetboil Flash); footwear socks 1→10 (skipped Darn Tough 1405 already listed, and cross-listed that existing sock); high-top work boots 7→10; insoles/laces/extras 7→10.

- Dec 5, 2026: added Kings Camo (Awin advertiser 116187, publisher 3160581, Joined, 5% and a 30-day cookie) as a new apparel partner. 19 official product cards live on the new /directory/outdoor-camo-apparel/ group (hats, jackets, rain gear, pants, blaze-orange visibility), and also on /cold-weather-gear/ and /gear/ Warmth. Prices use the standard “About $X · checked Dec 5, 2026 · may change” label. Brand terms ban discount-led copy and “was $X” strike prices. **Ads / PPC: never bid on “Kings Camo” or other Kings Camo brand or trademark terms in Google Ads or any paid-search or paid-social campaign. Do not add those terms to any ads account. Cards stay hidden in paid-ad sessions (ppcAllowed false).** Do not alter the logo or put the trademark in a domain or handle.

- Dec 6, 2026: added AlorAir (Awin advertiser 104549, AlorairCrawlspace, publisher 3160581, Joined, 13–15% and a 90-day cookie, U.S.). 11 official product cards on the new /directory/crawl-space-basement/ (Crawl Space & Basement) category in the Home & Water group, cross-listed on /directory/home/: 4 dehumidifiers, a dehumidifier + vent fan combo, a vent fan, 2 filter packs, a wired remote, a hanging kit and a 10-inch duct. Wholesale packs skipped. Prices use the standard “About $X · checked Dec 6, 2026 · may change” label. **Ads / PPC: never bid on “Alorair”, “Alorair dehumidifier” or other Alorair brand terms in Google Ads, Bing or any PPC platform. Cards stay hidden in paid-ad sessions (ppcAllowed false).** Only Awin-issued coupon codes may be used.
- Dec 6, 2026: restored the directory tracker (count rounded down to the 50 step, next milestone, live brand-partner count rounded down to 5; src/lib/product-tracker.ts) in the footer of every page, the home hero (both layouts), and /get-featured/. `npm run stats:export` writes the same numbers to /workspace/rgh-videos/directory-stats.json for Shorts end cards.

