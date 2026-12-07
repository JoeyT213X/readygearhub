/**
 * ReadyGearHub Coloring Library: the first interactive coloring app, sold as one $5 full app.
 * Original ReadyGearHub art only (no licensed or comic characters). Source, engine and the
 * buyer zip live in /workspace/product-studio/coloring-apps (zips/readygearhub-complete-coloring-library.zip).
 *
 * Free sample: /coloring/demo/library/ (one page from each of the 12 categories).
 * Full app: the zip from Payhip, plus the unlisted hosted copy at /coloring/play/<token>/library/
 * (noindex, robots-disallowed; the link goes in the Payhip product's delivery note).
 *
 * PAYHIP: create the product, then paste its https://payhip.com/b/XXXXX link into
 * PAYHIP_COLORING_URL. Until then the buy button shows "Checkout opening soon".
 * PUBLIC_COLORING_PREVIEW_URL is only for local preview builds; never set it on Netlify.
 */
export const PAYHIP_COLORING_URL = 'https://payhip.com/b/wlRF2';
const PREVIEW_URL = String(import.meta.env.PUBLIC_COLORING_PREVIEW_URL ?? '').trim();

export const coloringApp = {
  slug: 'coloring-library',
  title: 'ReadyGearHub Coloring Library',
  price: '$5',
  priceNote: 'one-time',
  pages: 130,
  categories: 12,
  checkoutUrl: PAYHIP_COLORING_URL || PREVIEW_URL,
  demoPath: '/coloring/demo/library/',
  cover: '/images/coloring/complete-library.jpg',
  summary: 'An interactive coloring app you play in the browser: 130 original pages across 12 categories for kids and grown-ups.',
};

export type ColoringCategory = { slug: string; title: string; who: 'Kids' | 'Adults'; pages: number; blurb: string; preview: string };

export const coloringCategories: ColoringCategory[] = [
  { slug: 'survival-squad', title: 'Survival Squad', who: 'Kids', pages: 25, blurb: 'Captain Flicker, Splash Scout, Pack Pip, Radio Robin and Safe-Spot Sunny: original storm-prep heroes.', preview: '/images/coloring/cats/survival-squad.jpg' },
  { slug: 'kids-camp', title: 'Camp & Forest', who: 'Kids', pages: 10, blurb: 'Tents, campfires, canoes and pine paths.', preview: '/images/coloring/cats/kids-camp.jpg' },
  { slug: 'kids-farm', title: 'Farm Friends', who: 'Kids', pages: 8, blurb: 'Barns, cows, ponies, hens and garden days.', preview: '/images/coloring/cats/kids-farm.jpg' },
  { slug: 'kids-town', title: 'Hometown', who: 'Kids', pages: 7, blurb: 'Main street, the fire house, the park and home.', preview: '/images/coloring/cats/kids-town.jpg' },
  { slug: 'mandalas', title: 'Mandalas', who: 'Adults', pages: 10, blurb: 'Symmetric medallions with many rings and petals.', preview: '/images/coloring/cats/mandalas.jpg' },
  { slug: 'geometric', title: 'Geometric Patterns', who: 'Adults', pages: 10, blurb: 'Quilts, hexes, stars, scales and diamond tilings.', preview: '/images/coloring/cats/geometric.jpg' },
  { slug: 'floral', title: 'Floral & Botanical', who: 'Adults', pages: 10, blurb: 'Bouquets, wreaths, sunflowers, trellises and meadows.', preview: '/images/coloring/cats/floral.jpg' },
  { slug: 'wildlife', title: 'Wildlife', who: 'Adults', pages: 10, blurb: 'Owls, foxes, deer, birds and trout with patterned coats.', preview: '/images/coloring/cats/wildlife.jpg' },
  { slug: 'landscapes', title: 'Mountains & Landscapes', who: 'Adults', pages: 10, blurb: 'Valleys, forests, lakes, prairies and overlooks.', preview: '/images/coloring/cats/landscapes.jpg' },
  { slug: 'farm', title: 'Cabins, Barns & Farm', who: 'Adults', pages: 10, blurb: 'Barns with board siding, silos, bridges, windmills and porches.', preview: '/images/coloring/cats/farm.jpg' },
  { slug: 'vehicles', title: 'Classic Trucks & Vehicles', who: 'Adults', pages: 10, blurb: 'Pickups, tractors, wagons and work trucks.', preview: '/images/coloring/cats/vehicles.jpg' },
  { slug: 'coast', title: 'Lighthouses & Coast', who: 'Adults', pages: 10, blurb: 'Harbor lights, rocky points, boats and coastal cottages.', preview: '/images/coloring/cats/coast.jpg' },
];
