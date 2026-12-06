// HOLIDAY-ONLY (see HOLIDAY-REMOVAL.md). Shoppable spots on the Xmas hero art.
// Every id is a live listing already on that page or in the site catalog, with a tracked affiliate link already in the repo.
// p = [x, y] as a 0-1 fraction of the PHONE hero image (864x1152); d = same for the DESKTOP image (16:9).
// Leave d out to hide a spot on desktop (e.g. it would sit behind the text card); leave p out for desktop-only.
// Each pin on a page has a unique one-word label and a different product type — no two Flashlight/Headlamp/etc. pins.
// Nothing here states a price: the pin card (not the ribbon or chips) builds the dated "About $X · checked <date> · may change" line from the item.
export type HeroTheme = 'deals' | 'treats';

export interface HeroSpot {
  id: string;
  kind: 'pin' | 'chip' | 'tile';
  /** one-word always-visible name under a pin (e.g. Lantern). Omit on chips. Unique per page. */
  label?: string;
  p?: [number, number];
  d?: [number, number];
  /** desktop panel direction override (l/r, u/d) */
  dSide?: 'l' | 'r';
  dVert?: 'u' | 'd';
  /** chip width in px (max) */
  w?: number;
  /** put the one-word label above the pin (default is under it) */
  tag?: 'u';
  /** slight tilt in degrees for scattered tiles */
  tilt?: number;
  /** desktop only: dock this tile in the strip under the art, 0 = rightmost */
  dock?: number;
}

export interface HeroSpotSet {
  /** products shown in the scrolling ribbon (name + Shop only; no price line) */
  ticker: string[];
  spots: HeroSpot[];
}

