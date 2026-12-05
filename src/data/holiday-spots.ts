// HOLIDAY-ONLY (see HOLIDAY-REMOVAL.md). Shoppable spots on the Xmas hero art.
// Every id is an item already shown on that page, so the links are the same tracked affiliate links as the cards.
// p = [x, y] as a 0-1 fraction of the PHONE hero image (864x1152); d = same for the DESKTOP image (16:9).
// Leave d out to hide a spot on desktop (e.g. it would sit behind the text card); leave p out for desktop-only.
// Nothing here states a price: the component builds the dated "About $X · checked <date> · may change" line from the item.
export type HeroTheme = 'deals' | 'treats';

export interface HeroSpot {
  id: string;
  kind: 'pin' | 'chip';
  /** one-word always-visible name under a pin (e.g. Lantern). Omit on chips. */
  label?: string;
  p?: [number, number];
  d?: [number, number];
  /** chip width in px (max) */
  w?: number;
}

export interface HeroSpotSet {
  /** products shown in the scrolling ribbon */
  ticker: string[];
  spots: HeroSpot[];
}

export const heroSpots: Record<HeroTheme, HeroSpotSet> = {
  deals: {
    ticker: [
      'nitecore-lr70',
      'bluetti-ac180',
      'tidewe-thermcore-heated-vest',
      'wuben-c3',
      'bogs-snow-shell-cosmic-forest',
      'nitecore-edc25',
      'bluetti-elite-30-mini',
      'wuben-f5',
    ],
    spots: [
      // b: cabin, top right
      { id: 'wuben-f5', kind: 'pin', label: 'Light', p: [0.73, 0.15], d: [0.83, 0.4] },
      // c: down the right edge (flashlight in the gift pile, then the vest)
      { id: 'nitecore-edc25', kind: 'pin', label: 'Flashlight', p: [0.82, 0.34], d: [0.92, 0.65] },
      { id: 'tidewe-thermcore-heated-vest', kind: 'pin', label: 'Vest', p: [0.71, 0.46], d: [0.9, 0.52] },
      // f: lower right, the boots
      { id: 'bogs-snow-shell-cosmic-forest', kind: 'pin', label: 'Boots', p: [0.84, 0.6], d: [0.66, 0.62] },
      // e: the power station
      { id: 'bluetti-ac180', kind: 'pin', label: 'Power', p: [0.44, 0.5], d: [0.52, 0.8] },
      // d: the lantern, lower left
      { id: 'nitecore-lr70', kind: 'pin', label: 'Lantern', p: [0.155, 0.575], d: [0.81, 0.86] },
      // g: three across the bottom
      { id: 'wuben-c3', kind: 'pin', label: 'Flashlight', p: [0.385, 0.60], d: [0.67, 0.93] },
      { id: 'nitecore-hc65-uhe', kind: 'pin', label: 'Headlamp', p: [0.585, 0.63], d: [0.74, 0.77] },
      { id: 'nitecore-nu33', kind: 'pin', label: 'Headlamp', p: [0.78, 0.655], d: [0.62, 0.84] },
    ],
  },
  treats: {
    ticker: [
      'kings-camo-blaze-beanie',
      'amz-b09l9d5jtf',
      'amz-b084bs1r8k',
      'epic-og-ultimate-travel-bottle',
      'amz-b0dbwxq7cp',
      'kings-camo-115-hat',
      'amz-b005mn86x8',
    ],
    spots: [
      // a: top-left garland / window
      { id: 'kings-camo-blaze-beanie', kind: 'pin', label: 'Beanie', p: [0.22, 0.14], d: [0.88, 0.3] },
      // b: top-right garland, where the flashlight peeks out of a stocking
      { id: 'epic-og-ultimate-travel-bottle', kind: 'pin', label: 'Bottle', p: [0.76, 0.1], d: [0.68, 0.6] },
      // snowman's hat
      { id: 'kings-camo-115-hat', kind: 'pin', label: 'Hat', p: [0.25, 0.235] },
      // c: wide band across the stockings
      { id: 'amz-b09l9d5jtf', kind: 'chip', p: [0.62, 0.285], d: [0.79, 0.46], w: 272 },
      // d: slippers by the fire
      { id: 'amz-b0dbwxq7cp', kind: 'pin', label: 'Socks', p: [0.54, 0.505] },
      // e: bottom strip, right of the cocoa mugs
      { id: 'amz-b084bs1r8k', kind: 'chip', p: [0.74, 0.64], d: [0.76, 0.71], w: 224 },
    ],
  },
};
