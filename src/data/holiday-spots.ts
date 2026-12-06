// HOLIDAY-ONLY (see HOLIDAY-REMOVAL.md). Shoppable spots on the Xmas hero art.
// Every id is an item already shown on that page, so the links are the same tracked affiliate links as the cards.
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
  /** slight tilt in degrees for scattered snow tiles */
  tilt?: number;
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
      // far-left pack on the phone art; on desktop, the olive pouch on the crate
      { id: 'redi-trauma-pack', kind: 'pin', label: 'Pack', p: [0.10, 0.44], d: [0.87, 0.88] },
      // canteen on the phone art; on desktop, the silver bottle in the crate
      { id: 'berkey-travel-berkey', kind: 'pin', label: 'Filter', p: [0.22, 0.50], d: [0.785, 0.76] },
      // gift-pile flashlight (the one Flashlight pin; the solar-panel one was removed)
      { id: 'nitecore-edc25', kind: 'pin', label: 'Flashlight', p: [0.82, 0.34], d: [0.92, 0.65] },
      { id: 'tidewe-thermcore-heated-vest', kind: 'pin', label: 'Vest', p: [0.71, 0.46], d: [0.9, 0.52] },
      // boots the green elf is holding (desktop) / boot pile (phone)
      { id: 'bogs-snow-shell-cosmic-forest', kind: 'pin', label: 'Boots', p: [0.66, 0.555], d: [0.66, 0.62] },
      { id: 'bluetti-ac180', kind: 'pin', label: 'Power', p: [0.42, 0.475], d: [0.52, 0.8] },
      { id: 'bluetti-sp200l', kind: 'pin', label: 'Solar', p: [0.49, 0.565], d: [0.61, 0.86] },
      { id: 'nitecore-lr70', kind: 'pin', label: 'Lantern', p: [0.155, 0.575], d: [0.81, 0.86] },
      { id: 'nitecore-hc65-uhe', kind: 'pin', label: 'Headlamp', p: [0.585, 0.63], d: [0.74, 0.77] },
      // desktop: fills the open snow beside the reindeer (jacket is a unique type)
      { id: 'tidewe-inferno-heated-jacket', kind: 'chip', d: [0.305, 0.665], w: 260 },
      // desktop-only photo tiles on the open snow (unique types, not on the phone hero)
      { id: 'epic-pure-xp-pitcher', kind: 'tile', label: 'Pitcher', d: [0.09, 0.68], dSide: 'r', dVert: 'u', tilt: -6 },
      { id: 'traxxas-slash-2wd-xl5', kind: 'tile', label: 'Truck', d: [0.105, 0.88], dSide: 'r', dVert: 'u', tilt: 7 },
      { id: 'nitecore-nb20000-gen3', kind: 'tile', label: 'Bank', d: [0.21, 0.89], dSide: 'r', dVert: 'u', tilt: -4 },
      { id: 'tidewe-torridseeker-heated-waders', kind: 'tile', label: 'Waders', d: [0.40, 0.87], dSide: 'r', dVert: 'u', tilt: 5 },
      { id: 'litime-12v-10a-charger', kind: 'tile', label: 'Charger', d: [0.445, 0.92], dSide: 'l', dVert: 'u', tilt: -5 },
      { id: 'harvest-right-countertop-360', kind: 'tile', label: 'Dryer', d: [0.67, 0.91], dSide: 'l', dVert: 'u', tilt: 4 },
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
      { id: 'kings-camo-blaze-beanie', kind: 'pin', label: 'Beanie', p: [0.22, 0.14], d: [0.88, 0.3] },
      { id: 'epic-og-ultimate-travel-bottle', kind: 'pin', label: 'Bottle', p: [0.76, 0.1], d: [0.68, 0.6] },
      // snowman's hat on the phone art; on desktop, the knit cap by the hearth
      { id: 'kings-camo-115-hat', kind: 'pin', label: 'Hat', p: [0.25, 0.235], d: [0.315, 0.60] },
      // socks chip: on the hanging knit stockings on desktop, so the left side is shoppable
      { id: 'amz-b09l9d5jtf', kind: 'chip', p: [0.62, 0.285], d: [0.15, 0.72], w: 272 },
      // fireplace / hearth (Mr. Heater). Socks stay on the chip only.
      { id: 'amz-b005mn86x8', kind: 'pin', label: 'Heater', p: [0.64, 0.43], d: [0.25, 0.52], dSide: 'r', dVert: 'd' },
      // wrapped gifts at the snowman's left (phone) / right-hand gifts (desktop)
      { id: 'kings-camo-classic-pullover-hoodie', kind: 'pin', label: 'Hoodie', p: [0.10, 0.50], d: [0.86, 0.55] },
      { id: 'kings-camo-cover-up-jacket', kind: 'pin', label: 'Jacket', p: [0.90, 0.50], d: [0.93, 0.42] },
      // green food tin on the phone; cookie plate on desktop (kept in the frame, not cropped at .9)
      { id: 'amz-b001csahw0', kind: 'pin', label: 'Bars', p: [0.17, 0.625], d: [0.48, 0.84], tag: 'u' },
      // mac & cheese chip sits on the pantry jars, clear of the Hoodie/Beanie cards
      { id: 'amz-b084bs1r8k', kind: 'chip', p: [0.74, 0.64], d: [0.58, 0.78], w: 224 },
      // desktop: ReadyWise bucket on the mason jars
      { id: 'amz-b004jtasak', kind: 'chip', d: [0.54, 0.52], w: 240 },
    ],
  },
};