export const heroSpots: Record<HeroTheme, HeroSpotSet> = {
  deals: {
    ticker: [
      'redi-trauma-pack',
      'bluetti-ac180',
      'bluetti-sp200l',
      'tidewe-thermcore-heated-vest',
      'berkey-travel-berkey',
      'bogs-snow-shell-cosmic-forest',
      'nitecore-edc25',
      'nitecore-lr70',
      'nitecore-hc65-uhe',
    ],
    spots: [
      // Desktop uses the wide 16:9 art (hero-wide-*.webp): d = fraction of that image. p = phone art.
      // Backpack top-left on the wide art; the olive pouch on the crate in the older art
      { id: 'redi-trauma-pack', kind: 'pin', label: 'Pack', p: [0.10, 0.44], d: [0.12, 0.42] },
      // clear water bottle (Travel Berkey)
      { id: 'berkey-travel-berkey', kind: 'pin', label: 'Filter', p: [0.22, 0.50], d: [0.555, 0.655] },
      // light sitting on the gift pile (the one Flashlight pin)
      { id: 'nitecore-edc25', kind: 'pin', label: 'Flashlight', p: [0.82, 0.34], d: [0.735, 0.385] },
      { id: 'tidewe-thermcore-heated-vest', kind: 'pin', label: 'Vest', p: [0.71, 0.46], d: [0.665, 0.54] },
      // brown boot row at lower right
      { id: 'bogs-snow-shell-cosmic-forest', kind: 'pin', label: 'Boots', p: [0.66, 0.555], d: [0.74, 0.735] },
      { id: 'bluetti-ac180', kind: 'pin', label: 'Power', p: [0.42, 0.475], d: [0.46, 0.60] },
      { id: 'bluetti-sp200l', kind: 'pin', label: 'Solar', p: [0.49, 0.565], d: [0.49, 0.725] },
      { id: 'nitecore-lr70', kind: 'pin', label: 'Lantern', p: [0.155, 0.575], d: [0.275, 0.775] },
      { id: 'nitecore-hc65-uhe', kind: 'pin', label: 'Headlamp', p: [0.585, 0.63], d: [0.585, 0.78] },
      // desktop-only product dock under the art (rightmost first). Each is a type not pinned above.
      { id: 'harvest-right-countertop-360', kind: 'tile', label: 'Dryer', dock: 0 },
      { id: 'tidewe-inferno-heated-jacket', kind: 'tile', label: 'Jacket', dock: 1 },
      { id: 'tidewe-torridseeker-heated-waders', kind: 'tile', label: 'Waders', dock: 2 },
      { id: 'traxxas-slash-2wd-xl5', kind: 'tile', label: 'Truck', dock: 3 },
      { id: 'nitecore-nb20000-gen3', kind: 'tile', label: 'Bank', dock: 4 },
      { id: 'epic-pure-xp-pitcher', kind: 'tile', label: 'Pitcher', dock: 5 },
      { id: 'litime-12v-10a-charger', kind: 'tile', label: 'Charger', dock: 6 },
      // v11 desktop-only pins (no p): fill remaining gaps. Unique types, faces and title card stay clear.
      { id: 'litime-diy-solar-generator-kit', kind: 'pin', label: 'Kit', p: [0.205, 0.335], d: [0.07, 0.28], dSide: 'r', dVert: 'd' },
      { id: 'redi-the-roadie', kind: 'pin', label: 'Roadside', d: [0.055, 0.56], dSide: 'r', dVert: 'd' },
      { id: 'litime-12v-40a-dc-dc', kind: 'pin', label: 'Converter', d: [0.16, 0.67], dSide: 'r' },
      { id: 'litime-1000w-12v-inverter', kind: 'pin', label: 'Inverter', d: [0.08, 0.79], tag: 'u', dSide: 'r', dVert: 'u' },
      { id: 'colastick-v1-plus', kind: 'pin', label: 'Stick', d: [0.23, 0.50], dSide: 'r' },
      { id: 'litime-12v-50ah', kind: 'pin', label: 'Battery', p: [0.40, 0.40], tag: 'u', d: [0.385, 0.535] },
      { id: 'amz-b0dy21v8mg', kind: 'pin', label: 'Alarm', p: [0.70, 0.145], d: [0.665, 0.09], dVert: 'd', dSide: 'l' },
      { id: 'litime-30a-mppt', kind: 'pin', label: 'Control', p: [0.66, 0.24], d: [0.655, 0.28], dVert: 'd' },
      { id: 'rokland-8dbi-omni-915', kind: 'pin', label: 'Antenna', p: [0.84, 0.20], d: [0.73, 0.14], dVert: 'd', dSide: 'l' },
      { id: 'amz-b0dfhngdgm', kind: 'pin', label: 'Beacon', p: [0.60, 0.32], d: [0.58, 0.36], dVert: 'd' },
      { id: 'oupes-ups-1200', kind: 'pin', label: 'UPS', p: [0.88, 0.52], tag: 'u', d: [0.805, 0.48], dSide: 'l' },
      { id: 'epic-og-ultimate-travel-bottle', kind: 'pin', label: 'Bottle', p: [0.27, 0.415], d: [0.86, 0.655], dSide: 'l' },
      { id: 'ispring-rcd100', kind: 'pin', label: 'Dispenser', d: [0.925, 0.50], dSide: 'l' },
      { id: 'epic-smart-shield', kind: 'pin', label: 'Shield', d: [0.935, 0.79], tag: 'u', dSide: 'l', dVert: 'u' },
      { id: 'wuben-a1', kind: 'pin', label: 'Spot', p: [0.30, 0.635], tag: 'u', d: [0.355, 0.80], dVert: 'u' },
    ],
  },
  treats: {
    ticker: [
      'kings-camo-blaze-beanie',
      'kings-camo-classic-pullover-hoodie',
      'kings-camo-cover-up-jacket',
      'amz-b005mn86x8',
      'amz-b001csahw0',
      'epic-og-ultimate-travel-bottle',
      'amz-b084bs1r8k',
      'amz-b09l9d5jtf',
    ],
    spots: [
      { id: 'kings-camo-blaze-beanie', kind: 'pin', label: 'Beanie', p: [0.22, 0.14], d: [0.33, 0.76] },
      // glass jar on the table (phone: bottle by the stockings)
      { id: 'epic-og-ultimate-travel-bottle', kind: 'pin', label: 'Bottle', p: [0.76, 0.1], d: [0.47, 0.69] },
      // snowman's hat
      { id: 'kings-camo-115-hat', kind: 'pin', label: 'Hat', p: [0.25, 0.235], d: [0.31, 0.21] },
      // phone: ad chip over the stockings. Desktop: the same socks as a pin on a hanging stocking.
      { id: 'amz-b09l9d5jtf', kind: 'chip', p: [0.62, 0.285], w: 272 },
      { id: 'amz-b09l9d5jtf', kind: 'pin', label: 'Socks', d: [0.50, 0.25] },
      // fireplace / hearth (Mr. Heater). Socks stay on the chip/pin only.
      { id: 'amz-b005mn86x8', kind: 'pin', label: 'Heater', p: [0.64, 0.43], d: [0.565, 0.52] },
      // wrapped gifts at the snowman's left (phone) / green hoodie on the gift pile (desktop)
      { id: 'kings-camo-classic-pullover-hoodie', kind: 'pin', label: 'Hoodie', p: [0.10, 0.50], d: [0.83, 0.62] },
      // folded knit layer beside the snowman (desktop)
      { id: 'kings-camo-cover-up-jacket', kind: 'pin', label: 'Jacket', p: [0.90, 0.50], d: [0.25, 0.58] },
      // green food tin
      { id: 'amz-b001csahw0', kind: 'pin', label: 'Bars', p: [0.17, 0.625], d: [0.19, 0.79], tag: 'u' },
      { id: 'amz-b084bs1r8k', kind: 'chip', p: [0.74, 0.64], w: 224 },
      // desktop-only product dock under the art (rightmost first); each type is not pinned above
      { id: 'amz-b084bs1r8k', kind: 'tile', label: 'Meal', dock: 0 },
      { id: 'amz-b004jtasak', kind: 'tile', label: 'Bucket', dock: 1 },
      { id: 'amz-b07r7bzcb3', kind: 'tile', label: 'Stove', dock: 2 },
      { id: 'amz-b00uu7z0eo', kind: 'tile', label: 'Safe', dock: 3 },
      { id: 'amz-b0cvnmvdpv', kind: 'tile', label: 'Boots', dock: 4 },
      { id: 'kings-camo-classic-cargo-pant', kind: 'tile', label: 'Pants', dock: 5 },
      // v11 desktop-only pins (no p): fill remaining gaps. Unique types, faces and title card stay clear.
      { id: 'kings-camo-blaze-soft-shell-vest', kind: 'pin', label: 'Vest', p: [0.14, 0.38], d: [0.13, 0.40], dSide: 'r', dVert: 'd' },
      { id: 'kings-camo-classic-long-sleeve-tee', kind: 'pin', label: 'Tee', d: [0.065, 0.52], dSide: 'r' },
      { id: 'nitecore-lr70', kind: 'pin', label: 'Lantern', d: [0.105, 0.80], tag: 'u', dSide: 'r', dVert: 'u' },
      { id: 'ispring-sf2s', kind: 'pin', label: 'Filter', d: [0.22, 0.70], dSide: 'r' },
      { id: 'redi-trauma-pack', kind: 'pin', label: 'Aid', p: [0.45, 0.18], d: [0.405, 0.16], dVert: 'd' },
      { id: 'nitecore-edc25', kind: 'pin', label: 'Flash', p: [0.66, 0.12], d: [0.615, 0.115], dVert: 'd' },
      { id: 'amz-b0011yc2j6', kind: 'pin', label: 'Insoles', p: [0.86, 0.18], d: [0.745, 0.20], dVert: 'd', dSide: 'l' },
      { id: 'amz-b0dy21v8mg', kind: 'pin', label: 'Alarm', p: [0.56, 0.08], d: [0.86, 0.155], dVert: 'd', dSide: 'l' },
      { id: 'kings-camo-hunter-quarter-zip', kind: 'pin', label: 'Zip', p: [0.78, 0.46], d: [0.715, 0.455], dSide: 'l' },
      { id: 'kings-camo-climatex-rain-jacket', kind: 'pin', label: 'Rain', p: [0.88, 0.36], d: [0.93, 0.38], dSide: 'l', dVert: 'd' },
      { id: 'kings-camo-hunter-loft-jacket', kind: 'pin', label: 'Loft', d: [0.945, 0.54], dSide: 'l' },
      { id: 'kings-camo-classic-bomber-jacket', kind: 'pin', label: 'Bomber', d: [0.90, 0.78], tag: 'u', dSide: 'l', dVert: 'u' },
      { id: 'epic-pure-xp-pitcher', kind: 'pin', label: 'Pitcher', d: [0.635, 0.635] },
      { id: 'amz-b0bg2ghy67', kind: 'pin', label: 'Sensor', d: [0.70, 0.80], tag: 'u', dSide: 'l', dVert: 'u' },
      { id: 'amz-b009779dua', kind: 'pin', label: 'Pack', p: [0.22, 0.46], tag: 'u', d: [0.50, 0.85], dVert: 'u' },
    ],
  },
};
