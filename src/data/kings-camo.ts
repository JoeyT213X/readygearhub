/**
 * Kings Camo outdoor & camo apparel sections for /directory/outdoor-camo-apparel/.
 * Product cards themselves come from src/content/items/kings-camo-*.md
 * and are rehomed onto this category in full-catalog.ts.
 */
export type ApparelSectionId = 'hats' | 'jackets' | 'rain' | 'pants' | 'visibility';

export const apparelSections: { id: ApparelSectionId; name: string; blurb: string }[] = [
  { id: 'hats', name: 'Hats & beanies', blurb: 'Everyday caps and cold-weather beanies.' },
  { id: 'jackets', name: 'Jackets, hoodies & tops', blurb: 'Shirt jackets, hoodies, tees and insulated jackets for cool and cold days outdoors.' },
  { id: 'rain', name: 'Rain gear', blurb: 'Rain shells for wet outdoor work or travel. Confirm the weather rating on the product page.' },
  { id: 'pants', name: 'Pants', blurb: 'Cargo and outdoor pants for work and cool-weather days.' },
  { id: 'visibility', name: 'Visibility (blaze orange)', blurb: 'Blaze-orange layers that help you stay visible in the field.' },
];

const ORDER = new Map([
  ['kings-camo-112-hat', 0],
  ['kings-camo-115-hat', 1],
  ['kings-camo-bighorn-shirt-jacket', 2],
  ['kings-camo-blaze-poly-hoodie', 3],
  ['kings-camo-blaze-soft-shell-vest', 4],
  ['kings-camo-camp-hoodie', 5],
  ['kings-camo-classic-full-zip-hoodie', 6],
  ['kings-camo-classic-pullover-hoodie', 7],
  ['kings-camo-classic-long-sleeve-tee', 8],
  ['kings-camo-classic-cargo-pant', 9],
  ['kings-camo-classic-bomber-jacket', 10],
  ['kings-camo-cover-up-jacket', 11],
  ['kings-camo-leather-patch-beanie', 12],
  ['kings-camo-blaze-beanie', 13],
  ['kings-camo-hunter-quarter-zip', 14],
  ['kings-camo-climatex-rain-jacket', 15],
  ['kings-camo-hunter-loft-jacket', 16],
  ['kings-camo-hunter-pant-2', 17],
  ['kings-camo-hunter-hoodie', 18]
]);

export function apparelRank(id: string): number {
  return ORDER.get(id) ?? 9999;
}
